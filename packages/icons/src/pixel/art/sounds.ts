import { off, q, s, sprite, squash, tl, upend, geoPart, hoop, d, geoPose, rot, geo, disc, box, pane, type Sprite, type Key } from "./kit";

const near = "4../.4./..4/..4/.4./4..", far = "4.../.4../..4./...4/...4/...4/...4/..4./.4../4...";

const cross = "..........#.../..........##../####......###./#####....####/######..#####/.#####.#####./...####.###./....####...../.....####..../..####.###.../#####...####./####.....####/###......####/..........###";

/** Four bars of a voice, by how far each reaches from the middle. */
const voice = (...reach: number[]) => Array.from({ length: 8 }, (_, y) => reach.map((n) => (Math.abs(y - 3.5) < n ? "5" : ".")).join(".."));

export const sounds: Record<string, Sprite> = {
  volumeup: sprite({ box: s("sapphire", 0, 3, "......###/.....####/....#####/#########/#########/#########/#########/....#####/.....####/......###"), near: { ...s("gem", 10, 5, near), bare: true }, far: { ...s("gem", 12, 3, far), bare: true }, spare: off("gem") }, (p) => {
    const thump = squash(p.box, 1.1, 1.1);
    return tl(70, { box: [0, thump, 0, 0, thump, 0, 0, 0], near: [null, q(near, { x: 10, y: 5 }), 0, null, 0, 0, 0, 0], far: [null, null, 0, [1, 0], null, 0, [1, 0], 0] });
  }),
  repeat: sprite({ top: s("sapphire", 1, 1, "........#..../........##.../############./#############/############./##......##.../##......#...."), low: s("amethyst", 2, 8, "....#......##/...##......##/.############/#############/.############/...##......../....#........") }, (p) => {
    const run = (part: "top" | "low", n: number): Key => ({ g: p[part].g.map((row) => (part === "top" ? row.slice(0, n) : ".".repeat(Math.max(0, 13 - n)) + row.slice(Math.max(0, 13 - n)))) });
    return tl(55, { top: [null, run("top", 3), run("top", 7), run("top", 10), 0, [1, 0], 0, 0, 0, 0], low: [0, 0, 0, null, run("low", 3), run("low", 7), run("low", 10), 0, [-1, 0], 0] });
  }),
  shuffle: sprite({ back: s("amethyst", 1, 2, upend(cross)), front: s("sapphire", 1, 2, cross) }, (p) => {
    const flip = [squash(p.front, 1, 0.5), squash(p.back, 1, 0.5)];
    return tl(60, { front: [flip[0], squash(p.front, 1, 0.2), flip[1], { g: p.back.g }, { g: p.back.g }, flip[1], squash(p.front, 1, 0.2), flip[0], 0, 0], back: [flip[1], squash(p.back, 1, 0.2), flip[0], { g: p.front.g }, { g: p.front.g }, flip[0], squash(p.back, 1, 0.2), flip[1], 0, 0] }, { 3: 140 });
  }),
  nextstep: sprite({ bar: s("amethyst", 1, 2, "###/###/###/###/###/###/###/###/###/###/###/###"), play: s("sapphire", 6, 2, "##......./####...../######.../########./#########/#########/#########/#########/########./######.../####...../##.......") }, () =>
    tl(60, { bar: [[-1, 0], [-2, 0], [1, 0], [2, 0], [1, 0], 0, 0, 0], play: [0, 0, [1, 0], [3, 0], [3, 0], [1, 0], [-1, 0], 0] })
  ),
  skipahead: sprite({ ring: geoPart("sapphire", hoop(60, 355, { r: 5.6, thick: 2, head: 3.4, cy: 8.6 })), tri: d("amethyst", 6, 6, "3.../333./3333/333./3...") }, () =>
    tl(55, { ring: [-25, -35, 30, 110, 190, 270, 330, 375, 365, 360].map((n) => geoPose(hoop(60 + n, 355 + n, { r: 5.6, thick: 2, head: 3.4, cy: 8.6 }))), tri: [[-1, 0], [-1, 0], [1, 0], [2, 0], null, [-2, 0], [-1, 0], [1, 0], 0, 0] })
  ),
  bellringing: sprite({ clap: s("ruby", 6, 12, "####/####/.##."), bell: s("gold", 3, 1, "....##..../..######../.########./.########./.########./.########./.########./.########./.########./##########/##########"), l: d("sapphire", 0, 2, "..4/.4./4../4../4.."), r: d("sapphire", 13, 2, "4../.4./..4/..4/..4") }, (p) => {
    const [a, b, a2, b2] = rot(p.bell, [14, -14, 8, -8], 7.5, 1);
    return tl(65, { bell: [a, a, 0, b, b, 0, a, 0, b2, a2, 0], clap: [[1, 0], [-3, -1], [-2, 0], 0, [3, -1], [2, 0], [-3, -1], 0, [1, 0], 0, 0], l: [null, [-1, 0], [-1, 0], null, null, null, [-1, 0], 0, 0, 0, 0], r: [null, null, null, null, [1, 0], [1, 0], null, null, [1, 0], 0, 0] });
  }),
  playlist: sprite({ a: d("sapphire", 6, 2, "4444444444/3333333333"), b: d("sapphire", 6, 7, "4444444444/3333333333"), c: d("sapphire", 6, 12, "4444444444/3333333333"), play: s("amethyst", 1, 0, "#.../##../###./###./##../#...") }, () =>
    tl(60, { play: [0, 4, 5, 5, 9, 10, 10, 4, -1, 0], b: [0, 0, [1, 0], 0, 0, 0, 0, 0, 0, 0], c: [0, 0, 0, 0, 0, [1, 0], 0, 0, 0, 0], a: [0, 0, 0, 0, 0, 0, 0, 0, [1, 0], 0] })
  ),
  record: sprite({ ring: geoPart("coal", geo(0, (u, v) => { const r = Math.hypot(u, v); return r > 5.4 && r < 7.6; }, 7.5, 7.5)), dot: disc("ruby", 4, 4, 8) }, (p) =>
    tl(60, { dot: [squash(p.dot, 0.75, 0.75), squash(p.dot, 0.5, 0.5), squash(p.dot, 0.5, 0.5), squash(p.dot, 0.9, 0.9), squash(p.dot, 1.25, 1.25), squash(p.dot, 0.9, 0.9), 0, 0], ring: [0, 0, 0, 0, geoPose(geo(0, (u, v) => { const r = Math.hypot(u, v); return r > 6.4 && r < 8.6; }, 7.5, 7.5)), 0, 0, 0] })
  ),
  rewind: sprite({ a: s("sapphire", 1, 3, "......#/....###/..#####/#######/#######/#######/..#####/....###/......#"), b: s("sapphire", 8, 3, "......#/....###/..#####/#######/#######/#######/..#####/....###/......#") }, () =>
    tl(50, { a: [[1, 0], [2, 0], [0, 0], [-1, 0], [0, 0], [2, 0], [0, 0], [-1, 0], 0, 0], b: [[1, 0], [1, 0], [2, 0], [0, 0], [-1, 0], [2, 0], [2, 0], [0, 0], [-1, 0], 0] })
  ),
  captions: sprite({ card: box("coal", 0, 2, 16, 12), a: d("paper", 3, 6, "55.55555"), b: d("gold", 3, 10, "55555.55") }, () =>
    tl(60, { a: [-1, -2, null, null, null, { y: 10, g: ["55"] }, { y: 10, g: ["55.555"] }, { y: 10 }, { y: 9 }, { y: 8 }, 0, 0], b: [-1, -2, -3, -4, -4, -4, -4, -4, null, null, null, 0] })
  ),
  playonscreen: sprite({ foot: d("steel", 4, 13, "...33.../33333333"), frame: box("coal", 0, 1, 16, 12), view: pane("gem", 1, 2, 14, 10, 4), play: s("amethyst", 6, 3, "#..../###../####./#####/####./###../#....") }, () =>
    tl(55, { play: [[-1, 0], [-3, 0], [0, 0], [3, 0], [2, 0], [0, 0], [-1, 0], 0, 0], "frame view": [0, 0, 0, 0, [1, 0], [-1, 0], 0, 0, 0] })
  ),
  speakerlow: sprite({ back: s("coal", 1, 5, "###/###/###/###/###/###"), cone: s("sapphire", 3, 1, "....###/...####/..#####/.######/#######/#######/#######/#######/#######/#######/.######/..#####/...####/....###"), a: d("amethyst", 11, 6, "4./.4/.4/4."), b: off("amethyst"), c: off("amethyst") }, () => {
    const b: Key = { x: 13, y: 4, g: ["4.", ".4", ".4", ".4", ".4", ".4", ".4", "4."] }, c: Key = { x: 15, y: 2, g: ["4.", ".4", ".4", ".4", ".4", ".4", ".4", ".4", ".4", ".4", ".4", "4."] };
    return tl(70, { b: [b, b, b, b, null, null, null, null], c: [null, c, c, null, null, null, null, null], cone: [0, [-1, 0], 0, 0, 0, 0, 0, 0], a: [0, 0, 0, 0, 0, [-1, 0], 0, 0] });
  }),
  voicemode: sprite({ orb: disc("amethyst", 0, 0, 16), wave: d("paper", 3, 4, voice(2, 4, 3, 1).join("/")) }, () => {
    const say = (...h: number[]): Key => ({ g: voice(...h) }), its = { m: "sapphire" } as const;
    return tl(70, { wave: [say(4, 2, 3, 2), say(2, 4, 1, 3), say(3, 1, 4, 2), say(1, 3, 2, 1), say(1, 1, 1, 1), say(1, 1, 1, 1), say(1, 2, 3, 4), say(2, 4, 4, 2), say(4, 3, 1, 2), say(2, 1, 3, 4), 0, 0], orb: [0, 0, 0, 0, 0, 0, its, its, its, its, 0, 0] });
  }),
};
