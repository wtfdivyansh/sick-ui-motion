import { box, group, line, path, pearl } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const paths = {
  a: "M13 5H27L30 14L25 21L28 29L18 27L8 31V10Q8 5 13 5Z",
  b: "M27 5H43Q48 5 48 10V27L39 31L28 29L25 21L30 14Z",
  c: "M8 31L18 27L28 29L25 38L30 46L27 55H13Q8 55 8 50Z",
  d: "M28 29L39 31L48 27V50Q48 55 43 55H27L30 46L25 38Z",
};

export const ledger: Record<string, Score> = {
  // Pushed over like dominoes, and up again one after another
  sources: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], feet = [21, 36, 53];
      const book = (i: number) => ({ pivot: [feet[i], 55] as Spot, at: (ms: number) => {
        const over = ramp(ms, 60 + 95 * i, 330 + 95 * i, eased.in), up = spring(ms, 720 + 90 * (2 - i), 2.2, 0.36);
        return { turn: [15, 16, 19][i] * z * (over - up) + 2.2 * z * knock(ms, 330 + 95 * i, 3.4, 0.3) };
      } });
      return { "0": book(0), "1": book(1), "2": book(2), "3": { pivot: [32, 60], at: (ms) => ({ wide: 1, tall: 1 - 0.14 * z * dent(ms, 500, 680) }) } };
    },
  },
  // Out of order, a press on the top, and sorted
  table: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], sort = 560;
      const row = (by: number, late: number) => ({ pivot: [32, 38] as Spot, at: (ms: number) => ({ y: 10.4 * by * (ramp(ms, 0 + late, 230 + late, eased.both) - spring(ms, sort + late, 2.3, 0.6)) }) });
      return {
        "1": { pivot: [32, 7], at: (ms) => ({ tall: 1 - 0.2 * z * dent(ms, sort - 130, sort + 60), wide: 1 }) },
        "2": row(2, 0),
        "3": row(-1, 40),
        "4": row(-1, 80),
      };
    },
  },
  // One column makes room for three
  columns: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], open = 340;
      const side = (by: number, x: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => { const apart = spring(ms, open, 2.4, 0.3); return { x: by * 19 * (ramp(ms, 0, 200, eased.both) - apart), wide: 1 + 0.1 * z * dent(ms, open, open + 200), tall: 1 - 0.09 * (ramp(ms, 0, 200, eased.both) - apart) }; } });
      return {
        "0": side(1, 13),
        "1": side(-1, 51),
        "2": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.16 * z * dent(ms, 170, open + 40) - 0.12 * z * knock(ms, open, 3, 0.27), tall: 1 - 0.05 * z * dent(ms, 170, open + 40) + 0.05 * z * knock(ms, open, 3, 0.27) }) },
      };
    },
  },
  // The red one was at the back, and goes over the other to the front
  priority: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 420, over = 700;
      const late = (ms: number) => ramp(ms, 0, 240, eased.both);
      return {
        "0": { pivot: [32, 30], at: (ms) => ({ y: 20 * (late(ms) - ramp(ms, go, over, eased.both)) + 3 * z * dent(ms, 290, go + 50) - 10 * z * dent(ms, go + 60, over + 180), wide: 1 + 0.12 * z * dent(ms, go, over + 100) }) },
        "1": { pivot: [32, 50], at: (ms) => ({ y: -20 * (late(ms) - ramp(ms, go + 40, over + 20, eased.both)), ...jelly(0.15 * z * knock(ms, over + 20, 3, 0.27)) }) },
      };
    },
  },
  // Stop, wait, go
  status: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], turns = [[160, 560], [560, 860], [860, 1350]];
      const lamp = (i: number) => ({ pivot: [32, 17 + 15 * i] as Spot, at: (ms: number) => {
        const [on, off] = turns[i], lit = ramp(ms, on - 40, on + 40, eased.even) * (1 - ramp(ms, off - 40, off + 40, eased.even));
        const dark = ramp(ms, 0, 120, eased.even) * (1 - ramp(ms, 1350, 1480, eased.even));
        return { seen: 1 - 0.78 * dark * (1 - lit), wide: 1 + 0.16 * z * knock(ms, on, 2.8, 0.27) };
      } });
      return { "1": lamp(0), "2": lamp(1), "3": lamp(2) };
    },
  },
  // Here, this one is yours
  assign: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], caught = 560;
      return {
        "0": { pivot: [25, 56], at: (ms) => ({ turn: 4 * z * dent(ms, 200, caught) - 7 * z * knock(ms, caught, 2.6, 0.28), ...jelly(0.07 * z * knock(ms, caught, 3, 0.27)) }) },
        "1": { pivot: [47, 45], at: (ms) => {
          if (ms < 210) return { x: 22 * ramp(ms, 0, 170, eased.in), seen: 1 - ramp(ms, 70, 170, eased.even) };
          const t = ramp(ms, 220, caught, eased.even);
          return { x: 26 * (1 - t) - 3 * z * knock(ms, caught, 3, 0.27), y: -34 * (1 - t) - 12 * z * hop(ms, 220, caught), turn: 150 * (1 - t) + 6 * z * knock(ms, caught, 3.2, 0.27), seen: ramp(ms, 220, 290, eased.even) };
        } },
      };
    },
  },
  // The first one is done, and everybody moves up a place
  queue: {
    ms: 1400,
    cast: (p) => [behind(3, box(p.blue, 7, 42, 26, 8, 3))],
    tracks: (how) => {
      const z = zest[how], move = 300, there = 1120;
      const up = (ms: number, late: number) => (ms < there ? spring(ms, move + late, 2.4, 0.42) : 0);
      const grown = 47 / 26 - 1;
      return {
        "0": { pivot: [7, 16], at: (ms) => ({ y: ms < there ? -13 * ramp(ms, 60, 260, eased.in) : 0, seen: ms < there ? 1 - ramp(ms, 90, 250, eased.even) : 1 }) },
        "1": { pivot: [7, 31], at: (ms) => ({ y: -15 * up(ms, 0), wide: 1 + grown * up(ms, 40), tall: 1 }) },
        "2": { pivot: [7, 46], at: (ms) => ({ y: -15 * up(ms, 70) }) },
        "3": { pivot: [50, 40], at: (ms) => ({ wide: 1 - 0.16 * z * dent(ms, 0, 200) + 0.14 * z * knock(ms, move, 2.8, 0.27) }) },
        a: { pivot: [7, 46], at: (ms) => ({ y: 13 * (1 - up(ms, 140)), seen: ramp(ms, move + 150, move + 260, eased.even) * (ms < there ? 1 : 0) }) },
      };
    },
  },
  // The hour goes round, and what happened is put down as it does
  log: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], at = [420, 700, 980];
      const entry = (i: number) => ({ pivot: [15, 16 + 14 * i] as Spot, at: (ms: number) => (ms < at[i] ? { seen: 1 - ramp(ms, 0, 130, eased.even), wide: 1, x: 0 } : { seen: 1, wide: tiny(spring(ms, at[i], 2.6, 0.36)), tall: 1 + 0.2 * z * knock(ms, at[i], 3, 0.27) }) });
      const round = (ms: number) => ramp(ms, 130, 1120, eased.soft);
      return {
        "1": entry(0), "2": entry(1), "3": entry(2),
        "5": { pivot: [47, 45], at: (ms) => ({ turn: 360 * round(ms) }) },
        "6": { pivot: [47, 45], at: (ms) => ({ turn: 1080 * round(ms) }) },
      };
    },
  },
  // Got this far, and it is kept
  checkpoint: {
    ms: 1400,
    cast: (p) => [behind(3, line("M12 32H32", p.blue.base, 4.4)), behind(3, pearl(10, 32, 6, p.blue))],
    tracks: (how) => {
      const z = zest[how], there = 640;
      const on = (ms: number) => ramp(ms, 220, there, eased.both);
      return {
        "2": { pivot: [54, 32], at: (ms) => ({ wide: 1 + 0.12 * z * knock(ms, there + 60, 3, 0.27) }) },
        "3": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.62 * (ramp(ms, 0, 190, eased.both) - spring(ms, there, 2.6, 0.4)) }) },
        "3.1": { at: (ms) => (ms < 170 ? { seen: 1 - ramp(ms, 60, 150, eased.even) } : { seen: ms > there + 60 ? 1 : 0, drawn: ramp(ms, there + 70, there + 300, eased.both) }) },
        a: { pivot: [12, 32], at: (ms) => ({ wide: tiny(on(ms)), tall: 1, seen: during(ms, 220, 1290) * (1 - ramp(ms, 1130, 1280, eased.even)) }) },
        b: { pivot: [10, 32], at: (ms) => ({ x: 22 * on(ms), seen: during(ms, 200, there + 90) }) },
      };
    },
  },
  // It falls to pieces, and time is wound back until it is whole
  restore: {
    ms: 1750,
    cast: (p) =>
      ([[paths.a, "M16 14H24M16 22H21"], [paths.b, "M35 14H40M32 22H40"], [paths.c, "M16 38H21M16 46H23"], [paths.d, ""]] as const).map(([d, words]) =>
        behind(1, group("translate(0)", path(d, p.paper.base, p.paper.line, 2.2), ...(words ? [line(words, p.paper.line, 3)] : [])))
      ),
    tracks: (how) => {
      const z = zest[how], whole = 1180;
      const broken = (ms: number) => (ms < 640 ? ramp(ms, 90, 460, eased.out) : 1 - ramp(ms, 680, whole, eased.both));
      const bit = (x: number, y: number, turn: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ x: x * broken(ms), y: y * broken(ms) + 3 * broken(ms) ** 2, turn: turn * broken(ms), seen: during(ms, 90, whole) }) });
      return {
        "0": { pivot: [28, 55], at: (ms) => ({ seen: 1 - during(ms, 100, whole - 10), ...jelly(0.07 * z * (ms > whole ? knock(ms, whole, 3, 0.27) : 0)) }) },
        "1": { pivot: [45, 43], at: (ms) => ({ turn: -720 * ramp(ms, 600, whole, eased.both), wide: 1 + 0.1 * z * dent(ms, 600, whole) }) },
        a: bit(-8, -7, -20, [18, 17]),
        b: bit(9, -8, 24, [38, 17]),
        c: bit(-9, 5, 18, [18, 42]),
        d: bit(6, 7, -16, [38, 42]),
      };
    },
  },
};
