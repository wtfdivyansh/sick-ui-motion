import { pearl } from "../parts";
import { clamp, dent, eased, fall, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];
const slump = rider("M7 14L22 31L33 23L50 42.5", 0.03);

export const webNine: Record<string, Score> = {
  // Held up straight ahead, let go, and it drops to where it points and bounces
  arrowdownright: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], go = 270, hit = 430;
      const held = (ms: number) => ramp(ms, 0, 190, eased.soft) - ramp(ms, go, hit, eased.in);
      const bounce = (ms: number) => 0.36 * z * hop(ms, hit, hit + 210) + 0.12 * z * hop(ms, hit + 210, hit + 350);
      return { "0": { pivot: [15, 15], at: (ms) => ({ turn: -45 * (held(ms) + bounce(ms)), y: 5 * held(ms), wide: 1 + 0.05 * z * dent(ms, hit - 25, hit + 90) }) } };
    },
  },
  // A clean page, and the pencil runs down it, line after line
  editfile: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const lines = [[18.5, 31, 23], [18.5, 36, 33], [18.5, 33, 46]], from = [190, 460, 760], to = [370, 670, 1000];
      const inked = (i: number) => (ms: number) => { const t = ms < from[i] ? 1 - ramp(ms, 0, 110, eased.soft) : ramp(ms, from[i], to[i], eased.soft); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; };
      const tip = (ms: number) => {
        const [x0, y0] = [33, 46];
        let x = x0, y = y0, up = 0;
        lines.forEach(([a, b, h], i) => {
          const start = i ? to[i - 1] : 0, t = ramp(ms, start, from[i], eased.soft);
          x += (a - x) * t; y += (h - y) * t; up += dent(ms, start, from[i]);
          x += (b - x) * ramp(ms, from[i], to[i], eased.soft);
        });
        return { x: x - x0, y: y - y0 - 3.4 * z * up };
      };
      const busy = (ms: number) => from.reduce((n, at, i) => n + dent(ms, at, to[i]), 0);
      return {
        "2": { at: inked(0) },
        "3": { at: inked(1) },
        "4": { at: inked(2) },
        "5": { pivot: [33, 46], at: (ms) => ({ ...tip(ms), turn: 9 * z * busy(ms) + 2.5 * Math.sin(ms / 17) * busy(ms) }) },
      };
    },
  },
  // Down, a little hope, and down
  trendingdown: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], from = 120, end = 740;
      const way = (ms: number) => (ms < 95 ? 1 : 0.39 * ramp(ms, from, 340, eased.in) + 0.22 * ramp(ms, 370, 520, eased.out) + 0.39 * ramp(ms, 540, end, eased.in));
      const drop = (ms: number) => ({ y: 4.5 * z * knock(ms, end, 3, 0.26), x: 1.5 * z * knock(ms, end, 3, 0.26) });
      const seen = (ms: number) => (ms < 95 ? 1 - ramp(ms, 0, 92, eased.even) : ms > from + 40 ? 1 : 0);
      return {
        "0": { pivot: mid, at: (ms) => ({ ...drop(ms), drawn: way(ms), seen: seen(ms) }) },
        "1": { pivot: [50, 42.5], at: (ms) => { const r = slump(way(ms)), d = drop(ms); return { x: r.x + d.x, y: r.y + d.y, turn: r.turn, wide: 1 + 0.13 * z * knock(ms, end, 3, 0.26), seen: seen(ms) }; } },
      };
    },
  },
  // Comes down from the top, and pushes everything under it into place
  topbar: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], down = 360;
      const out = (ms: number) => ramp(ms, 0, 180, eased.in) - spring(ms, down, 2.9, 0.34);
      return {
        "0": { pivot: [32, 57], at: (ms) => jelly(0.05 * z * knock(ms, down + 80, 3, 0.28)) },
        "1": { pivot: mid, at: (ms) => ({ y: -13 * out(ms), tall: 1 + 0.12 * clamp(out(ms)), wide: 1 }) },
        "2": { pivot: [32, 8], at: (ms) => ({ tall: tiny(1 - out(ms)), wide: 1, seen: out(ms) < 0.94 ? 1 : 0 }) },
      };
    },
  },
  // One line, right through all four loops
  commandkey: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], from = 130, end = 900;
      return { "0": { pivot: mid, at: (ms) => ({ drawn: ms < 100 ? 1 : ramp(ms, from, end, eased.soft), seen: ms < 100 ? 1 - ramp(ms, 0, 95, eased.even) : ms > from + 14 ? 1 : 0, wide: 1 + 0.15 * z * knock(ms, end - 30, 3, 0.28) }) } };
    },
  },
  // Nothing stops it: whatever comes along goes straight through
  shieldoff: {
    ms: 1200,
    cast: (p) => [pearl(32, 32, 6.5, p.gold)],
    tracks: (how) => {
      const z = zest[how], go = 90, out = 620;
      const x = (ms: number) => -42 + 84 * ramp(ms, go, out, eased.even);
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ turn: 9 * z * knock(ms, 230, 2.4, 0.2), wide: 1 - 0.07 * z * dent(ms, 220, 480) }) },
        a: { pivot: mid, at: (ms) => ({ x: x(ms), y: -4 * hop(ms, go, out), turn: 5 * x(ms), seen: during(ms, go, out) * ramp(ms, go, go + 70, eased.even) * (1 - ramp(ms, out - 80, out, eased.even)) }) },
      };
    },
  },
  // Out of the dot: the first ring swings over, and the second one after it
  rss: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], pop = 150;
      const arc = (from: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ drawn: ms < 90 ? 1 : ramp(ms, from, from + 250, eased.out), seen: ms < 90 ? 1 - ramp(ms, 0, 85, eased.even) : ms > from + 8 ? 1 : 0, wide: 1 + 0.12 * z * knock(ms, from + 170, 3, 0.28) }) });
      return {
        "0": { pivot: [15, 56], at: (ms) => ({ y: -7 * z * hop(ms, pop, pop + 260), ...jelly(z * (0.22 * dent(ms, 0, pop + 30) + 0.2 * dent(ms, pop + 250, pop + 380))) }) },
        "1": arc(pop + 50, [12, 52]),
        "2": arc(pop + 190, [12, 52]),
      };
    },
  },
  // Will not go in: it comes down, skids off, comes down, and skids off again
  pinoff: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], hits = [230, 560];
      return {
        "0": { pivot: [32, 60], at: (ms) => {
          const air = 9 * z * hop(ms, 0, hits[0]) + 8 * z * hop(ms, hits[0], hits[1]) + 3 * z * hop(ms, hits[1], 760);
          return { y: -air, turn: 13 * z * dent(ms, hits[0], hits[1] - 20) - 11 * z * dent(ms, hits[1], 860), ...jelly(0.1 * z * (dent(ms, hits[0] - 20, hits[0] + 80) + dent(ms, hits[1] - 20, hits[1] + 80))) };
        } },
      };
    },
  },
  // Blown up out of its own tail
  newmessage: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], blow = 230;
      const size = (ms: number) => 1 - 0.86 * (ramp(ms, 0, 190, eased.in) - spring(ms, blow, 2.7, 0.34));
      return {
        "0": { pivot: [15, 57], at: (ms) => ({ wide: tiny(size(ms)), turn: -9 * z * dent(ms, blow, blow + 300) }) },
        "1": { pivot: [32, 27.5], at: (ms) => { const t = 1 - ramp(ms, 0, 110, eased.in) + spring(ms, blow + 130, 3, 0.34); return { wide: tiny(t), turn: -90 * (ms > blow ? 1 - spring(ms, blow + 130, 2.6, 0.45) : 0), seen: t > 0.03 ? 1 : 0 }; } },
      };
    },
  },
  // The bar swings back, and knocks it on by one
  nextstep: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], hit = 300;
      return {
        "0": { pivot: [13, 54], at: (ms) => ({ x: -5 * z * ramp(ms, 0, 200, eased.out) * fall(ms, 210, hit) + 5 * z * dent(ms, hit - 60, hit + 160), turn: -9 * z * ramp(ms, 0, 200, eased.out) * fall(ms, 210, hit) + 7 * z * dent(ms, hit - 40, hit + 190) }) },
        "1": { pivot: [40, 32], at: (ms) => ({ x: 10 * z * (ramp(ms, hit, hit + 110, eased.out) - spring(ms, hit + 230, 2.5, 0.38)), wide: 1 - 0.18 * z * dent(ms, hit - 10, hit + 110) + 0.06 * dent(ms, hit + 90, hit + 280), tall: 1 + 0.1 * z * dent(ms, hit - 10, hit + 110) }) },
      };
    },
  },
};
