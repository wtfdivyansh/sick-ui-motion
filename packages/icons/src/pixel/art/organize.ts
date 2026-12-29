import { at, bits, block, box, d, disc, flat, geoPart, geoPose, hoop, light, off, pane, plot, q, s, sprite, squash, tl, wipe, type Key, type Sprite } from "./kit";
import type { Material, Part, Pose } from "../types";

const tile = (m: Material, px: number, y: number, w: number, h: number, tone = 5) => pane(m, px, y, w, h, tone);
const solid = (w: number, h: number, px: number, y: number, m?: Material): Pose => at(block(w, h, 0), px, y, m);
const bust = (m: Material, px: number, y: number): Record<string, Part> => ({ head: disc("copper", px + 1, y, 4), body: s(m, px, y + 5, ".####./######/######") });

export const organize: Record<string, Sprite> = {
  views: sprite({ back: box("amethyst", 5, 1, 10, 9, 0), front: box("sapphire", 1, 5, 11, 10, 0), bar: d("paper", 2, 6, "555555555"), a: tile("gem", 2, 9, 4, 4, 4), b: tile("gem", 7, 9, 4, 4, 4) }, () => {
    const list: Key = at("444444444/........./444444444/........./444444444", 2, 9);
    return tl(75, { front: [[1, 0], [-1, 1], [-2, 2], [-1, 1], 0, 0, 0, 0, 0], "bar a b": [[1, 0], null, null, null, 0, 0, 0, 0, 0], back: [0, [1, -1], [2, -1], [1, -1], 0, 0, 0, 0], a: [[1, 0], null, null, null, list, list, list, 0, 0], b: [[1, 0], null, null, null, null, null, null, 0, 0] }, { 5: 160 });
  }),
  workspace: sprite({ frame: box("sapphire", 1, 1, 14, 14, 1), a: tile("gold", 3, 3, 5, 6), b: tile("pink", 9, 3, 4, 3), c: tile("gem", 9, 7, 4, 6, 4), e: tile("leaf", 3, 10, 5, 3) }, () =>
    tl(70, { a: [null, solid(1, 6, 3, 3), solid(3, 6, 3, 3), 0, 0, 0, 0, 0, 0], b: [null, null, solid(4, 1, 9, 3), solid(4, 3, 9, 3), 0, 0, 0, 0], c: [null, null, null, null, solid(4, 2, 9, 11), solid(4, 4, 9, 9), 0, 0, 0], e: [null, null, null, null, null, solid(2, 3, 3, 10), 0, 0, 0], frame: [0, 0, 0, 0, 0, 0, 0, { shine: 9 }, { shine: 16 }] })
  ),
  sources: sprite({ a: box("ruby", 1, 1, 4, 5, 0), b: box("gold", 6, 1, 4, 5, 0), c: box("leaf", 11, 1, 4, 5, 0), wires: d("steel", 2, 7, "33...33...33/33...33...33/.3333333333."), out: disc("sapphire", 5, 10, 6), r1: off("ruby"), r2: off("gold"), r3: off("leaf") }, (p) => {
    const g = (px: number, y: number): Key => at("66/55", px, y), big = squash(p.out, 1.2, 1.2);
    return tl(70, { a: [1, 0], b: [0, 0, 1, 0], c: [0, 0, 0, 0, 1, 0], r1: [g(2, 6), g(2, 8), g(5, 9), null], r2: [null, null, g(7, 6), g(7, 8), g(7, 9), null], r3: [null, null, null, null, g(12, 6), g(12, 8), g(9, 9), null], out: [0, 0, 0, big, 0, big, 0, big, 0] });
  }),
  table: sprite({ body: box("paper", 1, 2, 14, 12, 0), head: s("sapphire", 1, 2, "##############/##############"), grid: d("steel", 1, 5, "....3....3..../....3....3..../33333333333333/....3....3..../....3....3..../33333333333333/....3....3..../....3....3...."), pick: off("gold") }, () => {
    const cell = (c: number, r: number): Key => at("4444/4444", [1, 6, 11][c], 5 + r * 3);
    return tl(80, { pick: [cell(0, 0), cell(1, 0), cell(2, 0), cell(2, 1), cell(1, 1), cell(1, 2), at("44444444444444/44444444444444", 1, 11), null] });
  }),
  columns: sprite({ a: box("sapphire", 1, 2, 3, 12, 0), b: box("gem", 6, 2, 4, 12, 0), c: box("sapphire", 12, 2, 3, 12, 0) }, (p) =>
    tl(65, { a: [squash(p.a, 1, 0.3, 0.5, 0), squash(p.a, 1, 0.7, 0.5, 0), 0, 0, solid(2, 12, 1, 2), solid(2, 12, 1, 2), 0, 0], b: [null, squash(p.b, 1, 0.3, 0.5, 0), squash(p.b, 1, 0.7, 0.5, 0), 0, solid(6, 12, 5, 2), solid(6, 12, 5, 2), 0, 0], c: [null, null, squash(p.c, 1, 0.3, 0.5, 0), squash(p.c, 1, 0.7, 0.5, 0), solid(2, 12, 13, 2), solid(2, 12, 13, 2), 0, 0] }, { 5: 150 })
  ),
  group: sprite({ a: box("ruby", 3, 3, 4, 4, 0), b: box("gold", 9, 3, 4, 4, 0), c: box("leaf", 3, 9, 4, 4, 0), e: box("sapphire", 9, 9, 4, 4, 0), dash: d("steel", 0, 0, "333..333.333..33/3..............3/3..............3/................/................/3..............3/3..............3/3..............3/................/................/3..............3/3..............3/3..............3/................/3..............3/333..333.333..33") }, () => {
    const go = [2, 3, 2, 0, -1, -1, 0, 0], m = (i: number, j: number): Key[] => go.map((n) => [n * i, n * j]);
    const t = "3".repeat(16), full = (o: number): Key => ({ g: Array.from({ length: 16 }, (_, y) => [...t].map((_, c) => ((y === 0 || y === 15 || c === 0 || c === 15) && (c + y + o) % 4 < 3 ? "3" : ".")).join("")) });
    return tl(75, { a: m(-1, -1), b: m(1, -1), c: m(-1, 1), e: m(1, 1), dash: [null, null, null, full(0), full(1), full(2), full(3), 0] }, { 1: 130 });
  }),
  priority: sprite({ a: box("leaf", 1, 10, 3, 4, 0), b: box("gold", 6, 6, 3, 8, 0), c: box("ruby", 11, 2, 3, 12, 0) }, (p) => {
    const g = (part: Part, n: number): Pose => squash(part, 1, n, 0.5, 1), dim: Pose = { m: "steel" };
    return tl(80, { a: [{ ...g(p.a, 1.3) }, 0, 0, 0, 0, 0], b: [dim, { ...g(p.b, 1.15) }, 0, 0, 0, 0], c: [dim, dim, { ...g(p.c, 1.1) }, { dy: 0, g: light(block(3, 12, 0).replace(/#/g, "6")) }, 0, { g: light(block(3, 12, 0).replace(/#/g, "6")) }, 0] });
  }),
  status: sprite({ ring: geoPart("steel", hoop(0, 360, { r: 5.7, thick: 2, head: 0 })), fill: { ...off("leaf"), bare: true }, core: disc("leaf", 5, 5, 6) }, (p) => {
    const f = (n: number): Key => geoPose(hoop(0, n, { r: 5.7, thick: 2, head: 0 }));
    return tl(70, { core: [{ m: "ruby" }, { m: "ruby" }, { m: "ruby" }, { m: "gold" }, { m: "gold" }, { m: "gold" }, squash(p.core, 1.3, 1.3), 0, 0], fill: [{ ...(f(40) as Pose), m: "ruby" }, { ...(f(90) as Pose), m: "ruby" }, { ...(f(130) as Pose), m: "ruby" }, { ...(f(180) as Pose), m: "gold" }, { ...(f(225) as Pose), m: "gold" }, { ...(f(280) as Pose), m: "gold" }, f(359), f(359), null] }, { 7: 220 });
  }),
  assign: sprite({ ...bust("sapphire", 9, 4), card: box("gold", 1, 2, 5, 6, 0), lines: d("clay", 2, 4, "333/.../33") }, () =>
    tl(70, { "card lines": [[-1, 0], [1, 0], [3, 2], [5, 5], [8, 8], [9, 7], [9, 7], [9, 7], [4, 4], [0, 0]], "head": [0, 0, 0, 0, [1, 0], 1, 0, 0, 0, 0] }, { 6: 200 })
  ),
  queue: sprite({ a: { ...box("sapphire", 1, 2, 14, 3, 0), clip: true }, b: box("sapphire", 1, 7, 14, 3, 0), c: box("sapphire", 1, 12, 14, 3, 0), n: { ...off("sapphire"), clip: true, bare: false }, da: { ...d("gold", 2, 3, "44"), clip: true }, db: d("pink", 2, 8, "44"), dc: d("leaf", 2, 13, "44") }, () => {
    const come = (dx: number): Key => at(block(14, 3, 0), dx, 12);
    return tl(65, { "a da": [[-1, 0], [3, 0], [9, 0], [18, 0], null, null, null, null, 0], a: [[-1, 0], [3, 0], [9, 0], [18, 0], null, null, null, 0, 0], "b db": [0, 0, 0, 0, -2, -5, -5, -5, 0], "c dc": [0, 0, 0, 0, 0, -2, -5, -5, 0], n: [null, null, null, null, null, null, come(-8), come(1), null] });
  }),
  log: sprite({ rail: d("steel", 3, 1, Array(14).fill("33").join("/")), a: disc("ruby", 2, 1, 4), b: disc("gold", 2, 6, 4), c: disc("leaf", 2, 11, 4), l1: s("steel", 8, 2, "######/######"), l2: s("steel", 8, 7, "####/####"), l3: s("steel", 8, 12, "#####/#####") }, (p) => {
    const pop = (part: Part) => squash(part, 1.5, 1.5);
    return tl(75, { a: [pop(p.a), 0, 0, 0, 0, 0, 0, 0], l1: [null, wipe(p.l1, 3), 0, 0, 0, 0, 0, 0], b: [null, null, pop(p.b), 0, 0, 0, 0, 0], l2: [null, null, null, wipe(p.l2, 2), 0, 0, 0, 0], c: [null, null, null, null, pop(p.c), 0, 0, 0], l3: [null, null, null, null, null, wipe(p.l3, 3), 0, 0], rail: [{ g: Array(3).fill("33") }, { g: Array(5).fill("33") }, { g: Array(7).fill("33") }, { g: Array(9).fill("33") }, { g: Array(12).fill("33") }, 0, 0, 0] });
  }),
  checkpoint: sprite({ base: s("steel", 2, 13, "########/########"), pole: s("clay", 4, 1, Array(12).fill("##").join("/")), cloth: s("leaf", 7, 2, "########/########/########/########/########/########"), checks: d("paper", 7, 2, "55..55../55..55../..55..55/..55..55/55..55../55..55..") }, () => {
    const f = (n: number): Pose => ({ g: light(plot(8, 7, (c, y) => { const up = Math.round(Math.sin(c * 0.9 + n) * 0.8); return y - up >= 0 && y - up < 6 ? "#" : "."; }).join("/")) });
    const k = (n: number): Pose => ({ g: light(plot(8, 7, (c, y) => { const up = Math.round(Math.sin(c * 0.9 + n) * 0.8), r = y - up; return r >= 0 && r < 6 && (Math.floor(c / 2) + Math.floor(r / 2)) % 2 === 0 ? 5 : "."; }).join("/")) });
    return tl(75, { cloth: [9, 6, 3, 0, f(0), f(1.5), f(3), f(4.5), f(6), 0], checks: [9, 6, 3, 0, k(0), k(1.5), k(3), k(4.5), k(6), 0], base: [0] });
  }),
  restore: sprite({ arc: geoPart("amethyst", hoop(170, -75, { r: 5.6, thick: 2, head: 3 })), mid: d("gold", 7, 5, "44../44../44../4444/4444") }, () => {
    const hand = ["##../##../##../####/####", "....../..####/..####/..##../..##..", "####/####/..##/..##/..##", "..##/..##/####/####"];
    return tl(65, { arc: [-10, -18, 30, 90, 160, 230, 300, 345, 366, 360].map((n): Key => geoPose(hoop(170 - n, -75 - n, { r: 5.6, thick: 2, head: 3 }))), mid: [0, 0, 0, at(hand[3], 5, 5), at(hand[3], 5, 5), at(hand[2], 5, 7), at(hand[2], 5, 7), at("####/####/##../##..", 7, 7), 0, 0] });
  }),
  diff: sprite({ page: box("paper", 1, 1, 14, 14, 0), a: tile("ruby", 1, 4, 14, 3, 5), b: tile("leaf", 1, 9, 14, 3, 5), m: d("ruby", 3, 5, "222"), p: d("leaf", 3, 9, ".2./222/.2."), la: d("ruby", 7, 5, "222222"), lb: d("leaf", 7, 10, "22222") }, (p) =>
    tl(70, { a: [0, wipe(p.a, -10), wipe(p.a, -5), null, null, null, null, 0, 0], "m la": [0, 0, null, null, null, null, null, 0, 0], b: [null, null, null, wipe(p.b, 4), wipe(p.b, 9), 0, 0, 0, 0], "p lb": [null, null, null, null, 0, 0, 0, 0, 0], lb: [null, null, null, null, q("2"), q("222"), 0, 0, 0] })
  ),
  sidebar: sprite({ body: box("paper", 1, 2, 14, 12, 1), side: pane("sapphire", 2, 3, 4, 10, 4), items: d("paper", 3, 5, "55/../55/../55"), txt: d("steel", 8, 5, "33333/...../333/...../33333") }, () => {
    const w = (n: number): Key => (n ? at(flat(n, 10, 4), 2, 3) : null);
    return tl(65, { side: [w(3), w(1), w(0), w(0), w(0), w(2), w(4), w(5), 0], items: [null, null, null, null, null, null, 0, 0, 0], txt: [[-1, 0], [-2, 0], { ...at("33333333/......../33333/......../3333333", 4, 5) }, { ...at("33333333/......../33333/......../3333333", 4, 5) }, { ...at("33333333/......../33333/......../3333333", 4, 5) }, [-1, 0], 0, 0, 0] }, { 3: 170 });
  }),
  chevron: sprite({ a: { ...s("sapphire", 5, 2, "##...../###..../.###.../..###../...###./....###/...###./..###../.###.../###..../##....."), clip: true } }, () =>
    tl(60, { a: [[-1, 0], [-2, 0], [2, 0], [6, 0], [11, 0], [-11, 0], [-6, 0], [-2, 0], [1, 0], 0] })
  ),
  export: sprite({ tray: s("sapphire", 2, 9, "###......###/###......###/############/############/############"), arrow: s("leaf", 4, 0, "...##.../..####../.######./########/...##.../...##.../...##.../...##.../...##...") }, () =>
    tl(60, { arrow: [2, 3, 3, -1, -6, -12, null, 6, 2, -1, 0], tray: [0, 1, 1, 0, 0, 0, 0, 0, 0] })
  ),
  import: sprite({ tray: s("sapphire", 2, 9, "###......###/###......###/############/############/############"), arrow: s("amethyst", 4, 1, "...##.../...##.../...##.../...##.../...##.../########/.######./..####../...##...") }, () =>
    tl(60, { arrow: [-2, -4, -7, -10, -5, 0, 2, 2, 1, 0], tray: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0] }, { 3: 90 })
  ),
  activity: sprite({ body: box("coal", 1, 2, 14, 12, 1), line: d("leaf", 2, 4, "....4......./....44....../...4.4....../...4.4...4../4444..4.4.44/......4.4.../......44..../.......4....") }, (p) => {
    const beat = (n: number): Key => ({ g: p.line.g.map((r) => [...r].map((ch, c) => (ch === "." || (c > n && c < n + 4) ? "." : c === n || c === n - 1 ? "6" : "4")).join("")) });
    return tl(55, { line: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(beat) });
  }),
  billing: sprite({ page: s("paper", 2, 1, "##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/#.##.##.##"), l: d("steel", 4, 3, "333333/....../3333"), coin: disc("gold", 7, 7, 8), sign: d("copper", 9, 8, ".22./2.../.22./...2/222.") }, (p) =>
    tl(65, { coin: [squash(p.coin, 0.6), squash(p.coin, 0.2), squash(p.coin, 0.6), 0, squash(p.coin, 0.6), squash(p.coin, 0.2), squash(p.coin, 0.6), 0, { shine: 4 }, { shine: 9 }], sign: [null, null, null, 0, null, null, null, 0, 0, 0], l: [0] })
  ),
  dashboard: sprite({ body: s("sapphire", 1, 3, "....######..../..##########../.############./.############./##############/##############/##############/##############/##############/##############"), dial: d("coal", 3, 5, "...1111.../.11111111./1111111111/1111111111/1111111111/1111111111"), marks: d("leaf", 3, 9, "5"), m2: d("gold", 5, 6, "5"), m3: d("gold", 10, 6, "5"), m4: d("ruby", 12, 9, "5"), hand: { ...off("ruby"), ...hand(-35) } }, () =>
    tl(65, { hand: [-60, -70, -40, 0, 35, 60, 68, 58, 66, 30, -10].map((n) => hand(n)), m4: [0, 0, 0, 0, 0, { g: ["6"] }, 0, { g: ["6"] }, { g: ["6"] }, 0, 0], all: [0, 0, 0, 0, 0, [1, 0], [-1, 0], [1, 0], 0, 0] })
  ),
  retry: sprite({ loop: geoPart("sapphire", hoop(60, 325, { r: 5.6, thick: 2, head: 3 })), mark: d("ruby", 6, 6, "4..4/.44./.44./4..4") }, () =>
    tl(60, { loop: [-12, -20, 20, 80, 150, 220, 290, 345, 366, 360].map((n): Key => geoPose(hoop(60 + n, 325 + n, { r: 5.6, thick: 2, head: 3 }))), mark: [[1, 0], [-1, 0], null, null, null, null, null, at("....4/4..4./.44..", 6, 6, "leaf"), at("....4/4..4./.44..", 6, 6, "leaf"), at("....4/4..4./.44..", 6, 6, "leaf")] }, { 9: 260 })
  ),
  split: sprite({ a: box("gem", 1, 2, 6, 12, 0), b: box("sapphire", 9, 2, 6, 12, 0), cut: off("gold") }, () =>
    tl(65, { a: [solid(7, 12, 1, 2), solid(7, 12, 1, 2), solid(7, 12, 1, 2), [-1, 0], [-1, 0], 0, [0, 0], 0], b: [solid(7, 12, 8, 2, "gem"), solid(7, 12, 8, 2, "gem"), solid(7, 12, 8, 2, "gem"), [1, 0], [1, 0], 0, 0, 0], cut: [at("66/66/66", 7, 0), at("66/66/66/66/66/66/66/66", 7, 0), at(Array(16).fill("66").join("/"), 7, 0), null] })
  ),
  timeline: sprite({ head: d("ruby", 4, 1, "444/.4./.4./.4./.4./.4./.4./.4./.4./.4./.4./.4./.4./.4."), a: box("sapphire", 1, 3, 8, 2, 0), b: box("leaf", 5, 7, 9, 2, 0), c: box("gold", 2, 11, 6, 2, 0) }, (p) => {
    const dx = [-4, -3, -1, 1, 3, 5, 7, 8], hot = (from: number, to: number, part: Part): Key[] => dx.map((n) => (n + 5 >= from && n + 5 < to ? { g: part.g.map((r) => r.replace(/./g, "5")) } : 0));
    return tl(70, { head: dx.map((n): Key => [n, 0]), a: hot(1, 9, p.a), b: hot(5, 14, p.b), c: hot(2, 8, p.c) });
  }),
  milestone: sprite({ ground: s("steel", 1, 13, "##############/##############"), gem: s("gold", 4, 2, "...##.../..####../.######./########/########/.######./..####../...##..."), shine: off("gold") }, (p) =>
    tl(65, { gem: [squash(p.gem, 0.7), squash(p.gem, 0.25), { ...squash(p.gem, 0.7), dy: -1 }, -2, { ...squash(p.gem, 0.7), dy: -2 }, { ...squash(p.gem, 0.25), dy: -1 }, squash(p.gem, 0.7), 1, 0, { shine: 6 }, { shine: 9 }], shine: [0, 0, 0, bits(5, 2, 1, 13, 1, 2, 8, 13, 8), bits(4, 1, 0, 14, 0, 1, 9, 14, 9), bits(3, 0, -1, 15, -1), 0] })
  ),
};

function hand(deg: number): Pose {
  const a = ((deg - 90) * Math.PI) / 180, cells = new Set<string>();
  for (let r = 0; r <= 4; r += 0.25) cells.add(`${Math.round(7.5 + r * Math.cos(a))},${Math.round(10 + r * Math.sin(a))}`);
  return { x: 0, y: 0, bare: true, g: plot(16, 16, (c, y) => (cells.has(`${c},${y}`) || (y > 9 && y < 12 && c > 6 && c < 9) ? 4 : ".")) };
}
