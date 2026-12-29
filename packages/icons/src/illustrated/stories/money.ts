import { box, dot, group, line, pearl } from "../parts";
import { dent, eased, fall, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const edge = "M3 11H61V53H3V11";
const snips = rider(edge);

export const money: Record<string, Score> = {
  // The pillars shoot up one by one and take the roof with them
  bank: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const high = (ms: number, i: number) => 1 - 0.8 * (ramp(ms, 0, 160, eased.in) - spring(ms, 210 + 65 * i, 2.8, 0.38));
      const pillar = (i: number, x: number) => ({ pivot: [x, 47] as Spot, at: (ms: number) => ({ tall: high(ms, i), wide: 1 + 0.18 * z * (1 - high(ms, i)) }) });
      const roof = { pivot: [32, 24] as Spot, at: (ms: number) => ({ y: 23 * (1 - (high(ms, 0) + high(ms, 1) + high(ms, 2)) / 3), turn: 10 * (high(ms, 0) - high(ms, 2)) }) };
      return {
        "0": { pivot: [32, 56], at: (ms) => jelly(z * (0.2 * dent(ms, 90, 230) + 0.12 * knock(ms, 430, 3.4, 0.26))) },
        "1": pillar(0, 16),
        "2": pillar(1, 32),
        "3": pillar(2, 48),
        "4": roof,
        "5": roof,
      };
    },
  },
  // Counted off the top: one, two, three
  cash: {
    ms: 1150,
    cast: (p) => [0, 1, 2].map(() => group("translate(0)", box(p.green, 6, 16, 52, 32), pearl(32, 32, 11, p.gold), line("M32 27V37", p.gold.line, 4))),
    tracks: (how) => {
      const z = zest[how], flicks = [90, 250, 410];
      const note = (i: number) => ({
        pivot: [6, 48] as Spot,
        at: (ms: number) => { const t = ramp(ms, flicks[i], flicks[i] + 300, eased.out); return { x: 32 * t, y: -17 * z * hop(ms, flicks[i], flicks[i] + 420), turn: 26 * z * t, seen: during(ms, flicks[i] - 10, flicks[i] + 300) * (1 - ramp(ms, flicks[i] + 130, flicks[i] + 300, eased.even)) }; },
      });
      const pile = { pivot: [32, 48] as Spot, at: (ms: number) => ({ y: -1.5 * z * flicks.reduce((n, at) => n + dent(ms, at + 20, at + 170), 0), ...jelly(z * (flicks.reduce((n, at) => n + 0.07 * dent(ms, at - 60, at + 60), 0) + 0.15 * knock(ms, 560, 3.4, 0.25))) }) };
      return {
        "0": pile,
        "2": pile,
        "3": pile,
        "1": { pivot: [32, 48], at: (ms) => ({ ...pile.at(ms) }) },
        a: note(0),
        b: note(1),
        c: note(2),
      };
    },
  },
  // Heads or tails
  coins: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], up = 130, land = 600;
      const face = (ms: number) => Math.cos(3 * Math.PI * 2 * ramp(ms, up, land, eased.even));
      const stack = (i: number) => ({ pivot: [22, 52] as Spot, at: (ms: number) => ({ y: -(i * 2.2 + 1) * z * hop(ms, land + 10 * i, land + 190 + 25 * i), x: 1.2 * z * (i - 1) * knock(ms, land, 3.4, 0.26), ...jelly(z * (0.06 * dent(ms, 0, up + 50) + 0.06 * dent(ms, land - 10, land + 110))) }) });
      return {
        "0": stack(0),
        "1": stack(1),
        "2": stack(2),
        "3": { pivot: [42, 37], at: (ms) => ({ y: 3 * dent(ms, 0, up + 40) - 32 * z * hop(ms, up, land) + 3 * z * knock(ms, land, 3.6, 0.26), tall: Math.max(0.09, Math.abs(face(ms))) * (1 - 0.18 * z * knock(ms, land, 3.4, 0.25)), wide: 1 + 0.14 * z * knock(ms, land, 3.4, 0.25) }) },
      };
    },
  },
  // Runs out of the till, and the total lands
  receipt: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], out = 480, total = 620;
      const long = (ms: number) => tiny(1 - ramp(ms, 0, 130, eased.in) + ramp(ms, 160, out, eased.soft) + 0.16 * z * knock(ms, out, 3, 0.26));
      const roll = { pivot: [32, 8] as Spot, at: (ms: number) => ({ tall: long(ms), wide: 1 }) };
      return {
        all: { pivot: [32, 8], at: (ms) => ({ turn: 5 * z * knock(ms, total, 2.6, 0.2), y: 2 * z * dent(ms, total - 10, total + 130) }) },
        "0": roll,
        "1": roll,
        "2": { pivot: [37.5, 43], at: (ms) => (ms < 130 ? { y: -35 * ramp(ms, 0, 130, eased.in), tall: long(ms), wide: 1, seen: 1 - ramp(ms, 40, 120, eased.even) } : { wide: 1 + 0.7 * (1 - ramp(ms, total - 130, total, eased.in)) - 0.3 * z * knock(ms, total, 3.4, 0.26), seen: ramp(ms, total - 130, total - 70, eased.even) }) },
      };
    },
  },
  // Left, right, click, and there's the gold
  safe: {
    ms: 1350,
    cast: (p) => [
      behind(1, group("translate(0)", box(p.slate, 13, 15, 38, 34), box(p.gold, 20, 38, 13, 8, 2.5), box(p.gold, 34, 38, 13, 8, 2.5), box(p.gold, 27, 30, 13, 8, 2.5))),
    ],
    tracks: (how) => {
      const z = zest[how], click = 430, shut = 1010;
      const open = (ms: number) => spring(ms, click + 40, 2.5, 0.42) - (ms < 860 ? 0 : ramp(ms, 860, shut, eased.in) * spring(860, click + 40, 2.5, 0.42) + (ms > shut ? spring(ms, click + 40, 2.5, 0.42) - spring(860, click + 40, 2.5, 0.42) : 0));
      const door = { pivot: [13, 32] as Spot, at: (ms: number) => ({ wide: 1 - 0.78 * open(ms), tall: 1 + 0.1 * open(ms) }) };
      return {
        all: { pivot: [32, 55], at: (ms) => jelly(z * (0.07 * knock(ms, click, 4, 0.28) + 0.13 * knock(ms, shut, 3.6, 0.28))) },
        "1": door,
        "2": door,
        "2.1": { pivot: [32, 32], at: (ms) => ({ turn: 200 * ramp(ms, 0, 210, eased.soft) - 320 * ramp(ms, 200, click, eased.soft) + 120 * ramp(ms, shut, shut + 180, eased.out) }) },
        a: { at: (ms) => ({ seen: during(ms, click, shut + 10) }) },
      };
    },
  },
  // In goes the coin, and it has to jump about it
  savings: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], drop = 310, land = 700;
      const pig = { pivot: [30, 54] as Spot, at: (ms: number) => ({ y: -9 * z * hop(ms, drop + 130, land), turn: z * (-7 * dent(ms, drop + 110, 560) + 6 * dent(ms, 540, land + 40)), ...jelly(z * (0.17 * dent(ms, drop - 30, drop + 170) - 0.07 * dent(ms, drop + 130, 580) + 0.17 * knock(ms, land, 3.5, 0.25))) }) };
      const next = 850;
      return {
        "0": pig,
        "1": pig,
        "2": pig,
        "3": pig,
        "4": { pivot: [28, 20], at: (ms) => (ms < 620 ? { y: -12 * z * hop(ms, 0, 250) + 8 * ramp(ms, 220, drop, eased.in), tall: tiny(1 - ramp(ms, drop - 40, drop + 50, eased.even)), wide: 1, seen: ms < drop + 50 ? 1 : 0 } : { y: -24 * fall(ms, next - 200, next) + 2 * z * knock(ms, next, 3.4, 0.27), seen: ramp(ms, next - 200, next - 140, eased.even), wide: 1 + 0.15 * z * knock(ms, next, 3.4, 0.27) }) },
      };
    },
  },
  // Whirls round, with the two dots just behind the line
  sale: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 130;
      const whirl = (ms: number, late: number) => -24 * ramp(ms, late, go + late, eased.out) + 384 * ramp(ms, go + late, 460 + late, eased.soft) + 20 * z * knock(ms, 440 + late, 2.5, 0.24);
      const chase = { pivot: [32, 32] as Spot, at: (ms: number) => ({ turn: whirl(ms, 16), wide: 1 + 0.12 * z * dent(ms, 200, 480) }) };
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 - z * (0.12 * dent(ms, 0, 250) - 0.13 * knock(ms, 420, 2.9, 0.25)) }) },
        "1.0": { pivot: [32, 32], at: (ms) => ({ turn: whirl(ms, 0), wide: 1 + 0.16 * z * knock(ms, 440, 2.9, 0.25) }) },
        "1.1": chase,
        "1.2": chase,
      };
    },
  },
  // Snipped out all the way round, and it pops free
  coupon: {
    ms: 1300,
    cast: (p) => [line(edge, p.slate.shade, 2.6), group("translate(3 11)", line("M-3.5 5L3 -6M3.5 5L-3 -6", p.slate.line, 2.6), dot(-4, 6.5, 2.8, p.red.base), dot(4, 6.5, 2.8, p.red.base))],
    tracks: (how) => {
      const z = zest[how], from = 60, free = 640;
      const way = (ms: number) => ramp(ms, from, free, eased.soft);
      const card = { pivot: [32, 32] as Spot, at: (ms: number) => ({ y: -9 * z * hop(ms, free, free + 260), turn: 8 * z * knock(ms, free, 2.3, 0.22), wide: 1 - 0.07 * ramp(ms, 0, 130) + 0.07 * spring(ms, free, 3, 0.3) + 0.1 * z * knock(ms, free, 3, 0.26) }) };
      return {
        "0": card,
        "1": card,
        a: { at: (ms) => ({ drawn: way(ms), y: 12 * ramp(ms, free, free + 230, eased.in), seen: during(ms, from + 20, free + 230) * (1 - ramp(ms, free, free + 230, eased.even)) }) },
        b: { pivot: [3, 11], at: (ms) => ({ ...snips(way(ms)), tall: 1, wide: 1 + 0.45 * Math.sin(ms / 24), seen: ramp(ms, from - 50, from, eased.even) * (1 - ramp(ms, free, free + 80, eased.even)) }) },
      };
    },
  },
  // Down with the light, beep, and back up
  barcode: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], beep = 400;
      const light = (ms: number) => 22 * (ramp(ms, 60, beep, eased.soft) - ramp(ms, beep + 90, 760, eased.soft));
      const bars = (late: number) => ({ pivot: [31, 31.5] as Spot, at: (ms: number) => ({ tall: 1 - 0.16 * z * dent(ms, 90 + late, beep) + 0.17 * z * knock(ms, beep + late, 3.4, 0.25), wide: 1 }) });
      return {
        all: { pivot: [32, 53], at: (ms) => jelly(z * (0.06 * dent(ms, 0, 130) + 0.15 * knock(ms, beep, 3.4, 0.25))) },
        "1": bars(0),
        "2": bars(30),
        "3": { pivot: [32, 21], at: (ms) => ({ y: light(ms), wide: 1 + 0.17 * z * dent(ms, beep - 40, beep + 170), tall: 1 + 0.9 * dent(ms, beep - 40, beep + 170) }) },
      };
    },
  },
  // Swiped, thought about for no time at all, and approved
  payment: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], swipe = 170, done = 560;
      const card = { pivot: [30, 49] as Spot, at: (ms: number) => { const x = -8 * ramp(ms, 0, swipe, eased.out) + 24 * ramp(ms, swipe, 340, eased.in) - 16 * spring(ms, 350, 2.6, 0.4); return { x: z * x, turn: -5 * z * dent(ms, 40, 340) + 3 * z * knock(ms, 380, 3, 0.26), wide: 1 + 0.12 * dent(ms, swipe, 400), tall: 1 - 0.07 * dent(ms, swipe, 400) }; } };
      return {
        "0": card,
        "1": card,
        "2": card,
        "3": { pivot: [46, 44], at: (ms) => ({ wide: tiny(1 - ramp(ms, 0, 110, eased.in) + spring(ms, done - 90, 3.1, 0.42)), seen: ms > 110 && ms < done - 90 ? 0 : 1 }) },
        "3.0.1": { at: (ms) => ({ drawn: ms < 200 ? 1 : ramp(ms, done, done + 190, eased.soft), seen: ms > 200 && ms < done + 15 ? 0 : 1 }) },
      };
    },
  },
};
