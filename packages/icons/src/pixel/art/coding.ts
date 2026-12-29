import { d, disc, geo, geoPart, geoPose, off, pane, s, sprite, tl, box, squash, type Key, type Sprite } from "./kit";

/** A cog with this many teeth. */
export const cog = (deg: number, teeth: number, r: number, cx: number, cy: number) =>
  geo(deg, (u, v) => { const far = Math.hypot(u, v), a = (((Math.atan2(u, v) * 180) / Math.PI + 360) * teeth) / 360 % 1; return far > 1.3 && (far < r - 1.4 || (far < r && (a < 0.27 || a > 0.73))); }, cx, cy);
const hook = (deg: number, long = 9.2) => geo(deg, (u, v) => {
  const arc = Math.abs(Math.hypot(u, v + 4.6) - 2.8) < 0.9 && !(u > 0 && v > -4);
  const along = u * -0.48 + (v + 2.4) * 0.88, off = u * 0.88 + (v + 2.4) * 0.48;
  return arc || (along > 0 && along < long - 2 && Math.abs(off + 1.4) < 0.85);
}, 7.5, 9);

/** One stroke of an asterisk. */
const arm = (deg: number) => geo(deg, (u, v) => Math.abs(u) < 1.3 && Math.abs(v) < 7, 7.5, 7.5);

/** The path of an electron. */
const orbit = (deg: number) => geo(deg, (u, v) => (Math.abs(Math.hypot(u / 7.2, v / 2.7) - 1) < 0.17 ? 3 : false), 7.5, 7.5);

export const coding: Record<string, Sprite> = {
  commit: sprite({ rail: d("steel", 0, 7, "3333333333333333/2222222222222222"), a: disc("sapphire", 4, 4, 8), hole: pane("paper", 6, 6, 4, 4, 5, 1), next: off("sapphire"), core: off("paper") }, () => {
    const next = (x: number): Key => ({ x, y: 4, g: disc("sapphire", 0, 0, 8).g });
    const core = (x: number): Key => ({ x: x + 2, y: 6, g: [".55.", "5555", "5555", ".55."] });
    return tl(60, { "a hole": [[1, 0], [-2, 0], [-6, 0], [-11, 0], null, null, null, null, 0], next: [null, null, next(14), next(9), next(4), next(3), next(4), next(4), null], core: [null, null, core(14), core(9), core(4), core(3), core(4), core(4), null] });
  }),
  webhook: sprite({ a: geoPart("sapphire", hook(0)), b: geoPart("amethyst", hook(120)), c: geoPart("pink", hook(240)) }, () => {
    const out = (from: number, x: number, y: number): Key[] => Array.from({ length: 9 }, (_, i): Key => (i === from || i === from + 1 ? [x, y] : 0));
    return tl(65, { a: out(0, 0, -1), b: out(2, 1, 1), c: out(4, -1, 1) });
  }),
  settingsgears: sprite({ a: geoPart("sapphire", cog(0, 8, 5.6, 5.4, 5.4)), b: geoPart("amethyst", cog(20, 6, 4, 11.6, 11.6)) }, () =>
    tl(60, { a: Array.from({ length: 12 }, (_, i): Key => geoPose(cog(7.5 * (i + 1), 8, 5.6, 5.4, 5.4))), b: Array.from({ length: 12 }, (_, i): Key => geoPose(cog(20 - 10 * (i + 1), 6, 4, 11.6, 11.6))) })
  ),
  pullrequest: sprite({ left: d("steel", 3, 5, "33/33/33/33/33/33/33"), right: d("steel", 8, 3, "3333.../33333../...333./....33./....33./....33./....33./....33./....33."), head: s("leaf", 6, 1, "..#/.##/###/###/.##/..#"), a: disc("sapphire", 1, 1, 5), b: disc("sapphire", 1, 11, 5), c: disc("leaf", 10, 11, 5) }, (p) => {
    const run = (n: number): Key => ({ g: p.right.g.map((row, y) => (y >= n ? row : ".......")) });
    return tl(60, { right: [run(9), run(6), run(3), 0, 0, 0, 0, 0], head: [{ x: 11, y: 9, g: ["..44..", ".4444."] }, { x: 11, y: 6, g: ["..44..", ".4444."] }, { x: 11, y: 3, g: ["..44..", ".4444."] }, [2, 0], [-1, 0], 0, 0, 0], a: [0, 0, 0, 0, [-1, 0], [-1, 0], 0, 0], c: [1, -1, 0, 0, 0, 0, 0, 0] });
  }),
  comparebranches: sprite({ up: d("steel", 8, 3, "3333.../33333../...333./....33./....33./....33./....33./....33."), down: d("steel", 1, 5, ".33..../.33..../.33..../.33..../.33..../.333.../..33333/...3333"), heada: s("amethyst", 6, 1, "..#/.##/###/###/.##/..#"), headb: s("sapphire", 7, 9, "#../##./###/###/##./#.."), a: disc("sapphire", 0, 1, 5), b: disc("amethyst", 11, 10, 5), x: off("amethyst"), y: off("sapphire") }, () => {
    const ball = (px: number, py: number): Key => ({ x: px, y: py, g: ["66", "44"] });
    return tl(60, { x: [null, ball(12, 8), ball(12, 5), ball(9, 3), null, null, null, null], y: [null, ball(2, 6), ball(2, 9), ball(5, 11), null, null, null, null], a: [1, 0, 0, 0, 0, [-1, 0], 0, 0], heada: [0, 0, 0, 0, [-1, 0], [-1, 0], 0, 0], b: [-1, 0, 0, 0, 0, [1, 0], 0, 0], headb: [0, 0, 0, 0, [1, 0], [1, 0], 0, 0] });
  }),
  repository: sprite({ mark: s("ruby", 4, 10, "###/###/###/###/#.#"), book: box("amethyst", 2, 1, 12, 12), pages: d("paper", 3, 10, "5555555555/4444444444"), spine: d("coal", 5, 2, "1/1/1/1/1/1/1/1"), text: d("paper", 7, 4, "55555/...../555..") }, () =>
    tl(60, { mark: [1, 2, 2, 2, -2, -1, 1, 0, 0], "book pages spine text": [0, 0, 1, 1, -3, -2, 0, 1, 0] })
  ),
  function: sprite({ f: s("sapphire", 0, 1, "....###/...####/...##../...##../.######/.######/..##.../..##.../..##.../..##.../.###.../###..../##....."), x: s("amethyst", 8, 8, "##..##/######/.####./.####./######/##..##") }, (p) =>
    tl(60, { x: [[1, 0], [-1, 0], [-4, -1], null, null, squash(p.x, 0.5, 0.5, 0, 0.5), [2, 0], [1, 0], 0, 0], f: [0, 0, 0, [-1, 0], 1, [1, 0], [-1, 0], 0, 0, 0] })
  ),
  asterisk: sprite({ a: geoPart("sapphire", arm(0)), b: geoPart("amethyst", arm(60)), c: geoPart("pink", arm(120)) }, () =>
    tl(60, { b: [30, 0, 0, 25, 60, 72, 64, 58].map((n) => geoPose(arm(n))).concat([{}]), c: [60, 0, 0, 50, 115, 135, 126, 117].map((n) => geoPose(arm(n))).concat([{}]) })
  ),
  variable: sprite({ l: d("steel", 0, 1, "..33/.33./.33./33../33../33../33../33../33../33../.33./.33./..33"), r: d("steel", 12, 1, "33../.33./.33./..33/..33/..33/..33/..33/..33/..33/.33./.33./33.."), x: s("amethyst", 5, 4, "##..##/######/.####./.####./######/##..##") }, (p) => {
    const ball: Key = { x: 5, y: 4, m: "gold", g: disc("gold", 0, 0, 6).g }, block: Key = { x: 5, y: 4, m: "leaf", g: box("leaf", 0, 0, 6, 6, 0).g }, small = squash(p.x, 0.4, 0.4);
    return tl(65, { x: [small, ball, ball, { ...small, m: "leaf" }, block, block, small, 0, 0, 0], l: [[1, 0], [-1, 0], 0, [1, 0], [-1, 0], 0, [1, 0], [-1, 0], 0, 0], r: [[-1, 0], [1, 0], 0, [-1, 0], [1, 0], 0, [-1, 0], [1, 0], 0, 0] });
  }),
  sum: sprite({ a: off("gold"), sigma: s("amethyst", 2, 1, "###########/###########/.###....###/..###......./...###....../....###...../....###...../...###....../..###......./.###....###/###########/###########") }, (p) => {
    const ball = (x: number): Key => ({ x, y: 6, g: [".4.", "464", ".4."] });
    return tl(55, { a: [ball(13), ball(10), null, ball(13), ball(10), null, ball(13), ball(10), null, null, null], sigma: [0, 0, squash(p.sigma, 1.1, 1.05), 0, 0, squash(p.sigma, 1.1, 1.05), 0, 0, squash(p.sigma, 1.2, 1.15), 0, 0] });
  }),
  atom: sprite({ x: geoPart("sapphire", orbit(0), { bare: true }), y: geoPart("sapphire", orbit(60), { bare: true }), z: geoPart("sapphire", orbit(120), { bare: true }), core: disc("ruby", 5, 5, 5), a: d("gold", 0, 7, "55/44"), b: d("gold", 11, 1, "55/44"), c: d("gold", 11, 13, "55/44") }, () => {
    const spot = (turn: number, deg: number): Key => { const t = (deg * Math.PI) / 180, r = (turn * Math.PI) / 180, u = 7 * Math.cos(t), v = 2.6 * Math.sin(t); return { x: Math.round(7 + u * Math.cos(r) - v * Math.sin(r)), y: Math.round(7 + u * Math.sin(r) + v * Math.cos(r)), g: ["55", "44"] }; };
    const run = (turn: number, from: number): Key[] => [...Array.from({ length: 9 }, (_, i) => spot(turn, from + 40 * (i + 1))), 0];
    return tl(65, { a: run(0, 180), b: run(120, 180), c: run(60, 0), core: [0, 0, -1, 0, 0, 1, 0, 0, 0, 0] });
  }),
  codecompletion: sprite({ card: box("coal", 0, 0, 16, 8), a: d("gem", 2, 4, "444"), ghost: d("steel", 8, 4, "222222"), done: off("gem"), caret: d("gold", 6, 2, "5/5/5/5/5"), key: box("paper", 3, 9, 10, 7), arrow: d("coal", 5, 10, ".1...1/..1..1/1111.1/..1..1/.1...1") }, () => {
    const done = (n: number): Key => ({ x: 8, y: 4, g: ["4".repeat(n)] });
    return tl(60, { "key arrow": [0, 1, 1, 0, 0, 0, 0, 0, 0, 0], done: [null, null, done(2), done(4), done(6), done(6), done(6), done(3), null, null], caret: [0, 0, [3, 0], [6, 0], [8, 0], [8, 0], [8, 0], [4, 0], 0, 0] }, { 5: 150 });
  }),
};
