import { d, geo, geoPart, geoPose, mirror, off, s, sprite, tl, disc, squash, type Key, type Sprite } from "./kit";
import type { Material } from "../types";

const star = "..5../..5../55555/..5../..5..", spark = ".5./555/.5.";
const stick = (deg: number, tip = false) => geo(deg, (u, v) => Math.abs(u) < 1.2 && v < (tip ? -2.4 : 8) && v > -5.5, 6.4, 9.2);
const lobe = "...###./.######/.######/#######/#######/#######/#######/#######/.######/.######/..#####/...###.", folds = "...3.../...33../......./.333.../....3../......./33...../..33.../......./...33../..3..../.......";

const tones: [Material, number][] = [["gem", 1], ["gem", 3], ["sapphire", 6], ["amethyst", 3], ["sapphire", 5], ["gem", 3], ["gem", 1]];

export const clever: Record<string, Sprite> = {
  magicwand: sprite({ stick: geoPart("coal", stick(45)), tip: { ...geoPart("paper", stick(45, true)), bare: true }, a: d("gold", 11, 0, star), b: d("amethyst", 6, 1, spark), c: d("gem", 13, 7, spark) }, () => {
    const swing = [38, 28, 28, 56, 60, 52, 45, 45];
    return tl(60, { stick: swing.map((deg): Key => geoPose(stick(deg))), tip: swing.map((deg): Key => geoPose(stick(deg, true))), a: [null, null, null, [-1, 2], [1, -1], 0, 0, 0], b: [null, null, null, null, [3, 2], [-1, -1], 0, 0], c: [null, null, null, null, [-2, -2], [1, 1], 0, 0] });
  }),
  brain: sprite({ a: s("pink", 1, 2, lobe), fa: d("ruby", 1, 2, folds), b: s("pink", 8, 2, mirror(lobe)), fb: d("ruby", 8, 2, mirror(folds)), idea: off("gold") }, () => {
    const at = (px: number, py: number): Key => ({ x: px, y: py, g: spark.split("/") });
    return tl(65, { "a fa": [[-1, 0], 0, 0, 0, 0, [-1, 0], 0, 0, 0], "b fb": [0, 0, [1, 0], 0, 0, 0, [1, 0], 0, 0], idea: [at(3, 5), at(5, 2), at(9, 2), at(11, 5), at(10, 9), at(6, 10), at(3, 8), null, null] });
  }),
  waveform: sprite(Object.fromEntries(tones.map(([m, tall], i) => [`w${i}`, d(m, 1 + 2 * i, 8 - tall, Array(2 * tall).fill("4").join("/"))])), () => {
    const beats = [[1, 1, 1, 2, 1, 1, 1], [1, 1, 3, 6, 3, 1, 1], [1, 3, 6, 3, 6, 3, 1], [2, 6, 3, 6, 2, 6, 2], [3, 2, 6, 2, 6, 3, 3], [1, 4, 3, 5, 3, 4, 1]];
    return tl(75, Object.fromEntries(tones.map((_, i) => [`w${i}`, [...beats.map((beat): Key => ({ y: 8 - beat[i], g: Array(2 * beat[i]).fill("4") })), 0]])));
  }),
  scansearch: sprite({ nw: s("sapphire", 0, 0, "#####/##.../##.../#..../#...."), ne: s("sapphire", 11, 0, "#####/...##/...##/....#/....#"), se: s("sapphire", 11, 11, "....#/....#/...##/...##/#####"), sw: s("sapphire", 0, 11, "#..../#..../##.../##.../#####"), grip: d("gold", 9, 9, "4.../44../.44./..4."), lens: disc("amethyst", 3, 3, 7), glass: d("gem", 5, 5, "66/65") }, () => {
    const way: [number, number][] = [[-1, -1], [1, -1], [3, -1], [3, 1], [3, 3], [1, 3], [-1, 3], [-1, 1], [0, 0], [0, 0]];
    return tl(65, { "lens glass grip": way, nw: [[-1, -1], 0, 0, 0, 0, 0, 0, 0, 0, 0], ne: [0, 0, [1, -1], 0, 0, 0, 0, 0, 0, 0], se: [0, 0, 0, 0, [1, 1], 0, 0, 0, 0, 0], sw: [0, 0, 0, 0, 0, 0, [-1, 1], 0, 0, 0] });
  }),
  noresults: sprite({ grip: s("gold", 10, 10, "##.../###../.###./..###/...##"), lens: disc("sapphire", 0, 0, 12), glass: d("gem", 2, 2, "..5555../.555555./55555555/55555555/55555555/55555555/.555555./..5555.."), sign: d("ruby", 3, 3, "44..44/444444/.4444./.4444./444444/44..44") }, (p) => {
    const small: Key = squash(p.sign, 0.35, 0.35);
    return tl(65, { "lens glass grip": [[1, 1], [3, 0], [3, 0], [1, 2], [0, 3], [0, 3], [1, 1], 0, 0, 0], sign: [null, null, null, null, null, null, small, 0, 0, 0] }, { 2: 110, 5: 110 });
  }),
  infinity: sprite({ loop: s("amethyst", 0, 4, "..###....###../.#####..#####./###.##..##.###/##...####...##/##....##....##/##...####...##/###.######.###/.#####..#####./..###....###..".split("/").map((r) => r + "..").join("/")), bead: off("paper") }, () => {
    const at: [number, number][] = [[7, 8], [9, 5], [12, 5], [12, 10], [9, 11], [7, 8], [4, 5], [1, 6], [1, 9], [4, 11], [7, 8]];
    return tl(50, { bead: [...at.map(([a, b]): Key => ({ x: a, y: b, g: ["55", "55"] })), null] });
  }),
  searchcode: sprite({ l: s("sapphire", 0, 2, "...##/..##./.##../##.../##.../.##../..##./...##"), r: s("sapphire", 11, 2, "##.../.##../..##./...##/...##/..##./.##../##..."), grip: s("gold", 10, 10, "##../###./.###/..##"), lens: disc("amethyst", 3, 4, 8), glass: d("gem", 5, 6, "5555/5555/5555/5555") }, (p) =>
    tl(60, { "lens glass grip": [[-2, -1], [-3, -1], [-3, -1], [0, 0], [3, -1], [4, -1], [4, -1], [1, 0], 0, 0], l: [0, squash(p.l, 1.2, 1.25), squash(p.l, 1.2, 1.25), 0, 0, 0, 0, 0, 0, 0], r: [0, 0, 0, 0, 0, squash(p.r, 1.2, 1.25), squash(p.r, 1.2, 1.25), 0, 0, 0] })
  ),
};
