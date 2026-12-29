import { clamp, dent, eased, hop, knock, jelly, quick, ramp, rider, type Score } from "../score";
import type { Manner } from "../acting";
import { climb, pace, rise, writing } from "../lines";
import { path } from "../parts";
import { behind, sheet } from "./props";

const by = <T>(how: Manner, values: Record<Manner, T>) => values[how];

/** Back along its own line to the start, a breath, and up again. The same number moves the line and what rides it. */
const again = (ms: number, turnAt: number, from: number, to: number) => 1 - 0.94 * (ramp(ms, 0, turnAt, eased.soft) - ramp(ms, from, to, eased.soft));

const half = 21;
/** What a scaled thing has to move by to stay on the ground. */
const grounded = (tall: number) => half * (1 - tall);

/** Drawn on one clock, because their parts have to stay together. See score.ts. */
export const scored: Record<string, Score> = {
  // A crouch, a spinning throw, a landing with weight in it, and one small bounce
  random: quick(1.2, {
    ms: 1150,
    tracks: (how) => {
      const high = by(how, { glossy: 24, premium: 19, extra: 20, sticker: 27, twotone: 22, sketch: 24 });
      const turns = by(how, { glossy: 360, premium: 360, extra: 360, sticker: 720, twotone: 360, sketch: -360 });
      const up = 150, down = 720, last = 960;
      return {
        "0": {
          pivot: [32, 32],
          at: (ms) => {
            const press = 0.14 * dent(ms, 0, up + 60) + 0.17 * dent(ms, down - 20, down + 130) + 0.06 * dent(ms, last - 20, last + 130);
            const tall = 1 - press;
            return {
              y: grounded(tall) - high * hop(ms, up, down) - high * 0.17 * hop(ms, down + 50, last),
              turn: turns * ramp(ms, up, down, eased.even),
              wide: 1 + press * 0.8,
              tall,
            };
          },
        },
      };
    },
  }),
  // The arrow runs back down its line, then climbs it, and each bar rises as it goes over
  training: quick(1.15, {
    ms: 1300,
    tracks: (how) => {
      const ride = rider(climb), way = (ms: number) => again(ms, 360, 380, 1180);
      const bar = (from: number) => ({
        at: (ms: number) => {
          const low = by(how, { glossy: 0.45, premium: 0.5, extra: 0.5, sticker: 0.4, twotone: 0.47, sketch: 0.45 });
          return { tall: 1 - (1 - low) * (ramp(ms, 0, 360, eased.soft) - ramp(ms, from, from + 420, eased.over)), wide: 1 };
        },
      });
      return {
        "0": { pivot: [15.5, 53], ...bar(430) },
        "1": { pivot: [31.5, 53], ...bar(620) },
        "2": { pivot: [47.5, 53], ...bar(820) },
        "3.0": { at: (ms) => ({ drawn: way(ms) }) },
        "3.1": { pivot: [49, 5.5], at: (ms) => ride(way(ms)) },
      };
    },
  }),
  growth: quick(1.1, {
    ms: 1200,
    tracks: () => {
      const ride = rider(rise), way = (ms: number) => again(ms, 360, 380, 1180);
      return { "1.0": { at: (ms) => ({ drawn: way(ms) }) }, "1.1": { pivot: [50, 17], at: (ms) => ride(way(ms)) } };
    },
  }),
  // The marker rolls back to the first reading and traces the line to the latest one
  activity: quick(1.2, {
    ms: 1420,
    tracks: (how) => {
      const ride = rider(pace), way = (ms: number) => again(ms, 360, 380, 1180);
      const swell = by(how, { glossy: 0.24, premium: 0.14, extra: 0.16, sticker: 0.28, twotone: 0.2, sketch: 0.24 });
      return {
        "1": { at: (ms) => ({ drawn: way(ms) }) },
        "2": {
          pivot: [50, 18],
          at: (ms) => {
            const { x, y } = ride(way(ms));
            return { x, y, wide: 1 + swell * dent(ms, 1140, 1400) };
          },
        },
      };
    },
  }),
  // Lifts off, crosses to the start of the line while the old one fades, and writes it again
  edit: quick(1.35, {
    ms: 1700,
    tracks: (how) => {
      const ride = rider(writing), start = ride(0), lift = by(how, { glossy: 6, premium: 4, extra: 4.5, sticker: 7, twotone: 5, sketch: 6 });
      const way = (ms: number) => ramp(ms, 470, 1500, eased.soft);
      return {
        "1": { at: (ms) => (ms < 360 ? { seen: 1 - ramp(ms, 60, 300, eased.even) } : { seen: ms < 470 ? 0 : 1, drawn: way(ms) }) },
        "2": {
          pivot: [31, 46],
          at: (ms) => {
            if (ms < 470) {
              const over = ramp(ms, 0, 450);
              return { x: start.x * over, y: start.y * over - lift * hop(ms, 0, 460), turn: -7 * over };
            }
            const { x, y } = ride(way(ms));
            const along = way(ms);
            return { x, y, turn: -7 * (1 - along) + 4 * Math.sin(along * Math.PI * 4) * (1 - along) };
          },
        },
      };
    },
  }),
  // Flap up and over the back, the letter comes out of the pocket, is read, goes home, and gets its tick
  read: quick(1.45, {
    ms: 2100,
    cast: (p) => [
      behind(1, path("M8 18.5L28.5 4.2Q31.5 2 34.5 4.2L55 18.5Z", p.paper.shade, p.paper.line, 2.6)),
      behind(1, sheet(p, 13, 21, 37, 27)),
    ],
    tracks: (how) => {
      const rise = by(how, { glossy: 17, premium: 15, extra: 15, sticker: 18, twotone: 16, sketch: 17 });
      // 1 is shut, 0 is edge on, -1 is wide open
      const flap = (ms: number) => 1 - 2 * (ramp(ms, 120, 560) - ramp(ms, 1240, 1620));
      const out = (ms: number) => ramp(ms, 440, 820, eased.out) - ramp(ms, 1040, 1330);
      return {
        all: { pivot: [31.5, 52], at: (ms) => jelly(0.07 * dent(ms, 0, 260) + 0.11 * knock(ms, 1590, 2.6, 0.22)) },
        "2": { pivot: [31.5, 17], at: (ms) => ({ wide: 1, tall: Math.max(0.001, flap(ms)), seen: flap(ms) > 0 ? 1 : 0 }) },
        a: { pivot: [31.5, 17], at: (ms) => ({ wide: 1, tall: Math.max(0.001, -flap(ms)), seen: flap(ms) < 0 ? 1 : 0 }) },
        b: { at: (ms) => ({ y: -rise * out(ms), seen: flap(ms) < 1 ? 1 : 0 }) },
        "3": {
          pivot: [48, 45],
          at: (ms) => {
            const size = 1 - ramp(ms, 0, 160, eased.in) + ramp(ms, 1580, 1880, eased.over);
            return { wide: Math.max(0.001, size), seen: clamp(size * 8) };
          },
        },
      };
    },
  }),
};
