import { box, d, disc, s, sprite, squash, tl, wipe, off, pane, geoPart, geo, flat, type Key, type Sprite } from "./kit";

export const making: Record<string, Sprite> = {
  artifact: sprite({ bubble: s("sapphire", 0, 5, "..########../.##########./############/############/############/############/.##########./..#######.../..##......../..#........."), win: box("paper", 5, 0, 11, 9, 0), bar: d("amethyst", 5, 0, "44444444444/33333333333"), text: d("steel", 7, 4, "222222/....../2222..") }, (p) =>
    tl(60, { win: [{ x: 3, y: 7, g: ["5555", "5555", "5555"] }, { x: 3, y: 7, g: ["5555", "5555", "5555"] }, { ...squash(p.win, 0.6, 0.6), x: 4, y: 4 }, squash(p.win, 0.9, 0.9), [1, -1], 0, 0, 0], bar: [{ x: 3, y: 7, g: ["4444"] }, { x: 3, y: 7, g: ["4444"] }, { x: 4, y: 4, g: ["4444444"] }, 0, [1, -1], 0, 0, 0], text: [null, null, null, null, null, wipe(p.text, 4), 0, 0], bubble: [0, 1, 0, 0, 0, 0, 0, 0] })
  ),
  streaming: sprite({ a: d("sapphire", 1, 2, "44444444444444/33333333333333"), b: d("sapphire", 1, 6, "444444444444/333333333333"), c: d("gem", 1, 10, "4444444/3333333"), dot: disc("amethyst", 8, 9, 4) }, (p) => {
    const at = (x: number, y: number): Key => ({ x, y }), line = (part: "a" | "b" | "c", n: number): Key => (n ? wipe(p[part], n) : null);
    return tl(55, { dot: [at(1, 1), at(6, 1), at(11, 1), at(1, 5), at(6, 5), at(10, 5), at(1, 9), at(5, 9), [1, 0], 0], a: [line("a", 1), line("a", 6), 0, 0, 0, 0, 0, 0, 0, 0], b: [null, null, null, line("b", 1), line("b", 6), 0, 0, 0, 0, 0], c: [null, null, null, null, null, null, line("c", 1), line("c", 5), 0, 0] });
  }),
  codegeneration: sprite({ l: s("sapphire", 0, 2, "...##/..##./.##../.##../##.../##.../.##../.##../..##./...##"), r: s("sapphire", 11, 2, "##.../.##../..##./..##./...##/...##/..##./..##./.##../##..."), star: s("gold", 5, 4, "..#../.###./#####/#####/.###./..#.."), x: off("amethyst"), y: off("gem"), z: off("gold") }, (p) => {
    const row = (y: number, n: number): Key => ({ x: 5, y, g: ["5".repeat(n)] });
    return tl(60, { star: [squash(p.star, 0.5, 0.5), null, null, null, null, null, null, squash(p.star, 0.5, 0.5), squash(p.star, 1.3, 1.3), 0], x: [null, row(4, 3), row(4, 5), row(4, 5), row(4, 5), row(4, 5), row(4, 5), null, null, null], y: [null, null, null, row(7, 3), row(7, 6), row(7, 6), row(7, 6), null, null, null], z: [null, null, null, null, null, row(10, 3), row(10, 4), null, null, null], l: [0, [-1, 0], 0, 0, 0, 0, 0, 0, [-1, 0], 0], r: [0, [1, 0], 0, 0, 0, 0, 0, 0, [1, 0], 0] });
  }),
  imagegeneration: sprite({ photo: box("gem", 0, 3, 14, 12, 0), hill: d("leaf", 1, 9, "...33......./..3333..33../.33333333333/333333333333/333333333333"), sun: d("gold", 3, 5, "44/44"), noise: off("steel"), star: s("gold", 9, 0, "...#.../..###../#######/..###../...#...") }, () => {
    const noise = (keep: number): Key => ({ x: 1, y: 4, g: Array.from({ length: 10 }, (_, y) => Array.from({ length: 12 }, (_, x) => { const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1; return r < keep ? String(2 + Math.floor(r * 91) % 4) : "."; }).join("")) });
    return tl(60, { noise: [noise(1), noise(1), noise(0.85), noise(0.65), noise(0.45), noise(0.28), noise(0.12), null, null], star: [0, -1, 0, 0, 0, 0, 0, -1, 0] });
  }),
  speechtotext: sprite({ page: box("paper", 0, 0, 12, 15), a: d("sapphire", 2, 2, "44444444"), b: d("sapphire", 2, 5, "44444"), c: d("sapphire", 2, 8, "444"), stand: d("coal", 7, 8, "4......4/4......4/.4....4./..4444../...33.../...33.../..3333.."), mic: s("ruby", 9, 4, ".##./####/####/####/####/####/.##.") }, () => {
    const loud = (n: number, up: boolean): Key => ({ dy: -1, g: [0, 1, 2].map((y) => Array.from({ length: n }, (_, x) => (y === ((x + (up ? 1 : 0)) % 4 === 0 ? 0 : (x + (up ? 1 : 0)) % 2 ? 1 : 2) ? "4" : ".")).join("")) });
    return tl(60, { a: [loud(3, true), loud(6, false), loud(8, true), 0, 0, 0, 0, 0, 0, 0, 0], b: [null, null, null, null, loud(3, true), loud(5, false), loud(5, true), 0, 0, 0, 0], c: [null, null, null, null, null, null, null, loud(2, false), loud(3, true), 0, 0], mic: [{ shine: 1 }, { shine: 3, dy: -1 }, { shine: 5 }, 0, { shine: 1 }, { shine: 3, dy: -1 }, { shine: 5 }, 0, { shine: 3, dy: -1 }, 0, 0] });
  }),
  texttospeech: sprite({ a: d("sapphire", 0, 4, "555"), b: d("sapphire", 0, 7, "555"), c: d("sapphire", 0, 10, "555"), cone: s("amethyst", 4, 2, "....###/...####/..#####/#######/#######/#######/#######/#######/#######/..#####/...####/....###"), near: d("gold", 12, 6, "4./.4/.4/4."), far: d("gold", 14, 4, "4./.4/.4/.4/.4/.4/.4/4.") }, (p) =>
    tl(60, { a: [[2, 0], null, null, null, null, null, null, [-1, 0], 0, 0], b: [[0, 0], [2, 0], null, null, null, null, null, [-2, 0], [-1, 0], 0], c: [0, 0, [2, 0], null, null, null, null, null, [-2, 0], 0], cone: [0, squash(p.cone, 1, 1.15), 0, squash(p.cone, 1, 1.15), 0, squash(p.cone, 1, 1.15), 0, 0, 0, 0], near: [null, null, 0, null, 0, null, 0, 0, 0, 0], far: [null, null, null, 0, null, 0, null, 0, 0, 0] })
  ),
  aicodereview: sprite({ card: box("coal", 0, 0, 14, 13), a: d("gem", 2, 2, "444.44444"), b: d("gold", 2, 5, "444444"), c: d("pink", 2, 8, "444"), fill: pane("paper", 7, 7, 6, 6, 5, 2), grip: s("gold", 13, 13, "##./###/.##"), rim: geoPart("sapphire", geo(0, (u, v) => { const r = Math.hypot(u, v); return r > 3 && r < 4.9; }, 9.5, 9.5)), tick: d("leaf", 7, 8, "....3/...33/3.33./.33..") }, (p) => {
    const lens: Key[] = [[-3, -4], [-6, -7], [-4, -6], [-4, -4], [-4, -4], [-4, -4], [-2, -2], 0, 0, 0];
    return tl(65, { "rim grip": lens, fill: [null, null, null, null, null, null, null, 0, 0, 0], tick: [null, null, null, null, null, null, null, wipe(p.tick, 2), 0, 0], b: [0, 0, 0, { m: "ruby" }, { m: "ruby", dx: 1 }, { m: "ruby" }, 0, 0, 0, 0] });
  }),
  upscale: sprite({ frame: { m: "steel", x: 0, y: 0, g: Array.from({ length: 16 }, (_, y) => (y === 0 || y === 15 ? ".44444444444444." : "4..............4")), bare: true }, arrow: d("gold", 8, 2, ".55555/....55/...5.5/..5..5/.5...5/5....."), sky: pane("gem", 2, 8, 6, 6, 4), sun: d("gold", 6, 8, "55/55"), hill: d("leaf", 2, 10, "..44../..44../333333/333333") }, () => {
    const big: Key = { x: 2, y: 2, g: flat(12, 12, 4).split("/") }, middle: Key = { x: 2, y: 5, g: flat(9, 9, 4).split("/") };
    const sun = (x: number, y: number, n: number): Key => ({ x, y, g: flat(n, n, 5).split("/") });
    const rough: Key = { x: 2, y: 6, g: ["....4444....", "....4444....", "....4444....", "....4444....", ...Array(4).fill("333333333333")] };
    const fine: Key = { x: 2, y: 7, g: ["....4.......", "...444......", "..44444...4.", ".4444444.444", "444444444444", "333333333333", "333333333333"] };
    const mids: Key = { x: 2, y: 8, g: ["...333...", "...333...", "...333...", ...Array(3).fill("333333333")] };
    return tl(65, { arrow: [[1, -1], null, null, null, null, null, null, null, 0, 0], sky: [0, middle, big, big, big, big, big, middle, 0, 0], sun: [0, sun(8, 5, 3), sun(10, 2, 4), sun(10, 2, 4), sun(10, 3, 3), sun(10, 3, 3), sun(10, 3, 3), sun(8, 5, 3), 0, 0], hill: [0, mids, rough, rough, fine, fine, fine, mids, 0, 0] }, { 5: 260 });
  }),
  removebackground: sprite({ board: box("paper", 0, 0, 16, 16), checks: { m: "steel", x: 1, y: 1, bare: true, g: Array.from({ length: 14 }, (_, y) => Array.from({ length: 14 }, (_, x) => ((x >> 1) + (y >> 1)) % 2 ? "." : "2").join("")) }, sky: off("gem"), hill: off("leaf"), sun: off("gold"), curl: off("paper"), head: disc("amethyst", 5, 2, 6), body: s("amethyst", 3, 9, "..######../.########./##########/##########/##########/##########") }, () => {
    const upto = (n: number, key: "sky" | "hill" | "sun" | "curl"): Key => key === "sky" ? { x: 1, y: 1, g: flat(n, 14, 4).split("/") } : key === "hill" ? { x: 1, y: 9, g: ["..3.......3...", ".333.....333..", ...Array(4).fill("33333333333333")].map((r) => r.slice(0, n)) } : key === "sun" ? { x: 2, y: 2, g: ["55", "55"].map((r) => r.slice(0, Math.max(0, n - 1))) } : { x: 1 + n, y: 0, g: Array(16).fill("54") };
    const run = [14, 14, 11, 8, 5, 2];
    return tl(60, { ...Object.fromEntries((["sky", "hill", "sun"] as const).map((k) => [k, [...run.map((n) => upto(n, k)), null, null, null]])), curl: [null, upto(12, "curl"), upto(11, "curl"), upto(8, "curl"), upto(5, "curl"), upto(2, "curl"), null, null, null], head: [0, 0, 0, 0, 0, 0, -1, 0, 0] });
  }),
  videogeneration: sprite({ strip: box("coal", 0, 3, 16, 13), holes: d("steel", 1, 4, "4.44.44.44.44./............../............../............../............../............../............../............../............../............../4.44.44.44.44."), a: pane("gem", 1, 6, 4, 7, 4), ba: d("paper", 2, 7, "55/55"), b: pane("amethyst", 6, 6, 4, 7, 4), bb: d("paper", 7, 10, "55/55"), c: pane("leaf", 11, 6, 4, 7, 4), bc: d("paper", 12, 7, "55/55"), star: s("gold", 10, 0, "..#../.###./#####/.###./..#..") }, () =>
    tl(60, { star: [[-4, 1], [-9, 7], [-9, 7], [-5, 4], [-4, 7], [-1, 4], [1, 7], [1, 3], 0, 0, 0], "a ba": [null, null, -1, 0, 0, 0, 0, 0, 0, 0, 0], "b bb": [null, null, null, null, null, -1, 0, 0, 0, 0, 0], "c bc": [null, null, null, null, null, null, null, -1, 0, 0, 0] })
  ),
  editwithai: sprite({ a: d("sapphire", 0, 14, "44444/33333"), word: d("amethyst", 7, 14, "555555555/444444444"), cut: off("ruby"), pen: s("gold", 7, 2, "......##./.....####/....####./...####../..####.../.####..../.###...../.#......."), rubber: d("ruby", 13, 2, "55./555/.4."), tip: d("coal", 8, 9, "1"), star: s("gold", 0, 2, "..#../.###./#####/.###./..#..") }, (p) => {
    const cut = (n: number): Key => ({ x: 7, y: 14, g: ["5".repeat(n)] });
    return tl(60, { "pen rubber tip": [[-1, 4], [3, 4], [6, 4], [2, 2], [-1, 4], [1, 3], [3, 4], [6, 3], [2, 0], 0, 0], cut: [cut(2), cut(6), cut(9), null, null, null, null, null, null, null, null], word: [0, 0, 0, null, null, wipe(p.word, 3), wipe(p.word, 6), 0, 0, 0, 0], star: [0, 0, 0, 0, 0, 0, 0, squash(p.star, 1.4, 1.4), 0, 0, 0] });
  }),
  inpaint: sprite({ photo: box("gem", 0, 2, 14, 14), sun: d("gold", 2, 4, "55/55"), hill: d("leaf", 1, 9, "..33......../.3333...33../333333.3333./333333333333/333333333333/333333333333"), hole: d("paper", 2, 9, ".55....55./5555555555/55.555..5."), hair: s("amethyst", 10, 7, "..##/.###/###./#..."), rod: s("coal", 12, 2, "...#/..##/..##/.##./##..") }, (p) =>
    tl(60, { hole: [wipe(p.hole, 8), wipe(p.hole, 5), wipe(p.hole, 2), null, null, null, wipe(p.hole, 3), wipe(p.hole, 7), 0, 0], "hair rod": [[-2, 0], [-5, 1], [-8, 0], [-9, 1], [-9, -1], [-9, 0], [-7, 1], [-3, 0], 0, 0] })
  ),
};
