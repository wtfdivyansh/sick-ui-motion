
import { clamp, dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { drop } from "./props";

const mid: Spot = [32, 32];

export const webThirteen: Record<string, Score> = {
  // Looks here, looks there, and there is nothing
  noresults: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], found = 720;
      const at = (ms: number) => ({ x: 9 * ramp(ms, 20, 210, eased.soft) - 13 * ramp(ms, 300, 480, eased.soft) + 4 * ramp(ms, 560, 720, eased.soft) + 3.4 * z * Math.sin((ms - found) / 37) * ramp(ms, found, found + 40) * (1 - ramp(ms, found + 60, 1130)), y: -3 * dent(ms, 0, 300) + 6 * ramp(ms, 300, 480, eased.soft) - 6 * ramp(ms, 560, 720, eased.soft) });
      return {
        "0": { at },
        "1": { at },
        "2": { pivot: [27, 27], at: (ms) => ({ ...at(ms), wide: tiny(ms < 200 ? 1 - ramp(ms, 0, 110, eased.in) : spring(ms, found - 60, 3.2, 0.36)) }) },
      };
    },
  },
  // Too full: it is set down with a bump, and the paint runs over
  paintbucket: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], land = 330;
      const pail = (ms: number) => ({ y: -11 * z * hop(ms, 60, land), turn: -5 * z * dent(ms, 60, land) + 5 * z * knock(ms, land, 2.8, 0.26), ...jelly(0.12 * z * dent(ms, land - 10, land + 130)) });
      return {
        "0": { pivot: [32, 21], at: (ms) => ({ y: pail(ms).y, turn: 20 * z * (dent(ms, 60, land) + knock(ms, land, 2.3, 0.2)) }) },
        "1": { pivot: [32, 58], at: pail },
        "2": { pivot: [32, 22], at: (ms) => { const out = ms < 180 ? 1 - ramp(ms, 0, 150, eased.in) : ramp(ms, land, 830, eased.both); return { y: pail(ms).y + 1.5 * z * knock(ms, 800, 2.6, 0.3), turn: pail(ms).turn, tall: tiny(0.12 + 0.88 * out), wide: 1 }; } },
      };
    },
  },
  // A breath of wind lifts it, and it rocks all the way down
  leaf: {
    ms: 1750,
    tracks: (how) => {
      const z = zest[how], top = 300;
      const down = (ms: number) => ramp(ms, top, 1400, eased.soft);
      return { "0": { pivot: [32, 14], at: (ms) => { const rock = Math.sin((ms - top) / 118) * ramp(ms, top, top + 60) * (1 - ramp(ms, 1000, 1480)); return { x: 7 * z * dent(ms, 0, 700) + 9 * z * rock, y: -14 * z * (ramp(ms, 0, top, eased.out) - down(ms)) - 3 * Math.abs(rock), turn: 24 * z * dent(ms, 0, 640) - 25 * z * rock }; } } };
    },
  },
  // The ground swells up, first the hills behind and then the ones in front
  areachart: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const hill = (from: number, hz: number) => ({ pivot: [32, 54] as Spot, at: (ms: number) => ({ tall: Math.max(0.08, 1 - 0.9 * (ramp(ms, 0, 190) - spring(ms, from, hz, 0.34))), wide: 1 }) });
      return { "0": hill(220, 2.6), "1": hill(360, 2.8), "2": { pivot: [32, 55], at: (ms) => ({ y: 1.8 * z * dent(ms, 130, 300), wide: 1 + 0.05 * z * dent(ms, 130, 300), tall: 1 }) } };
    },
  },
  // Every time the clapper meets a side, the sound leaves from that side. One clock drives the bell, the clapper and both sounds.
  bellringing: {
    ms: 1750,
    tracks: (how) => {
      const z = zest[how], half = 215, first = 230;
      const strike = (k: number) => first + k * half, loud = [1, 1, 0.82, 0.6, 0.38];
      const alive = (ms: number) => ramp(ms, 0, first, eased.soft) * (1 - ramp(ms, strike(2), 1480, eased.soft));
      // turned the other way the foot goes right, so the first strike is on the right
      const swing = (ms: number) => -Math.cos(((ms - first) / half) * Math.PI) * alive(ms);
      // the clapper keeps going when the bell stops, and is thrown back off the side it hits
      const hang = (ms: number) => swing(ms - 26) * 1.42 - 0.16 * [0, 1, 2, 3].reduce((n, k) => n + (k % 2 ? 1 : -1) * loud[k] * dent(ms, strike(k), strike(k) + 110), 0);
      const sound = (side: number, x: number, hits: number[]) => ({
        pivot: [x, 20] as Spot,
        at: (ms: number) => {
          const k = hits.findLast((hit) => ms >= strike(hit));
          const calm = ramp(ms, 1240, 1560);
          if (k === undefined) return { seen: 1 - ramp(ms, 0, 110), x: -side * 5 * ramp(ms, 0, 130) };
          const t = ms - strike(k), out = ramp(t, 0, 190, eased.out), gone = ramp(t, 200, 2 * half - 60);
          const live = { x: side * (-9 + (9 + 3.5 * loud[k] * z) * out), size: 0.45 + 0.6 * out * (0.75 + 0.25 * loud[k]), seen: out * (1 - 0.94 * gone) };
          return { x: live.x * (1 - calm), wide: live.size + (1 - live.size) * calm, seen: live.seen + (1 - live.seen) * calm };
        },
      });
      return { "0": { pivot: [32, 9], at: (ms) => ({ turn: 17 * z * hang(ms) }) }, "1": { pivot: [32, 9], at: (ms) => ({ turn: 17 * z * swing(ms) }) }, "2": sound(-1, 9, [1, 3]), "3": sound(1, 55, [0, 2]) };
    },
  },
  // The star jumps, turns over once, and comes down hard enough to lift the ribbons
  award: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], up = 110, land = 530;
      const tail = (side: number) => ({ pivot: [32, 30] as Spot, at: (ms: number) => ({ turn: side * -15 * z * knock(ms, land, 2.4, 0.24) }) });
      return {
        "0": tail(-1),
        "1": tail(1),
        "2": { pivot: [32, 24], at: (ms) => ({ y: 3 * z * knock(ms, land - 10, 3, 0.28), wide: 1 + 0.12 * z * knock(ms, land - 10, 3, 0.28) - 0.06 * dent(ms, 0, up + 60) }) },
        "3": { pivot: [32, 24], at: (ms) => ({ y: 2 * dent(ms, 0, up + 50) - 15 * z * hop(ms, up, land) + 3 * z * knock(ms, land - 10, 3, 0.28), turn: 72 * 5 * ramp(ms, up, land, eased.even), wide: 1 + 0.35 * z * dent(ms, up, land) }) },
      };
    },
  },
  // One turn of the arrows, and every layer is fetched out and put back
  databasesync: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how];
      const layer = (from: number) => ({ at: (ms: number) => ({ x: -6.5 * z * dent(ms, from, from + 300) + 1.6 * z * knock(ms, from + 270, 3.4, 0.3) }) });
      return {
        "0": layer(520),
        "1": layer(320),
        "2": layer(120),
        "3.0": { pivot: [46.5, 45], at: (ms) => ({ wide: 1 + 0.12 * z * knock(ms, 900, 2.9, 0.3) }) },
        "3.1": { pivot: [46.5, 45], at: (ms) => ({ wide: 1 + 0.12 * z * knock(ms, 900, 2.9, 0.3) }) },
        "3.2": { pivot: [46.5, 45], at: (ms) => ({ turn: -30 * dent(ms, 0, 220) * (ms < 110 ? 1 : 0) + (ms < 110 ? 0 : -30 + 390 * ramp(ms, 110, 920, eased.soft)) }) },
      };
    },
  },
  // Its lip goes, and one tear gets away
  sadface: {
    ms: 1750,
    cast: (p) => [drop(p.blue, 42.5, 35, 1.05)],
    tracks: (how) => {
      const z = zest[how], shut = 260, go = 520;
      const low = (ms: number) => ramp(ms, 0, 260, eased.soft) - ramp(ms, 1180, 1460, eased.soft);
      return {
        "0": { pivot: [32, 57], at: (ms) => jelly(0.05 * z * low(ms)) },
        "1": { pivot: [32, 27], at: (ms) => ({ y: 3 * z * low(ms), tall: 1 - 0.72 * (ramp(ms, shut, shut + 130) - ramp(ms, go + 40, go + 180)), wide: 1 }) },
        "2": { pivot: [32, 40], at: (ms) => ({ y: 3 * z * low(ms), x: 1.2 * Math.sin(ms / 19) * during(ms, 300, 1100) * dent(ms, 280, 1120), wide: 1 - 0.14 * low(ms), tall: 1 + 0.25 * z * low(ms) }) },
        a: { pivot: [42.5, 28], at: (ms) => ({ y: 26 * (1 - fall(ms, go + 120, 1080)), x: 1.5 * ramp(ms, go + 120, 900), wide: tiny(ramp(ms, go - 80, go + 130) - ramp(ms, 1030, 1090)), seen: during(ms, go - 70, 1085) }) },
      };
    },
  },
  // The handle is pulled one way into the arrow, then the other way
  dragsideways: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const pull = (ms: number) => 9 * z * (ramp(ms, 30, 230) - 2 * ramp(ms, 310, 560) + spring(ms, 640, 2.7, 0.34));
      const shoved = (n: number) => clamp((n - 3) / 9) * 7;
      return {
        "0": { pivot: [21, 32], at: (ms) => ({ x: -shoved(-pull(ms)) }) },
        "1": { pivot: [43, 32], at: (ms) => ({ x: shoved(pull(ms)) }) },
        "2": { pivot: mid, at: (ms) => ({ x: pull(ms), wide: 1 - 0.14 * z * dent(ms, 0, 640), tall: 1 + 0.05 * z * dent(ms, 0, 640) }) },
      };
    },
  },
  // Pressed flat into its own minus, and up it pops
  removesquare: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], go = 330;
      const flat = (ms: number) => ramp(ms, 20, 210, eased.in) - spring(ms, go, 2.9, 0.33);
      return { "0": { pivot: mid, at: (ms) => ({ tall: 1 - 0.74 * flat(ms), wide: 1 + 0.13 * z * flat(ms) }) }, "1": { pivot: mid, at: (ms) => ({ wide: 1 + 0.3 * z * flat(ms), tall: 1 }) } };
    },
  },
};
