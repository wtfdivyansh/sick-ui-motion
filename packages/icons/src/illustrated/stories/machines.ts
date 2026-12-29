import { box, dot, pearl } from "../parts";
import { clamp, dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { job, savedFile } from "../studio";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, sparks } from "./props";

export const machines: Record<string, Score> = {
  // Into the wall, and the power is on
  charger: {
    ms: 1550,
    cast: (p) => [behind(3, box(p.paper, 9, 0, 46, 13, 4)), ...sparks(p.gold, [6, 19, 5], [58, 19, 5])],
    tracks: (how) => {
      const z = zest[how], home = 420, out = 1080;
      const y = (ms: number) => 5 * ramp(ms, 0, 260, eased.both) - 12 * ramp(ms, 290, home, eased.in) + 7 * ramp(ms, out, out + 200, eased.both);
      const plug = (ms: number) => ({ y: y(ms) + 1.4 * z * knock(ms, home, 3.6, 0.3) });
      const spark = (x: number) => ({ pivot: [x < 32 ? 14 : 50, 16] as Spot, at: (ms: number) => ({ wide: 0.3 + ramp(ms, home, home + 260, eased.out), seen: during(ms, home, home + 340) * (1 - ramp(ms, home + 180, home + 340, eased.even)) }) });
      return {
        "0": { pivot: [43, 57], at: (ms) => ({ y: plug(ms).y, tall: 1 }) },
        "1": { at: plug },
        "2": { pivot: [32, 20], at: (ms) => ({ ...plug(ms), ...jelly(0.16 * z * dent(ms, home - 20, home + 150)) }) },
        "3": { pivot: [32, 33], at: (ms) => ({ ...plug(ms), wide: 1 - 0.3 * ramp(ms, 0, 200, eased.both) + 0.3 * spring(ms, home, 2.6, 0.3) + 0.16 * z * (dent(ms, 640, 840) + dent(ms, 840, 1040)), seen: 0.35 + 0.65 * clamp(1 - ramp(ms, 0, 120, eased.even) + ramp(ms, home, home + 40, eased.even)) }) },
        a: { at: (ms) => { const t = ramp(ms, 40, 240, eased.out) - ramp(ms, out + 40, out + 220, eased.in); return { y: -13 * (1 - t), seen: ramp(t, 0, 0.4, eased.even) }; } },
        b: spark(6), c: spark(58),
      };
    },
  },
  // One runs ahead, the other catches up, and they fall into step
  sync: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], step = 960;
      const round = (ms: number) => 360 * ramp(ms, 40, step, eased.both);
      const gap = (ms: number) => 8 * (dent(ms, 60, 420) - dent(ms, 420, 740) + 0.7 * dent(ms, 700, step));
      const arrow = (side: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ turn: round(ms) + side * gap(ms) + 7 * z * knock(ms, step - 30, 2.8, 0.3), wide: 1 + 0.08 * z * knock(ms, step - 20, 2.8, 0.28) }) });
      return { "0.0": arrow(1), "0.1": arrow(-1) };
    },
  },
  // It swallows something new, all the way down
  database: {
    ms: 1450,
    cast: (p) => [pearl(32, 14, 6.5, p.green)],
    tracks: (how) => {
      const z = zest[how], drop = 330;
      const gulp = (n: number) => ({ pivot: [32, 48 - 13 * n] as Spot, at: (ms: number) => {
        const from = drop + 40 + 130 * (2 - n);
        return { wide: 1 + 0.17 * z * dent(ms, from, from + 260) - 0.05 * z * dent(ms, from + 240, from + 420), tall: 1 + 0.12 * z * dent(ms, from, from + 260), y: 2.4 * z * dent(ms, drop - 10, drop + 170) * (n / 2) - 1.6 * n * z * dent(ms, from, from + 260) };
      } });
      return {
        "0": gulp(0), "1": gulp(1), "2": gulp(2),
        a: { pivot: [32, 20], at: (ms) => ({ y: ms < drop ? -19 * fall(ms, 60, drop) : 4 * ramp(ms, drop, drop + 90, eased.even), tall: tiny(1 - ramp(ms, drop, drop + 100, eased.even)), wide: 1 + 0.25 * ramp(ms, drop, drop + 100, eased.even), seen: ms < drop ? ramp(ms, 60, 110, eased.even) : during(ms, drop, drop + 100) }) },
      };
    },
  },
  // More than the one can take, so the other one takes half
  server: {
    ms: 1900,
    cast: (p) => [dot(47, 19, 4.2, p.red.base)],
    tracks: (how) => {
      const z = zest[how], full = 640, share = 900;
      const strain = (ms: number) => knock(ms, full, 9, 0.02) * ramp(ms, full, full + 40, eased.even) * (1 - ramp(ms, share - 40, share + 40, eased.even));
      const top = (ms: number) => ({ x: 1.3 * z * strain(ms) });
      const at = (ms: number) => ({ y: 1.8 * z * knock(ms, share + 120, 3, 0.3) });
      const over = { pivot: [32, 30] as Spot, at: top };
      return {
        "0": over, "1": over, "3": over,
        "2": { pivot: [12.8, 19], at: (ms) => ({ ...top(ms), wide: 1 + 0.72 * ramp(ms, 160, full, eased.both) - 0.72 * spring(ms, share, 2.6, 0.45), tall: 1 }) },
        "4": { pivot: [32, 56], at }, "5": { at },
        "6": { pivot: [12.8, 45], at: (ms) => ({ ...at(ms), wide: tiny(1 - 0.7 * ramp(ms, 0, 240, eased.both) + 0.7 * spring(ms, share + 60, 2.6, 0.4)), tall: 1 }) },
        "7": { pivot: [47, 45], at: (ms) => ({ ...at(ms), wide: 1 - 0.45 * ramp(ms, 0, 240, eased.both) + 0.45 * spring(ms, share + 120, 2.8, 0.28) }) },
        a: { pivot: [47, 19], at: (ms) => ({ ...top(ms), wide: 1 + 0.2 * z * dent(ms, full, full + 200), seen: during(ms, full - 20, share + 60) }) },
      };
    },
  },
  // Up to speed, and the arm finds one place and then another
  disk: {
    ms: 1900,
    tracks: (how) => {
      const z = zest[how];
      const seek = (ms: number) => -21 * spring(ms, 330, 3.2, 0.5) + 15 * spring(ms, 620, 3.2, 0.5) - 9 * spring(ms, 880, 3.2, 0.5) + 15 * spring(ms, 1220, 2.6, 0.55);
      return {
        "0": { pivot: [32, 60], at: (ms) => ({ x: 0.5 * z * knock(ms, 200, 9, 0.02) * during(ms, 200, 1200) }) },
        "2": { pivot: [32, 26], at: (ms) => ({ turn: 1440 * ramp(ms, 0, 1560, (t) => t * t * (3 - 2 * t)) }) },
        "4": { pivot: [18.5, 52], at: (ms) => ({ seen: 1 - 0.8 * [330, 620, 880].reduce((sum, m) => sum + dent(ms, m, m + 150), 0) }) },
        "5": { pivot: [45, 51], at: (ms) => ({ turn: seek(ms) }) },
        "6": { pivot: [45, 51], at: (ms) => ({ turn: seek(ms) }) },
      };
    },
  },
  // There is a second one of it now, safe up in the cloud
  backup: {
    ms: 1500,
    cast: (p) => [behind(1, savedFile(p))],
    tracks: (how) => {
      const z = zest[how], go = 200, there = 720;
      return {
        "0": { pivot: [32, 43], at: (ms) => jelly(z * (-0.06 * dent(ms, there - 260, there) + 0.15 * knock(ms, there - 40, 2.7, 0.27))) },
        "1": { pivot: [45, 60], at: (ms) => jelly(z * (0.12 * dent(ms, 40, go + 60) - 0.09 * dent(ms, go + 20, go + 240))) },
        a: { pivot: [45, 46], at: (ms) => { const t = ramp(ms, go, there, eased.both); return { x: -16 * t, y: -17 * t - 7 * z * hop(ms, go, there), wide: tiny(1 - 0.85 * ramp(ms, go + 180, there, eased.in)), turn: -16 * z * t, seen: during(ms, go, there) }; } },
      };
    },
  },
  // The fire tries to get over, and the wall jumps on it
  firewall: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], up = 620, land = 920;
      const wall = { pivot: [32, 57] as Spot, at: (ms: number) => ({ y: -15 * hop(ms, up, land), ...jelly(z * (0.12 * dent(ms, up - 150, up + 30) + 0.16 * dent(ms, land - 10, land + 170) - 0.06 * dent(ms, up, land))) }) };
      const low = (ms: number) => 0.92 * ramp(ms, up + 130, land - 30, eased.both) - 0.92 * spring(ms, land + 190, 2, 0.42);
      const lick = (ms: number, off: number) => 0.2 * dent(ms, 40 + off, 260 + off) + 0.36 * dent(ms, 260 + off, 640 + off) + 0.07 * Math.sin(ms / 62 + off) * ramp(ms, 0, 100, eased.even) * (1 - ramp(ms, 1300, 1450, eased.even));
      return {
        "0.0": { pivot: [32, 44], at: (ms) => ({ tall: tiny(1 + z * lick(ms, 0) - low(ms)), wide: 1 - 0.1 * z * lick(ms, 0) - 0.3 * low(ms), turn: 9 * z * (dent(ms, 60, 320) - dent(ms, 320, 680)) }) },
        "0.1": { pivot: [34, 43], at: (ms) => ({ tall: tiny(1 + z * lick(ms, 60) - low(ms)), wide: 1 - 0.3 * low(ms), turn: -8 * z * (dent(ms, 90, 350) - dent(ms, 350, 700)) }) },
        "1": wall, "2": wall,
      };
    },
  },
  // Gone under the hat, one careful look, and out
  incognito: {
    ms: 1800,
    tracks: (how) => {
      const z = zest[how], out = 1080;
      const under = (ms: number) => ramp(ms, 60, 300, eased.both) - 0.42 * ramp(ms, 520, 640, eased.both) + 0.42 * ramp(ms, 860, 960, eased.both) - spring(ms, out, 2.5, 0.38);
      const look = (ms: number) => 3 * z * (dent(ms, 600, 760) - dent(ms, 720, 900));
      const eyes = { pivot: [32, 46] as Spot, at: (ms: number) => ({ y: -10.5 * under(ms), x: look(ms), wide: 1 - 0.36 * clamp(under(ms)), tall: 1 }) };
      const hat = { pivot: [32, 32] as Spot, at: (ms: number) => ({ y: 12.5 * (ramp(ms, 60, 300, eased.both) - spring(ms, out, 2.5, 0.38)), ...jelly(0.12 * z * dent(ms, 240, 420)), turn: 4 * z * (dent(ms, 520, 900) - knock(ms, out, 2.4, 0.3)) }) };
      return { "0": eyes, "1": eyes, "2": eyes, "3": hat, "4": hat, "5": hat };
    },
  },
  // One bar, still one bar, and then all four
  signal: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how], found = 860;
      return Object.fromEntries([0, 1, 2, 3].map((i) => {
        const up = found + 75 * i;
        return [String(i), { pivot: [12 + 13 * i, 54] as Spot, at: (ms: number) => (i === 0
          ? { tall: 1 + 0.35 * z * (dent(ms, 260, 440) + dent(ms, 560, 740)) + 0.3 * z * knock(ms, up, 2.8, 0.28), wide: 1 }
          : { tall: 1 - 0.1 * ramp(ms, 60 * (3 - i), 60 * (3 - i) + 150, eased.both) + 0.1 * ramp(ms, up, up + 60, eased.even) + 0.24 * z * knock(ms, up, 2.7, 0.27), wide: 1, seen: 1 - 0.76 * (ramp(ms, 60 * (3 - i), 60 * (3 - i) + 120, eased.even) - ramp(ms, up, up + 50, eased.even)) }) }];
      }));
    },
  },
  // The top one is done with, everything moves up, and the next one gets its tick
  tasks: {
    ms: 1600,
    cast: (p) => [job(p, 18.5, true)],
    tracks: (how) => {
      const z = zest[how], go = 180, tick = 900;
      const rise = (i: number) => (ms: number) => (ms < go ? 0 : 13.5 * (1 - spring(ms, go + 170 + 50 * i, 2.6, 0.5)));
      return {
        "0": { pivot: [32, 59], at: (ms) => jelly(0.05 * z * knock(ms, tick, 3, 0.3)) },
        "1": { at: (ms) => ({ y: rise(0)(ms) }) },
        "2": { at: (ms) => ({ y: rise(1)(ms) }) },
        "2.3": { pivot: [21, 32], at: (ms) => ({ wide: ms < go ? 1 : tiny(spring(ms, tick, 2.9, 0.28)), turn: ms < go ? 0 : -35 * z * (1 - spring(ms, tick, 2.9, 0.4)) }) },
        "3": { at: (ms) => ({ y: 0.6 * rise(2)(ms), seen: ms < go ? 1 : ramp(ms, go + 260, go + 400, eased.even) }) },
        a: { pivot: [32, 18.5], at: (ms) => { const t = ramp(ms, go, go + 300, eased.in); return { x: -4 * z * dent(ms, go, go + 140) + 30 * t, seen: ms < go ? 0 : 1 - ramp(t, 0.35, 0.9, eased.even) }; } },
      };
    },
  },
};
