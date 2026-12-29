import { plain } from "./states";
import { cloud, s, sprite, squash, tl, box, d, off, Key, disc, geo, ray, pane, rot, type Sprite } from "./kit";
import { bar as slash } from "./actions";
import type { Material } from "../types";

const crate = (m: Material, x: number, y: number) => ({ ...box(m, x, y, 8, 6, 0), g: ["55555555", "54343434", "54343434", "54343434", "54343434", "33333333"] });

export const network: Record<string, Sprite> = {
  cloudupload: sprite({ sky: cloud("gem", 1, 1), arrow: s("amethyst", 4, 7, "...##.../..####../.######./########/...##.../...##.../...##.../...##...") }, (p) =>
    tl(60, { arrow: [1, -2, { y: 4, g: p.arrow.g.slice(0, 4) }, null, 8, 5, 2, -1, 0], sky: [0, 0, 0, squash(p.sky, 1.12, 1.15), squash(p.sky, 1.05, 0.9), 0, 0, 0, 0] })
  ),
  clouddownload: sprite({ sky: cloud("gem", 1, 1), arrow: s("leaf", 4, 7, "...##.../...##.../...##.../...##.../########/.######./..####../...##...") }, (p) =>
    tl(60, { arrow: [-3, null, null, { y: 9, g: p.arrow.g.slice(5) }, { y: 9, g: p.arrow.g.slice(3) }, 2, -1, 1, 0], sky: [0, squash(p.sky, 1.05, 1.1), squash(p.sky, 1.15, 0.8), squash(p.sky, 1, 1.15), -1, 0, 0, 0, 0] })
  ),
  treeview: sprite({ rail: d("steel", 3, 5, "3......./3......./3......./33333333/3......./3......./3......./3......./33333333"), root: box("gold", 1, 1, 7, 4, 0), a: box("sapphire", 8, 6, 7, 4, 0), b: box("amethyst", 8, 11, 7, 4, 0) }, (p) =>
    tl(60, { rail: [{ g: p.rail.g.slice(0, 5) }, null, null, { g: p.rail.g.slice(0, 2) }, { g: p.rail.g.slice(0, 4) }, { g: p.rail.g.slice(0, 7) }, 0, 0, 0], a: [[-3, -2], null, null, null, [-3, 0], [1, 0], 0, 0, 0], b: [null, null, null, null, null, null, [-3, 0], [1, 0], 0], root: [0, 1, -1, 0, 0, 0, 0, 0, 0] })
  ),
  containers: sprite({ a: crate("sapphire", 0, 9), b: crate("leaf", 8, 9), c: crate("ruby", 4, 3), rope: off("coal") }, () => {
    const rope = (h: number): Key => ({ x: 7, y: 0, g: Array(h).fill("22") });
    return tl(70, { rope: [rope(1), rope(2), rope(1), null, null, null, null, null], c: [0, -1, [-1, -2], [1, -2], -1, 1, 0, 0], "a b": [0, 0, 0, 0, 0, 1, 0, 0] });
  }),
  broadcast: sprite({ dot: disc("ruby", 6, 6, 4), near: d("sapphire", 3, 4, ".4......4./4........4/4........4/4........4/4........4/4........4/4........4/.4......4."), far: d("gem", 0, 2, ".4............4./.4............4./4..............4/4..............4/4..............4/4..............4/4..............4/4..............4/4..............4/4..............4/.4............4./.4............4.") }, (p) =>
    tl(70, { dot: [0, squash(p.dot, 1.5, 1.5), 0, 0, squash(p.dot, 1.5, 1.5), 0, 0, 0], near: [null, null, 0, 0, null, 0, 0, 0], far: [null, null, null, 0, 0, null, 0, 0] })
  ),
  blocks: sprite({ a: box("sapphire", 1, 3, 6, 6, 0), b: box("sapphire", 1, 9, 6, 6, 0), c: box("sapphire", 7, 9, 6, 6, 0), e: box("gold", 9, 1, 6, 6, 0) }, () =>
    tl(65, { e: [[1, -1], [1, -1], [-1, 1], [-2, 2], [-2, 2], [-2, 2], [0, 0], [1, -1], 0], "a b": [0, 0, 0, [-1, 0], 0, 0, 0, 0, 0], c: [0, 0, 0, [0, 1], 0, 0, 0, 0, 0] })
  ),
  unplug: sprite({ plug: s("sapphire", 0, 5, "....#...../...###..../..#####.../.#######../.######.../..####..../.###....../##......../#........."), pins: d("steel", 5, 6, "...3/..3./..../.3../3..."), socket: s("amethyst", 7, 0, "........#/......##./.#####.../######.../#######../.#####.../..###..../...#.....") }, () =>
    tl(65, { "plug pins": [[1, -1], [1, -1], [1, -1], [-1, 1], [-2, 2], [-1, 1], 0, 0], socket: [[-1, 1], [-1, 1], [-1, 1], [1, -1], [2, -2], [1, -1], 0, 0] }, { 2: 150 })
  ),
  fork: sprite({ rail: d("steel", 3, 4, "33......33/33......33/.33....33./..333333../....33..../....33..../....33...."), a: disc("sapphire", 1, 0, 6), b: disc("amethyst", 9, 0, 6), c: disc("gold", 5, 10, 6), x: off("gold"), y: off("gold") }, (p) => {
    const ball = (px: number, py: number): Key => ({ x: px, y: py, g: ["66", "44"] });
    return tl(60, { x: [null, ball(7, 9), ball(7, 7), ball(5, 6), ball(3, 4), null, null, null], y: [null, ball(7, 9), ball(7, 7), ball(9, 6), ball(11, 4), null, null, null], c: [1, -1, 0, 0, 0, 0, 0, 0], "a b": [0, 0, 0, 0, 0, -1, 1, 0], a: [0, 0, 0, 0, 0, squash(p.a, 1.35, 1.35), 0, 0], b: [0, 0, 0, 0, 0, squash(p.b, 1.35, 1.35), 0, 0] });
  }),
  cloudoff: sprite({ sky: cloud("gem", 1, 4), bar: slash }, (p) =>
    tl(70, { sky: [squash(p.sky, 1, 1.15, 0.5, 1), 0, squash(p.sky, 1.05, 0.85, 0.5, 1), squash(p.sky, 1.1, 0.6, 0.5, 1), squash(p.sky, 1.1, 0.5, 0.5, 1), squash(p.sky, 1.1, 0.5, 0.5, 1), squash(p.sky, 1.05, 0.8, 0.5, 1), 0] }, { 4: 140 })
  ),
  databasesync: sprite({ c: s("sapphire", 0, 8, "##########/##########/##########/.########."), b: s("sapphire", 0, 5, "##########/##########/##########/.########."), a: s("sapphire", 0, 1, ".########./##########/##########/##########/.########."), lid: d("sapphire", 1, 2, "66666666"), badge: plain(disc("leaf", 7, 7, 9)), mark: d("paper", 9, 9, ".555./5...5/...../5...5/.555.") }, () => {
    const one = ".555./5...5/...../5...5/.555.", two = "55.55/5...5/...../5...5/55.55", three = ".5.5./5...5/5...5/5...5/.5.5.";
    return tl(60, { mark: [two, three, one, two, three, one, two, three, 0], "a lid": [-1, -1, 0, 0, 0, 0, 0, 0, 0], b: [0, 0, [1, 0], [1, 0], 0, 0, 0, 0, 0], c: [0, 0, 0, 0, [1, 0], [1, 0], 0, 0, 0] });
  }),
  radar: sprite({ dish: plain(disc("leaf", 0, 0, 16)), rings: d("leaf", -2, -2, geo(0, (u, v) => { const r = Math.hypot(u, v); return Math.abs(r - 5) < 0.5 || Math.abs(r - 2) < 0.5 ? 2 : false; }, 7.5, 7.5)), hand: d("paper", 7, 1, "55/55/55/55/55/55/55"), a: d("ruby", 11, 10, "44/44"), b: d("gold", 3, 5, "44/44") }, () =>
    tl(60, { hand: [40, 80, 120, 160, 200, 240, 280, 320, 0].map((n) => (n ? ray(n, 6, 5) : 0)), a: [0, 0, { x: 10, y: 9, g: [".44.", "4664", "4664", ".44."] }, 0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0, { x: 2, y: 4, g: [".44.", "4664", "4664", ".44."] }, 0, 0] })
  ),
  cloudsync: sprite({ sky: cloud("gem", 1, 4), mark: d("sapphire", 4, 5, ".111..1/1...1.1/1..1111/......./1111..1/1.1...1/1..111.") }, (p) => {
    const turn = "11.111./1....11/1...111/.....1./111...1/11....1/.111.11";
    return tl(60, { mark: [0, turn, turn, 0, 0, turn, turn, 0, 0], sky: [squash(p.sky, 0.92, 0.92), 0, squash(p.sky, 1.08, 1.1), 0, squash(p.sky, 0.92, 0.92), 0, squash(p.sky, 1.08, 1.1), 0, 0] });
  }),
  serverstack: sprite({ c: box("amethyst", 1, 11, 14, 4, 0), b: box("gem", 1, 6, 14, 4, 0), a: box("sapphire", 1, 1, 14, 4, 0), lc: d("leaf", 3, 13, "5.5"), lb: d("leaf", 3, 8, "5.5"), la: d("leaf", 3, 3, "5.5") }, () =>
    tl(60, { "a la": [0, -1, -3, -3, -3, -2, 1, 0, 0], "b lb": [0, -1, -2, -2, 1, 0, 0, 0, 0], "c lc": [0, -1, 1, 0, 0, 0, 0, 0, 0] })
  ),
  cloudserver: sprite({ pole: d("steel", 7, 8, "33/33/33"), a: off("gold"), sky: s("gem", 2, 0, "...####...../..######..../.#########../############/############/############/.##########."), slab: box("sapphire", 1, 11, 14, 4, 0), lamps: d("leaf", 3, 13, "5.5") }, (p) => {
    const ball = (y: number): Key => ({ x: 7, y, g: ["66", "44"] });
    return tl(55, { a: [ball(9), ball(7), null, null, ball(9), ball(7), null, null, null, null], slab: [1, 0, 0, 1, 0, 0, 0, 0, 0, 0], lamps: [1, 0, 0, 1, 0, 0, 0, 0, 0, 0], sky: [0, 0, squash(p.sky, 1.12, 1.15), 0, 0, 0, squash(p.sky, 1.12, 1.15), -1, 0, 0] });
  }),
  ram: sprite({ slot: off("coal"), pins: d("gold", 2, 11, "4.4.4..4.4.4/4.4.4..4.4.4/3.3.3..3.3.3"), card: box("leaf", 0, 3, 16, 8, 0), a: pane("coal", 2, 5, 3, 4, 1), b: pane("coal", 6, 5, 3, 4, 1), c: pane("coal", 10, 5, 3, 4, 1) }, () => {
    const slot: Key = { x: 0, y: 13, g: ["4444444444444444", "2222222222222222"] };
    return tl(65, { slot: [slot, slot, slot, slot, slot, slot, null, null], "pins card a b c": [-2, -3, -3, 1, 1, 0, 0, 0] });
  }),
  serverdown: sprite({ b: box("coal", 1, 8, 13, 6, 0), lb: d("ruby", 3, 11, "5.5"), a: box("coal", 1, 1, 13, 6, 0), la: d("ruby", 3, 4, "5.5"), badge: plain(disc("ruby", 7, 7, 9)), sign: d("paper", 9, 9, "..5../..5../5.5.5/.555./..5..") }, (p) => {
    const [t1, t2] = rot(p.a, [7, 14], 1, 7), [l1, l2] = rot(p.la, [7, 14], 1, 7);
    return tl(60, { a: [[-1, 0], [1, 0], [-1, 0], t1, t2, t2, t1, t2, 0, 0, 0], la: [[-1, 0], [1, 0], [-1, 0], l1, l2, l2, l1, l2, 0, 0, 0], "b lb": [[-1, 0], [1, 0], [-1, 0], 0, 0, 0, 0, 0, 1, 0, 0], "badge sign": [0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0] });
  }),
};
