import { at, bits, block, box, d, disc, flat, geo, geoPart, geoPose, light, off, pane, plot, q, s, sprite, squash, tl, wipe, x, type Key, type Sprite } from "./kit";
import { basics } from "./basics";
import { folder } from "./actions";
import type { Pose } from "../types";

// two wings that meet at the fold, tip to the top right
const wing = (tone: number, a: [number, number], b: [number, number]) => {
  const tip = [14, 1], side = (p: number[], q: number[], x: number, y: number) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
  return plot(16, 16, (x, y) => { const s = [side(tip, a, x, y), side(a, b, x, y), side(b, tip, x, y)]; return s.every((v) => v >= -0.8) || s.every((v) => v <= 0.8) ? tone : "."; }).join("/");
};
const planeMask = (() => {
  const top = wing(5, [1, 6], [6, 9]).split("/"), low = wing(3, [6, 9], [9, 14]).split("/"), keel = wing(2, [6, 9], [6, 13]).split("/");
  return top.map((row, y) => [...row].map((ch, x) => (ch !== "." ? ch : low[y][x] !== "." ? low[y][x] : keel[y][x])).join("")).join("/");
})();
const lens = "...####.../.##....##./.#......#./#........#/#........#/#........#/#........#/.#......#./.##....##./...####...";

/** The five glass, five marker and five sketch subjects. */
export const mixed: Record<string, Sprite> = {
  bubbles: sprite({ back: s("amethyst", 5, 1, ".########./##########/##########/##########/##########/.########./.......##."), front: s("sapphire", 1, 6, ".##########./############/############/############/############/.##########./..###......./..##........"), dots: d("paper", 3, 8, "55.55.55/55.55.55") }, (p) =>
    tl(70, { back: [squash(p.back, 0.3, 0.3, 1, 1), squash(p.back, 0.7, 0.7, 1, 1), squash(p.back, 1.1, 1.1, 1, 1), 0, 0, 0, 0, 0, 0], front: [null, null, squash(p.front, 0.3, 0.3, 0, 1), squash(p.front, 0.7, 0.7, 0, 1), 0, 0, 0, 0, 0, 0], dots: [null, null, null, null, null, q("55/55"), q("55.55/55.55"), 0, at("55....../55.55.55/...55.55", 3, 7), at("...55.../55.55.55/55....55", 3, 7), 0] })
  ),
  headphones: sprite({ band: s("coal", 2, 1, "...######.../..########../.###....###./##........##/##........##/##........##/##........##"), l: s("ruby", 1, 8, ".###/####/####/####/####/.###"), r: s("ruby", 11, 8, "###./####/####/####/####/###."), n1: off("gold"), n2: off("gem") }, () => {
    const note = ".44/.4./44.", n = (px: number, y: number): Key => at(note, px, y);
    return tl(75, { "l": [[-1, 0], 0, [-1, 0], 0, [-1, 0], 0, [-1, 0], 0], r: [[1, 0], 0, [1, 0], 0, [1, 0], 0, [1, 0], 0], band: [-1, 0, -1, 0, -1, 0, -1, 0], n1: [n(6, 11), n(6, 9), n(5, 7), n(6, 5), null, null, null, null], n2: [null, null, null, null, n(7, 11), n(8, 9), n(7, 7), n(6, 5)] });
  }),
  protected: sprite({ shield: s("sapphire", 2, 1, ".....##...../..########../############/############/############/############/############/############/.##########./.##########./..########../...######.../.....##....."), tick: d("paper", 5, 5, "......5/.....55/5...55./55.55../.555.../..5....") , ping: off("gold") }, (p) =>
    tl(70, { ping: [at("66/55", -2, 3), at("66/55", 0, 5), bits(5, -1, 4, -2, 8, 0, 3), bits(4, -3, 3, -3, 10, -1, 1), null], shield: [0, 0, [1, 0], [1, 0], 0, 0, { shine: 4 }, { shine: 9 }, { shine: 14 }, { shine: 19 }], tick: [0, 0, null, null, wipe(p.tick, 2), wipe(p.tick, 4), 0, 0, 0, 0] })
  ),
  favourite: sprite({ star: geoPart("gold", five(0)), dust: off("gold") }, () =>
    tl(65, { star: [geoPose(five(-12)), geoPose(five(10, 5)), geoPose(five(36, 5.5)), geoPose(five(60, 7.4)), geoPose(five(72, 7.4)), 0, { shine: 12 }, { shine: 17 }, { shine: 22 }], dust: [0, 0, 0, bits(5, 1, 1, 14, 1, 1, 13, 14, 13), bits(4, 0, 0, 15, 0, 0, 14, 15, 14, 7, -1), bits(3, -1, -1, 16, -1, -1, 15, 16, 15), 0] })
  ),
  passkey: sprite({ head: disc("sapphire", 2, 1, 6), body: s("sapphire", 1, 9, "..######./.########/#########/#########/#########"), bow: s("gold", 10, 4, ".###./#####/##.##/#####/.###."), stem: s("gold", 11, 9, "##./###/##./###/##.") }, () =>
    tl(70, { "bow stem": [[1, -1], [2, -2], [-1, 0], [-2, 1], [-2, 1], [-1, 0], 0, 0, 0, 0], head: [0, 0, 0, 1, 1, { m: "leaf" }, { m: "leaf", dy: -1 }, { m: "leaf" }, { m: "leaf" }, 0], body: [0, 0, 0, 0, 0, { m: "leaf" }, { m: "leaf" }, { m: "leaf" }, { m: "leaf" }, 0], stem: [[1, -1], [2, -2], [-1, 0], [-2, 1], [-2, 1], [-1, 0], { shine: 1 }, { shine: 3 }, { shine: 5 }, 0] }, { 8: 170 })
  ),
  envelope: sprite({ ...basics.mail.parts, front: { ...basics.mail.parts.front, m: "bone" }, back: { ...basics.mail.parts.back, m: "bone" }, wing: off("sapphire"), wing2: off("sapphire") }, () => {
    const hop = [0, -1, -3, -4, -3, -4, -3, -2, 0, 0];
    const l = (a: boolean, y: number): Key => at(a ? "44../.44./..44/...4" : "...4/..44/4444/44..", -2, a ? y + 3 : y + 6), r = (a: boolean, y: number): Key => at(a ? "..44/.44./44../4..." : "4.../44../4444/..44", 14, a ? y + 3 : y + 6);
    return tl(75, { all: hop, wing: [null, ...hop.slice(1, 8).map((_, i) => l(i % 2 === 0, 0)), null, 0], wing2: [null, ...hop.slice(1, 8).map((_, i) => r(i % 2 === 0, 0)), null, 0], seal: [0] });
  }),
  alerts: sprite({ sign: s("gold", 1, 1, "......##....../.....####...../.....####...../....######..../....######..../...########.../...########.../..##########../..##########../.############./.############./##############/##############"), bang: d("coal", 7, 5, "11/11/11/11/../11"), rays: off("ruby") }, () => {
    const on: Pose = { m: "copper" };
    return tl(80, { bang: [0, { dy: -1 }, 0, { dy: -1 }, 0, { dy: -1 }, 0, 0], sign: [on, { ...on, dy: -1 }, 0, -1, on, { ...on, dy: -1 }, 0, 0], rays: [bits(4, 1, 3, 14, 3), bits(4, 0, 2, 15, 2, 2, 1, 13, 1), null, null, bits(4, 1, 3, 14, 3), bits(4, 0, 2, 15, 2, 2, 1, 13, 1), null, null] });
  }),
  directory: sprite({ ...folder("copper") }, () => {
    const open: Pose = { y: 8, g: ["655555555555", "554444444443", "544444444433", "444444444333", "443333333322"] };
    return tl(75, { sheet: [-1, -3, -4, -4, -4, -4, -2, 0, 0], front: [0, open, open, open, open, open, open, 0, 1], back: [0, 0, 0, 0, 0, 0, 0, 0, 1] });
  }),
  magnify: sprite({ glass: disc("gem", 2, 2, 8), ring: s("gold", 1, 1, lens), handle: s("clay", 9, 9, "##.../###../.###./..###/...##"), found: d("ruby", 4, 5, "4.4/444/.4.") }, () => {
    const big = at("44.44/44444/44444/.444./..4..", 3, 4);
    return tl(75, { "ring glass handle": [[4, 0], [5, 1], [4, 3], [2, 4], [0, 2], [-1, 1], 0, 0, 0, 0], found: [null, null, null, null, null, 0, big, big, 0, 0] }, { 7: 200 });
  }),
  photo: sprite({ frame: box("paper", 1, 1, 14, 14, 0), view: pane("gem", 3, 3, 10, 8, 4), sun: d("gold", 9, 4, "44/44"), hill: d("leaf", 3, 7, "..44....../.4444..44./4444444444/4444444444") }, () => {
    const faint = (n: number): Key => ({ m: "coal", g: light(flat(10, 8, n)) });
    return tl(80, { frame: [-9, -6, -3, 0, { skew: 1 }, { skew: -1 }, { skew: 1 }, 0, 0, 0, 0], view: [{ ...(faint(1) as Pose), dy: -9 }, { ...(faint(1) as Pose), dy: -6 }, { ...(faint(1) as Pose), dy: -3 }, faint(1), faint(1), faint(2), faint(3), { g: light(flat(10, 8, 2)) }, { g: light(flat(10, 8, 3)) }, 0, 0], sun: [null, null, null, null, null, null, null, null, { m: "copper" }, 0, 0], hill: [null, null, null, null, null, null, null, { m: "coal" }, { m: "land", g: light("..33....../.3333..33./3333333333/3333333333") }, 0, 0] }, { 0: 60, 1: 60 });
  }),
  announce: sprite({ grip: s("clay", 4, 9, "###/###/.##/.##"), cone: s("ruby", 5, 2, "......##/....####/..######/########/########/########/..######/....####/......##"), butt: box("paper", 2, 5, 3, 4, 0), w: off("gold") }, (p) => {
    const a = at("4/.4/.4/.4/4", 14, 4), b = at("4..4/.4..4/.4..4/.4..4/4..4", 14, 4);
    return tl(75, { cone: [squash(p.cone, 0.85, 0.9, 0), squash(p.cone, 1.12, 1.15, 0), 0, squash(p.cone, 1.12, 1.15, 0), 0, squash(p.cone, 1.12, 1.15, 0), 0, 0], "butt grip": [[1, 0], [-1, 0], 0, [-1, 0], 0, [-1, 0], 0, 0], w: [null, a, b, a, b, a, b, null] });
  }),
  pencil: sprite({ ink: off("sapphire"), body: s("gold", 5, 1, "......##../.....####./....######/...######./..######../.######.../.#####..../..###....."), top: s("ruby", 11, 0, ".##../####./#####/.###./..#.."), tip: s("bone", 4, 7, "##.../###../.###."), lead: d("coal", 3, 9, "11/1.") }, () => {
    // it runs along a wave, and the line follows the point
    const height = (c: number) => 12 + Math.round(1.6 * Math.sin((c / 15) * Math.PI * 4));
    const line = (n: number): Pose => ({ x: 0, y: 0, g: plot(16, 16, (c, y) => (c <= n && c > 0 && (height(c) === y || height(c - 1) === y) ? 3 : ".")) });
    const go = [1, 3, 5, 7, 9, 11, 13];
    return tl(65, { "body top tip lead": [...go.map((n): Key => [n - 3, height(n) - 10]), [6, -1], [3, -1], 0], ink: [...go.map(line), line(14), line(14), null] }, { 7: 120, 8: 160 });
  }),
  bag: sprite({ grip: s("clay", 5, 1, ".####./#....#/#....#/#....#"), body: s("pink", 2, 5, ".##########./.##########./.##########./############/############/############/############/############/############"), face: d("clay", 5, 7, "2....2/.2222.")}, () => {
    return tl(70, { "body face": [0, 1, -2, -4, -2, 0, 1, 0], grip: [-1, 1, -3, -5, -1, 1, 2, 0], body: [0, at(block(14, 8, 1), 1, 6), -2, -4, -2, 0, at(block(14, 8, 1), 1, 6), 0] });
  }),
  notes: sprite({ cover: box("sapphire", 3, 1, 11, 14, 0), page: box("paper", 5, 1, 9, 13, 0), coil: d("steel", 2, 2, "555/.../555/.../555/.../555/.../555/.../555"), a: d("sapphire", 7, 4, "33333"), b: d("steel", 7, 6, "3333"), c: d("steel", 7, 8, "33333"), leaf: off("paper") }, () => {
    const turn = (w: number, px: number): Key => ({ ...at(block(w, 13, 0), px, 1), bare: false });
    return tl(70, { leaf: [turn(9, 5), turn(6, 5), turn(3, 5), turn(1, 4), turn(3, 0), turn(5, -2), null], a: [null, null, null, null, null, null, q("33"), q("3333"), 0, 0, 0, 0], b: [...x(8, null), q("33"), 0, 0, 0], c: [...x(10, null), q("333"), 0] });
  }),
  plane: sprite({ trail: off("sapphire"), body: { ...s("sapphire", 0, 0, planeMask), clip: true } }, () => {
    // off to the top right, round the back of the frame, home from the bottom left
    const path: [number, number][] = [[-1, 1], [-2, 2], [2, -2], [7, -7], [13, -13], [-15, 9], [-9, 7], [-4, 4], [1, -1], [0, 0]];
    const t = (n: number, v: number): Key => ({ x: 0, y: 0, g: plot(16, 16, (c, y) => (y === 15 - c && c < n && c % 3 < 2 ? v : ".")) });
    return tl(65, { body: path, trail: [null, null, t(5, 4), t(9, 4), t(14, 4), t(16, 3), null, null, null, null] });
  }),
};

function five(deg: number, long = 7) {
  return geo(deg, (u, v) => {
    const a = (((Math.atan2(u, -v) * 180) / Math.PI) % 72 + 72) % 72, k = Math.min(a, 72 - a) * (Math.PI / 180), far = Math.hypot(u, v);
    const inner = long * 0.52, half = Math.PI / 5;
    // the edge between a point and the notch beside it
    const px = long, qx = inner * Math.cos(half), qy = inner * Math.sin(half);
    const X = far * Math.cos(k), Y = far * Math.sin(k);
    return (qx - px) * (Y - 0) - (qy - 0) * (X - px) >= 0;
  }, 8, 8.4);
}
