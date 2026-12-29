import { box, d, pane, sprite, tl, squash, s, wipe, off, disc, type Key, type Sprite } from "./kit";

const back = "..3/.3./3../.3./..3", on = "3../.3./..3/.3./3..";
const side = (w: number): Key => ({ x: 2, y: 3, g: Array(9).fill("4".repeat(w)) });

export const layout: Record<string, Sprite> = {
  closepanel: sprite({ body: box("paper", 1, 2, 14, 11), side: pane("sapphire", 2, 3, 5, 9, 4), arrow: d("amethyst", 10, 5, back) }, () =>
    tl(65, { arrow: [[1, 0], [1, 0], [-2, 0], [-4, 0], [-6, 0], [-6, 0], [-3, 0], [1, 0], 0], side: [0, 0, 0, side(3), side(1), side(1), side(3), side(6), 0] }, { 5: 130 })
  ),
  openpanel: sprite({ body: box("paper", 1, 2, 14, 11), side: pane("sapphire", 2, 3, 2, 9, 4), arrow: d("amethyst", 7, 5, on) }, () =>
    tl(65, { arrow: [[-1, 0], [-1, 0], [2, 0], [4, 0], [4, 0], [3, 0], [1, 0], [-1, 0], 0], side: [side(1), side(1), side(4), side(7), side(6), side(6), side(4), side(1), 0] }, { 5: 130 })
  ),
  apps: sprite(Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`k${i}`, pane((["ruby", "gold", "leaf", "gold", "sapphire", "amethyst", "leaf", "amethyst", "gem"] as const)[i], 1 + 5 * (i % 3), 1 + 5 * Math.floor(i / 3), 4, 4, 4)])), () =>
    tl(60, Object.fromEntries(Array.from({ length: 9 }, (_, i) => { const x = 1 - (i % 3), y = 1 - Math.floor(i / 3); return [`k${i}`, [[x, y], [3 * x, 3 * y], [5 * x, 5 * y], [5 * x, 5 * y], [2 * x, 2 * y], [-x, -y], 0, 0].map((k): Key => k as Key)]; })))
  ),
  rightpanel: sprite({ body: box("paper", 1, 2, 14, 11), text: d("steel", 3, 4, "33333/...../33333/...../333.."), side: pane("amethyst", 9, 3, 5, 9, 4) }, () => {
    const w = (n: number): Key => (n ? { x: 14 - n, y: 3, g: Array(9).fill("4".repeat(n)) } : null);
    const long = { g: ["3333333333", "..........", "3333333333", "..........", "333333...."] };
    return tl(65, { side: [w(3), w(1), w(0), w(0), w(3), w(6), w(5), 0], text: [0, long, long, long, 0, [-1, 0], 0, 0] }, { 3: 120 });
  }),
  template: sprite({ a: box("sapphire", 1, 1, 14, 4, 0), b: box("amethyst", 1, 6, 8, 9, 0), c: box("gem", 10, 6, 5, 4, 0), e: box("gold", 10, 11, 5, 4, 0) }, (p) => {
    const hollow = (k: keyof typeof p): Key => ({ m: "steel", g: p[k].g.map((row, y) => [...row].map((_, x) => (y === 0 || y === p[k].g.length - 1 || x === 0 || x === row.length - 1 ? ((x + y) % 2 ? "." : "3") : ".")).join("")) });
    const fill = (k: keyof typeof p, from: number): Key[] => Array.from({ length: 9 }, (_, i): Key => (i < from ? hollow(k) : i === from ? squash(p[k], 0.6, 0.6) : i === from + 1 ? squash(p[k], 1.1, 1.1) : 0));
    return tl(65, { a: fill("a", 2), b: fill("b", 3), c: fill("c", 4), e: fill("e", 5) });
  }),
  topbar: sprite({ body: box("paper", 1, 1, 14, 14), text: d("steel", 3, 8, "3333333333/........../3333333333/........../33333....."), bar: s("sapphire", 1, 1, ".############./##############/##############/##############"), dots: d("paper", 3, 2, "55...5555") }, () =>
    tl(60, { "bar dots": [-1, -4, null, null, -4, -1, 1, 0, 0], text: [-1, -3, -4, -4, -3, 0, 1, 0, 0] }, { 2: 110 })
  ),
  tablerows: sprite({ a: box("sapphire", 1, 1, 14, 4, 0), b: box("gem", 1, 6, 14, 4, 0), c: box("amethyst", 1, 11, 14, 4, 0) }, () =>
    tl(60, { b: [[3, 0], [9, 0], [16, 0], null, [12, 0], [5, 0], [-1, 0], 0, 0], a: [0, 0, 2, 2, 1, -1, 0, 0, 0], c: [0, 0, -2, -2, -1, 1, 0, 0, 0] })
  ),
  collapserows: sprite({ a: s("sapphire", 3, 1, "##......##/###....###/.###..###./..######../...####.../....##...."), b: s("sapphire", 3, 9, "....##..../...####.../..######../.###..###./###....###/##......##"), mid: d("amethyst", 1, 7, "44444444444444/33333333333333") }, () =>
    tl(65, { a: [-1, -2, -2, 0, 1, 0, 0, 0], b: [1, 2, 2, 0, -1, 0, 0, 0], mid: [0, 0, 0, 0, { x: 0, y: 7, g: ["4444444444444444", "3333333333333333"] }, 0, 0, 0] })
  ),
  responsive: sprite({ foot: d("steel", 3, 11, "..33../..33../333333"), wide: box("coal", 0, 1, 13, 10, 0), view: pane("gem", 1, 2, 11, 8, 4), card: pane("gem", 2, 3, 3, 5, 6), phone: box("coal", 9, 5, 7, 10, 0), small: pane("amethyst", 10, 6, 5, 7, 4), chip: pane("amethyst", 11, 7, 3, 2, 6) }, (p) => {
    const w = (n: number): Record<string, Key> => ({ wide: n === 13 ? 0 : { g: s("coal", 0, 0, Array(10).fill("#".repeat(n)).join("/")).g }, view: n === 13 ? 0 : wipe(p.view, n - 2) });
    const all = [12, 9, 7, 6, 9, 13, 14, 13, 13].map((n) => Math.min(n, 13)).map(w);
    return tl(60, { wide: all.map((f) => f.wide), view: all.map((f) => f.view), "phone small chip": [[-1, 0], [-3, 0], [-5, 0], [-6, 0], [-2, 0], [1, 0], 0, 0, 0] });
  }),
  heading: sprite({ bar: s("amethyst", 5, 7, "######/######/######"), a: s("sapphire", 2, 1, "####/####/####/####/####/####/####/####/####/####/####/####/####/####"), b: s("sapphire", 10, 1, "####/####/####/####/####/####/####/####/####/####/####/####/####/####") }, () =>
    tl(60, { a: [-3, -2, 1, 0, 0, 0, 0, 0, 0], b: [null, null, -3, -2, 1, 0, 0, 0, 0], bar: [null, null, null, null, null, -5, 0, 1, 0] })
  ),
  addtolist: sprite({ a: d("sapphire", 1, 2, "44444444444444/33333333333333"), b: d("sapphire", 1, 6, "44444444444444/33333333333333"), c: d("gem", 1, 10, "444444/333333"), sign: s("leaf", 8, 8, "..###../..###../#######/#######/#######/..###../..###..") }, () => {
    const c = (n: number): Key => ({ x: 7 - n, y: 10, g: ["4".repeat(n), "3".repeat(n)] });
    return tl(60, { c: [null, null, c(2), c(4), c(6), [-1, 0], 0, 0], "a b": [0, 1, 0, -1, -1, 0, 0, 0], sign: [1, 1, [1, 0], [1, 0], 0, 0, 0, 0] });
  }),
  textcursor: sprite({ x: off("gem"), a: s("sapphire", 4, 1, "###..###/..####../...##.../...##.../...##.../...##.../...##.../...##.../...##.../...##.../...##.../...##.../..####../###..###") }, () => {
    const letters = (n: number): Key => ({ x: 1, y: 6, g: Array(4).fill(["", "444", "444.444", "444.444.444"][n]) });
    return tl(60, { a: [[-3, 0], [-7, 0], [-7, 0], [-3, 0], [1, 0], [5, 0], [5, 0], [1, 0], [-3, 0], [-7, 0], [-2, 0], 0], x: [null, null, null, letters(1), letters(2), letters(3), letters(3), letters(2), letters(1), null, null, null] });
  }),
  codeblock: sprite({ pane: box("coal", 0, 1, 16, 14), dots: d("ruby", 2, 3, "4"), dotb: d("gold", 4, 3, "4"), dotc: d("leaf", 6, 3, "4"), a: d("amethyst", 2, 6, "55555"), b: d("gem", 4, 8, "44444444"), c: d("gold", 4, 10, "44444"), e: d("amethyst", 2, 12, "555") }, () =>
    tl(65, { b: [[-1, 0], [-2, 0], [-2, 0], [-2, 0], [1, 0], 0, 0, 0, 0], c: [0, [-1, 0], [-2, 0], [-2, 0], [-2, 0], [1, 0], 0, 0, 0] })
  ),
  pip: sprite({ frame: box("coal", 0, 2, 16, 12), view: pane("gem", 1, 3, 14, 10, 4), small: box("amethyst", 8, 8, 6, 4, 0) }, () =>
    tl(60, { small: [[-3, 0], [-6, 0], [-6, 0], [-6, -2], [-6, -4], [-6, -4], [-2, -4], [0, -4], [0, -4], [0, -1], [0, 1], 0] })
  ),
  selection: sprite({ t: d("sapphire", 5, 2, "44..44"), r: d("sapphire", 13, 5, "4/4/././4/4"), b: d("sapphire", 5, 13, "44..44"), l: d("sapphire", 2, 5, "4/4/././4/4"), a: box("amethyst", 1, 1, 3, 3, 0), c: box("amethyst", 12, 1, 3, 3, 0), e: box("amethyst", 12, 12, 3, 3, 0), f: box("amethyst", 1, 12, 3, 3, 0) }, (p) => {
    const n = [4, 8, 8, 8, 5, 2, -1, 0, 0];
    return tl(60, { c: n.map((k): Key => [-k, 0]), e: n.map((k): Key => [-k, -k]), f: n.map((k): Key => [0, -k]), t: n.map((k) => (k > 0 ? wipe(p.t, 6 - k > 0 ? 6 - k : 0) : 0)), b: n.map((k): Key => (k > 0 ? { ...wipe(p.b, 6 - k > 0 ? 6 - k : 0), dy: -k } : 0)), l: n.map((k): Key => (k > 0 ? { g: p.l.g.slice(0, 6 - k > 0 ? 6 - k : 0) } : 0)), r: n.map((k): Key => (k > 0 ? { g: p.r.g.slice(0, 6 - k > 0 ? 6 - k : 0), dx: -k } : 0)) });
  }),
  replace: sprite({ a: box("amethyst", 1, 1, 7, 7), b: box("amethyst", 8, 8, 7, 7), arrow: d("steel", 9, 2, "..3../.33../33333/.33.3/..3.3") }, (p) =>
    tl(60, { b: [[1, 1], [-1, -4], [-4, -8], [-7, -7], [-7, -7], squash(p.b, 0.4, 0.4), squash(p.b, 1.15, 1.15), 0, 0], a: [0, 0, [-1, -1], squash(p.a, 0.5, 0.5, 0, 0), null, 0, 0, 0, 0], arrow: [0, [1, -1], 0, 0, 0, 0, 0, 0, 0] })
  ),
  frame: sprite({ a: s("sapphire", 3, 0, Array(16).fill("##").join("/")), b: s("sapphire", 11, 0, Array(16).fill("##").join("/")), c: s("amethyst", 0, 3, "################/################"), e: s("amethyst", 0, 11, "################/################") }, () =>
    tl(60, { a: [[1, 0], [3, 0], [3, 0], [1, 0], [-1, 0], 0, 0, 0], b: [[-1, 0], [-3, 0], [-3, 0], [-1, 0], [1, 0], 0, 0, 0], c: [0, 1, 3, 3, 1, -1, 0, 0], e: [0, -1, -3, -3, -1, 1, 0, 0] })
  ),
  carousel: sprite({ l: box("gem", 0, 4, 5, 8, 0), r: box("gem", 11, 4, 5, 8, 0), mid: box("sapphire", 3, 1, 10, 14, 0), sun: d("gold", 5, 4, "44/44"), hill: d("gem", 4, 9, "..5...../.555..5./55555555/55555555") }, () => {
    const big = (m: "gem" | "sapphire", px: number): Key => ({ x: px, y: 1, g: box(m, 0, 0, 10, 14, 0).g }), small = (px: number): Key => ({ x: px, y: 4, g: box("sapphire", 0, 0, 5, 8, 0).g });
    return tl(60, { mid: [[-2, 0], small(0), small(0), small(5), small(11), small(11), [2, 0], [-1, 0], 0, 0], "sun hill": [[-2, 0], null, null, null, null, null, [2, 0], [-1, 0], 0, 0], r: [[-2, 0], big("gem", 5), big("gem", 3), big("gem", 1), [-11, 0], [-11, 0], 0, 0, 0, 0], l: [0, [5, 0], [11, 0], [6, 0], big("gem", 3), big("gem", 3), 0, 0, 0, 0] });
  }),
  borders: sprite({ cross: d("gem", 4, 4, "...44.../...44.../...44.../44444444/44444444/...44.../...44.../...44..."), t: s("sapphire", 1, 1, "##############/##############"), r: s("sapphire", 13, 1, Array(14).fill("##").join("/")), b: s("sapphire", 1, 13, "##############/##############"), l: s("sapphire", 1, 1, Array(14).fill("##").join("/")) }, () =>
    tl(60, { t: [-1, -2, 1, 0, 0, 0, 0, 0, 0], r: [0, 0, [1, 0], [2, 0], [-1, 0], 0, 0, 0, 0], b: [0, 0, 0, 0, 1, 2, -1, 0, 0], l: [0, 0, 0, 0, 0, 0, [-1, 0], [-2, 0], [1, 0], 0] })
  ),
  bottompanel: sprite({ frame: box("coal", 0, 1, 16, 14), view: pane("paper", 1, 2, 14, 12, 4), text: d("steel", 3, 4, "222222/....../222..."), low: pane("amethyst", 1, 9, 14, 5, 4) }, () => {
    const low = (n: number): Key => (n ? { y: 14 - n, g: ["5".repeat(14), ...Array(n - 1).fill("4".repeat(14))] } : null);
    return tl(55, { low: [low(3), low(1), low(0), low(2), low(6), low(7), low(4), low(5), 0], text: [0, 0, 0, 0, -1, -1, 0, 0, 0] });
  }),
  blend: sprite({ a: disc("sapphire", 0, 3, 10), b: disc("pink", 6, 3, 10), lens: d("amethyst", 6, 5, ".44./4444/4444/4444/4444/.44.") }, () => {
    const lens = (px: number, w: number): Key => ({ x: px, y: 4, g: [".".concat("4".repeat(w - 2), "."), ...Array(6).fill("4".repeat(w)), ".".concat("4".repeat(w - 2), ".")] });
    return tl(60, { a: [[-1, 0], [1, 0], [2, 0], [3, 0], [3, 0], [1, 0], [-1, 0], 0, 0], b: [[1, 0], [-1, 0], [-2, 0], [-3, 0], [-3, 0], [-1, 0], [1, 0], 0, 0], lens: [{ x: 7, y: 6, g: ["44", "44", "44", "44"] }, lens(5, 6), lens(4, 8), lens(3, 10), lens(3, 10), lens(5, 6), { x: 7, y: 6, g: ["44", "44", "44", "44"] }, 0, 0] });
  }),
};
