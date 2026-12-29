import { d, disc, geo, geoPart, geoPose, hoop, off, pane, q, s, sprite, tl, wipe, box, squash, type Key, type Sprite } from "./kit";
import type { Part } from "../types";

const tick = ".......55/......555/55...555./555.555../.55555.../..555..../...5....";
const one = "55..../555.../.555../..555./...555/....55", two = "....55/...555/..555./.555../555.../55....";
const ringed = { r: 5.2, thick: 2.6, head: 0 };

/** Tips on its bottom corner: the right one, or the left when the angle is negative. */
const frame = (deg: number) => {
  const a = (deg * Math.PI) / 180, side = deg < 0 ? 1 : -1;
  const X = -6 * -side, Y = -6;
  const cx = 8 - X * 1 + (X * Math.cos(a) - Y * Math.sin(a)), cy = 14 + (X * Math.sin(a) + Y * Math.cos(a));
  return geo(deg, (u, v) => Math.max(Math.abs(u), Math.abs(v)) < 6 && Math.max(Math.abs(u), Math.abs(v)) > 3, cx, cy);
};
const dashes = (deg: number) => geo(deg, (u, v) => { const far = Math.hypot(u, v), a = ((Math.atan2(u, v) * 180) / Math.PI + 360) % 45; return far > 4.8 && far < 7 && a < 27; });
const beat = "....##........../....##........../...####........./...####........./...#.##........./..##.##......../..#..##......../###...##..#####/###...##.######/.......##.#...../.......####...../........##....../........##......";
const half = "....##........../...####........./####.##...#####/###...##.######/.......####...../........##......", flat = "################/################";
/** A disc without its bright spot, where that would run into a white mark. */
export const plain = (part: Part): Part => ({ ...part, g: part.g.map((row) => row.replaceAll("6", "5")) });
const sized = (w: number): Key => { const { x, y, g } = disc("leaf", 8 - w / 2, 8 - w / 2, w); return { x, y, g }; };

export const states: Record<string, Sprite> = {
  checkcircle: sprite({ body: disc("leaf", 1, 1, 14), tick: d("paper", 4, 5, tick) }, (p) =>
    tl(65, { body: [sized(12), sized(12), sized(12), 0, sized(16), 0, { shine: 6 }, { shine: 13 }, { shine: 20 }], tick: [null, wipe(p.tick, 2), wipe(p.tick, 5), 0, 0, 0, 0, 0, 0] })
  ),
  alertcircle: sprite({ body: disc("gold", 1, 1, 14), bar: d("clay", 7, 4, "11/11/11/11/11"), dot: d("clay", 7, 11, "11/11") }, () =>
    tl(70, { bar: [-1, -3, -4, -2, 1, -1, -2, 1, 0], dot: [0, 0, 0, 0, { x: 6, y: 12, g: ["1111"] }, 0, 0, { x: 6, y: 12, g: ["1111"] }, 0], body: [0, 0, 0, 0, 1, 0, 0, 1, 0] })
  ),
  errorcircle: sprite({ body: disc("ruby", 1, 1, 14), a: d("paper", 5, 5, one), b: d("paper", 5, 5, two) }, (p) =>
    tl(70, { a: [null, wipe(p.a, 3), 0, 0, 0, 0, 0, 0], b: [null, null, null, wipe(p.b, -3), 0, 0, 0, 0], all: [0, 0, [1, 1], 0, [-1, 1], [1, 0], [-1, 0], 0] })
  ),
  loading: sprite({ track: geoPart("paper", hoop(0, 359.9, ringed)), arc: { ...geoPart("amethyst", hoop(0, 120, ringed)), bare: true } }, () =>
    tl(60, { arc: Array.from({ length: 16 }, (_, i): Key => { const at = 45 * i, long = 120 + 60 * Math.sin((i / 16) * 2 * Math.PI * 2); return geoPose(hoop(at, at + long, ringed)); }) })
  ),
  circle: sprite({ a: geoPart("sapphire", hoop(0, 359.9, ringed)) }, () => tl(55, { a: [30, 90, 160, 230, 300, 345].map((to): Key => geoPose(hoop(0, to, ringed))).concat([geoPose(hoop(0, 359.9, { ...ringed, r: 6 })), geoPose(hoop(0, 359.9, { ...ringed, r: 4.7 })), 0]) })),
  square: sprite({ a: geoPart("amethyst", frame(0)) }, () => tl(65, { a: [10, 22, 28, 22, 8, 0, -8, -4, 0].map((deg): Key => (deg ? geoPose(frame(deg)) : 0)) })),
  addcircle: sprite({ more: { ...disc("gem", 4, 4, 7), g: [] }, body: plain(disc("sapphire", 1, 1, 14)), across: pane("paper", 4, 7, 8, 2, 6), up: pane("paper", 7, 4, 2, 8, 6) }, () => {
    const more = (dx: number, dy: number): Key => ({ x: 5 + dx, y: 4 - dy, g: disc("gem", 0, 0, 7).g });
    return tl(60, { more: [null, more(1, 1), more(4, 5), more(6, 6), more(5, 5), more(5, 5), more(3, 3), null, null], "body across up": [1, 0, [-2, 2], [-2, 2], [-1, 1], [-1, 1], 0, [1, -1], 0] });
  }),
  pulseline: sprite({ a: s("ruby", 0, 2, beat) }, () => tl(65, { a: [q(flat, { y: 8 }), q(flat, { y: 8 }), q(half, { y: 5 }), 0, 0, q(half, { y: 5 }), q(flat, { y: 8 }), q(half, { y: 5 }), 0] })),
  playcircle: sprite({ ring: off("leaf"), body: plain(disc("leaf", 1, 1, 14)), mark: d("paper", 6, 4, "5...../555.../55555./555555/555555/55555./555.../5.....") }, () =>
    tl(60, { mark: [0, [1, 0], 0, 0, 0, 0, 0, 0, 0], body: [{ x: 2, y: 2, g: plain(disc("leaf", 2, 2, 12)).g }, 0, 0, 0, 0, 0, 0, 0, 0], ring: [null, null, ...[60, 130, 200, 270, 330, 360].map((to): Key => geoPose(hoop(0, to - 0.1, { r: 8, thick: 1.2, head: 0 }))), null] })
  ),
  removecircle: sprite({ body: plain(disc("ruby", 1, 1, 14)), bar: pane("paper", 4, 7, 8, 2, 6), up: off("paper") }, () => {
    const up = Array(8).fill("66");
    return tl(60, { up: [{ x: 7, y: 4, g: up }, { x: 7, y: 4, g: up }, { x: 7, y: 5, g: up }, { x: 7, y: 1, g: up }, { x: 7, y: -3, g: up }, null, null, null], body: [0, 0, 1, -1, 0, 0, 0, 0], bar: [0, 0, 1, -1, 0, 0, 0, 0] });
  }),
  checkbox: sprite({ body: box("sapphire", 1, 1, 14, 14, 2), hole: { ...pane("paper", 3, 3, 10, 10, 5, 1), g: [] }, tick: d("paper", 4, 5, tick) }, (p) => {
    const hole = (w: number): Key => ({ x: 8 - w / 2, y: 8 - w / 2, g: Array(w).fill("5".repeat(w)) });
    return tl(60, { body: [squash(p.body, 0.86, 0.86), 0, 0, 0, squash(p.body, 0.86, 0.86), 0, squash(p.body, 1.1, 1.1), 0, 0], hole: [null, hole(6), hole(10), hole(10), hole(8), hole(4), null, null, null], tick: [null, null, null, null, null, null, wipe(p.tick, 4), -1, 0] }, { 3: 150 });
  }),
  pausecircle: sprite({ body: plain(disc("gold", 1, 1, 14)), a: d("clay", 5, 5, "11/11/11/11/11/11"), b: d("clay", 9, 5, "11/11/11/11/11/11") }, () => {
    const bar = (px: number, tall: number): Key => ({ x: px, y: 11 - tall, g: Array(tall).fill("11") });
    return tl(65, { a: [bar(5, 3), bar(5, 7), bar(5, 2), bar(5, 6), bar(5, 3), 0, 0, 0], b: [bar(9, 7), bar(9, 3), bar(9, 6), bar(9, 2), bar(9, 7), 0, 0, 0], body: [0, 0, 0, 0, 0, 1, -1, 0] });
  }),
  radioselected: sprite({ ring: geoPart("sapphire", hoop(0, 359.9, { ...ringed, r: 5.8, thick: 2 })), dot: disc("sapphire", 5, 5, 6) }, () =>
    tl(60, { dot: [null, [3, -9], [3, -5], [2, 0], [0, 1], [-2, 0], [-1, 1], [1, 0], 0], ring: [0, 0, 0, 0, 1, 0, 0, 0, 0] })
  ),
  arrowupcircle: sprite({ body: plain(disc("sapphire", 1, 1, 14)), arrow: d("paper", 5, 4, "..55../.5555./555555/..55../..55../..55../..55..") }, () =>
    tl(65, { arrow: [1, -1, -3, -3, -3, -1, 1, 0], body: [1, 1, 0, -2, -3, -1, 1, 0] })
  ),
  doublecheck: sprite({ a: d("sapphire", 0, 4, tick.replaceAll("5", "4")), b: d("sapphire", 6, 4, "......44./.....444/44..444./444444../.4444.../..44..../...4.....") }, (p) => {
    const grey = (part: "a" | "b", n: number): Key => ({ ...wipe(p[part], n), m: "steel" });
    return tl(65, { a: [null, grey("a", 3), grey("a", 6), grey("a", 9), grey("a", 9), grey("a", 9), grey("a", 9), 0, 0, 0], b: [null, null, null, null, grey("b", 3), grey("b", 6), grey("b", 9), grey("b", 9), 0, 0] }, { 6: 170 });
  }),
  dashedcircle: sprite({ a: geoPart("sapphire", dashes(0)) }, () => tl(60, { a: [6, 14, 24, 34, 42, 47, 45, 0].map((deg): Key => geoPose(dashes(deg))) })),
  stopsign: sprite({ sign: s("ruby", 1, 1, "....######..../...########.../..##########../.############./##############/##############/##############/##############/##############/##############/.############./..##########../...########.../....######...."), hand: d("paper", 4, 3, "...5.5../.5.5.5../.5.5.5.5/.5.5.5.5/.5555555/5.555555/55555555/.5555555/..55555./...555..") }, (p) =>
    tl(65, { hand: [squash(p.hand, 0.8, 0.8), squash(p.hand, 0.8, 0.8), squash(p.hand, 1.3, 1.3), squash(p.hand, 1.2, 1.2), 0, 0, 0], sign: [0, 0, 0, squash(p.sign, 0.9, 0.9), 0, squash(p.sign, 1.06, 1.06), 0] })
  ),
  addsquare: sprite({ body: box("leaf", 1, 1, 14, 14, 2), across: pane("paper", 4, 7, 8, 2, 6), up: pane("paper", 7, 4, 2, 8, 6) }, (p) => {
    const wide = (n: number): Key => ({ x: 8 - n / 2, y: 7, g: Array(2).fill("6".repeat(n)) }), tall = (n: number): Key => ({ x: 7, y: 8 - n / 2, g: Array(n).fill("66") });
    return tl(60, { across: [wide(4), wide(4), wide(10), wide(14), wide(14), wide(6), 0, 0], up: [tall(4), tall(4), tall(10), tall(14), tall(14), tall(6), 0, 0], body: [0, 0, 0, squash(p.body, 1.14, 1.14), squash(p.body, 1.14, 1.14), 0, 0, 0] });
  }),
  switch: sprite({ track: box("leaf", 0, 4, 16, 8, 3), knob: disc("paper", 8, 4, 8) }, () => {
    const grey: Key = { m: "steel" };
    return tl(60, { knob: [[-2, 0], [-6, 0], [-8, 0], [-8, 0], [-8, 0], [-5, 0], [-1, 0], [1, 0], 0], track: [0, 0, grey, grey, grey, grey, 0, 0, 0] }, { 3: 130 });
  }),
  exclamation: sprite({ bar: s("ruby", 6, 0, "####/####/####/####/####/####/.##./.##./.##."), dot: s("ruby", 6, 11, ".##./####/####/.##.") }, (p) =>
    tl(60, { bar: [1, -1, -3, -3, -1, 1, 0, -1, 0], dot: [squash(p.dot, 1.4, 0.6, 0.5, 1), -1, -1, 0, 0, squash(p.dot, 1.4, 0.6, 0.5, 1), 0, 0, 0] })
  ),
  removesquare: sprite({ a: box("ruby", 1, 1, 14, 14, 2), sign: d("paper", 4, 7, "55555555/55555555") }, (p) =>
    tl(55, { a: [squash(p.a, 1, 0.75), squash(p.a, 1.05, 0.4), squash(p.a, 1.1, 0.2), squash(p.a, 1.1, 0.2), squash(p.a, 1, 0.7), squash(p.a, 0.93, 1.1), squash(p.a, 1, 0.93), 0] })
  ),
  arrowleftcircle: sprite({ back: plain(disc("sapphire", 1, 1, 14)), arrow: d("paper", 4, 4, "...5..../..55..../.555..../55555555/55555555/.555..../..55..../...5....") }, () =>
    tl(55, { arrow: [[1, 0], [-1, 0], [-3, 0], [-4, 0], [-2, 0], [1, 0], 0, 0], back: [0, 0, [-1, 0], [-3, 0], [-2, 0], [1, 0], 0, 0] })
  ),
  arrowdowncircle: sprite({ back: plain(disc("amethyst", 1, 1, 14)), arrow: d("paper", 4, 4, "...55.../...55.../...55.../...55.../55555555/.555555./..5555../...55...") }, (p) =>
    tl(55, { back: [-2, -4, -4, -1, squash(p.back, 1.1, 0.8, 0.5, 1), -2, -2, 0, 0], arrow: [-2, -5, -5, -2, 3, 0, -3, 1, 0] })
  ),
  questionmark: sprite({ hook: s("sapphire", 3, 0, "..######../.########./###....###/###....###/......####/.....####./....###.../...###..../...###..../...###...."), dot: s("sapphire", 6, 12, ".##./####/.##.") }, (p) =>
    tl(60, { hook: [squash(p.hook, 0.4, 1), q("..######../.########./###....###/###....###/####....../.####...../...###..../....###.../....###.../....###..."), q("..######../.########./###....###/###....###/####....../.####...../...###..../....###.../....###.../....###..."), squash(p.hook, 0.4, 1), 0, -1, 0, 0], dot: [0, 0, 0, 0, 0, [0, -2], 0, 0] }, { 2: 130 })
  ),
};
