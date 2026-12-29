import { form, line, pearl, tube } from "../parts";
import { dent, eased, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, drop } from "./props";

const hose = "M40 32Q47 31 47 43C47 53 56 53 56 44V22L50 16", flow = rider(hose);
const swash = "M7 52C12 33 21 33 24 44S34 56 38 45S47 34 52 42", sweep = rider(swash);

export const outing: Record<string, Score> = {
  // Petrol runs down the hose and the needle climbs to full
  fuel: {
    ms: 1350,
    cast: (p) => [0, 1, 2].map(() => behind(1, pearl(50, 16, 3.6, p.gold))),
    tracks: (how) => {
      const z = zest[how], from = [60, 230, 400], full = 850;
      const gulp = (ms: number) => from.reduce((n, at) => n + dent(ms, at, at + 170), 0);
      const lump = (at: number) => ({ pivot: [50, 16] as Spot, at: (ms: number) => { const way = ramp(ms, at, at + 430, eased.both), { x, y } = flow(way); return { x, y, wide: tiny(Math.min(1, way * 9, (1 - way) * 9)), seen: during(ms, at, at + 430) }; } });
      return {
        "1": { pivot: [26, 55], at: (ms) => jelly(z * (0.06 * gulp(ms) + 0.09 * knock(ms, full, 3.2, 0.27))) },
        "2": { pivot: [26, 55], at: (ms) => jelly(z * (0.06 * gulp(ms) + 0.09 * knock(ms, full, 3.2, 0.27))) },
        "3": { pivot: [26, 47], at: (ms) => ({ turn: 49 * ramp(ms, 160, full, eased.both) + 14 * z * knock(ms, full, 3.4, 0.25) }) },
        a: lump(from[0]),
        b: lump(from[1]),
        c: lump(from[2]),
      };
    },
  },
  // A warm day: it sags, runs down the cone and drips
  dessert: {
    ms: 1450,
    cast: (p) => [behind(0, drop(p.rose, 42, 48, 0.8))],
    tracks: (how) => {
      const z = zest[how], cold = 860;
      const melt = (ms: number) => ramp(ms, 0, 620, eased.both) - spring(ms, cold, 2.6, 0.32);
      const run = (x: number, at: number, wide: number) => Math.exp(-(((x - at) / wide) ** 2));
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ tall: 1 + 0.05 * z * knock(ms, cold + 60, 3, 0.27) }) },
        "1.0": { pivot: [32, 34], at: (ms) => ({ wide: 1 + 0.13 * z * melt(ms), tall: 1 - 0.27 * z * melt(ms) }) },
        "1.1": { pivot: [32, 34], at: (ms) => ({ wide: 1 + 0.03 * z * melt(ms) }), bend: (x, y, ms) => [x, y + Math.max(0, (y - 3) / 6) * melt(ms) * (12 * run(x, 29, 4) + 6.5 * run(x, 10, 4) + 3 * run(x, 19, 3.5))] },
        a: { pivot: [42, 48], at: (ms) => ({ y: 16 * ramp(ms, 520, 800, eased.in), wide: ramp(ms, 470, 560, eased.out), seen: during(ms, 480, 830) * (1 - ramp(ms, 740, 820, eased.even)) }) },
      };
    },
  },
  // Tipped right up, glug, glug, and set down again
  drink: {
    ms: 1400,
    cast: (p) => [[9, 46], [8, 46], [9, 46]].map(([x, y]) => drop(p.sky, x, y, 0.8)),
    tracks: (how) => {
      const z = zest[how], glugs = [330, 490, 650], down = 1060;
      const tip = (ms: number) => ramp(ms, 0, 280, eased.over) - ramp(ms, 800, down, eased.in);
      const glug = (ms: number) => glugs.reduce((n, at) => n + dent(ms, at, at + 150), 0);
      const pour = (at: number) => ({ pivot: [9, 46] as Spot, at: (ms: number) => ({ y: 15 * ramp(ms, at, at + 260, eased.in), wide: 0.5 + 0.5 * ramp(ms, at, at + 90, eased.out), seen: during(ms, at, at + 260) * (1 - ramp(ms, at + 190, at + 260, eased.even)) }) });
      const whole = { pivot: [32, 34] as Spot, at: (ms: number) => ({ turn: -112 * tip(ms), x: 4 * tip(ms), y: -5 * tip(ms), wide: 1 + z * (0.07 * glug(ms) + 0.08 * knock(ms, down, 3.2, 0.27)), tall: 1 - z * (0.05 * glug(ms) + 0.1 * knock(ms, down, 3.2, 0.27)) }) };
      return { "0": whole, "1": whole, a: pour(glugs[0] + 60), b: pour(glugs[1] + 60), c: pour(glugs[2] + 60) };
    },
  },
  // Dribbled twice and caught
  sport: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], hits = [250, 570, 850];
      const small = (ms: number) => 1 - 0.34 * (ramp(ms, 0, 130, eased.out) - spring(ms, 880, 2.8, 0.32));
      const arc = (ms: number, a: number, b: number) => { const t = ramp(ms, a, b, eased.even); return 4 * t * (1 - t); };
      const up = (ms: number) => (ms < hits[0] ? 21 * (ramp(ms, 0, 130, eased.out) - ramp(ms, 130, hits[0], eased.in)) : 21 * arc(ms, hits[0], hits[1]) + 15 * arc(ms, hits[1], hits[2]));
      const flat = (ms: number) => hits.reduce((n, at, i) => n + (i < 2 ? 1 : 0.6) * dent(ms, at - 35, at + 85), 0);
      return { "0": { pivot: [32, 32], at: (ms) => ({ y: 25 * (1 - small(ms)) - up(ms) + 5 * z * flat(ms), turn: 360 * ramp(ms, 60, 900, eased.even), wide: small(ms) }) }, all: { pivot: [32, 57], at: (ms) => ({ wide: 1 + 0.15 * z * flat(ms), tall: 1 - 0.22 * z * flat(ms) }) } };
    },
  },
  // Somebody's head going along with it
  listen: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], beats = [40, 270, 500, 730];
      const nod = (ms: number) => beats.reduce((n, at, i) => n + (i % 2 ? -1 : 1) * (i === 3 ? 0.6 : 1) * dent(ms, at, at + 330), 0);
      const dip = (ms: number) => beats.reduce((n, at) => n + dent(ms, at + 40, at + 230), 0);
      const cup = (x: number) => ({ pivot: [x, 34] as Spot, at: (ms: number) => ({ turn: 9 * z * nod(ms - 70), y: 1.2 * z * dip(ms - 50) }) });
      return {
        all: { pivot: [32, 52], at: (ms) => ({ turn: -15 * z * nod(ms), y: 3 * z * dip(ms) }) },
        "0": { pivot: [32, 36], at: (ms) => ({ tall: 1 - 0.08 * z * dip(ms), wide: 1 + 0.03 * z * dip(ms) }) },
        "1": cup(17),
        "2": cup(46),
      };
    },
  },
  // Picked up by the handle, two strides, put down
  work: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], down = 860;
      const held = (ms: number) => ramp(ms, 90, 270, eased.out) - ramp(ms, 720, down, eased.in);
      const pull = (ms: number) => dent(ms, 0, 230), thud = (ms: number) => knock(ms, down, 3.2, 0.27);
      const bag = { pivot: [32, 54] as Spot, at: (ms: number) => ({ wide: 1 + z * (0.09 * thud(ms) - 0.05 * pull(ms)), tall: 1 + z * (0.05 * pull(ms) - 0.13 * thud(ms)) }) };
      return {
        all: { pivot: [32, 8], at: (ms) => ({ y: -5 * held(ms), turn: held(ms) * 15 * z * Math.sin((ms - 120) / 95) }) },
        "0.0": { pivot: [32, 20], at: (ms) => ({ y: 2.5 * z * thud(ms), tall: 1 + z * (0.32 * pull(ms) - 0.2 * thud(ms)) }) },
        "0.1": bag,
        "0.2": bag,
        "0.3": { pivot: [32, 35], at: (ms) => ({ y: 3 * z * thud(ms) }) },
      };
    },
  },
  // Socks go round in the wash, and the whole machine hums
  laundry: {
    ms: 1500,
    cast: (p) => [tube(p.rose, "M32 26V31L36 32", 6.4), tube(p.gold, "M32 40V45L36 46", 6.4)],
    tracks: (how) => {
      const z = zest[how];
      const speed = (ms: number) => dent(ms, 0, 1250) ** 0.5, round = (ms: number) => 1080 * ramp(ms, 0, 1200, eased.both);
      const sock = (from: number) => ({ pivot: [32, 36] as Spot, at: (ms: number) => { const a = ((round(ms) + from) * Math.PI) / 180, r = 1.2 * Math.sin(3 * a); return { x: r * Math.sin(a), y: -r * Math.cos(a), turn: round(ms) + from, wide: tiny(ramp(ms, 0, 140, eased.over) - ramp(ms, 1080, 1230, eased.in)), seen: during(ms, 5, 1230) }; } });
      return {
        all: { pivot: [32, 58], at: (ms) => ({ x: 0.7 * z * speed(ms) * Math.sin(ms / 13), turn: 0.8 * z * speed(ms) * Math.sin(ms / 17) }) },
        "1": { pivot: [20, 14], at: (ms) => ({ wide: 1 + 0.3 * z * dent(ms, 0, 200) + 0.4 * z * dent(ms, 1160, 1380) }) },
        "3.1": { pivot: [32, 36], at: (ms) => ({ turn: 24 * z * speed(ms) * Math.sin(ms / 85), tall: 1 + 0.08 * speed(ms) }) },
        a: sock(0),
        b: sock(0),
      };
    },
  },
  // One loose, wet stroke
  art: {
    ms: 1450,
    cast: (p) => [behind(0, line(swash, p.violet.base, 8))],
    tracks: (how) => {
      const z = zest[how], from = 200, end = 760;
      const way = (ms: number) => ramp(ms, from, end, eased.both);
      const at = (ms: number) => { const { x, y } = sweep(way(ms)); return { x: x + 45, y: y - 12 }; };
      const start = at(0);
      const push = (ms: number) => Math.sin(Math.PI * way(ms));
      return {
        "0": {
          pivot: [7, 54],
          at: (ms) => {
            if (ms < from) { const go = ramp(ms, 0, from, eased.both); return { x: start.x * go, y: start.y * go - 6 * dent(ms, 0, from), turn: -36 * go, wide: 1 - 0.24 * go }; }
            const back = ramp(ms, end + 40, end + 270, eased.both), { x, y } = at(ms);
            return { x: x * (1 - back), y: y * (1 - back) - 12 * z * dent(ms, end + 20, end + 280), wide: 0.76 + 0.24 * back, turn: -36 * (1 - back) - 9 * z * push(ms) + 5 * z * knock(ms, end + 250, 3, 0.27) };
          },
        },
        "0.1": { pivot: [25, 38], at: (ms) => ({ turn: 16 * z * push(ms) * Math.cos(way(ms) * 9) - 12 * z * knock(ms, end, 3, 0.25), tall: 1 - 0.1 * push(ms) }) },
        a: { at: (ms) => ({ drawn: tiny(way(ms)), seen: ms < from + 15 ? 0 : 1 - ramp(ms, 980, 1190, eased.even) }) },
      };
    },
  },
  // Thrown up with all the others, turned over once, and caught
  study: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 150, land = 780;
      const t = (ms: number) => ramp(ms, go, land, eased.even), high = (ms: number) => 4 * t(ms) * (1 - t(ms));
      return {
        all: { pivot: [32, 29], at: (ms) => { const press = z * (0.17 * dent(ms, 0, go + 60) + 0.15 * knock(ms, land, 3.2, 0.27)); return { y: 14 * press - 11 * high(ms), turn: 360 * ramp(ms, go, land, eased.even), wide: (1 - 0.3 * high(ms)) * (1 + 0.5 * press), tall: (1 - 0.3 * high(ms)) * (1 - press) }; } },
        "2": { pivot: [54, 25], at: (ms) => ({ turn: -62 * z * dent(ms, go, land + 60) + 26 * z * knock(ms, land + 20, 2.4, 0.2) }) },
      };
    },
  },
  // A heap of cloth, then up goes the pole
  camp: {
    ms: 1250,
    cast: (p) => [behind(0, form(p.gold, "M30.5 9V4Q30.5 2.5 32 2.5T33.5 4V9Z"))],
    tracks: (how) => {
      const z = zest[how], raise = 300;
      const up = (ms: number) => 1 - 0.8 * (ramp(ms, 0, 170, eased.in) - spring(ms, raise, 2.7, 0.27));
      const slack = (ms: number) => ramp(ms, 0, 170, eased.both) - spring(ms, raise + 60, 2.8, 0.3);
      return {
        "0": { pivot: [32, 53], at: (ms) => ({ tall: up(ms), wide: 1 + 0.05 * z * slack(ms) }) },
        "1": { pivot: [32, 53], at: (ms) => ({ tall: up(ms), wide: tiny(1 - ramp(ms, 0, 140, eased.in) + spring(ms, raise + 230, 2.8, 0.34)) }) },
        a: { pivot: [32, 53], at: (ms) => ({ y: 12 * (1 - ramp(ms, raise + 60, raise + 200, eased.out) + ramp(ms, 780, 900, eased.in)), tall: up(ms), seen: during(ms, raise + 60, 900) }) },
      };
    },
  },
};
