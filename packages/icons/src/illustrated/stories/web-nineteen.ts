import { pearl } from "../parts";
import { dent, eased, hop, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const loop = rider("M32 32C38 23 42.5 19.5 48 19.5C54.8 19.5 59 25 59 32C59 39 54.8 44.5 48 44.5C42.5 44.5 38 41 32 32C26 23 21.5 19.5 16 19.5C9.2 19.5 5 25 5 32C5 39 9.2 44.5 16 44.5C21.5 44.5 26 41 32 32", 0.02);

export const webNineteen: Record<string, Score> = {
  // Tries one side after the other, right round
  borders: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const side = (i: number, x: number, y: number) => ({ at: (ms: number) => { const n = 7 * z * dent(ms, 40 + 150 * i, 290 + 150 * i) - 2 * z * dent(ms, 250 + 150 * i, 420 + 150 * i); return { x: x * n, y: y * n }; } });
      return { "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.08 * z * knock(ms, 700, 2.8, 0.3) }) }, "1": side(0, 0, -1), "2": side(1, 1, 0), "3": side(2, 0, 1), "4": side(3, -1, 0) };
    },
  },
  // Dropped out of sight, pulled up too far, and let go
  bottompanel: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], up = 270;
      const size = (ms: number) => 1 - ramp(ms, 0, 190, eased.in) + 1.55 * ramp(ms, up, 500, eased.out) - 0.55 * spring(ms, 560, 2.9, 0.4);
      return { "1.1": { at: (ms) => ({ y: -6 * z * Math.max(0, size(ms) - 1) }) }, "2": { pivot: [32, 52], at: (ms) => ({ tall: tiny(size(ms)), wide: 1, seen: size(ms) > 0.03 ? 1 : 0 }) } };
    },
  },
  // So eager to start that it runs into the edge of the screen
  playonscreen: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], go = 230, hit = 380;
      const jolt = (ms: number) => knock(ms, hit, 2.9, 0.26);
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ x: 0.4 * z * jolt(ms) }) },
        "1": { pivot: [32, 54], at: (ms) => ({ turn: 5.5 * z * jolt(ms), x: 1.5 * z * jolt(ms) }) },
        "2": { pivot: [32, 54], at: (ms) => ({ x: -9 * ramp(ms, 0, 200) + 19.5 * ramp(ms, go, hit, eased.in) - 10.5 * spring(ms, hit + 10, 2.5, 0.42), turn: 5.5 * z * jolt(ms), wide: 1 - 0.12 * z * dent(ms, hit - 15, hit + 110), tall: 1 + 0.1 * z * dent(ms, hit - 15, hit + 110) }) },
      };
    },
  },
  // Sucks the last line in, chews, and another takes its place
  removefromlist: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], eat = 310, back = 720;
      const chew = (ms: number) => dent(ms, eat - 20, eat + 110) + dent(ms, eat + 110, eat + 240) + dent(ms, eat + 240, eat + 370);
      return {
        "2": { pivot: [32, 46], at: (ms) => (ms < 600 ? { x: 21 * ramp(ms, 90, eat, eased.in), wide: tiny(1 - 0.8 * ramp(ms, 170, eat, eased.in)), tall: 1 - 0.25 * ramp(ms, 170, eat, eased.in), seen: ms < eat ? 1 : 0 } : { x: -17 * (1 - spring(ms, back, 2.8, 0.42)), seen: ramp(ms, back, back + 80) }) },
        "3": { pivot: [47.5, 47.5], at: (ms) => ({ x: -4 * z * dent(ms, 0, eat), wide: 1 + 0.16 * z * dent(ms, 30, eat + 40) - 0.17 * z * chew(ms), tall: 1 + 0.16 * z * dent(ms, 30, eat + 40) + 0.12 * z * chew(ms) }) },
      };
    },
  },
  // Something runs round and round it and never gets to the end
  infinity: {
    ms: 1500,
    cast: (p) => [pearl(32, 32, 7, p.gold)],
    tracks: (how) => {
      const z = zest[how];
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ turn: 3.5 * z * Math.sin(2 * Math.PI * ramp(ms, 60, 1240, eased.soft)) }) },
        a: { pivot: [32, 32], at: (ms) => ({ ...loop(ramp(ms, 60, 1240, eased.soft)), turn: 0, wide: tiny(spring(ms, 10, 3.2, 0.45) - ramp(ms, 1180, 1290, eased.in)), seen: during(ms, 15, 1285) }) },
      };
    },
  },
  // Two good sweeps, and the dust is gone
  cleanup: {
    ms: 1500,
    cast: (p) => [behind(0, pearl(11, 55, 4, p.slate)), behind(0, pearl(53, 55, 4.4, p.slate)), behind(0, pearl(18, 57, 3, p.slate))],
    tracks: (how) => {
      const z = zest[how], w = 105;
      const sweep = (ms: number) => Math.sin(ms / w) * ramp(ms, 0, 90) * (1 - ramp(ms, 900, 1240));
      const bit = (x: number, y: number, way: number, at: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ x: way * 15 * ramp(ms, at, at + 330, eased.out), y: -15 * hop(ms, at, at + 420), turn: way * 200 * ramp(ms, at, at + 330), wide: tiny(ramp(ms, 10, 110) - ramp(ms, at + 190, at + 370)), seen: during(ms, 15, at + 370) }) });
      return { "0": { pivot: [32, 8], at: (ms) => ({ turn: -23 * z * sweep(ms) }) }, a: bit(11, 55, -1, 440), b: bit(53, 55, 1, 130), c: bit(18, 57, -1, 470) };
    },
  },
  // Two bites, and the crumbs fall
  cookie: {
    ms: 1350,
    cast: (p) => [pearl(49, 18, 3.4, p.gold), pearl(43, 14, 2.6, p.gold), pearl(53, 22, 2.8, p.gold), pearl(46, 20, 2.2, p.gold)],
    tracks: (how) => {
      const z = zest[how], bites = [190, 520];
      const bite = (ms: number) => bites.reduce((n, at) => n + dent(ms, at - 160, at + 30), 0), snap = (ms: number) => bites.reduce((n, at) => n + knock(ms, at, 3.4, 0.28), 0);
      const crumb = (x: number, y: number, at: number, way: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const t = Math.max(0, ms - at) / 1000; return { x: way * t, y: -55 * t + 260 * t * t, turn: 5 * way * t, wide: tiny(1 - ramp(ms, at + 380, at + 480)), seen: during(ms, at, at + 480) }; } });
      return { "0": { pivot: [26, 40], at: (ms) => ({ x: z * (4 * bite(ms) - 4 * snap(ms)), y: z * (-4 * bite(ms) + 4 * snap(ms)), turn: z * (5 * bite(ms) - 7 * snap(ms)) }) }, a: crumb(49, 18, bites[0], 17), b: crumb(43, 14, bites[0], -7), c: crumb(53, 22, bites[1], 15), d: crumb(46, 20, bites[1], 3) };
    },
  },
  // One bolt gives way; it dangles, and is knocked back up
  construction: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], go = 90, fix = 760;
      const hang = (ms: number) => -23 * (spring(ms, go, 2.2, 0.2) - spring(ms, fix, 3, 0.4));
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ turn: 1.6 * z * knock(ms, fix + 60, 3, 0.3) }) },
        "1": { pivot: [48, 30.5], at: (ms) => ({ turn: hang(ms) }) },
        "2": { pivot: [16, 14], at: (ms) => ({ y: -7 * z * hop(ms, go - 40, go + 180) - 6 * z * hop(ms, fix + 40, fix + 260), wide: 1 + 0.14 * z * knock(ms, fix + 250, 3.2, 0.3) }) },
        "3": { pivot: [48, 14], at: (ms) => ({ y: -5 * z * hop(ms, fix + 50, fix + 250) }) },
      };
    },
  },
  // The first runs late, and that moves the next, and the next
  gantt: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const bar = (i: number, y: number) => ({ pivot: [5 + 13.5 * i, y] as Spot, at: (ms: number) => ({ x: 6 * z * (spring(ms, 50 + 110 * i, 3.2, 0.48) - spring(ms, 600 + 110 * i, 3, 0.42)), wide: 1 + 0.07 * z * knock(ms, 60 + 110 * i, 3.2, 0.3), tall: 1 }) });
      return { "1": bar(0, 15.5), "2": bar(1, 32), "3": bar(2, 48.5) };
    },
  },
  // Up they come, one, two, three
  addgroup: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const person = (x: number, y: number, at: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const up = 1 - ramp(ms, 0, 170, eased.in) * (ms < at ? 1 : 0) - (ms < at ? 0 : 1 - spring(ms, at, 2.8, 0.34)); return { tall: tiny(up), wide: 1.18 - 0.18 * Math.min(1.3, up), seen: up > 0.03 ? 1 : 0 }; } });
      return { "0": person(15, 45, 230), "1": person(45, 45, 360), "2": person(30, 56, 490), "3": { pivot: [50, 48], at: (ms) => ({ wide: 1 + z * (0.12 * knock(ms, 230, 3.4, 0.4) + 0.12 * knock(ms, 360, 3.4, 0.4) + 0.2 * knock(ms, 490, 3, 0.28)), turn: 90 * (spring(ms, 220, 3, 0.6) + spring(ms, 350, 3, 0.6) + spring(ms, 480, 3, 0.6) + spring(ms, 640, 3, 0.6)) }) } };
    },
  },
};
