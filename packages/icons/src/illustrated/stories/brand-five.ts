import { dent, eased, hop, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { zest } from "./post";

const mid: Spot = [32, 32];

export const brandFive: Record<string, Score> = {
  // The lines are drawn in, and shoot out again one after the other
  linearlogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const long = (middle: number, on: number) => ({ at: (ms: number) => ({ seen: ms > 185 && ms < on + 12 ? 0 : 1 }), bend: (x: number, y: number, ms: number): Spot => { const t = 1 - 0.97 * ramp(ms, 0, 200, eased.in) + 0.97 * spring(ms, on, 2.7, 0.52), s = ((x + y) / 2 - middle) * (t - 1); return [x + s, y + s]; } });
      return { "0": { pivot: mid, at: (ms) => { const push = -1.6 * dent(ms, 40, 260) + [270, 390, 510].reduce((n, at) => n + 1.3 * knock(ms, at, 3.4, 0.35), 0); return { x: z * push, y: -z * push }; } }, "1": long(32, 260), "2": long(32, 380), "3": long(32, 500) };
    },
  },
  // A lens goes over the word, and every letter gets big under it
  zoomlogo: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how];
      const at = (ms: number) => 2 + 64 * ramp(ms, 30, 560, eased.soft) - 64 * ramp(ms, 600, 1130, eased.soft);
      const letter = (x: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => { const d = x - at(ms), near = Math.exp(-(d * d) / 90) * ramp(ms, 20, 120) * (1 - ramp(ms, 1030, 1130)); return { wide: 1 + 0.42 * z * near, x: 1.8 * z * (d / 12) * Math.exp(-(d * d) / 260) * ramp(ms, 20, 120) * (1 - ramp(ms, 1030, 1130)) }; } });
      return { "1": letter(13), "2": letter(23.5), "3": letter(35), "4": letter(48.8) };
    },
  },
  // The two become one, and part again
  mastercardlogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], away = 460, r = 17.92, half = 11.08;
      const shift = (ms: number) => half * (ramp(ms, 20, 300, eased.in) - spring(ms, away, 2.3, 0.34)) - 1.2 * z * dent(ms, 0, 120);
      const press = (ms: number) => 1 + 0.07 * z * dent(ms, 270, away);
      return {
        "0": { pivot: mid, at: (ms) => ({ x: shift(ms), wide: press(ms) }) },
        "1": { pivot: mid, at: (ms) => ({ x: -shift(ms), wide: press(ms) }) },
        // where two circles overlap follows from how far apart they are
        "2": { pivot: mid, at: (ms) => ({ wide: press(ms) }), bend: (x, y, ms) => { const d = Math.max(0, half - shift(ms)), high = ((y - 32) * Math.sqrt(r * r - d * d)) / 14.08; return [32 + Math.sign(Math.round((x - 32) * 10)) * Math.max(0, Math.sqrt(Math.max(0, r * r - high * high)) - d), 32 + high]; } },
      };
    },
  },
  // Written by hand, from the C to the a
  canvalogo: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], from = 200, to = 900;
      const edge = (ms: number) => (ms < from ? 53 - 43 * ramp(ms, 0, 170, eased.in) : 10 + 43 * ramp(ms, from, to, eased.soft));
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.05 * z * dent(ms, 0, from + 60) + 0.06 * z * knock(ms, to - 30, 2.8, 0.3) }) }, "1": { pivot: mid, at: (ms) => ({ seen: edge(ms) > 11.5 ? 1 : 0, wide: 1 + 0.08 * z * knock(ms, to, 2.8, 0.3) }), bend: (x, y, ms) => { const lean = (32 - y) * 0.35, stop = edge(ms) + lean; return [Math.min(x, Math.max(11, stop)), y]; } } };
    },
  },
  // Four dominoes: one leans on the next, and they stand up again
  visalogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const letter = (x: number, i: number) => ({ pivot: [x, 39.5] as Spot, at: (ms: number) => { const on = 60 + 95 * i, up = 560 + 70 * i; return { turn: 25 * z * (ramp(ms, on, on + 130, eased.in) - spring(ms, up, 2.7, 0.3)), y: -3.5 * z * hop(ms, up, up + 210) }; } });
      return { "1": letter(19, 0), "2": letter(28.5, 1), "3": letter(41, 2), "4": letter(55, 3) };
    },
  },
  // The cloud bunches up, and puffs out again one billow after the other, with the name riding on it
  salesforcelogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const small = (ms: number, on: number) => ramp(ms, 0, 220) - spring(ms, on, 2.7, 0.36);
      // the billows go off round the cloud, from the low left one on
      const turn = (x: number, y: number) => ((Math.atan2(y - 31, x - 34) / (2 * Math.PI) + 1.62) % 1) * 5;
      const on = (x: number, y: number) => { const at = turn(x, y), step = Math.floor(at), part = at - step; return 250 + 95 * (step + (part > 0.8 ? (part - 0.8) / 0.2 : 0)) * (at > 4.6 ? (5 - at) / 0.4 : 1); };
      return {
        "0": { pivot: mid, at: () => ({}), bend: (x, y, ms) => { const by = 1 - 0.34 * z * small(ms, on(x, y)); return [34 + (x - 34) * by, 31 + (y - 31) * by]; } },
        "1": { pivot: [34, 31], at: (ms) => ({ wide: 1 - 0.34 * z * small(ms, 500), y: -3 * z * hop(ms, 500, 740) }) },
      };
    },
  },
  // Two curtains close, and the A stands there when they open
  adobelogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], open = 380;
      const shut = (ms: number) => ramp(ms, 20, 240, eased.in) - spring(ms, open, 2.4, 0.42);
      return { "0": { pivot: [60, 8], at: (ms) => ({ x: -7.2 * shut(ms), wide: 1 + 0.02 * z * shut(ms), tall: 1 }) }, "1": { pivot: [4, 8], at: (ms) => ({ x: 7.2 * shut(ms), wide: 1 + 0.02 * z * shut(ms), tall: 1 }) }, "2": { pivot: [32, 56.2], at: (ms) => { const t = 1 - ramp(ms, 0, 190, eased.in) + spring(ms, open + 60, 2.6, 0.4); return { tall: Math.max(0.01, t), wide: Math.max(0.01, 0.4 + 0.6 * t), seen: t > 0.03 ? 1 : 0 }; } } };
    },
  },
  // One ribbon: its end runs up, down and up out of the N while its start is already coming back in, and it lands on two beats
  netflixlogo: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], foot: Spot = [32, 59], beats = [800, 1000];
      const beat = (ms: number) => { const b = z * (0.09 * knock(ms, beats[0], 3, 0.42) + 0.15 * knock(ms, beats[1], 2.6, 0.34)); return { wide: 1 + 0.6 * b, tall: 1 + b }; };
      // a strip is gone while neither its end nor its start is on it
      const strip = (out: [number, number], back: [number, number], up: boolean, lean: number) => ({
        pivot: foot,
        at: (ms: number) => ({ ...beat(ms), seen: ms > out[1] - 4 && ms < back[0] + 4 ? 0 : 1 }),
        bend: (x: number, y: number, ms: number): Spot => {
          const gone = ramp(ms, ...out, eased.even), here = ramp(ms, ...back, eased.even);
          const low = up ? 59.5 - 55 * gone : 59.5, high = up ? 4.5 : 4.5 + 55 * gone;
          const Y = ms < back[0] ? Math.min(low, Math.max(high, y)) : up ? Math.max(y, 59.5 - 55 * here) : Math.min(y, 4.5 + 55 * here);
          return [x + (Y - y) * lean, Y];
        },
      });
      return { "0": strip([0, 130], [290, 430], true, 0), "2": strip([110, 250], [420, 580], false, 0.3537), "1": strip([230, 350], [570, 720], true, 0) };
    },
  },
};
