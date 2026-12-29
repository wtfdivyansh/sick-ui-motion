import type { Manner } from "../acting";
import { line, tile } from "../drawing";
import { bend, signed } from "../lines";
import { path } from "../parts";
import { clamp, dent, eased, fall, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { behind, sheet } from "./props";

/** How far each style goes: a sticker throws itself about, premium keeps its composure. */
export const zest: Record<Manner, number> = { glossy: 1, premium: 0.82, extra: 0.88, sticker: 1.15, twotone: 0.94, sketch: 1.05 };
export const tiny = (n: number) => Math.max(0.001, n);
const floor: [number, number] = [31.5, 52];

/** Mail and writing. Quick, one clear event, and the whole thing feels it. */
export const post: Record<string, Score> = {
  // Springs open, the letter shoots up and wobbles, and is swallowed again with a gulp
  mail: {
    ms: 1300,
    cast: (p) => [
      behind(1, path("M8 18.5L28.5 4.2Q31.5 2 34.5 4.2L55 18.5Z", p.blue.shade, p.blue.line, 2.6)),
      behind(1, sheet(p, 13, 21, 37, 27)),
    ],
    tracks: (how) => {
      const z = zest[how];
      const flap = (ms: number) => 1 - 2 * (ms < 700 ? spring(ms, 90, 3.2, 0.42) : 1 - ramp(ms, 700, 860, eased.in));
      const out = (ms: number) => (ms < 640 ? spring(ms, 170, 2.7, 0.3) : 1 - ramp(ms, 640, 790, eased.in));
      return {
        all: { pivot: floor, at: (ms) => jelly(z * (0.12 * dent(ms, 0, 190) - 0.08 * dent(ms, 150, 380) + 0.2 * knock(ms, 800, 3.6, 0.2))) },
        "2": { pivot: [31.5, 17], at: (ms) => ({ wide: 1, tall: tiny(flap(ms)), seen: flap(ms) > 0 ? 1 : 0 }) },
        a: { pivot: [31.5, 17], at: (ms) => ({ wide: 1, tall: tiny(-flap(ms)), seen: flap(ms) < 0 ? 1 : 0 }) },
        b: { pivot: [31.5, 46], at: (ms) => ({ y: -15 * z * out(ms), turn: 7 * z * knock(ms, 230, 2.6, 0.18) * out(ms), seen: flap(ms) < 1 ? 1 : 0 }) },
      };
    },
  },
  // The love letter ducks, pops up for a look round while its heart thumps, and drops back in
  envelope: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], beat = (ms: number) => ({ wide: 1 + z * (0.34 * dent(ms, 170, 350) + 0.24 * dent(ms, 360, 520) + 0.12 * knock(ms, 640, 3.6)) });
      return {
        all: { pivot: [32, 55], at: (ms) => jelly(z * (0.1 * dent(ms, 0, 180) + 0.18 * knock(ms, 620, 3.8, 0.2))) },
        "0.1": {
          pivot: [32, 44],
          at: (ms) => ({ y: 4 * dent(ms, 0, 200) - (ms < 520 ? 9 * spring(ms, 110, 3, 0.3) : 9 * fall(ms, 520, 630)), turn: 9 * z * knock(ms, 150, 2.4, 0.12) * (1 - ramp(ms, 460, 620)) }),
        },
        "0.3": { pivot: [32, 45], at: beat },
      };
    },
  },
  // A new sheet drops in on top of the last one and the tray takes the weight
  inbox: {
    ms: 1050,
    cast: ({ paper, blue }) => [behind(2, { tag: "g", attrs: {}, children: [tile(16, 9, 32, 36, 5, paper), line("M22 17H41M22 24H37", blue.line, 2.7)] })],
    tracks: (how) => {
      const z = zest[how], hit = 300;
      return {
        all: { pivot: [32, 55], at: (ms) => jelly(z * 0.24 * knock(ms, hit, 3.4, 0.2)) },
        "1": { at: (ms) => ({ y: 9 * ramp(ms, hit - 20, hit + 70, eased.out), seen: 1 - ramp(ms, hit + 40, hit + 90, eased.even) + ramp(ms, 880, 890, eased.even) }) },
        a: {
          pivot: [32, 26],
          at: (ms) => ({ y: -30 * fall(ms, 0, hit) + 4 * z * knock(ms, hit, 3, 0.22), turn: -13 * z * fall(ms, 0, hit) + 3 * knock(ms, hit, 3.4, 0.2), seen: ramp(ms, 0, 70, eased.even) * (ms > 1040 ? 0 : 1) }),
        },
      };
    },
  },
  // The red dot leaps up and lands on the corner, which dips under it. Twice.
  unread: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], land = 420, again = 640;
      const dip = (ms: number) => 9 * z * knock(ms, land, 2.8, 0.22) + 3.5 * z * knock(ms, again, 3.4, 0.24);
      const air = (ms: number) => 17 * z * hop(ms, 90, land) + 6 * z * hop(ms, land, again);
      const env = { pivot: [14, 52] as [number, number], at: (ms: number) => ({ turn: dip(ms) - 3 * z * dent(ms, 60, 260) }) };
      return {
        "0": env,
        "1": env,
        "2": env,
        "3": {
          pivot: [49, 25],
          at: (ms) => {
            const flat = 0.3 * dent(ms, 0, 130) + 0.36 * dent(ms, land - 15, land + 110) + 0.18 * dent(ms, again - 10, again + 100) - 0.14 * dent(ms, 110, 260);
            return { y: -air(ms) + 0.55 * dip(ms), ...jelly(flat) };
          },
        },
      };
    },
  },
  // Two quick strokes with a hop between them
  drafts: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const one = (ms: number) => ramp(ms, 210, 420, eased.soft), two = (ms: number) => ramp(ms, 540, 780, eased.soft);
      const old = (ms: number) => 1 - ramp(ms, 20, 130, eased.even);
      return {
        all: { pivot: floor, at: (ms) => jelly(z * (0.07 * dent(ms, 160, 300) + 0.13 * knock(ms, 790, 4, 0.2))) },
        "3": { at: (ms) => (ms < 170 ? { seen: old(ms) } : { seen: ms < 210 ? 0 : 1, drawn: one(ms) }) },
        "4": { at: (ms) => (ms < 170 ? { seen: old(ms) } : { seen: ms < 540 ? 0 : 1, drawn: two(ms) }) },
        "5": {
          pivot: [29, 46.5],
          at: (ms) => {
            const home = { x: 0, y: 0 }, a = { x: -17, y: -6.5 }, b = { x: -4, y: -6.5 }, c = { x: -17, y: 0 };
            const go = (from: typeof a, to: typeof a, t: number, up = 0) => ({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t - up });
            const spot =
              ms < 210 ? go(home, a, ramp(ms, 0, 200, eased.soft), 7 * z * hop(ms, 0, 210)) : ms < 420 ? go(a, b, one(ms)) : ms < 540 ? go(b, c, ramp(ms, 420, 540, eased.soft), 5 * z * hop(ms, 420, 540)) : go(c, home, two(ms));
            return { ...spot, y: spot.y - 5 * z * hop(ms, 780, 960), turn: z * (-10 * dent(ms, 0, 260) + 9 * (dent(ms, 210, 430) + dent(ms, 540, 780)) - 11 * knock(ms, 790, 3.2, 0.22)) };
          },
        },
      };
    },
  },
  // The hand races round, the clock goes off, and the envelope jumps
  sendlater: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], ding = 430, down = 740;
      const env = {
        pivot: floor,
        at: (ms: number) => {
          const press = z * (0.13 * dent(ms, ding - 60, ding + 90) + 0.17 * knock(ms, down, 4, 0.2));
          return { y: -11 * z * hop(ms, ding + 40, down), ...jelly(press) };
        },
      };
      return {
        "0": env,
        "1": env,
        "2": env,
        "3": {
          pivot: [45, 43],
          at: (ms) => ({ y: -5 * z * hop(ms, ding + 80, down + 40), wide: 1 - 0.1 * dent(ms, 0, 300) + 0.24 * z * knock(ms, ding, 3.4, 0.2), turn: 13 * z * knock(ms, ding, 7, 0.09) }),
        },
        "3.2": { pivot: [0, 0], at: (ms) => ({ turn: 360 * ramp(ms, 30, ding + 20, eased.soft) }) },
        "3.3": { pivot: [0, 0], at: (ms) => ({ turn: 1080 * ramp(ms, 0, ding, eased.soft) + 26 * knock(ms, ding, 4, 0.18) }) },
      };
    },
  },
  // Signed in one go. The pen flicks off the end and the line under it twangs
  signature: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], ride = rider(signed), start = ride(0), from = 170, to = 800;
      const way = (ms: number) => ramp(ms, from, to, eased.soft);
      return {
        "0": { pivot: [32, 55], at: (ms) => ({ y: 3.4 * z * knock(ms, to, 5, 0.14), wide: 1 + 0.05 * knock(ms, to, 5, 0.14), tall: 1 }) },
        "1": { at: (ms) => (ms < 120 ? { seen: 1 - ramp(ms, 10, 110, eased.even) } : { seen: ms < from ? 0 : 1, drawn: way(ms) }) },
        "2": {
          pivot: [43, 43],
          at: (ms) => {
            if (ms < from) {
              const over = ramp(ms, 0, from, eased.soft);
              return { x: start.x * over, y: start.y * over - 6 * z * hop(ms, 0, from), turn: -10 * over };
            }
            const { x, y } = ride(way(ms));
            return { x, y: y - 8 * z * hop(ms, to, to + 190), turn: -10 * (1 - way(ms)) + 14 * z * knock(ms, to, 3, 0.22) };
          },
        },
      };
    },
  },
  // Stabs the anchor point, which pops, and pulls a curve out of it
  nib: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], ride = rider(bend), hit = 230, end = 600;
      const back = (ms: number) => 1 - ramp(ms, 0, hit, eased.in), out = (ms: number) => ramp(ms, hit + 60, end, eased.out);
      const way = (ms: number) => (ms < hit ? back(ms) : out(ms));
      return {
        "0": { at: (ms) => ({ drawn: way(ms), seen: way(ms) < 0.02 ? 0 : 1 }) },
        "1": { pivot: [9.5, 9.5], at: (ms) => ({ wide: 1 + 0.75 * z * knock(ms, hit, 3.2, 0.2), turn: 90 * spring(ms, hit, 2.6, 0.4) * (ms > 900 ? 0 : 1) }) },
        "2": {
          pivot: [21.75, 26.5],
          at: (ms) => {
            const { x, y } = ride(way(ms));
            return { x, y, turn: z * (9 * dent(ms, 0, hit + 40) - 13 * knock(ms, end - 90, 3, 0.22)), wide: 1 + 0.1 * dent(ms, 0, hit) - 0.16 * z * dent(ms, hit - 20, hit + 100) };
          },
        },
      };
    },
  },
  // A hard first swing, with the clapper always late
  bell: {
    ms: 1200,
    cast: (p) => [line("M7 17Q2 25 5 34", p.gold.line, 3), line("M57 17Q62 25 59 34", p.gold.line, 3)],
    tracks: (how) => {
      const z = zest[how], hz = 3.1, swing = (ms: number) => 27 * z * knock(ms, 40, hz, 0.115);
      const wave = (side: number, ...at: number[]) => (ms: number) => ({ seen: Math.max(...at.map((t) => dent(ms, t, t + 190))), x: side * 4 * Math.max(...at.map((t) => ramp(ms, t, t + 190, eased.out) * (ms < t + 190 ? 1 : 0))) });
      return {
        "0": { pivot: [32, 7], at: (ms) => ({ turn: swing(ms), y: -3 * z * dent(ms, 0, 200) }) },
        "0.0": { pivot: [32, 30], at: (ms) => ({ turn: -1.5 * swing(ms - 75) }) },
        a: { at: wave(-1, 90, 410) },
        b: { at: wave(1, 250, 570) },
      };
    },
  },
  // Pulls back, is gone, and comes in from behind too fast to stop in time
  send: {
    ms: 1050,
    cast: (p) => [behind(0, line("M4 47L15 39", p.blue.shade, 3)), behind(0, line("M11 58L24 47", p.blue.shade, 3))],
    tracks: (how) => {
      const z = zest[how], go = 130, gone = 300, back = 330;
      const far = (ms: number) => (ms < gone ? -7 * z * ramp(ms, 0, go, eased.out) * (1 - ramp(ms, go, go + 40)) + 46 * ramp(ms, go, gone, eased.in) : -42 * (1 - spring(ms, back, 2.3, 0.36)));
      const dash = (late: number) => (ms: number) => ({ x: 10 - 26 * ramp(ms, back + late, back + late + 260, eased.out), y: -10 + 26 * ramp(ms, back + late, back + late + 260, eased.out), seen: dent(ms, back + late, back + late + 260) });
      return {
        "0": {
          pivot: [30, 34],
          at: (ms) => ({
            x: far(ms),
            y: -far(ms),
            turn: z * (-7 * dent(ms, 0, go + 60) + 12 * knock(ms, back + 110, 2.6, 0.2)),
            wide: 1 - 0.14 * dent(ms, 0, go + 40) - (ms < gone ? 0.5 * ramp(ms, go, gone, eased.in) : 0.35 * (1 - ramp(ms, back, back + 160, eased.out))) + 0.12 * knock(ms, back + 150, 3.2, 0.2),
            seen: clamp(ms < gone ? 1 - ramp(ms, gone - 70, gone, eased.even) : ramp(ms, back, back + 60, eased.even)),
          }),
        },
        a: { at: dash(40) },
        b: { at: dash(90) },
      };
    },
  },
};
