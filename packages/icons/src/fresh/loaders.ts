import { inTone } from "../illustrated/drawing";
import { box, oval, pearl, tube } from "../illustrated/parts";
import { dent, eased, ramp, type Frame, type Track } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { box as slab, d, disc, geoPart, hoop, pane } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

/* Ten loaders. Each is one people already know when it stands still, and every score ends exactly where it began. */

const TURN = 2 * Math.PI;
const around = (i: number, of: number, r: number): [number, number] => [32 + r * Math.sin((TURN * i) / of), 32 - r * Math.cos((TURN * i) / of)];
const n = (v: number) => +v.toFixed(2);
/** How long ago the light passed place i of 8, as a share of a round. */
const since = (ms: number, loop: number, i: number, head = 3) => (((((ms / loop) * 8 + head - i) % 8) + 8) % 8) / 8;
/** Down from full to `low`, and quickly up again just before the light is back. */
const trail = (age: number, low: number) => low + (1 - low) * Math.max((1 - age) ** 1.7, ramp(age, 0.9, 1, eased.soft));

const arc = (r: number, from: number, to: number) => {
  const at = (deg: number) => { const a = (deg * Math.PI) / 180; return `${n(32 + r * Math.sin(a))} ${n(32 - r * Math.cos(a))}`; };
  return `M${at(from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(to)}`;
};

/** The lying eight, and where a share of the way round it is. */
const eight = (share: number): [number, number] => {
  const t = TURN * share, by = 1 + Math.sin(t) ** 2;
  return [32 + (27 * Math.cos(t)) / by, 32 + (33 * Math.sin(t) * Math.cos(t)) / by];
};
const EIGHT = `M${Array.from({ length: 48 }, (_, i) => eight(i / 48).map(n).join(" ")).join("L")}Z`;

/** Where each bead of the eight starts, and its size. */
const BEADS_OF_EIGHT: [number, number][] = [[0.2, 4.3], [0.128, 3.6], [0.066, 2.9]];

const corners: [number, number][] = [[6, 6], [34, 6], [34, 34], [6, 34]];
/** The steps of a pixel part: one for each of eight places the light can be. */
const lit = (i: number, rest: number) => [...Array(8).keys()].map((k) => `${k * 4} l${[2, 1, 0, 0, -1, -1, -2, -2][(k + 3 - i + 8) % 8] - rest} cut`).join("|") + "|32";
const restOf = (i: number) => [2, 1, 0, 0, -1, -1, -2, -2][(3 - i + 8) % 8];
const tone = (mask: string, i: number) => mask.replaceAll("#", String(4 + restOf(i)));
const SPOKES: [number, number, string][] = [[7, 0, "##/##/##/##/##"], [10, 2, "..##/.###/###./##.."], [11, 7, "#####/#####"], [10, 10, "##../###./.###/..##"], [7, 11, "##/##/##/##/##"], [2, 10, "..##/.###/###./##.."], [0, 7, "#####/#####"], [2, 2, "##../###./.###/..##"]];
const BEADS: [number, number][] = [[7, 0], [11, 2], [13, 7], [11, 11], [7, 13], [2, 11], [0, 7], [2, 2]];
/** Lit on its left and with no outline, so the gap to the next one stays open. */
const bar = (m: "ruby" | "gold" | "leaf" | "sapphire", x: number, y: number, high: number) => d(m, x, y, Array(high).fill("543").join("/"));
const names = [..."abcdefgh"];

export const loaders: FreshSet = {
  // The light runs round, and each spoke reaches out as it passes
  loadspokes: {
    label: "Spinner",
    draw: (p) => names.map((_, i) => { const [x, y] = around(i, 8, 12), [u, v] = around(i, 8, 24.5); return tube(p.blue, `M${n(x)} ${n(y)}L${n(u)} ${n(v)}`, 8); }),
    score: {
      ms: 1120,
      loop: true,
      tracks: (how) => Object.fromEntries(names.map((_, i): [string, Track] => [String(i), { pivot: [32, 32], at: (ms) => { const age = since(ms, 1120, i); return { seen: trail(age, 0.26), wide: 1 + 0.11 * zest[how] * Math.max(Math.exp(-age * 9), ramp(age, 0.92, 1, eased.soft)) }; } }])),
    },
    art: Object.fromEntries(SPOKES.map(([x, y, mask], i) => [names[i], d("sapphire", x, y, tone(mask, i))])),
    act: { tracks: Object.fromEntries(names.map((name, i) => [name, lit(i, restOf(i))])) },
  },
  // One goes round while the other comes back, and they breathe as they pass
  loadarcs: {
    label: "Double spinner",
    draw: (p) => [tube(p.violet, arc(23.5, 20, 250), 9), tube(p.gold, arc(11, 200, 410), 8)],
    score: {
      ms: 1800,
      loop: true,
      tracks: (how) => {
        const round = (ms: number) => 0.55 * (ms / 1800) + 0.45 * ramp(ms, 0, 1800, eased.soft);
        return {
          "0": { pivot: [32, 32], at: (ms) => ({ turn: 720 * round(ms), wide: 1 - 0.05 * zest[how] * dent(ms, 500, 1300) }) },
          "1": { pivot: [32, 32], at: (ms) => ({ turn: -720 * round(ms), wide: 1 + 0.14 * zest[how] * dent(ms, 500, 1300) }) },
        };
      },
    },
    art: { a: { ...geoPart("amethyst", hoop(20, 250, { r: 6.7, thick: 2.2, head: 0 })), bare: true }, b: { ...geoPart("gold", hoop(200, 410, { r: 2.9, thick: 1.9, head: 0 })), bare: true } },
    act: { tracks: { a: "@8,8 0|32 r360 lin", b: "@8,8 0|32 r-360 lin" } },
  },
  // Each one crouches, jumps and lands soft, a beat after the one before it
  loaddots: {
    label: "Three dot loader",
    draw: (p) => [pearl(12, 36, 8, p.blue), pearl(32, 36, 8, p.gold), pearl(52, 36, 8, p.red)],
    score: {
      ms: 1150,
      loop: true,
      tracks: (how) => Object.fromEntries([12, 32, 52].map((x, i): [string, Track] => {
        const from = 60 + i * 165, z = zest[how];
        return [String(i), { pivot: [x, 44], at: (ms) => {
          const t = Math.min(1, Math.max(0, (ms - from - 110) / 400)), low = dent(ms, from, from + 150) + 0.9 * dent(ms, from + 490, from + 680);
          return { y: -21 * z * 4 * t * (1 - t), wide: 1 + 0.16 * z * low - 0.07 * dent(ms, from + 110, from + 330), tall: 1 - 0.22 * z * low + 0.12 * dent(ms, from + 110, from + 330) };
        } }];
      })),
    },
    art: { a: disc("sapphire", 0, 7, 5), b: disc("gold", 6, 7, 5), c: disc("ruby", 12, 7, 5) },
    act: { tracks: { a: "0|2 h.8 cut|4 y-3 out|6 y-5 out|8 y-3 in|10 in|12 h.8 cut|14|28", b: "0|4|6 h.8 cut|8 y-3 out|10 y-5 out|12 y-3 in|14 in|16 h.8 cut|18|28", c: "0|8|10 h.8 cut|12 y-3 out|14 y-5 out|16 y-3 in|18 in|20 h.8 cut|22|28" } },
  },
  // A swell runs round the ring
  loadround: {
    label: "Dot ring",
    draw: (p) => names.map((_, i) => pearl(...around(i, 8, 22.5), 6.3, p.green)),
    score: {
      ms: 1200,
      loop: true,
      tracks: (how) => Object.fromEntries(names.map((_, i): [string, Track] => [String(i), { pivot: around(i, 8, 22.5), at: (ms) => { const age = since(ms, 1200, i, 0); return { wide: (0.98 + 0.12 * zest[how]) * trail(age, 0.4), seen: trail(age, 0.55) }; } }])),
    },
    art: Object.fromEntries(BEADS.map(([x, y], i) => [names[i], d("leaf", x, y, tone(i % 2 ? "###/###/###" : i % 4 ? "###/###/###" : "###/###/###", i))])),
    act: { tracks: Object.fromEntries(names.map((name, i) => [name, lit(i, restOf(i))])) },
  },
  // A wave goes through them from left to right
  loadbars: {
    label: "Bar loader",
    draw: (p) => [p.red, p.gold, p.green, p.blue].map((ink, i) => box(ink, 5.5 + i * 14.4, 9, 9.8, 46, 4.9)),
    score: {
      ms: 1100,
      loop: true,
      tracks: () => Object.fromEntries([0, 1, 2, 3].map((i): [string, Track] => [String(i), { pivot: [10.4 + i * 14.4, 32], at: (ms): Frame => ({ wide: 1, tall: 0.68 + 0.32 * Math.cos(TURN * (ms / 1100 - i * 0.17) + 1.1) }) }])),
    },
    art: { a: bar("ruby", 0, 3, 10), b: bar("gold", 4, 1, 14), c: bar("leaf", 8, 3, 10), e: bar("sapphire", 12, 5, 6) },
    act: { tracks: { a: "@c 0|4 h.6|8 h.4|12 h.6|16 h1|20 h1.3|24", b: "@c 0|4 h.8|8 h.5|12 h.3|16 h.5|20 h.8|24", c: "@c 0|4 h1.4|8 h1|12 h.6|16 h.4|20 h.6|24", e: "@c 0|4 h1.6|8 h2.2|12 h1.6|16 h1|20 h.7|24" } },
  },
  // It stretches as it speeds up and is short again when it turns back
  loadprogress: {
    label: "Progress loader",
    draw: (p) => [box(p.paper, 3, 22, 58, 20, 10), box(p.green, 8, 27, 16, 10, 5)],
    score: {
      ms: 1700,
      loop: true,
      tracks: (how) => {
        const go = (ms: number, late: number) => ramp(ms, late, late + 620, eased.both) - ramp(ms, 850 + late, 1470 + late, eased.both);
        return { "1": { pivot: [16, 32], at: (ms) => {
          const first = go(ms, 0), last = go(ms, 210), right = Math.max(first, last), left = Math.min(first, last);
          return { x: 16 * (first + last), wide: 1 + 2 * (right - left), tall: 1 - 0.16 * zest[how] * (right - left) };
        } } };
      },
    },
    art: { track: slab("paper", 0, 5, 16, 6), fill: pane("leaf", 2, 7, 4, 2, 4) },
    act: { tracks: { fill: "0|4 x2 w1.8|8 x5 w2.2|12 x7 w1.6|16 x8|22 x8|26 x6 w1.8|30 x3 w2.2|34 x1 w1.6|38|42" } },
  },
  // All four move up one place, tucked in so that they clear each other
  loadsquares: {
    label: "Square loader",
    draw: (p) => [p.green, p.gold, p.red, p.blue].map((ink, i) => inTone({ tint: i % 2 ? 0 : 1 }, box(ink, ...corners[i], 24, 24, 7.5))),
    score: {
      ms: 2000,
      loop: true,
      tracks: (how) => Object.fromEntries(corners.map(([x, y], i): [string, Track] => [String(i), { pivot: [x + 12, y + 12], at: (ms) => {
        const step = Math.min(3, Math.floor(ms / 500)), t = ramp(ms - step * 500, 30, 400, eased.both), a = corners[(i + step) % 4], b = corners[(i + step + 1) % 4], u = ms - step * 500;
        return { x: a[0] + (b[0] - a[0]) * t - x, y: a[1] + (b[1] - a[1]) * t - y, wide: 1 - 0.4 * dent(u, 20, 410) + 0.05 * zest[how] * dent(u, 360, 500) };
      } }])),
    },
    art: { a: slab("leaf", 0, 0, 7, 7), b: slab("gold", 9, 0, 7, 7), c: slab("ruby", 9, 9, 7, 7), e: slab("sapphire", 0, 9, 7, 7) },
    act: { tracks: { a: "@c 0|4 x5 w.7 h.7|6 x9|10 x9|14 x9 y5 w.7 h.7|16 x9 y9|20 x9 y9|24 x4 y9 w.7 h.7|26 y9|30 y9|34 y4 w.7 h.7|36|40", b: "@c 0|4 y5 w.7 h.7|6 y9|10 y9|14 x-5 y9 w.7 h.7|16 x-9 y9|20 x-9 y9|24 x-9 y4 w.7 h.7|26 x-9|30 x-9|34 x-4 w.7 h.7|36|40", c: "@c 0|4 x-5 w.7 h.7|6 x-9|10 x-9|14 x-9 y-5 w.7 h.7|16 x-9 y-9|20 x-9 y-9|24 x-4 y-9 w.7 h.7|26 y-9|30 y-9|34 y-4 w.7 h.7|36|40", e: "@c 0|4 y-5 w.7 h.7|6 y-9|10 y-9|14 x5 y-9 w.7 h.7|16 x9 y-9|20 x9 y-9|24 x9 y-4 w.7 h.7|26 x9|30 x9|34 x4 w.7 h.7|36|40" } },
  },
  // Three beads follow each other round the lying eight, closer in the bends
  loadinfinity: {
    label: "Infinity loader",
    draw: (p) => [tube(p.paper, EIGHT, 12), ...BEADS_OF_EIGHT.map(([at, r]) => inTone({ tint: 1, gap: false }, oval(...(eight(at).map(n) as [number, number]), r, r, p.rose.base)))],
    score: {
      ms: 1900,
      loop: true,
      tracks: () => Object.fromEntries(BEADS_OF_EIGHT.map(([at], i): [string, Track] => { const home = eight(at); return [String(i + 1), { pivot: home, at: (ms) => { const [x, y] = eight(at + ms / 1900 + 1); return { x: x - home[0], y: y - home[1] }; } }]; })),
    },
    art: { track: d("steel", 0, 4, "..444....444../.4...4..4...4./4.....44.....4/4.....44.....4/4.....44.....4/.4...4..4...4./..444....444.."), a: pane("pink", 0, 6, 2, 2, 4), b: pane("pink", 1, 4, 2, 2, 3) },
    act: { tracks: { a: "0|4 x3 y3 lin|8 x6 lin|12 x9 y-3 lin|16 x12 lin|20 x9 y3 lin|24 x6 lin|28 x3 y-3 lin|32", b: "0|4 x-1 y3 lin|8 x3 y5 lin|12 x5 y2 lin|16 x8 y-1 lin|20 x11 y2 lin|24 x8 y5 lin|28 x5 y2 lin|32" } },
  },
  // A beat in the middle sends a ring out, and the next one follows
  loadpulse: {
    label: "Pulse loader",
    draw: (p) => [oval(32, 32, 26, 26, "none", p.red.base, 4.6), oval(32, 32, 26, 26, "none", p.red.base, 4.6), pearl(32, 32, 9, p.red)],
    score: {
      ms: 1700,
      loop: true,
      tracks: (how) => {
        const ring = (late: number): Track => ({ pivot: [32, 32], at: (ms) => { const t = (ms / 1700 + late) % 1; return { wide: 0.3 + 0.76 * eased.out(t), seen: Math.min(1, t * 12) * (1 - t) ** 0.8 }; } });
        return { "0": ring(0.64), "1": ring(0.14), "2": { pivot: [32, 32], at: (ms) => { const t = (ms % 850) / 850, beat = ((t + 0.42) % 1) * 850; return { wide: 1 - 0.13 * zest[how] * dent(beat, 260, 480) + 0.2 * zest[how] * dent(beat, 420, 720) }; } } };
      },
    },
    art: { far: { ...geoPart("ruby", hoop(0, 359.9, { r: 7.2, thick: 1.2, head: 0 })), bare: true }, near: { ...geoPart("ruby", hoop(0, 359.9, { r: 4.8, thick: 1.3, head: 0 })), bare: true }, dot: disc("ruby", 5, 5, 6) },
    act: { tracks: { dot: "@c 0 w1.2 h1.2 cut|4|16 w.8 h.8 cut|18 w1.2 h1.2 cut|22|32", near: "0|2 s0|4 s1|8 s0|20 s1|24 s0|28 s1|32", far: "0|2|4 s0|8 s1|12 s0|24 s1|28 s0|32" } },
  },
  // They change places all the time: the near one passes below, the far one above
  loadswap: {
    label: "Swap loader",
    draw: (p) => [pearl(17, 32, 10.5, p.blue), inTone({ tint: 1 }, pearl(47, 32, 10.5, p.gold))],
    score: {
      ms: 1400,
      loop: true,
      tracks: (how) => {
        const way = (ms: number) => TURN * (0.62 * (ms / 1400) + 0.19 * (ramp(ms, 0, 700, eased.soft) + ramp(ms, 700, 1400, eased.soft)));
        const ball = (x: number, side: number): Track => ({ pivot: [x, 32], at: (ms) => ({ x: side * 15 * (1 - Math.cos(way(ms))), y: side * 12.5 * Math.sin(way(ms)), wide: 1 + side * 0.26 * zest[how] * Math.sin(way(ms)) }) });
        return { "0": ball(17, 1), "1": ball(47, -1) };
      },
    },
    art: { b: disc("gold", 9, 5, 7), a: disc("sapphire", 0, 5, 7) },
    act: { tracks: { a: "@c 0|2 x1 y3 lin|4 x4 y5 lin|6 x8 y3 lin|8 x9 lin|10 x9|12 x8 y-3 lin|14 x5 y-4 w.8 h.8 lin|16 x1 y-3 lin|18 lin|20", b: "@c 0|2 x-1 y-3 lin|4 x-4 y-4 w.8 h.8 lin|6 x-8 y-3 lin|8 x-9 lin|10 x-9|12 x-8 y3 lin|14 x-5 y5 lin|16 x-1 y3 lin|18 lin|20" } },
  },
};
