import type { Pose } from "../types";
import { box, d, disc, geo, geoPart, off, pane, ray, s, sprite, tl, rot, hoop, squash, geoPose, type Key, type Sprite } from "./kit";
import { bar as slash } from "./actions";

/** An open-ended spanner, its head up at 0 degrees. */
const spanner = (deg: number) => geo(deg, (u, v) => (Math.hypot(u, v + 4.6) < 3.7 && !(Math.abs(u) < 1.3 && v < -4.6)) || (Math.abs(u) < 1.3 && v > -2 && v < 7.6));

const storey = (y: number) => ({ ...box("sapphire", 3, y, 10, 5, 0), g: y > 8 ? ["5555555554", "4444444443", "4444444443", "4444444443", "3333333332"] : ["5555555554", "4664664663", "4664664663", "4444444443", "3333333332"] });

/** The four white bands of a lifebuoy. */
const bands = (deg: number) => geo(deg, (u, v) => { const r = Math.hypot(u, v), a = ((Math.atan2(v, u) * 180) / Math.PI + 360) % 90; return r > 2.6 && r < 6.9 && Math.abs(a - 45) < 15 ? 5 : false; }, 7.5, 7.5);

/** Six sides, with a corner at the top. */
const hex = (deg: number) => geo(deg, (u, v) => Math.abs(u) < 6.4 && Math.abs(u) * 0.5 + Math.abs(v) * 0.866 < 6.4, 7.5, 7.5);

export const things: Record<string, Sprite> = {
  clock: sprite({ rim: disc("sapphire", 1, 1, 14), face: { ...disc("paper", 3, 3, 10), bare: true }, long: { ...off("coal"), ...ray(0, 3, 1, 7, 7) }, short: { ...off("coal"), ...ray(120, 2, 1, 7, 7) }, pin: d("ruby", 7, 7, "44/44") }, () =>
    tl(70, { long: Array.from({ length: 16 }, (_, i): Key => ray(i * 67.5, 3, 1, 7, 7)), short: Array.from({ length: 16 }, (_, i): Key => ray(120 + i * 22.5, 2, 1, 7, 7)) })
  ),
  lightning: sprite({ a: s("gold", 3, 1, "......####/.....####./....####../...####.../..#######./.#######../....###.../...###..../..###...../..##....../.##......./.#........") }, () =>
    tl(45, { a: [1, [1, -2], [2, -4], [2, -4], [1, -1], 1, [1, 1], [-1, 1], [1, 1], [-1, 0], [1, 0], 0] })
  ),
  wrench: sprite({ a: geoPart("steel", spanner(45)) }, () => tl(60, { a: [40, 58, 76, 80, 62, 45, 62, 78, 82, 60, 42].map((deg) => geoPose(spanner(deg))) })),
  openbook: sprite({ cover: box("sapphire", 0, 3, 16, 11), left: pane("paper", 1, 2, 7, 11, 5), right: pane("paper", 8, 2, 7, 11, 6), text: d("coal", 2, 4, ".222....222./............/.222....222./............/.222....222."), spine: pane("paper", 7, 3, 2, 10, 3), leaf: off("paper") }, () => {
    const leaf = (x: number, w: number): Key => ({ x, y: 1, g: Array(11).fill("5".repeat(w)) });
    const turn = [leaf(8, 6), leaf(8, 4), leaf(7, 2), leaf(4, 4), leaf(2, 6)];
    return tl(55, { leaf: [...turn, ...turn, null] });
  }),
  puzzle: sprite({ a: s("amethyst", 1, 1, "....###......./....###......./....###......./##########..../##########..../###############/.##############/..#############/###############/##########..../##########..../##########..../##########....".split("/").map((row) => row.slice(0, 13)).join("/")) }, (p) => {
    const [quarter] = rot(p.a, [-90]);
    return tl(75, { a: [-2, -2, quarter, { ...quarter, dy: 1 }, { ...quarter, dy: -1 }, -2, -2, 1, 0] });
  }),
  building: sprite({ c: storey(1), b: storey(5), a: storey(9), door: d("coal", 7, 11, "22/22/22"), floor: d("coal", 1, 14, "22222222222222") }, () =>
    tl(60, { c: [4, 8, 8, 6, 3, 0, -2, 1, 0], b: [2, 4, 4, 2, -1, 0, 0, 0, 0], a: [0, 0, 1, 0, 0, 0, 0, 0, 0] })
  ),
  crosshair: sprite({ ring: geoPart("ruby", hoop(0, 359.9, { r: 4.4, thick: 1.8, head: 0 })), n: d("coal", 7, 0, "22/22/22/22/22"), e: d("coal", 11, 7, "22222/22222"), z: d("coal", 7, 11, "22/22/22/22/22"), w: d("coal", 0, 7, "22222/22222"), dot: d("ruby", 7, 7, "44/44") }, () => {
    const out = (x: number, y: number): Key[] => [[x, y], [2 * x, 2 * y], [2 * x, 2 * y], [-x, -y], [-x, -y], 0, 0, 0];
    return tl(65, { n: out(0, -1), e: out(1, 0), z: out(0, 1), w: out(-1, 0), ring: [0, geoPose(hoop(0, 359.9, { r: 5.2, thick: 1.8, head: 0 })), geoPose(hoop(0, 359.9, { r: 5.2, thick: 1.8, head: 0 })), geoPose(hoop(0, 359.9, { r: 3.8, thick: 1.8, head: 0 })), 0, 0, 0, 0], dot: [0, 0, 0, { x: 6, y: 6, g: [".44.", "4444", "4444", ".44."] }, 0, 0, 0, 0] });
  }),
  enterkey: sprite({ base: box("coal", 1, 3, 14, 12), cap: box("paper", 1, 1, 14, 11), mark: d("sapphire", 4, 3, ".......3/..3....3/.33....3/33333333/.33...../..3.....") }, (p) =>
    tl(65, { "cap mark": [1, 2, 2, 0, -1, 0, 0, 0, 0], mark: [null, null, null, { y: 3, g: [".......3", ".......3", ".......3"] }, { y: 3, g: p.mark.g.slice(0, 4).map((r, i) => (i === 3 ? "...33333" : ".......3")) }, 0, 0, 0, 0] })
  ),
  scroll: sprite({ sheet: box("paper", 3, 3, 10, 10, 0), text: d("steel", 5, 6, "333333/....../333333/....../3333.."), top: box("gold", 1, 1, 14, 3, 0), low: box("gold", 1, 12, 14, 3, 0) }, (p) => {
    const open = (n: number) => ({ sheet: { g: p.sheet.g.slice(0, Math.max(1, n)) } as Key, low: (n - 9) as Key, text: { g: p.text.g.slice(0, Math.max(0, n - 4)) } as Key });
    const steps = [6, 2, 1, 1, 5, 9, 10, 9].map(open);
    return tl(60, { sheet: steps.map((o) => o.sheet), low: steps.map((o) => o.low), text: steps.map((o) => o.text) });
  }),
  notebook: sprite({ page: box("paper", 3, 1, 12, 14), text: d("steel", 6, 4, "3333333/......./3333333/......./3333..."), cover: box("amethyst", 3, 1, 12, 14), label: pane("paper", 6, 4, 6, 4, 5), rings: d("coal", 1, 3, "2222/..../..../2222/..../..../2222/..../..../2222") }, (p) => {
    const text = (n: number): Key => (n ? { g: p.text.g.slice(0, n) } : null);
    return tl(65, { cover: [squash(p.cover, 0.6, 1, 0), squash(p.cover, 0.2, 1, 0), null, null, null, squash(p.cover, 0.3, 1, 0), squash(p.cover, 0.7, 1, 0), 0, 0], label: [null, null, null, null, null, null, null, 0, 0], text: [text(0), text(0), text(1), text(3), text(5), 0, 0, 0, 0], all: [0, 0, 0, 0, 0, 0, 0, 1, 0] });
  }),
  commandkey: sprite({ a: s("amethyst", 1, 1, "..###....###../.#####..#####./###.##..##.###/##..##..##..##/#############./.############./....##..##..../....##..##..../.############./#############./##..##..##..##/###.##..##.###/.#####..#####./..###....###..") }, (p) => {
    const part = (test: (x: number, y: number) => boolean): Key => ({ g: p.a.g.map((row, y) => [...row].map((c, x) => (test(x, y) ? c : ".")).join("")) });
    return tl(65, { a: [null, part((x, y) => x < 6 && y < 7), part((x, y) => y < 6 && x < 10), part((_, y) => y < 6), part((x, y) => y < 6 || x > 7), part((x, y) => y < 8 || x > 3), 0, squash(p.a, 1.12, 1.12), 0, 0] });
  }),
  pinoff: sprite({ needle: d("steel", 7, 10, "33/33/33/3./3."), pin: s("sapphire", 3, 1, ".########./.########./..######../..######../..######../.########./##########/##########/##########"), bar: slash }, () =>
    tl(65, { "needle pin": [-1, -2, 0, -2, -1, 0, -2, -1, 0, 0] })
  ),
  lifebuoy: sprite({ ring: geoPart("ruby", geo(0, (u, v) => { const r = Math.hypot(u, v); return r > 2.6 && r < 6.9; }, 7.5, 7.5)), bands: geoPart("paper", bands(0), { bare: true }), sea: off("gem") }, () => {
    const turn = [0, -14, 0, 16, 0, -12, 0, 6, 0, 0], drop = [-2, -3, 1, 4, 5, 2, 3, 2, 1, 0];
    const sea = (n: number): Key => ({ x: 0, y: 12, g: n ? ["44..44..44..44..", "3344334433443344"] : ["..44..44..44..44", "4433443344334433"] });
    return tl(70, { ring: drop, bands: turn.map((n, i) => geoPose(bands(n), { dy: drop[i] })), sea: [null, null, null, sea(0), sea(1), sea(0), sea(1), sea(0), null, null] });
  }),
  hammer: sprite({ nail: off("steel"), shaft: s("gold", 7, 5, "###/###/###/###/###/###/###/###/###/###"), head: s("coal", 1, 1, "####........../#############./##############/####.#######.#/####..........") }, (p) => {
    const [ha, hb] = rot(p.head, [-30, -90]), [sa, sb] = rot(p.shaft, [-30, -90]);
    const nail = (n: number): Key => ({ x: 2, y: 11 + n, g: ["33333", "..3..", "..3..", "..3..", "..3.."].slice(0, 5 - n) });
    const up = (k: Pose): Key => ({ ...k, dy: -2 }), hit = (k: Pose, n: number): Key => ({ ...k, dy: n - 4 });
    return tl(65, { nail: [null, nail(0), nail(0), nail(1), nail(1), nail(1), nail(3), nail(3), null, null], head: [up(ha), up(ha), up(ha), hit(hb, 0), up(ha), up(ha), hit(hb, 1), hit(hb, 1), up(ha), 0], shaft: [up(sa), up(sa), up(sa), hit(sb, 0), up(sa), up(sa), hit(sb, 1), hit(sb, 1), up(sa), 0] });
  }),
  paintbucket: sprite({ handle: d("steel", 3, 0, "..333333../.3......3./3........3/3........3"), pail: s("sapphire", 2, 5, "############/############/############/.##########./.##########./.##########./.##########./..########../..########../..########.."), top: d("amethyst", 3, 4, "4444444444/3333333333"), run: d("amethyst", 5, 6, "444444/44.444/44.44./44..../44..../.4....") }, (p) => {
    const run = (n: number): Key => ({ g: n ? p.run.g.slice(0, n) : [] });
    return tl(60, { run: [run(4), run(2), run(0), run(1), run(2), run(3), run(4), run(5), 0, 0], top: [0, [-1, 0], [1, 0], [1, 0], 0, 0, 0, 0, 0, 0], handle: [[-1, 0], [1, 0], [1, 0], [-1, 0], 0, 0, 0, 0, 0, 0], pail: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0] });
  }),
  leaf: sprite({ leaf: s("leaf", 3, 1, "..........##/.......####./...########./..#########./.##########./###########./##########../##########../#########.../########..../.######....."), vein: d("leaf", 1, 5, ".........1/........1./.......1../......1.../.....1..../....1...../...1....../.21......./22......../2.........") }, (p) => {
    const both = (turn: number, x: number, y: number) => { const [a] = rot(p.leaf, [turn], 8, 8), [b] = rot(p.vein, [turn], 8, 8); return { a: { ...a, dx: x, dy: y } as Key, b: { ...b, dx: x, dy: y } as Key }; };
    const all = [both(20, 1, -2), both(40, 2, -4), both(15, 3, -3), both(-25, 0, -2), both(-40, -2, -2), both(-10, -1, 0), both(20, 1, 0), both(10, 1, 0)];
    return tl(75, { leaf: [...all.map((k) => k.a), 0], vein: [...all.map((k) => k.b), 0] });
  }),
  stethoscope: sprite({ tube: d("steel", 5, 9, "33......./33.....33/33.....33/33.....33/.33...33./..33333../...333..."), fork: d("steel", 1, 1, ".33....33./33......33/33......33/33......33/33......33/33......33/.33....33./..333333../....33...."), ears: d("ruby", 3, 1, "4....4"), cup: disc("sapphire", 10, 4, 6) }, (p) =>
    tl(60, { cup: [squash(p.cup, 1.35, 1.35), 0, squash(p.cup, 1.2, 1.2), 0, 0, squash(p.cup, 1.35, 1.35), 0, squash(p.cup, 1.2, 1.2), 0, 0], "fork ears": [0, -1, 0, 0, 0, 0, -1, 0, 0, 0] })
  ),
  testtube: sprite({ glass: s("gem", 5, 3, "######/######/######/######/######/######/######/######/######/######/######/.####."), water: d("amethyst", 5, 8, "4....4/444444/444444/444444/444444/444444/.4444."), a: off("paper"), b: off("paper"), top: box("coal", 4, 1, 8, 2, 0) }, () => {
    const l = "44..../4444../444444/444444/444444/444444/.4444.", r = "....44/..4444/444444/444444/444444/444444/.4444.", bub = (x: number, y: number): Key => ({ x, y, g: ["6"] });
    return tl(65, { "glass top": [[-1, 0], [-1, 0], [1, 0], [1, 0], [-1, 0], 0, 0, 0, 0, 0], water: [{ g: l.split("/"), dx: -1 }, { g: l.split("/"), dx: -1 }, { g: r.split("/"), dx: 1 }, { g: r.split("/"), dx: 1 }, { g: l.split("/"), dx: -1 }, 0, 0, 0, 0, 0], a: [null, null, null, null, bub(6, 13), bub(7, 11), bub(7, 9), bub(7, 7), null, null], b: [null, null, null, null, null, bub(9, 13), bub(8, 11), bub(9, 9), bub(9, 7), null] });
  }),
  magnet: sprite({ a: off("steel"), b: off("steel"), body: s("ruby", 1, 1, "...########.../..##########../.############./#####....#####/####......####/####......####/####......####/####......####"), l: s("paper", 1, 9, "####/####/####"), r: s("paper", 11, 9, "####/####/####") }, () => {
    const nut = (x: number, y: number): Key => ({ x, y, g: ["3443", "2332"] });
    return tl(60, { a: [nut(1, 17), nut(1, 15), nut(1, 12), nut(1, 11), nut(1, 11), nut(1, 11), nut(1, 12), nut(1, 15), null, null], b: [nut(11, 18), nut(11, 17), nut(11, 15), nut(11, 12), nut(11, 11), nut(11, 11), nut(11, 12), nut(11, 15), null, null], "body l r": [0, 1, 1, 0, 0, -1, -2, 0, 0, 0] });
  }),
  door: sprite({ frame: box("coal", 2, 0, 12, 15, 0), hole: pane("coal", 4, 2, 8, 13, 0), leaf: box("gold", 4, 2, 8, 13, 0), a: d("copper", 6, 4, "2222/2222/2222"), b: d("copper", 6, 9, "2222/2222/2222/2222"), knob: d("coal", 10, 8, "0"), floor: d("steel", 0, 15, "3333333333333333") }, (p) => {
    const open = (n: number): Record<string, Key> => ({ leaf: squash(p.leaf, n, 1, 0), a: squash({ ...p.a, x: 4 + Math.round(2 * n) }, n, 1, 0), b: squash({ ...p.b, x: 4 + Math.round(2 * n) }, n, 1, 0), knob: { x: 4 + Math.round(6 * n) } });
    const all = [0.8, 0.5, 0.3, 0.3, 0.3, 0.5, 0.8].map(open);
    return tl(60, { ...Object.fromEntries(["leaf", "a", "b", "knob"].map((n) => [n, [...all.map((f) => f[n]), 0, 0]])), frame: [0, 0, 0, 0, 0, 0, 0, [1, 0], 0] });
  }),
  restaurant: sprite({ fork: s("steel", 2, 1, "#.#.#/#.#.#/#.#.#/#.#.#/#####/#####/.###./..#../..#../.###./.###./.###./.###./.###."), knife: s("steel", 10, 1, "##../###./###./####/####/####/####/####/###./###./###./###./###./###.") }, () =>
    tl(60, { fork: [-1, -2, 1, 1, 1, 1, 1, 1, 1, -1, 0, 0], knife: [0, 0, 0, -1, -3, 1, -3, 1, -2, 0, 0, 0] })
  ),
  cleanup: sprite({ a: off("steel"), b: off("steel"), pole: s("gold", 7, 0, "##/##/##/##/##/##/##/##"), band: box("ruby", 5, 7, 6, 3, 0), brush: s("trim", 4, 10, ".######./########/########/########/#.#.#.##") }, () => {
    const bit = (x: number, y: number): Key => ({ x, y, g: ["33", "22"] });
    return tl(60, { "pole band": [[1, 0], [2, 0], [0, 0], [-1, 0], [1, 0], [-1, 0], 0, 0, 0], brush: [[2, 0], [3, 0], [-2, 0], [-3, 0], [3, 0], [-3, 0], [1, 0], 0, 0], a: [bit(2, 13), bit(2, 13), bit(1, 12), bit(-1, 10), null, null, null, null, null], b: [bit(12, 13), bit(12, 13), bit(12, 13), bit(12, 13), bit(13, 11), bit(15, 10), null, null, null] });
  }),
  cookie: sprite({ dough: s("clay", 1, 1, "....#####...../..########..../.#########..../.##########.../############../#############./##############/##############/##############/##############/.############./.############./..##########../....######...."), a: d("coal", 4, 4, "11/11"), b: d("coal", 8, 7, "11/11"), c: d("coal", 3, 9, "11/11"), e: d("coal", 8, 12, "11"), f: d("coal", 12, 10, "11/11"), x: off("clay"), y: off("clay") }, () => {
    const all = (keys: Key[]) => Object.fromEntries(["dough", "a", "b", "c", "e", "f"].map((n) => [n, keys])), bit = (px: number, py: number): Key => ({ x: px, y: py, g: ["54", "43"] });
    return tl(60, { ...all([[-1, 1], [1, -1], [0, 0], [-1, 1], [1, -1], [0, 0], 0, 0, 0]), x: [null, null, bit(13, 4), bit(14, 8), bit(14, 13), null, null, null, null], y: [null, null, null, null, null, bit(12, 4), bit(11, 9), bit(11, 14), null] });
  }),
  construction: sprite({ legs: d("steel", 3, 3, Array(13).fill("33......33").join("/")), board: s("gold", 0, 6, "################/################/################/################/################"), bands: d("coal", 1, 6, "...11...11...1/..11...11...11/.11...11...11./11...11...11../1...11...11..."), a: disc("ruby", 2, 0, 4), b: disc("ruby", 10, 0, 4) }, (p) => {
    const [t1] = rot(p.board, [-12], 14, 8), [t2] = rot(p.board, [-20], 14, 8), [u1] = rot(p.bands, [-12], 14, 8), [u2] = rot(p.bands, [-20], 14, 8);
    return tl(65, { board: [0, t1, t2, t1, t2, t2, t1, 0, -1, 0], bands: [0, u1, u2, u1, u2, u2, u1, 0, -1, 0], a: [-1, 0, 0, 0, 0, 0, 0, 0, -1, 0], legs: [0] });
  }),
  feather: sprite({ ink: off("coal"), barb: s("sapphire", 4, 1, "......#####/....#######/...########/..########./.#########./.########../#########../########.../#######..../######....."), stem: d("sapphire", 1, 3, ".........1./........1../.......1.../......1..../.....1...../....1....../...1......./..1......../.1........./1..........") }, () => {
    const way: [number, number][] = [[0, 1], [1, 1], [2, 0], [4, 1], [5, 1], [6, 0], [4, -1], [1, -1], [0, 0], [0, 0]], ink = [1, 2, 3, 5, 6, 7, 7, 7, 0, 0];
    return tl(60, { "barb stem": way, ink: ink.map((n): Key => (n ? { x: 1, y: 14, g: ["1111111".slice(0, n)] } : null)) });
  }),
  microscope: sprite({ arm: d("steel", 9, 4, "33.../.333./..333/...33/...33/...33/..333/.333."), base: s("coal", 2, 13, "############/############"), stage: d("sapphire", 2, 10, "44444444/33333333"), tube: s("amethyst", 4, 1, "####/####/####/####/####/####"), nose: d("coal", 5, 8, "33/33"), knob: d("gold", 10, 6, "55/44") }, () =>
    tl(65, { "tube nose": [-1, -1, 0, 1, 1, 0, -1, 0, 0, 0], stage: [0, 0, [1, 0], 0, [-1, 0], 0, 0, 0, 0, 0], knob: [{ g: ["45", "44"] }, 0, { g: ["44", "45"] }, { g: ["44", "54"] }, 0, { g: ["44", "54"] }, { g: ["44", "45"] }, 0, 0, 0] })
  ),
  hexagon: sprite({ a: geoPart("amethyst", hex(0)) }, () => tl(60, { a: [geoPose(hex(15), { dx: 0 }), geoPose(hex(35), { dx: 1, dy: -1 }), geoPose(hex(50), { dx: 2 }), geoPose(hex(60), { dx: 2 }), geoPose(hex(60), { dx: 2 }), geoPose(hex(45), { dx: 2 }), geoPose(hex(25), { dx: 1, dy: -1 }), geoPose(hex(8)), 0, 0] })),
};
