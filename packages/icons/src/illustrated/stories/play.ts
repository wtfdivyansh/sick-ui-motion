import { box, line } from "../parts";
import { dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const quarters: Spot[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const letter = "M-4.5 -5H4.5L-4.5 5H4.5";

export const play: Record<string, Score> = {
  // A little window is pulled out to the corners
  expand: {
    ms: 1150,
    cast: (p) => [behind(0, box(p.sky, 14, 14, 36, 36, 6))],
    tracks: (how) => {
      const z = zest[how], go = 240;
      const wide = (ms: number) => 1 - ramp(ms, 0, 180, eased.both) + spring(ms, go, 2.6, 0.32);
      const corner = ([x, y]: Spot) => ({ pivot: [32 + 16 * x, 32 + 16 * y] as Spot, at: (ms: number) => ({ x: -11 * x * (1 - wide(ms)), y: -11 * y * (1 - wide(ms)), wide: 1 + z * (0.18 * dent(ms, go, go + 200) - 0.14 * dent(ms, 60, go + 20)) }) });
      return {
        ...Object.fromEntries(quarters.map((at, i) => [String(i), corner(at)])),
        a: { pivot: [32, 32], at: (ms) => ({ wide: tiny(ramp(ms, 60, 200, eased.out) * (0.3 + 0.7 * wide(ms))), seen: during(ms, 60, 880) * (1 - ramp(ms, 640, 860, eased.both)) }) },
      };
    },
  },
  // Four corners close in and squeeze the window down to nothing
  collapse: {
    ms: 1150,
    cast: (p) => [behind(0, box(p.sky, 10, 10, 44, 44, 7))],
    tracks: (how) => {
      const z = zest[how], shut = 480;
      const off = (ms: number) => ramp(ms, 0, 210, eased.out) - ramp(ms, 250, shut, eased.in);
      const corner = ([x, y]: Spot) => ({ pivot: [32 + 14 * x, 32 + 14 * y] as Spot, at: (ms: number) => ({ x: x * (11 * off(ms) + -3.5 * z * knock(ms, shut, 3, 0.27)), y: y * (11 * off(ms) + -3.5 * z * knock(ms, shut, 3, 0.27)), wide: 1 + z * (0.08 * off(ms) - 0.17 * dent(ms, shut - 40, shut + 130)) }) });
      return { ...Object.fromEntries(quarters.map((at, i) => [String(i), corner(at)])), a: { pivot: [32, 32], at: (ms) => ({ wide: tiny(off(ms) * 0.92), seen: during(ms, 10, shut - 10) }) } };
    },
  },
  // All over the place, and then in order
  grid: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const tile = (i: number, x: number, y: number, turn: number) => ({
        pivot: [19 + 26 * (i % 2), i < 2 ? 19 : 45] as Spot,
        at: (ms: number) => { const back = 330 + 65 * i, off = ramp(ms, 0, 230, eased.out) - ramp(ms, back - 60, back + 120, eased.in), hit = z * knock(ms, back + 110, 3.2, 0.27); return { x: x * off, y: y * off, turn: turn * off + turn * 0.2 * hit, wide: 1 - 0.16 * z * off + 0.13 * hit, tall: 1 - 0.16 * z * off - 0.13 * hit }; },
      });
      return { "0": tile(0, 9, -5, -34), "1": tile(1, 4, 13, 28), "2": tile(2, -4, -11, 40), "3": tile(3, -12, 5, -26) };
    },
  },
  // Scrolled along, row after row
  list: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const moved = (ms: number) => 3 * ramp(ms, 40, 700, eased.both);
      const settle = (ms: number) => -4 * z * knock(ms, 640, 2.8, 0.27);
      const row = (i: number, x: number) => ({
        pivot: [x, 16 + 16 * i] as Spot,
        // off at the top, and on again at the bottom
        at: (ms: number) => { const on = (i - moved(ms) + 6) % 3, place = on > 2.5 ? on - 3 : on, size = tiny(on <= 2 ? 1 : Math.abs(on - 2.5) * 2); return { y: 16 * (place - i) + settle(ms), wide: 0.5 + 0.5 * size, tall: size, seen: size }; },
      });
      return Object.fromEntries([0, 1, 2].flatMap((i) => [[String(2 * i), row(i, 13)], [String(2 * i + 1), row(i, 41)]]));
    },
  },
  // Day one, day two, day three: bigger every time
  streak: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], days = [190, 380, 570];
      const size = (ms: number) => 1 - 0.55 * ramp(ms, 0, 150, eased.both) + 0.12 * spring(ms, days[0], 3.2, 0.35) + 0.16 * spring(ms, days[1], 3.2, 0.35) + 0.27 * spring(ms, days[2], 2.8, 0.27);
      const lick = (ms: number) => days.reduce((n, at) => n + dent(ms, at, at + 210), 0);
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ wide: size(ms) * (1 - 0.06 * z * lick(ms)), tall: size(ms) * (1 + 0.14 * z * lick(ms)), skew: z * (8 * dent(ms, 200, 390) - 8 * dent(ms, 390, 580) + 6 * knock(ms, 600, 2.4, 0.25)) }) },
        "0.1": { pivot: [32, 54], at: (ms) => ({ tall: 1 + 0.25 * z * lick(ms - 40), wide: 1 - 0.08 * z * lick(ms - 40) }) },
      };
    },
  },
  // Left, right, and both buttons
  games: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const left = (ms: number) => dent(ms, 30, 220), right = (ms: number) => dent(ms, 190, 390), one = (ms: number) => dent(ms, 370, 540), two = (ms: number) => dent(ms, 510, 690);
      const lean = (ms: number) => z * (-7 * left(ms) + 5 * right(ms) + 6 * one(ms) + 8 * two(ms) - 3.5 * knock(ms, 660, 2.8, 0.28));
      return {
        all: { pivot: [32, 34], at: (ms) => ({ turn: lean(ms), y: 1.6 * z * (left(ms) + right(ms) + one(ms) + two(ms)) }) },
        "1": { pivot: [19, 29], at: (ms) => ({ x: 2.6 * (right(ms) - left(ms)), wide: 1 - 0.16 * z * (left(ms) + right(ms)), skew: 6 * (right(ms) - left(ms)) }) },
        "2.0": { pivot: [41, 31], at: (ms) => ({ y: 1.5 * one(ms), wide: 1 - 0.42 * one(ms) + 0.2 * z * knock(ms, 520, 3.2, 0.28) }) },
        "2.1": { pivot: [49, 25], at: (ms) => ({ y: 1.5 * two(ms), wide: 1 - 0.42 * two(ms) + 0.2 * z * knock(ms, 670, 3.2, 0.28) }) },
      };
    },
  },
  // Kneading, the way a happy cat does
  pets: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], from = [40, 370];
      const grip = (ms: number) => from.reduce((n, at) => n + dent(ms, at, at + 200), 0), push = (ms: number) => from.reduce((n, at) => n + dent(ms, at + 150, at + 370), 0) + 0.3 * knock(ms, 740, 3, 0.28);
      const toe = (x: number, y: number) => { const dx = (x - 32) / 21, dy = (y - 40) / 24; return { pivot: [x, y] as Spot, at: (ms: number) => ({ x: z * dx * (5 * push(ms) - 5 * grip(ms)), y: z * dy * (5.5 * push(ms) - 8 * grip(ms)), wide: 1 + z * (0.18 * push(ms) - 0.1 * grip(ms)) }) }; };
      return { "0": { pivot: [32, 50], at: (ms) => ({ y: -2 * z * grip(ms), wide: 1 + z * (0.1 * push(ms) - 0.09 * grip(ms)), tall: 1 + z * (0.05 * grip(ms) - 0.07 * push(ms)) }) }, "1": toe(11, 28), "2": toe(24, 16), "3": toe(40, 16), "4": toe(53, 28) };
    },
  },
  // Not feeling well, until the plus goes in
  health: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], dose = 340;
      const weak = (ms: number) => ramp(ms, 0, 200, eased.both) - spring(ms, dose, 2.7, 0.27);
      return {
        "0.0": { pivot: [32, 55], at: (ms) => ({ tall: 1 - 0.27 * z * weak(ms), wide: 1 - 0.07 * z * weak(ms) }) },
        "0.1": { pivot: [32, 30], at: (ms) => (ms < 180 ? { wide: tiny(1 - ramp(ms, 0, 150, eased.in)), seen: ms < 150 ? 1 : 0 } : { y: -25 * (1 - ramp(ms, 180, dose, eased.in)), turn: -90 * (1 - ramp(ms, 180, dose + 60, eased.out)), wide: 1 + 0.32 * z * knock(ms, dose, 3, 0.27), seen: ramp(ms, 180, 230, eased.even) }) },
      };
    },
  },
  // Off with a blink, and on again
  tv: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], off = 190, on = 420;
      const gone = (ms: number) => ms > off && ms < on;
      const picture = { pivot: [32, 34] as Spot, at: (ms: number) => ({ tall: tiny(1 - 0.94 * ramp(ms, 20, 130, eased.in) + 0.94 * spring(ms, on + 40, 3.2, 0.5)), wide: tiny(1 - ramp(ms, 120, off, eased.in) + ramp(ms, on, on + 70, eased.out)), seen: gone(ms) ? 0 : 1 }) };
      const thump = (ms: number) => knock(ms, on + 40, 3.1, 0.27);
      const frame = { pivot: [32, 53] as Spot, at: (ms: number) => jelly(z * (0.06 * dent(ms, 0, 170) - 0.1 * thump(ms))) };
      return {
        "0": { pivot: [32, 19], at: (ms) => ({ turn: 13 * z * knock(ms, on + 20, 3.2, 0.2), y: 2 * z * dent(ms, 0, 170) - 3 * z * thump(ms) }) },
        "1": frame,
        "2": picture,
        "3": picture,
        "4": { pivot: [33, 34], at: (ms) => (ms < on ? { ...picture.at(ms) } : { wide: tiny(spring(ms, on + 130, 2.9, 0.36)), seen: ms > on + 130 ? 1 : 0 }) },
      };
    },
  },
  // Breathes in, breathes out, and the z's drift away
  sleep: {
    ms: 1700,
    cast: (p) => [0, 1, 2].map(() => line(letter, p.violet.shade, 3)),
    tracks: (how) => {
      const z = zest[how], home = 1080;
      const breath = (ms: number) => Math.sin((2 * Math.PI * ms) / 850) * (1 - ramp(ms, 1200, 1450, eased.even));
      const drift = (from: number) => ({ pivot: [0, 0] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 620, eased.even); return { x: 38 + 18 * t + 3 * Math.sin(t * 7), y: 28 - 33 * t, wide: 0.45 + 0.6 * t, turn: 12 * Math.sin(t * 6), seen: ramp(t, 0, 0.15, eased.even) * (1 - ramp(t, 0.65, 1, eased.even)) }; } });
      return {
        "0": { pivot: [28, 56], at: (ms) => ({ turn: 2.4 * z * breath(ms), wide: 1 + 0.035 * z * breath(ms), tall: 1 + 0.05 * z * breath(ms) }) },
        "1": { pivot: [40, 26], at: (ms) => (ms < 300 ? { x: 5 * ramp(ms, 0, 260, eased.even), y: -9 * ramp(ms, 0, 260, eased.even), seen: 1 - ramp(ms, 60, 260, eased.even) } : { wide: tiny(spring(ms, home, 2.5, 0.45)), seen: ms > home ? 1 : 0 }) },
        a: drift(170),
        b: drift(400),
        c: drift(630),
      };
    },
  },
};
