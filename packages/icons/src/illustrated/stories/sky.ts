import { ridges } from "../lines";
import { group, line, path, tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, thrown } from "./media";
import { tiny, zest } from "./post";
import { behind, drop } from "./props";

const gone = (ms: number, from: number, to: number) => during(ms, from, to) * (1 - ramp(ms, from + (to - from) * 0.5, to, eased.even));

export const sky: Record<string, Score> = {
  // Written in one stroke, and on the last corner it is paired
  bluetooth: {
    ms: 1150,
    cast: (p) => [line("M6 24Q1 32 6 40", p.blue.line, 3.2), line("M58 24Q63 32 58 40", p.blue.line, 3.2)],
    tracks: (how) => {
      const z = zest[how], paired = 520;
      const call = (side: number) => ({ at: (ms: number) => ({ x: side * (-4 + 9 * ramp(ms, paired, paired + 340, eased.out)), seen: gone(ms, paired, paired + 360) }) });
      return {
        all: { pivot: [32, 59], at: (ms) => jelly(z * (0.09 * dent(ms, 0, 160) + 0.17 * knock(ms, paired - 20, 3.4, 0.22))) },
        "1": { pivot: [32, 32], at: (ms) => ({ drawn: ms < 90 ? 1 : ramp(ms, 110, paired, eased.soft), seen: ms < 90 ? 1 - ramp(ms, 0, 90, eased.even) : ms < 120 ? 0 : 1, wide: 1 + 0.16 * z * knock(ms, paired, 3.2, 0.26) }) },
        a: call(-1),
        b: call(1),
      };
    },
  },
  // One gust: it stretches, slides, and wobbles back
  cloud: {
    ms: 1200,
    cast: (p) => [behind(0, line("M-9 24H9", p.sky.line, 3)), behind(0, line("M-12 34H4", p.sky.line, 3)), behind(0, line("M-7 44H7", p.sky.line, 3))],
    tracks: (how) => {
      const z = zest[how], calm = 400;
      const blown = (ms: number) => ramp(ms, 70, 340, eased.out) - spring(ms, calm, 2.3, 0.22);
      const wind = (late: number) => ({ at: (ms: number) => ({ x: -9 + 20 * ramp(ms, late, late + 330, eased.out), seen: dent(ms, late, late + 350) }) });
      return {
        "0": { pivot: [32, 52], at: (ms) => ({ x: 9 * z * blown(ms), wide: 1 + 0.13 * z * blown(ms), tall: 1 - 0.12 * z * blown(ms), turn: 4 * z * blown(ms) }) },
        a: wind(20),
        b: wind(80),
        c: wind(50),
      };
    },
  },
  // Pulls its rays in, and lets them all go
  sun: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], burst = 270;
      const held = (ms: number) => ramp(ms, 20, 220, eased.both) - spring(ms, burst, 2.9, 0.26);
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.44 * z * held(ms), turn: ms <= 230 ? 0 : 90 * (spring(ms, 230, 1.9, 0.5) - 1) }) },
        "1": { pivot: [32, 32], at: (ms) => ({ wide: 1 - z * (0.17 * dent(ms, 20, burst + 40) - 0.26 * knock(ms, burst, 2.9, 0.24)) }) },
      };
    },
  },
  // Folds down tight, then whoomp, and the wet flies off it
  umbrella: {
    ms: 1200,
    cast: (p) => [drop(p.sky, 8, 24, 0.6), drop(p.sky, 24, 10, 0.55), drop(p.sky, 41, 10, 0.55), drop(p.sky, 56, 24, 0.6)],
    tracks: (how) => {
      const z = zest[how], open = 300;
      const shut = (ms: number) => ramp(ms, 0, 190, eased.both) - spring(ms, open, 3, 0.24);
      return {
        all: { pivot: [28, 58], at: (ms) => ({ y: 3 * dent(ms, 60, open + 40) - 7 * z * hop(ms, open, open + 300), turn: 4 * z * knock(ms, open + 40, 2.4, 0.2) }) },
        "1": { pivot: [32, 10], at: (ms) => ({ wide: 1 - 0.78 * shut(ms), tall: 1 + 0.24 * shut(ms) }) },
        a: thrown(open + 40, 460, -15, 14, -40, [8, 24]),
        b: thrown(open + 30, 480, -9, 22, -25, [24, 10]),
        c: thrown(open + 30, 480, 9, 22, 25, [41, 10]),
        d: thrown(open + 40, 460, 15, 14, 40, [56, 24]),
      };
    },
  },
  // Wrings itself out, twice, and the drops come down in a run
  rain: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const fall = (late: number) => ({
        at: (ms: number) => {
          const one = 60 + late, two = 430 + late, home = 800 + late;
          const t = ms < two ? ramp(ms, one, one + 260, eased.in) : ramp(ms, two, two + 260, eased.in);
          if (ms >= home) return { y: 10 * (spring(ms, home, 3, 0.4) - 1), x: 3.5 * (1 - spring(ms, home, 3, 0.4)), seen: ramp(ms, home, home + 70, eased.even) };
          const from = ms < two && ms < one + 260 ? 0 : -10;
          return { y: from + (16 - from) * t, x: -0.36 * (from + (16 - from) * t), seen: ms < two ? 1 - ramp(ms, one + 170, one + 260, eased.even) : ramp(ms, two, two + 60, eased.even) * (1 - ramp(ms, two + 170, two + 260, eased.even)) };
        },
      });
      return {
        "0": { pivot: [32, 12], at: (ms) => ({ y: -2.5 * z * (dent(ms, 40, 400) + dent(ms, 420, 780)), wide: 1 - z * (0.13 * dent(ms, 0, 260) + 0.15 * dent(ms, 370, 640) - 0.11 * knock(ms, 640, 3, 0.24)), tall: 1 + z * (0.12 * dent(ms, 0, 260) + 0.14 * dent(ms, 370, 640) - 0.12 * knock(ms, 640, 3, 0.24)) }) },
        "1": fall(0),
        "2": fall(90),
        "3": fall(45),
      };
    },
  },
  // A star shoots in, lands beside the moon, and sets it rocking
  night: {
    ms: 1300,
    cast: (p) => [behind(1, path("M43 16L72 -8L48 22Z", p.blue.light, p.blue.light, 1))],
    tracks: (how) => {
      const z = zest[how], from = 190, land = 440;
      const away = (ms: number) => 1 - ramp(ms, from, land, eased.even);
      return {
        "0": { pivot: [32, 34], at: (ms) => ({ turn: z * (5 * dent(ms, 0, 220) - 15 * knock(ms, land, 1.9, 0.22)), x: -4 * z * knock(ms, land, 1.9, 0.22), ...jelly(z * 0.07 * knock(ms, land, 3.4, 0.26)) }) },
        "1": { pivot: [44, 20], at: (ms) => (ms < from ? { wide: tiny(1 - ramp(ms, 0, 150, eased.in)), turn: 45 * ramp(ms, 0, 150, eased.in), seen: ms < 150 ? 1 : 0 } : { x: 36 * away(ms), y: -32 * away(ms), wide: 1 - 0.35 * away(ms) + 0.36 * z * knock(ms, land, 2.8, 0.24), turn: 90 * spring(ms, land - 20, 2, 0.42) - 90, seen: ramp(ms, from, from + 50, eased.even) }) },
        a: { pivot: [45, 20], at: (ms) => ({ x: 36 * away(ms), y: -32 * away(ms), wide: tiny(ramp(ms, from, from + 120) * (1 - ramp(ms, land - 10, land + 150, eased.out))), seen: 0.85 * during(ms, from, land + 150) }) },
      };
    },
  },
  // Pushed in, and the light runs all the way round
  power: {
    ms: 1150,
    cast: (p) => [behind(0, tube(p.slate, "M20 14A22 22 0 1 0 44 14", 11))],
    tracks: (how) => {
      const z = zest[how], on = 170, full = 560;
      return {
        all: { pivot: [32, 34], at: (ms) => ({ wide: 1 - z * (0.1 * dent(ms, 0, 260) - 0.16 * knock(ms, full, 3.2, 0.24)) }) },
        "0": { at: (ms) => ({ drawn: ms < 110 ? 1 : ramp(ms, on, full, eased.soft), seen: ms < 110 ? 1 - ramp(ms, 30, 110, eased.even) : ms < on + 15 ? 0 : 1 }) },
        "1": { pivot: [32, 31], at: (ms) => ({ y: 8 * (ramp(ms, 0, 120, eased.out) - spring(ms, on, 3, 0.26)), tall: 1 - 0.2 * z * dent(ms, 20, on + 60), wide: 1 }) },
        a: { at: (ms) => ({ seen: ramp(ms, 30, 110, eased.even) * (ms < full + 20 ? 1 : 0) }) },
      };
    },
  },
  // Winds back like a spring toy, and whips round
  refresh: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], go = 170, stop = 600;
      return { "0": { pivot: [32, 32], at: (ms) => ({ turn: -42 * z * ramp(ms, 0, go, eased.out) + (720 + 42 * z) * ramp(ms, go, stop, eased.soft) + 26 * z * knock(ms, stop - 30, 2.6, 0.24), wide: 1 - z * (0.1 * dent(ms, 0, go + 100) + 0.13 * dent(ms, go + 60, stop) - 0.14 * knock(ms, stop, 3, 0.26)) }) } };
    },
  },
  // Pops wide open, has a look left and right
  show: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], open = 210;
      const lid = (ms: number) => Math.min(1, ramp(ms, 0, 130, eased.in)) - spring(ms, open, 3, 0.42);
      const look = (ms: number) => -ramp(ms, 430, 530) + 2 * ramp(ms, 670, 780) - ramp(ms, 920, 1030);
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ tall: Math.max(0.05, 1 - 0.95 * lid(ms)), wide: 1 + 0.07 * lid(ms) }) },
        "0.1": { pivot: [32, 32], at: (ms) => ({ x: 9 * z * look(ms), wide: (1 - 0.09 * Math.abs(look(ms))) * (1 + 0.22 * z * knock(ms, open + 30, 2.6, 0.3)), tall: 1 + 0.22 * z * knock(ms, open + 30, 2.6, 0.3) }) },
      };
    },
  },
  // Pressed, and read ridge by ridge from the middle out
  fingerprint: {
    ms: 1200,
    cast: (p) => [behind(0, group("translate(0)", ...ridges.map((d) => line(d, p.paper.line, 4))))],
    tracks: (how) => {
      const z = zest[how];
      const ridge = (from: number, long: number) => ({ at: (ms: number) => ({ drawn: ms < 120 ? 1 : ramp(ms, from, from + long, eased.soft), seen: ms < 120 ? 1 - ramp(ms, 30, 120, eased.even) : ms < from + 10 ? 0 : 1 }) });
      return {
        all: { pivot: [32, 32], at: (ms) => ({ wide: 1 - z * (0.15 * dent(ms, 0, 240) - 0.16 * knock(ms, 680, 3.2, 0.24)) }) },
        a: { at: (ms) => ({ seen: 0.6 * ramp(ms, 30, 120, eased.even) * (1 - ramp(ms, 640, 720, eased.even)) }) },
        "0": ridge(360, 330),
        "1": ridge(270, 310),
        "2": ridge(190, 280),
        "3": ridge(150, 200),
      };
    },
  },
};
