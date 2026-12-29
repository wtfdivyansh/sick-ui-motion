import { box, d, disc, pane, s, sprite, squash, tl, geo, geoPart, geoPose, off, flat, type Key, type Sprite } from "./kit";
import { plain } from "./states";
import type { Material, Part } from "../types";

/** A robot's head, 14 wide and 10 tall. */
export const bot = (m: Material, x: number, y: number): Record<"ears" | "head" | "visor" | "eyes", Part> => ({
  ears: s("coal", x - 1, y + 3, "##............##/##............##/##............##/##............##"),
  head: box(m, x, y, 14, 10, 2),
  visor: pane("coal", x + 2, y + 2, 10, 6, 0, 1),
  eyes: d("paper", x + 4, y + 4, "55..55/55..55"),
});

const spark = ".....#...../....###..../..#######../....###..../.....#.....".split("/").map((r) => r.slice(2, 9)).join("/");

/** A little robot, 7 wide and 7 tall, whose parts start with its own letter. */
const mini = (k: string, m: Material, x: number, y: number): Record<string, Part> => ({ [`${k}h`]: box(m, x, y, 7, 7, 1), [`${k}v`]: pane("coal", x + 1, y + 2, 5, 3, 0), [`${k}e`]: d("paper", x + 2, y + 3, "5.5") });

/** A steering wheel, as far round as it has been turned. */
const wheel = (deg: number) => geo(deg, (u, v) => { const r = Math.hypot(u, v); return (r > 5.9 && r < 7.85) || (r < 6 && ((Math.abs(v) < 1.1) || (Math.abs(u) < 1.1 && v > 0))); }, 7.5, 7.5);

export const agents: Record<string, Sprite> = {
  assistant: sprite({ ...bot("sapphire", 1, 5), star: s("gold", 4, 0, spark) }, (p) =>
    tl(65, { eyes: [-1, -1, -1, 1, 0, 1, 0, 0, 0], "ears head visor": [0, 0, 0, 1, 0, 1, 0, 0, 0], star: [0, 0, 0, 1, squash(p.star, 1.3, 1.3), 1, squash(p.star, 1.3, 1.3), 0, 0] })
  ),
  mcpserver: sprite({ ca: d("ruby", 3, 11, "44/44/33/33/33"), cb: d("gold", 7, 11, "44/44/33/33/33"), cc: d("leaf", 11, 11, "44/44/33/33/33"), pa: s("coal", 2, 7, "####/####/####/####"), pb: s("coal", 6, 7, "####/####/####/####"), pc: s("coal", 10, 7, "####/####/####/####"), body: box("sapphire", 0, 1, 16, 8), lamps: d("leaf", 3, 4, "55.55/55.55") }, () =>
    tl(60, { "pa ca": [3, 4, 0, -1, 0, 0, 0, 0, 0], "pb cb": [3, 4, 4, 4, 0, -1, 0, 0, 0], "pc cc": [3, 4, 4, 4, 4, 4, 0, -1, 0], "body lamps": [0, 0, -1, 0, -1, 0, -1, 0, 0] })
  ),
  agentskill: sprite({ card: box("amethyst", 1, 1, 11, 14), text: d("paper", 3, 4, "5555555/......./5555555/......./555...."), badge: plain(disc("gold", 7, 7, 9)), bolt: d("coal", 9, 8, "...11/..11./.1111/..11./.11../.1...") }, (p) =>
    tl(60, { card: [squash(p.card, 0.6), squash(p.card, 0.15), squash(p.card, 0.6), 0, 0, 0, 0, 0, 0], text: [squash(p.text, 0.6), null, null, squash(p.text, 1, 1), 0, 0, 0, 0, 0], "badge bolt": [0, 0, 0, null, null, -2, 1, -1, 0] })
  ),
  toolcall: sprite({ tool: s("gold", 3, 0, "##......##/##......##/###....###/##########/.########./...####.../...####.../...####.../...####.../...####.../...####..."), l: d("steel", 5, 9, ".33/33./33./33."), r: d("steel", 8, 9, "33./.33/.33/.33"), cuff: box("sapphire", 4, 12, 8, 4, 0) }, () =>
    tl(60, { l: [[-1, 0], [-2, 0], 0, 0, 0, 0, 0, 0, 0], r: [[1, 0], [2, 0], 0, 0, 0, 0, 0, 0, 0], tool: [0, -1, 1, [-1, 0], [-1, 0], [1, 0], [2, 0], [1, 0], 0], cuff: [0, 0, 0, [-2, 0], [-2, 0], [2, 0], [3, 0], [1, 0], 0] })
  ),
  handoff: sprite({ under: d("gold", 3, 11, "4444..4444/3333..3333"), file: s("amethyst", 3, 3, "####....../#####...../##########/##########/##########/##########/##########/##########"), la: d("gold", 3, 8, "55/44"), ra: d("gold", 11, 8, "55/44"), lc: box("sapphire", 0, 7, 3, 7, 0), rc: box("leaf", 13, 7, 3, 7, 0) }, () => {
    const under = (l: number, r: number): Key => ({ x: 0, y: 11, g: ["4", "3"].map((t) => Array.from({ length: 18 }, (_, i) => ((i >= 3 - l && i < 7 - l) || (i >= 9 + r && i < 13 + r) ? t : ".")).join("")) });
    return tl(60, { "la lc": [0, [-1, 0], [-2, 0], [-2, 0], [-2, 0], [-1, 0], [1, 0], 0, 0], "ra rc file": [0, 0, [1, 0], [2, 0], [2, 0], [1, 0], [-1, 0], 0, 0], under: [0, under(1, 0), under(2, 1), under(2, 2), under(2, 2), under(1, 1), 0, 0, 0] });
  }),
  orchestrator: sprite({ stick: d("paper", 2, 1, "55........./555......../..555....../....555..../......55..."), grip: s("coal", 10, 5, "##../###./.###"), a: disc("sapphire", 1, 11, 4), b: disc("amethyst", 6, 11, 4), c: disc("leaf", 11, 11, 4) }, () =>
    tl(60, { "stick grip": [[-1, 0], [-3, 2], [-1, 3], [0, 1], [1, 3], [3, 1], [4, 3], [2, 0], 0, 0], a: [0, 0, -2, -1, 0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, -2, -1, 0, 0, 0, 0], c: [0, 0, 0, 0, 0, 0, -2, -1, 0, 0] })
  ),
  subagent: sprite({ kid: box("leaf", 4, 11, 8, 5, 1), kidvisor: pane("coal", 5, 12, 6, 3, 0), kideyes: d("paper", 6, 13, "5..5"), ...bot("sapphire", 1, 0) }, () =>
    tl(60, { "kid kidvisor": [-5, -5, -3, 0, -1, 0, 0, 0, 0, 0], kideyes: [null, null, null, null, null, null, null, 0, 0, 0], "ears head visor": [0, 1, 0, -1, 0, 0, 0, 0, 0, 0], eyes: [1, 1, 1, 1, 1, 1, 1, 1, 0, 0] })
  ),
  scheduledagent: sprite({ ...bot("amethyst", 1, 1), clock: disc("gold", 7, 7, 9), face: pane("paper", 9, 9, 5, 5, 5, 1), hour: d("coal", 11, 11, "11"), hand: d("coal", 11, 9, "1/1") }, () => {
    const hand = (x: number, y: number, g: string): Key => ({ x, y, g: g.split("/") });
    const right = hand(12, 11, "11"), low = hand(11, 12, "1/1"), left = hand(9, 11, "11");
    return tl(70, { eyes: [{ x: 5, y: 6, g: ["22..22"] }, ...Array(6).fill({ x: 5, y: 6, g: ["22..22"] }), -1, 0, 0, 0], hand: [0, right, right, low, low, left, left, 0, 0, 0, 0], "ears head visor": [0, 1, 1, 1, 1, 1, 1, -1, 0, 0, 0], "clock face hour hand": [0, 0, 0, 0, 0, 0, 0, [1, 0], [-1, 0], [1, 0], 0] });
  }),
  permissionrequest: sprite({ key: s("gold", 12, 0, "###/#.#/###/.#./.##/.#./.##"), ...bot("sapphire", 0, 6), badge: disc("leaf", 9, 9, 7), tick: d("paper", 10, 11, "....5/5..5./.55..") }, (p) =>
    tl(60, { key: [3, 4, 1, -1, 0, [1, 0], 0, 0, 0, 0], eyes: [0, 0, [1, -1], [1, -1], [1, -1], [1, -1], [1, -1], 0, 0, 0], "ears head visor": [0, 0, 0, 0, 0, 0, 1, 0, 0, 0], badge: [null, null, null, null, null, squash(p.badge, 1.3, 1.3), 1, 0, 0, 0], tick: [null, null, null, null, null, null, 1, 0, 0, 0] })
  ),
  automode: sprite({ wheel: geoPart("steel", wheel(0)), hub: disc("sapphire", 5, 5, 6), star: d("gold", 6, 6, ".55./5555/5555/.44.") }, (p) =>
    tl(60, { wheel: [-20, -55, -90, -110, -110, -80, -35, 12, 8, -4, 0].map((n) => geoPose(wheel(n))), star: [0, 0, squash(p.star, 1.3, 1.3), squash(p.star, 1.3, 1.3), 0, 0, 0, squash(p.star, 1.3, 1.3), 0, 0, 0] })
  ),
  browseragent: sprite({ page: box("paper", 0, 0, 16, 15), bar: pane("amethyst", 1, 1, 14, 2, 4), visor: pane("coal", 2, 5, 12, 8, 0, 2), eyes: d("gem", 4, 8, "55...55./55...55."), hand: off("gold") }, () => {
    const hand = (x: number, y: number): Key => ({ x, y, g: ["5...", "55..", "555.", "5555", "55.."] });
    return tl(65, { hand: [hand(-1, 12), hand(3, 11), hand(8, 11), hand(12, 10), hand(12, 11), hand(12, 10), hand(12, 5), hand(12, 0), null, null], eyes: [[-1, 1], [-1, 1], [0, 1], [1, 1], [1, 1], [1, 1], [1, -1], [1, -1], 0, 0] });
  }),
  agentteam: sprite({ ...mini("a", "amethyst", 0, 0), ...mini("b", "leaf", 9, 0), ...mini("c", "sapphire", 4, 8) }, () =>
    tl(65, { ae: [-1, 0, 0, 0, [1, 0], [1, 0], [1, 0], [1, 0], 0, 0], be: [null, null, -1, 0, [-1, 0], [-1, 0], [-1, 0], [-1, 0], 0, 0], ce: [null, -1, 0, 0, [-1, 0], [-1, 0], [1, 0], [1, 0], 0, 0], "ah av": [-1, 0, 0, 0, 0, 0, 0, 0, 0, 0], "bh bv": [0, 0, -1, 0, 0, 0, 0, 0, 0, 0], "ch cv": [0, -1, 0, 0, 0, 0, 0, 0, 0, 0] })
  ),
  computeruse: sprite({ stand: d("steel", 4, 12, "..4444../..3333../44444444/33333333"), lid: box("coal", 0, 0, 16, 12), view: pane("gem", 1, 1, 14, 10, 4), button: d("leaf", 2, 3, "44444/33333/33333"), win: off("paper"), top: off("amethyst"), hand: s("paper", 9, 4, "#..../##.../###../####./#####/##...") }, () => {
    const win = (w: number, h: number): Key => ({ x: 2, y: 2, g: flat(w, h, 5).split("/") }), top = (w: number): Key => ({ x: 2, y: 2, g: flat(w, 2, 4).split("/") });
    return tl(60, { hand: [[1, 1], [0, 2], [-3, 1], [-5, 0], [-5, 1], [-5, 0], [-5, 0], [-4, 1], [-1, 1], 0, 0], button: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0], win: [null, null, null, null, null, win(7, 5), win(12, 8), win(12, 8), win(6, 4), null, null], top: [null, null, null, null, null, top(7), top(12), top(12), top(6), null, null] }, { 7: 220 });
  }),
};
