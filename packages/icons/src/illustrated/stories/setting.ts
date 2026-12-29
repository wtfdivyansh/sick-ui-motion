import { tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import type { Spot } from "./media";
import { zest } from "./post";
import { behind } from "./props";

/** Out of the way first, and then knocked `by` to where it belongs. */
const shoved = (from: number, hit: number, by: 1 | -1) => ({
  ms: 1250,
  tracks: (how) => {
    const z = zest[how];
    const row = (late: number) => ({ pivot: [by > 0 ? 57 : 7, 32] as Spot, at: (ms: number) => ({ x: from * (ramp(ms, 0, 210, eased.both) - spring(ms, hit + late, 2.5, 0.4)), wide: 1 - 0.12 * z * dent(ms, hit + late, hit + late + 170) }) });
    return {
      "1": { at: (ms) => ({ x: by * 1.5 * z * knock(ms, hit, 3, 0.3) }) },
      "2": row(0),
      "3": row(45),
      "4": { pivot: [by > 0 ? 7 : 57, 32], at: (ms) => ({ x: by * z * (-7 * dent(ms, 60, hit) + 8 * dent(ms, hit - 90, hit + 170)), wide: 1 + 0.2 * z * dent(ms, hit - 90, hit + 60) - 0.12 * z * dent(ms, 60, hit - 60) }) },
    };
  },
}) satisfies Score;

export const setting: Record<string, Score> = {
  // One, two, three
  ordered: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries([0, 1, 2].flatMap((i) => {
        const at = 90 + 290 * i, y = [14, 31, 50][i];
        return [
          [String(2 * i), { pivot: [24, y] as Spot, at: (ms: number) => ({ x: 4.5 * z * knock(ms, at + 90, 2.4, 0.3), wide: 1 - 0.1 * z * dent(ms, at + 60, at + 230) }) }],
          [String(2 * i + 1), { pivot: [13, y] as Spot, at: (ms: number) => ({ wide: 1 + 0.42 * z * dent(ms, at, at + 270), turn: -14 * z * knock(ms, at + 60, 2.8, 0.3) }) }],
        ];
      }));
    },
  },
  // Level with the rest, and pushed in
  indent: shoved(-21, 470, 1),
  // Too far in, and pushed back out
  outdent: shoved(21, 470, -1),
  // Straight through it
  strike: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], cut = 420;
      return {
        "0": { pivot: [32, 56], at: (ms) => ({ x: 3.6 * z * knock(ms, cut + 40, 3, 0.26), turn: 6 * z * knock(ms, cut + 40, 3, 0.26), tall: 1 - 0.07 * z * dent(ms, cut, cut + 170), wide: 1 }) },
        "1": { pivot: [32, 32], at: (ms) => (ms < 260 ? { x: 40 * ramp(ms, 0, 200, eased.in), seen: 1 - ramp(ms, 90, 200, eased.even) } : { x: -50 * (1 - ramp(ms, 270, cut + 60, eased.out)) + 2.6 * z * knock(ms, cut + 60, 3, 0.28), seen: ramp(ms, 270, 330, eased.even), wide: 1 + 0.25 * z * dent(ms, 270, cut + 120), tall: 1 - 0.2 * z * dent(ms, 270, cut + 120) }) },
      };
    },
  },
  // Every colour that is tapped goes straight into the letter
  textcolor: {
    ms: 1650,
    cast: (p) => [p.red, p.gold, p.green].map((c) => behind(1, tube(c, "M16 39L32 9L48 39M22 30H42", 9))),
    tracks: (how) => {
      const z = zest[how], taps = [130, 430, 730, 1030];
      const pick = (i: number) => ({ pivot: [14 + 12 * i, 57] as Spot, at: (ms: number) => ({ y: -7 * z * hop(ms, taps[i], taps[i] + 210), ...jelly(0.24 * z * (dent(ms, taps[i] - 80, taps[i] + 30) + 0.7 * dent(ms, taps[i] + 190, taps[i] + 330))) }) });
      const letter = (ms: number) => jelly(0.1 * z * taps.reduce((n, at) => n + knock(ms, at + 60, 3.2, 0.36), 0));
      const on = (i: number) => ({ pivot: [32, 41] as Spot, at: (ms: number) => ({ ...letter(ms), seen: ramp(ms, taps[i] + 40, taps[i] + 110, eased.even) * (1 - ramp(ms, taps[i + 1] + 110, taps[i + 1] + 120, eased.even)) }) });
      return {
        "0": { pivot: [32, 41], at: (ms) => ({ ...letter(ms), seen: 1 - ramp(ms, taps[0] + 110, taps[0] + 120, eased.even) * (1 - ramp(ms, taps[3] + 40, taps[3] + 110, eased.even)) }) },
        "1": pick(0), "2": pick(1), "3": pick(2), "4": pick(3),
        a: on(0), b: on(1), c: on(2),
      };
    },
  },
  // What the one gives up in size, the other one gets
  fontsize: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const swap = (ms: number) => spring(ms, 40, 2.4, 0.42) - spring(ms, 600, 2.4, 0.36);
      return {
        "0": { pivot: [21, 53], at: (ms) => ({ wide: 1 - 0.42 * swap(ms), turn: -3 * z * swap(ms) * (1 - swap(ms)) }) },
        "1": { pivot: [47, 53], at: (ms) => ({ x: -4 * swap(ms), wide: 1 + 0.58 * swap(ms) }) },
      };
    },
  },
  // Holds, holds, and gives
  unlink: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], snap = 640;
      const link = (by: 1 | -1) => ({ pivot: [32, 32] as Spot, at: (ms: number) => {
        const held = ramp(ms, 0, 230, eased.both) - spring(ms, snap, 2.7, 0.24);
        const pull = 1.3 * z * dent(ms, 270, snap + 60) * Math.sin(ms / 15), give = 1.8 * dent(ms, 300, snap + 90);
        return { x: by * (-6 * held + give) + pull, y: by * (6 * held - give) - pull * by, turn: 5 * z * by * knock(ms, snap, 2.6, 0.26) };
      } });
      const chips = { pivot: [22, 22] as Spot, at: (ms: number) => ({ wide: ms < 200 ? 1 : 0.3 + 0.7 * spring(ms, snap, 2.6, 0.2), seen: ms < 200 ? 1 - ramp(ms, 30, 150, eased.even) : ramp(ms, snap, snap + 50, eased.even) }) };
      return {
        "0": link(1),
        "1": link(-1),
        "0.0.1": chips,
        "1.0.1": chips,
      };
    },
  },
  // Taken by the corner: in, out too far, and let go
  resize: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how];
      const size = (ms: number) => 1 - 0.5 * ramp(ms, 60, 420, eased.both) + (0.5 + 0.17 * z) * ramp(ms, 470, 850, eased.both) - 0.17 * z * spring(ms, 880, 2.6, 0.32);
      const hold = (ms: number) => ramp(ms, 0, 70, eased.even) * (1 - ramp(ms, 850, 900, eased.even));
      const all = { pivot: [10, 11] as Spot, at: (ms: number) => ({ wide: size(ms) }) };
      return {
        "0": all,
        "1": all,
        "3": { pivot: [54, 55], at: (ms) => ({ x: 44 * (size(ms) - 1), y: 44 * (size(ms) - 1), wide: 1 + 0.25 * z * hold(ms) }) },
      };
    },
  },
  // Lies on top of the other one, and is turned over like a page
  flip: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], back = 560;
      const over = (ms: number) => ramp(ms, 0, 330, eased.both) - spring(ms, back, 2, 0.42);
      return {
        "0": { at: (ms) => ({ x: 0.8 * z * knock(ms, back + 130, 3, 0.3) }) },
        "2": { pivot: [32, 32], at: (ms) => { const side = 1 - 2 * over(ms); return { wide: side, tall: 1 + 0.13 * z * Math.max(0, 1 - side * side) }; } },
      };
    },
  },
  // Picked up and carried round, with the rows trailing after
  drag: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries([0, 1, 2].flatMap((row) => [0, 1].map((col) => [String(2 * row + col), { at: (given: number) => {
        const ms = given - 70 * row, t = ramp(ms, 130, 900, eased.both), held = ramp(given, 0, 130, eased.both) * (1 - ramp(given, 940, 1080, eased.both));
        const away = Math.sin(Math.PI * t);
        return { x: 13 * z * Math.sin(2 * Math.PI * t) - (col ? 2.6 : -2.6) * held, y: -9 * z * away + 2 * z * knock(given, 1040 + 25 * row, 3, 0.3), wide: 1 - 0.16 * held + 0.1 * z * knock(given, 1040 + 25 * row, 3, 0.3) };
      } }])));
    },
  },
};
