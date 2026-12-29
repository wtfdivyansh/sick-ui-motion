import { box, dot, group, line, pearl } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const road = rider("M16 48H46Q60 48 51 35Q48 32 40 32H19Q5 32 10 20Q12 16 19 16H44");

export const care: Record<string, Score> = {
  // Shared out: one slice, then the next, and pushed back together
  budget: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], home = 790;
      const out = (ms: number, from: number) => (ms < 620 ? spring(ms, from, 2.7, 0.36) : spring(620, from, 2.7, 0.36) * (1 - ramp(ms, 620, home, eased.in)));
      return {
        "0": { pivot: [31, 33], at: (ms) => ({ wide: 1 - z * (0.07 * dent(ms, 20, 200) + 0.06 * dent(ms, 170, 340)) + 0.13 * z * knock(ms, home, 3.2, 0.25) }) },
        "1": { pivot: [31, 33], at: (ms) => ({ x: 9 * z * out(ms, 230), y: 8 * z * out(ms, 230), wide: 1 + 0.12 * z * knock(ms, home, 3.2, 0.25) }) },
        "2": { pivot: [34, 30], at: (ms) => ({ x: 7 * z * out(ms, 80), y: -8 * z * out(ms, 80), wide: 1 + 0.12 * z * knock(ms, home, 3.2, 0.25) }) },
      };
    },
  },
  // One for the other, and back again
  exchange: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const round = (ms: number) => 180 * (ramp(ms, 60, 420, eased.soft) + ramp(ms, 470, 830, eased.soft));
      const coin = (x: number, side: number) => ({
        pivot: [x, 32] as Spot,
        at: (ms: number) => { const a = (round(ms) * Math.PI) / 180; return { x: side * 12 * (Math.cos(a) - 1), y: side * 9 * Math.sin(a), wide: 1 + side * 0.2 * z * Math.sin(a) + 0.13 * z * (knock(ms, 400, 4, 0.3) + knock(ms, 810, 3.4, 0.26)) }; },
      });
      return {
        "0": coin(20, -1),
        "1": coin(44, 1),
        "2": { pivot: [32, 32], at: (ms) => ({ turn: round(ms) + 12 * z * knock(ms, 810, 2.8, 0.26), wide: 1 + 0.06 * z * (dent(ms, 60, 420) + dent(ms, 470, 830)) }) },
      };
    },
  },
  // Four numbers, and out comes the money
  atm: {
    ms: 1250,
    cast: (p) => [21, 28.3, 35.6, 43].map((x) => dot(x, 20, 2.3, p.slate.shade)),
    tracks: (how) => {
      const z = zest[how], taps = [110, 200, 290, 380], pay = 500;
      const star = (i: number) => ({ pivot: [[21, 28.3, 35.6, 43][i], 20] as Spot, at: (ms: number) => ({ wide: tiny(ramp(ms, taps[i], taps[i] + 90, eased.over)), seen: during(ms, taps[i], 760) * (1 - ramp(ms, 660, 760, eased.even)) }) });
      const press = (ms: number) => taps.reduce((n, at) => n + dent(ms, at - 20, at + 80), 0);
      const machine = { pivot: [32, 56] as Spot, at: (ms: number) => jelly(z * (0.025 * press(ms) + 0.05 * dent(ms, 420, 560) - 0.09 * knock(ms, pay + 40, 3.4, 0.26))) };
      return {
        "0": machine,
        "1": machine,
        "2": machine,
        "3": { pivot: [32, 35], at: (ms) => ({ tall: tiny(1 - ramp(ms, 0, 110, eased.in) + spring(ms, pay, 2.8, 0.36)), wide: 1, seen: ms > 110 && ms < pay ? 0 : 1 }) },
        a: star(0),
        b: star(1),
        c: star(2),
        d: star(3),
      };
    },
  },
  // Written out line by line, and paid
  bill: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], land = 640;
      const written = (from: number, long: number) => ({ at: (ms: number) => ({ drawn: ms < 90 ? 1 : ramp(ms, from, from + long, eased.soft), seen: ms < 90 ? 1 - ramp(ms, 0, 90, eased.even) : ms < from + 15 ? 0 : 1 }) });
      return {
        all: { pivot: [32, 58], at: (ms) => ({ turn: 2.5 * z * knock(ms, land, 3, 0.24), ...jelly(z * 0.13 * knock(ms, land, 3.4, 0.25)) }) },
        "1": written(110, 140),
        "2": written(230, 110),
        "3": written(330, 130),
        "4": {
          pivot: [44, 44],
          at: (ms) => (ms < 200 ? { wide: tiny(1 - ramp(ms, 0, 110, eased.in)), seen: ms < 110 ? 1 : 0 } : { y: -30 * z * (1 - ramp(ms, 390, land, eased.in)), wide: Math.max(0.1, Math.abs(Math.cos(2 * Math.PI * ramp(ms, 390, land, eased.even)))) * (1 + 0.2 * z * knock(ms, land, 3.4, 0.26)), tall: 1 - 0.2 * z * knock(ms, land, 3.4, 0.26), seen: ramp(ms, 390, 450, eased.even) }),
        },
      };
    },
  },
  // One goes out as the other comes in
  transfer: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how];
      const send = (way: number, from: number) => ({
        pivot: [32 - way * 22, way > 0 ? 21 : 43] as Spot,
        at: (ms: number) => {
          const off = from + 230;
          const x = ms < off ? -5 * dent(ms, from - 110, from + 90) + 34 * ramp(ms, from, off, eased.in) : -34 * (1 - spring(ms, off, 2.6, 0.42));
          return { x: way * x, wide: 1 + z * (-0.13 * dent(ms, from - 110, from + 70) + 0.2 * dent(ms, from + 60, off + 160)), tall: 1, seen: ms < off ? 1 - ramp(ms, off - 90, off, eased.even) : ramp(ms, off, off + 80, eased.even) };
        },
      });
      return { "0": send(1, 110), "1": send(-1, 230) };
    },
  },
  // From here to there, with the road drawn behind it
  route: {
    ms: 1300,
    cast: (p) => [pearl(44, 16, 5.5, p.gold)],
    tracks: (how) => {
      const z = zest[how], go = 130, there = 780;
      const way = (ms: number) => ramp(ms, go, there, eased.soft);
      return {
        "0": { at: (ms) => ({ drawn: ms < 100 ? 1 : way(ms), seen: ms < 100 ? 1 - ramp(ms, 0, 100, eased.even) : ms < go + 30 ? 0 : 1 }) },
        "1": { pivot: [14, 48], at: (ms) => ({ wide: 1 - 0.2 * z * dent(ms, 30, go + 60) + 0.24 * z * knock(ms, go + 40, 3.2, 0.25) }) },
        "2": { pivot: [47, 16], at: (ms) => ({ wide: 1 - 0.18 * dent(ms, 0, 200) + 0.34 * z * knock(ms, there - 20, 3.1, 0.24) }) },
        a: { pivot: [44, 16], at: (ms) => ({ ...road(way(ms)), turn: 0, wide: tiny(1 - ramp(ms, there - 40, there + 50, eased.in)), seen: during(ms, go - 20, there + 50) }) },
      };
    },
  },
  // Found, framed, read
  qr: {
    ms: 1150,
    cast: (p) => [line("M1 15V5Q1 1 5 1H15M50 1H60Q64 1 64 5V15M64 50V60Q64 64 60 64H50M15 64H5Q1 64 1 60V50", p.red.line, 4)],
    tracks: (how) => {
      const z = zest[how], lock = 330;
      const block = (x: number, y: number, late: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ wide: 1 - 0.26 * z * dent(ms, lock - 40 + late, lock + 140 + late) + 0.18 * z * knock(ms, lock + 110 + late, 3.2, 0.26) }) });
      return {
        "0": block(18, 18, 0),
        "1": block(46, 18, 60),
        "2": block(18, 46, 60),
        "3": block(45, 45, 120),
        a: { pivot: [32.5, 32.5], at: (ms) => ({ wide: 1.42 - 0.42 * spring(ms, 90, 2.7, 0.4) + 0.28 * ramp(ms, 700, 860, eased.in), seen: ramp(ms, 40, 160, eased.even) * (1 - ramp(ms, 740, 860, eased.even)) }) },
      };
    },
  },
  // Everything you need jumps out of it, and is packed away again
  medical: {
    ms: 1250,
    cast: (p) => [
      behind(1, group("translate(0)", box(p.gold, 13, 20, 13, 26, 6), dot(19.5, 26, 1.6, p.gold.line), dot(19.5, 31, 1.6, p.gold.line))),
      behind(1, group("translate(0)", box(p.green, 35, 24, 17, 20, 4), box(p.paper, 38, 17, 11, 8, 2))),
    ],
    tracks: (how) => {
      const z = zest[how], open = 130, shut = 800;
      const up = (ms: number, late: number) => (ms < 640 ? spring(ms, open + late, 2.7, 0.34) : spring(640, open + late, 2.7, 0.34) * (1 - ramp(ms, 640 + late / 2, shut - 40 + late / 2, eased.in)));
      const kit = { pivot: [32, 54] as Spot, at: (ms: number) => jelly(z * (0.13 * dent(ms, 0, open + 60) - 0.06 * dent(ms, open + 20, open + 220) + 0.17 * knock(ms, shut - 20, 3.4, 0.25))) };
      return {
        "0": { pivot: [32, 22], at: (ms) => ({ tall: tiny(1 - ramp(ms, 0, open, eased.in) + spring(ms, shut, 3, 0.4)), wide: 1, seen: ms > open && ms < shut ? 0 : 1 }) },
        "1": kit,
        "2": { pivot: [32, 35], at: (ms) => ({ y: 19 * (1 - kit.at(ms).tall!), wide: 1 + z * (0.22 * dent(ms, open, open + 200) + 0.24 * knock(ms, shut - 20, 3.2, 0.25)) }) },
        a: { pivot: [19.5, 46], at: (ms) => ({ y: 2 - 21 * up(ms, 0), turn: -9 * z * up(ms, 0) + 8 * z * knock(ms, open + 60, 2.6, 0.2), seen: during(ms, open, shut + 10) }) },
        b: { pivot: [43.5, 46], at: (ms) => ({ y: 4 - 22 * up(ms, 70), turn: 7 * z * up(ms, 70) + 6 * z * knock(ms, open + 120, 2.6, 0.2), seen: during(ms, open + 40, shut + 30) }) },
      };
    },
  },
  // Pulled open, the grains jump, and it clicks shut
  pill: {
    ms: 1200,
    cast: (p) => [[25, p.gold], [32, p.green], [39, p.blue], [29, p.blue], [36, p.gold]].map(([x, paint]) => behind(0, pearl(x as number, 31, 3.6, paint as typeof p.gold))),
    tracks: (how) => {
      const z = zest[how], pop = 150, shut = 760;
      const off = (ms: number) => (ms < 580 ? spring(ms, pop, 2.6, 0.4) : spring(580, pop, 2.6, 0.4) * (1 - ramp(ms, 580, shut, eased.in)));
      const grain = (i: number) => ({ pivot: [[25, 32, 39, 29, 36][i], 31] as Spot, at: (ms: number) => ({ x: [-3, 0, 3, -1, 1][i] * hop(ms, pop, shut - 30), y: 6 - [17, 23, 15, 12, 14][i] * z * hop(ms, pop + 14 * i, shut - 60 + 10 * i), seen: during(ms, pop, shut - 10) }) });
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ y: 4 * z * off(ms), ...jelly(z * (0.1 * dent(ms, 0, pop + 60) + 0.16 * knock(ms, shut, 3.5, 0.25))) }) },
        "1": { pivot: [32, 58], at: (ms) => ({ y: -15 * z * off(ms), turn: 5 * z * knock(ms, pop + 40, 2.4, 0.2) * (ms < shut ? 1 - ramp(ms, 580, shut) : 0), ...jelly(z * (0.1 * dent(ms, 0, pop + 60) + 0.16 * knock(ms, shut, 3.5, 0.25))) }) },
        a: grain(0),
        b: grain(1),
        c: grain(2),
        d: grain(3),
        e: grain(4),
      };
    },
  },
  // On with it: the middle, one side, the other side
  bandage: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], land = 330, left = 480, right = 620;
      const high = (ms: number) => -13 * z * (ramp(ms, 0, 190, eased.out) - ramp(ms, 190, land, eased.in));
      const wing = (x: number, way: number, flat: number) => ({
        pivot: [x, 43] as Spot,
        at: (ms: number) => ({ y: high(ms), turn: way * (24 * (ramp(ms, 0, 190, eased.out) - ramp(ms, flat - 110, flat, eased.in)) + 6 * z * dent(ms, land - 20, flat - 60)), tall: 1 - 0.2 * z * knock(ms, flat, 3.6, 0.27), wide: 1 + 0.1 * z * knock(ms, flat, 3.6, 0.27) }),
      });
      return {
        "0": wing(22, 1, left),
        "1": wing(42, -1, right),
        "2": { pivot: [32, 32], at: (ms) => ({ y: high(ms), ...jelly(z * (0.24 * knock(ms, land, 3.4, 0.28) + 0.06 * knock(ms, right, 3.6, 0.27))) }) },
      };
    },
  },
};
