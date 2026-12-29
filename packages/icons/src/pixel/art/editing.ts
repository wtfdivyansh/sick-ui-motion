import { at, bits, block, box, d, disc, flat, geo, geoPart, geoPose, hoop, mirror, off, plot, q, s, sprite, squash, tl, wipe, x, type Key, type Sprite } from "./kit";
import type { Material, Part, Pose } from "../types";

const line = (m: Material, px: number, y: number, w: number) => s(m, px, y, block(w, 2, 0));
const lineAt = (px: number, y: number, w: number): Key => at(block(w, 2, 0), px, y);
const chevron = "#../##./###/##./#..";
const S = "..#######./.#########/###....##./###......./.#######../..#######./.......###/.##....###/#########./.#######..";
const A = ".....##...../....####..../....####..../...######.../...##..##.../..###..###../..########../.##########./.##......##./###......###";
const link = ".######./##....##/#......#/#......#/##....##/.######.";

export const editing: Record<string, Sprite> = {
  aligncenter: sprite({ mid: d("ruby", 7, 0, Array(16).fill("33").join("/")), a: line("sapphire", 2, 2, 12), b: line("sapphire", 5, 7, 6), c: line("sapphire", 3, 12, 10) }, () =>
    tl(65, { a: [[-1, 0], [-1, 0], [1, 0], 0, 0, 0, 0, 0], b: [[-3, 0], [-4, 0], [-4, 0], [-1, 0], [1, 0], 0, 0, 0], c: [[-1, 0], [-2, 0], [-2, 0], [-2, 0], [0, 0], [1, 0], 0, 0], mid: [null, null, 0, 0, 0, 0, 0, 0] })
  ),
  alignright: sprite({ edge: s("ruby", 14, 1, Array(14).fill("#").join("/")), a: line("sapphire", 2, 2, 10), b: line("sapphire", 6, 7, 6), c: line("sapphire", 4, 12, 8) }, () =>
    tl(60, { a: [[-1, 0], [-1, 0], [-1, 0], 0, [1, 0], 0, 0, 0], b: [[-2, 0], [-4, 0], [-5, 0], [-5, 0], [-2, 0], [1, 0], 0, 0], c: [[-1, 0], [-2, 0], [-3, 0], [-3, 0], [-3, 0], [-1, 0], [1, 0], 0], edge: [0, 0, 0, 0, [1, 0], [1, 0], [1, 0], 0] })
  ),
  justify: sprite({ a: line("sapphire", 2, 2, 12), b: line("sapphire", 2, 7, 12), c: line("sapphire", 2, 12, 12), l: off("ruby"), r: off("ruby") }, () => {
    const pinL = (n: number): Key => at(Array(14).fill("3").join("/"), n, 1);
    return tl(65, { a: [lineAt(2, 2, 9), lineAt(2, 2, 9), lineAt(2, 2, 10), lineAt(2, 2, 11), 0, 0, 0], b: [lineAt(2, 7, 5), lineAt(2, 7, 5), lineAt(2, 7, 7), lineAt(2, 7, 10), lineAt(1, 7, 14), 0, 0], c: [lineAt(2, 12, 7), lineAt(2, 12, 7), lineAt(2, 12, 9), lineAt(2, 12, 11), 0, 0, 0], l: [pinL(0), pinL(0), pinL(0), pinL(0), pinL(0), null, null], r: [pinL(8), pinL(9), pinL(11), pinL(13), pinL(15), null, null] }, { 0: 110 });
  }),
  bullets: sprite({ a: disc("ruby", 1, 1, 4), b: disc("ruby", 1, 6, 4), c: disc("ruby", 1, 11, 4), l1: line("sapphire", 7, 2, 8), l2: line("sapphire", 7, 7, 6), l3: line("sapphire", 7, 12, 7) }, (p) =>
    // one ball drops down the list and leaves a bullet at every stop
    tl(65, { a: [-6, 0, 1, 0, 0, 0, 0, 0, 0, 0], b: [null, null, { dy: -4 }, 0, 1, 0, 0, 0, 0, 0], c: [null, null, null, null, { dy: -4 }, 0, 1, 0, 0, 0], l1: [null, wipe(p.l1, 3), wipe(p.l1, 6), 0, 0, 0, 0, 0, 0, 0], l2: [null, null, null, wipe(p.l2, 3), 0, 0, 0, 0, 0, 0], l3: [null, null, null, null, null, wipe(p.l3, 3), wipe(p.l3, 5), 0, 0, 0] })
  ),
  ordered: sprite({ n1: d("ruby", 2, 1, "33./.3./.3./333"), n2: d("ruby", 2, 6, "333/..3/33./333"), n3: d("ruby", 2, 11, "333/.33/..3/333"), l1: line("sapphire", 7, 2, 8), l2: line("sapphire", 7, 7, 6), l3: line("sapphire", 7, 12, 7) }, (p) => {
    const roll = (part: Part): Key[] => [at("333/..3/33./333", part.x, part.y - 2), at("33./.3./.3./333", part.x, part.y - 1), 0];
    return tl(75, { n1: [...roll(p.n1), 0, 0, 0, 0, 0], n2: [null, null, ...roll(p.n2), 0, 0, 0], n3: [null, null, null, null, ...roll(p.n3), 0], l1: [null, wipe(p.l1, 4), 0, 0, 0, 0, 0, 0], l2: [null, null, null, wipe(p.l2, 4), 0, 0, 0, 0], l3: [null, null, null, null, null, wipe(p.l3, 4), 0, 0] });
  }),
  indent: sprite({ a: line("sapphire", 1, 1, 14), b: line("sapphire", 7, 6, 8), c: line("sapphire", 7, 10, 8), e: line("sapphire", 1, 14, 14), arrow: s("leaf", 1, 6, chevron) }, () =>
    tl(65, { "b c": [lineAt(1, 6, 14), lineAt(1, 6, 14), lineAt(3, 6, 12), lineAt(5, 6, 10), lineAt(8, 6, 7), 0, 0], c: [lineAt(1, 10, 14), lineAt(1, 10, 14), lineAt(3, 10, 12), lineAt(5, 10, 10), lineAt(8, 10, 7), 0, 0], arrow: [null, [-3, 0], [-1, 0], [0, 0], [1, 0], 0, 0] }, { 0: 120 })
  ),
  outdent: sprite({ a: line("sapphire", 1, 1, 14), b: line("sapphire", 7, 6, 8), c: line("sapphire", 7, 10, 8), e: line("sapphire", 1, 14, 14), arrow: s("ruby", 1, 6, mirror(chevron)) }, () =>
    tl(65, { b: [lineAt(8, 6, 7), lineAt(6, 6, 9), lineAt(4, 6, 11), lineAt(1, 6, 14), lineAt(1, 6, 14), 0, 0], c: [lineAt(8, 10, 7), lineAt(6, 10, 9), lineAt(4, 10, 11), lineAt(1, 10, 14), lineAt(1, 10, 14), 0, 0], arrow: [[2, 0], [0, 0], [-2, 0], null, null, [1, 0], 0] }, { 4: 130 })
  ),
  strike: sprite({ letter: s("sapphire", 3, 3, S), line: d("ruby", 1, 7, "44444444444444/33333333333333") }, (p) =>
    tl(60, { line: [null, null, wipe(p.line, 3), wipe(p.line, 7), wipe(p.line, 11), 0, 0, 0, 0], letter: [0, 0, 0, 0, 0, [1, 0], [-1, 0], 0, 0] }, { 1: 100 })
  ),
  textcolor: sprite({ letter: s("sapphire", 2, 1, A), swatch: box("sapphire", 2, 13, 12, 2, 0) }, (p) => {
    const inks: Material[] = ["ruby", "gold", "leaf", "amethyst"];
    const steps = inks.flatMap((m, i): [Key, Key][] => [[{ m, ...(squash(p.swatch, 1.15, 1) as Pose) }, i ? { m: inks[i - 1] } : 0], [{ m }, { m }]]);
    return tl(95, { swatch: [...steps.map((v) => v[0]), 0], letter: [...steps.map((v) => v[1]), 0] });
  }),
  fontsize: sprite({ big: s("sapphire", 5, 2, ".....##..../....####.../....####.../...##..##../...##..##../..########./..########./.##......##/##........##/##........##"), small: s("ruby", 0, 8, "..#../.###./.#.#./#####/#...#") }, (p) =>
    tl(75, { small: [squash(p.small, 1.4, 1.4, 0, 1), squash(p.small, 1.9, 1.9, 0, 1), squash(p.small, 1.9, 1.9, 0, 1), squash(p.small, 1.4, 1.4, 0, 1), 0, 0], big: [squash(p.big, 0.8, 0.8, 1, 1), squash(p.big, 0.5, 0.5, 1, 1), squash(p.big, 0.5, 0.5, 1, 1), squash(p.big, 0.8, 0.8, 1, 1), squash(p.big, 1.1, 1.1, 1, 1), 0] }, { 2: 170 })
  ),
  unlink: sprite({ a: s("sapphire", 1, 8, link), b: s("gem", 7, 2, link), snap: off("gold") }, () =>
    tl(65, { a: [[1, -1], [1, -1], [1, -1], [-1, 1], [-2, 1], [-2, 1], [-1, 0], 0], b: [[-1, 1], [-1, 1], [-1, 1], [1, -1], [2, -1], [2, -1], [1, 0], 0], snap: [0, 0, 0, bits(5, 4, 4, 11, 11, 8, 7), bits(5, 3, 3, 12, 12, 7, 6, 9, 9), bits(4, 2, 2, 13, 13, 5, 5, 10, 10), bits(3, 1, 1, 14, 14), 0], all: [0, [1, 0], [-1, 0], 0, 0, 0, 0, 0] })
  ),
  resize: sprite({ frame: d("steel", 1, 1, plot(14, 14, (c, y) => (c === 0 || y === 0 || c === 13 || y === 13 ? ((c + y) % 3 < 2 ? 3 : ".") : ".")).join("/")), pic: box("sapphire", 1, 1, 8, 8, 0), grip: box("ruby", 8, 8, 3, 3, 0) }, () => {
    const n = [6, 5, 7, 10, 13, 14, 14, 11, 8];
    return tl(65, { pic: n.map((v): Key => at(block(v, v, 0), 1, 1)), grip: n.map((v): Key => [v - 8, v - 8]) }, { 6: 150 });
  }),
  rotate: sprite({ card: geoPart("sapphire", slab(0)), turn: geoPart("ruby", hoop(-40, 60, { r: 6.4, thick: 1.4, head: 2.6 })) }, () =>
    tl(60, { card: [-8, -12, 15, 40, 65, 85, 97, 90].map((n): Key => geoPose(slab(n))), turn: [-10, -15, 20, 50, 80, 110, 60, 0].map((n): Key => geoPose(hoop(-40 + n, 60 + n, { r: 6.4, thick: 1.4, head: 2.6 }))) }, { 7: 140 })
  ),
  flip: sprite({ mid: d("steel", 7, 0, "33/33/../33/33/../33/33/../33/33/../33/33/../33"), l: s("sapphire", 0, 3, ".....#/....##/...###/..####/.#####/######/######/######/######"), r: s("ruby", 10, 3, "#...../##..../###.../####../#####./######/######/######/######") }, (p) =>
    tl(65, { l: [squash(p.l, 0.6, 1, 1), squash(p.l, 0.2, 1, 1), null, null, squash(p.l, 0.2, 1, 1), squash(p.l, 0.6, 1, 1), 0, 0], r: [squash(p.r, 0.6, 1, 0), squash(p.r, 0.2, 1, 0), { m: "sapphire", ...squash(p.r, 0.2, 1, 0) }, { m: "sapphire" }, { m: "sapphire", ...squash(p.r, 0.2, 1, 0) }, squash(p.r, 0.6, 1, 0), 0, 0], mid: [0] }, { 3: 170 })
  ),
  drag: sprite(Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`d${i}`, box("sapphire", 4 + (i % 2) * 5, 1 + Math.floor(i / 2) * 5, 3, 3, 0)])), () => {
    const wave = [0, -1, 1, 0, 0, 0, 0];
    return tl(70, Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => { const r = Math.floor(i / 2); return [`d${i}`, [...x(r, 0 as Key), ...wave.map((v): Key => (v ? { dy: v, m: "gem" } : 0))]]; })));
  }),
  move: sprite({ v: s("sapphire", 5, 0, "..##../.####./######/..##../..##../..##../..##../..##../..##../..##../..##../..##../..##../######/.####./..##.."), h: s("sapphire", 0, 5, "..#..........#../.##..........##./################/################/.##..........##./..#..........#..") }, () => {
    return tl(75, { all: [[2, 0], [3, 0], [1, 0], [-2, 0], [-3, 0], [-1, 0], -2, -3, 0, 2, 3, 0] });
  }),
  wrap: sprite({ a: line("sapphire", 1, 1, 14), b: s("ruby", 4, 5, "##########./###########/.........##/.........##/.........##/..#......##/.##......##/###########/###########/.##......../..#........") }, (p) =>
    tl(60, { a: [wipe(p.a, 4), wipe(p.a, 9), 0, 0, 0, 0, 0, 0, 0], b: [null, null, { g: p.b.g.slice(0, 2).map((r) => r.slice(0, 5)) }, { g: p.b.g.slice(0, 2) }, { g: p.b.g.slice(0, 6).map((r, y) => (y < 2 ? r : ".........".concat(r.slice(9)))) }, { g: p.b.g.map((r, y) => (y < 5 ? r : ".........".concat(r.slice(9)))) }, { g: p.b.g.map((r, y) => (y < 5 ? r : "......".concat(r.slice(6)))) }, [-1, 0], 0] })
  ),
  opacity: sprite({ drop: s("sapphire", 2, 1, ".....##...../.....##...../....####..../...######.../...######.../..########../.##########./############/############/############/############/.##########./..########../....####...."), half: d("paper", 8, 2, "5...../.5..../5.5.../.5.5../5.5.../.5.5../5.5.5./.5.5.5/5.5.5./.5.5../5.5.../.5....") }, (p) => {
    const cover = (n: number): Key => ({ x: 2, y: 1, g: p.drop.g.map((r, y) => [...r].map((ch, c) => (ch !== "." && c >= n && (c + y) % 2 === 0 ? "5" : ".")).join("")) });
    return tl(70, { half: [cover(8), cover(10), null, cover(10), cover(8), cover(4), cover(2), cover(0), cover(3), 0], drop: [0] }, { 2: 130, 7: 130 });
  }),
  paintroller: sprite({ roll: box("ruby", 1, 1, 11, 4, 0), arm: d("steel", 6, 3, ".......33/........3/........3/.33333333/.3......./.3......."), grip: s("clay", 6, 10, "###/###/###/###/###"), paint: off("ruby") }, () => {
    const trail = (from: number, h: number): Key => (h ? at(flat(11, h, 4), 1, from) : null);
    return tl(65, { "roll arm grip": [1, 3, 5, 7, 5, 3, 1, -1, 0, 0], paint: [trail(0, 1), trail(0, 3), trail(0, 5), trail(0, 7), trail(0, 12), trail(0, 12), trail(0, 11), trail(4, 5), null, null] });
  }),
  signature: sprite({ base: d("steel", 1, 14, "33333333333333"), ink: d("sapphire", 1, 8, ".33.........../3..3......3.../3.3..33..3.3../.3..3..3.3..33/3.33.33.3....."), pen: s("gold", 9, 1, "...##/..###/.###./###../#....") }, (p) => {
    const w = (n: number): Key => ({ g: p.ink.g.map((r) => r.slice(0, n)) }), pen = (n: number, y: number): Key => [n - 8, y];
    return tl(65, { ink: [null, w(2), w(4), w(6), w(8), w(10), w(12), 0, 0, 0], pen: [pen(1, 6), pen(2, 3), pen(4, 7), pen(6, 5), pen(8, 7), pen(10, 4), pen(12, 6), pen(14, 5), [3, 1], 0] });
  }),
};

function slab(deg: number) {
  return geo(deg, (u, v) => Math.abs(u) < 4 && Math.abs(v) < 3, 8, 9);
}
