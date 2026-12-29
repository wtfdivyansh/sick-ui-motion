import { dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import type { Spot } from "./media";
import { tiny, zest } from "./post";

const gone = (ms: number, by = 130) => ({ seen: 1 - ramp(ms, 20, by, eased.even) });

export const office: Record<string, Score> = {
  // One line goes red, and the new one opens up under it
  diff: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], add = 560;
      return {
        "0": { pivot: [32, 58], at: (ms) => jelly(0.05 * z * knock(ms, add + 60, 3, 0.27)) },
        "2": { pivot: [32, 26], at: (ms) => (ms < 230 ? { ...gone(ms), wide: 1 } : { wide: 1, tall: tiny(spring(ms, 230, 3, 0.36)) }) },
        "3": { pivot: [32, 32.5], at: (ms) => (ms < add ? { ...gone(ms), wide: 1 } : { wide: 1, tall: tiny(spring(ms, add, 3, 0.36)) }) },
        "4": { at: (ms) => ({ y: -13 * (ramp(ms, 40, 200, eased.both) - spring(ms, add, 3, 0.36)) }) },
      };
    },
  },
  // Shut, and pushed open again, and the page makes room
  sidebar: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], open = 560;
      const shut = (ms: number) => ramp(ms, 40, 300, eased.both) - spring(ms, open, 2.4, 0.42);
      return {
        "1": { pivot: [10, 38], at: (ms) => ({ wide: tiny(1 - shut(ms)), tall: 1, seen: ramp(1 - shut(ms), 0.02, 0.12, eased.even) }) },
        "2": { pivot: [54, 38], at: (ms) => ({ wide: 1 + 0.72 * shut(ms), tall: 1 }) },
        "3": { at: (ms) => ({ x: -18 * shut(ms) }) },
        "4": { pivot: [32, 7], at: (ms) => ({ tall: 1 + 0.05 * z * knock(ms, open, 3, 0.27) }) },
      };
    },
  },
  // Flipped up, and flipped down
  chevron: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], down = 480;
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ turn: 180 * spring(ms, 40, 2.7, 0.68) + 180 * spring(ms, down, 2.6, 0.5), wide: 1 - 0.1 * z * (dent(ms, 40, 260) + dent(ms, down, down + 220)), y: 3 * z * knock(ms, down + 130, 2.8, 0.28) }) },
      };
    },
  },
  // Takes a run-up inside the page, and is out and away
  export: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 260, away = 520, next = 640;
      return {
        "0": { pivot: [27, 58], at: (ms) => ({ turn: 3 * z * knock(ms, go + 60, 2.8, 0.27) }) },
        "1": { pivot: [27, 58], at: (ms) => ({ turn: 3 * z * knock(ms, go + 60, 2.8, 0.27) }) },
        "2": { pivot: [27, 58], at: (ms) => ({ turn: 3 * z * knock(ms, go + 60, 2.8, 0.27) }) },
        "3": { pivot: [21, 36], at: (ms) => {
          if (ms < away + 20) { const run = ramp(ms, go, away, eased.in); return { x: -7 * z * ramp(ms, 0, go, eased.out) * (1 - run) + 44 * run, wide: 1 - 0.14 * z * dent(ms, 40, go + 60) + 0.3 * z * run, tall: 1 + 0.1 * z * dent(ms, 40, go + 60) - 0.18 * z * run, seen: 1 - ramp(ms, away - 80, away, eased.even) }; }
          return { wide: tiny(spring(ms, next, 2.6, 0.5)), tall: tiny(ramp(ms, next, next + 110, eased.out)) * (1 - 0.08 * z * knock(ms, next + 90, 3, 0.27)), seen: ms < next ? 0 : 1 };
        } },
      };
    },
  },
  // Comes flying in, and the page fills up with it
  import: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], hit = 480;
      const shove = (ms: number) => ({ x: -3.4 * z * knock(ms, hit, 3, 0.26), turn: -3 * z * knock(ms, hit, 3, 0.26) });
      const page = { pivot: [27, 58] as Spot, at: shove };
      return {
        "0": page,
        "1": page,
        "2": { at: (ms) => (ms < hit ? { ...gone(ms, 150) } : { seen: 1, drawn: ramp(ms, hit + 30, hit + 480, eased.soft) }) },
        "3": { pivot: [19, 36], at: (ms) => {
          if (ms < 190) return { x: 8 * ramp(ms, 0, 170, eased.in), seen: 1 - ramp(ms, 60, 170, eased.even) };
          const t = ramp(ms, 200, hit, eased.in);
          return { x: 40 * (1 - t) + shove(ms).x, seen: ramp(ms, 200, 300, eased.even), wide: 1 + 0.22 * z * (1 - t) - 0.24 * z * dent(ms, hit - 20, hit + 150), tall: 1 - 0.12 * z * (1 - t) + 0.12 * z * dent(ms, hit - 20, hit + 150) };
        } },
      };
    },
  },
  // The card is swiped, and the total turns up paid
  billing: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], paid = 640;
      return {
        "0": { pivot: [32, 52], at: (ms) => ({ turn: 2.4 * z * knock(ms, 400, 2.8, 0.27), ...jelly(0.05 * z * knock(ms, paid, 3, 0.27)) }) },
        "1": { at: (ms) => (ms < paid - 20 ? gone(ms) : { seen: 1, drawn: ramp(ms, paid, paid + 240, eased.out) }) },
        "2": { pivot: [42, 57], at: (ms) => ({ x: -21 * ramp(ms, 20, 260, eased.both) + 33 * ramp(ms, 300, 520, eased.both) - 12 * spring(ms, 600, 2.4, 0.42), turn: 5 * z * dent(ms, 300, 540) }) },
      };
    },
  },
  // Everything at nought, and then the numbers come in
  dashboard: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], on = 260;
      const bar = (i: number) => ({ pivot: [39 + 5.6 * i, 48.5] as Spot, at: (ms: number) => ({ wide: 1, tall: tiny(1 - 0.85 * ramp(ms, 0, 180, eased.both) + 0.85 * spring(ms, on + 180 + 90 * i, 2.6, 0.3)) }) });
      return {
        "3": { pivot: [19.5, 25], at: (ms) => ({ turn: 360 * ramp(ms, 60, 1000, eased.both), wide: 1 + 0.07 * z * dent(ms, 200, 800) }) },
        "5": { at: (ms) => (ms < on ? gone(ms) : { seen: 1, drawn: ramp(ms, on + 20, on + 560, eased.soft) }) },
        "7": bar(0), "8": bar(1), "9": bar(2),
      };
    },
  },
  // Tries, gets nowhere, winds itself back and is off again
  retry: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], again = 420, there = 980;
      const wound = (ms: number) => ramp(ms, again, there, eased.both);
      return {
        "0": { pivot: [32, 33], at: (ms) => ({ turn: 14 * z * dent(ms, again - 160, again + 120) - 360 * wound(ms) - 12 * z * knock(ms, there - 30, 2.8, 0.28) }) },
        "1": { pivot: [32, 33], at: (ms) => ({ x: 2.6 * z * Math.sin(ms / 19) * dent(ms, 20, 400) + 5 * z * knock(ms, there, 2.6, 0.27), wide: 1 - 0.45 * (ramp(ms, 330, 560, eased.both) - spring(ms, there - 60, 2.8, 0.32)) }) },
      };
    },
  },
  // One way, until it is two
  split: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], part = 430;
      const as = (ms: number) => ramp(ms, 0, 230, eased.both) - spring(ms, part, 2.4, 0.26);
      const arm = (by: number) => ({ pivot: [32, 36] as Spot, at: (ms: number) => ({ turn: -45 * by * as(ms), wide: 1 + 0.1 * z * dent(ms, part - 60, part + 140) }) });
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ tall: 1 - 0.13 * z * dent(ms, 240, part + 30) + 0.07 * z * knock(ms, part + 20, 3, 0.27), wide: 1 }) },
        "1": arm(1),
        "2": arm(-1),
      };
    },
  },
  // Left to right, and each thing turns up in its turn
  timeline: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], from = 200, to = 900;
      const point = (i: number) => {
        const x = 13 + 19 * i, due = from + ((x - 8) / 48) * (to - from), up = i === 1 ? -1 : 1;
        return { pivot: [x, 32] as Spot, at: (ms: number) => (ms < due ? { ...gone(ms, 150), wide: 1 } : { tall: tiny(spring(ms, due, 2.7, 0.3)), wide: tiny(ramp(ms, due, due + 90, eased.out)), turn: 5 * z * up * knock(ms, due + 60, 2.6, 0.27) }) };
      };
      return {
        "0": { at: (ms) => (ms < from - 20 ? gone(ms, 150) : { seen: 1, drawn: ramp(ms, from, to, eased.even) }) },
        "1": point(0), "2": point(1), "3": point(2),
      };
    },
  },
};
