import { rect } from "../drawing";
import { path, pearl } from "../parts";
import { dent, eased, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const cells = [23.8, 34.8, 45.8].flatMap((y, row) => [10, 25.6, 42.4].map((x, column) => ({ x, y, w: column === 1 ? 12 : 11.6, late: row + column }))).slice(1);
const web = rider("M13 19L46 47L32 13L18 49L52 24");
const nodes: Spot[] = [[13, 19], [46, 47], [32, 13], [18, 49], [52, 24]];
/** How far along the web each of them is. */
const legs = nodes.map(([x, y], i) => (i ? Math.hypot(x - nodes[i - 1][0], y - nodes[i - 1][1]) : 0));
const reached = legs.map((_, i) => legs.slice(0, i + 1).reduce((a, b) => a + b, 0) / legs.reduce((a, b) => a + b, 0));

export const lab: Record<string, Score> = {
  // Filled in from one corner to the other
  dataset: {
    ms: 1450,
    cast: (p) => cells.map(({ x, y, w }, i) => rect(x, y, w, 7.2, 2, [p.green, p.sky, p.violet, p.gold][(i * 3) % 4].base)),
    tracks: (how) => {
      const z = zest[how];
      return {
        "0": { pivot: [32, 55], at: (ms) => jelly(0.07 * z * knock(ms, 620, 3, 0.27)) },
        "3": { pivot: [16, 28], at: (ms) => ({ wide: tiny(1 - ramp(ms, 0, 90, eased.in) + spring(ms, 100, 2.8, 0.38)), seen: ms < 90 || ms > 100 ? 1 : 0 }) },
        ...Object.fromEntries(cells.map(({ x, y, w, late }, i) => ["abcdefgh"[i], { pivot: [x + w / 2, y + 3.6] as Spot, at: (ms: number) => ({ wide: tiny(spring(ms, 100 + 85 * late, 3, 0.38) - ramp(ms, 780 + 50 * late, 880 + 50 * late, eased.in)), seen: during(ms, 100 + 85 * late, 880 + 50 * late) }) }])),
      };
    },
  },
  // Swirled until it turns
  experiment: {
    ms: 1600,
    cast: (p) => [behind(3, path("M20 36Q32 31 44 36L52 52H12Z", p.green.base)), pearl(32, 34, 3.4, p.lime), pearl(28, 34, 2.6, p.lime), pearl(35, 34, 2.8, p.lime)],
    tracks: (how) => {
      const z = zest[how];
      const swirl = (ms: number) => Math.sin(ms / 62) * dent(ms, 0, 760) ** 0.7;
      const all = { pivot: [32, 10] as Spot, at: (ms: number) => ({ turn: 13 * z * swirl(ms) }) };
      const green = (ms: number) => ramp(ms, 430, 640, eased.even) - ramp(ms, 1120, 1330, eased.even);
      const up = (from: number, x: number, sway: number) => ({ pivot: [x, 34] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 460, eased.out); return { x: sway * Math.sin(t * 5), y: 8 - 46 * t, wide: tiny(Math.min(1, t * 5) * (1 + 0.4 * t) * (1 - ramp(t, 0.86, 1, eased.in))), seen: during(ms, from, from + 460) }; } });
      const slosh = (ms: number) => ({ ...all.at(ms), skew: -11 * z * Math.sin((ms - 70) / 62) * dent(ms, 0, 900) ** 0.7 });
      return {
        "0": all,
        "1": { pivot: [32, 10], at: (ms) => ({ ...all.at(ms), y: -12 * (ramp(ms, 600, 720, eased.out) - ramp(ms, 1150, 1290, eased.in)) }) },
        "2": { pivot: [32, 10], at: slosh },
        "3": { pivot: [32, 10], at: slosh },
        a: { pivot: [32, 10], at: (ms) => ({ ...slosh(ms), seen: green(ms) }) },
        b: up(620, 32, 2),
        c: up(720, 28, -2.5),
        d: up(820, 35, 2.5),
      };
    },
  },
  // Wanders about the middle, closer and closer, until it is exactly there
  accuracy: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], home = 800;
      const off = (ms: number) => 13 * ramp(ms, 0, 150, eased.out) * (1 - ramp(ms, 150, home, eased.even)) ** 0.8;
      const eye = (ms: number) => ({ x: off(ms) * Math.cos(ms / 72), y: off(ms) * Math.sin(ms / 72) });
      const hit = (ms: number) => knock(ms, home, 3, 0.26);
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.12 * z * hit(ms) }) },
        "1": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.13 * z * hit(ms) }) },
        "2.0": { pivot: [32, 32], at: (ms) => ({ ...eye(ms), wide: 1 - 0.25 * ramp(ms, 0, 150) + 0.25 * spring(ms, home, 2.7, 0.27) }) },
        "2.1": { pivot: [32, 32], at: (ms) => (ms < home ? { wide: tiny(1 - ramp(ms, 0, 110, eased.in)), seen: ms < 110 ? 1 : 0 } : { drawn: tiny(ramp(ms, home + 30, home + 190, eased.out)), seen: ms > home + 40 ? 1 : 0 }) },
      };
    },
  },
  // Charges up, and the answers fly out of every side
  compute: {
    ms: 1350,
    cast: (p) => [p.gold, p.sky, p.rose, p.green, p.gold, p.sky, p.rose, p.green].map((c) => behind(0, pearl(32, 32, 3.6, c))),
    tracks: (how) => {
      const z = zest[how], out = 520;
      const load = (ms: number) => ramp(ms, 0, out, eased.in) * (ms < out ? 1 : 0), kick = (ms: number) => knock(ms, out, 2.9, 0.27);
      const chip = (ms: number) => ({ x: 0.9 * z * load(ms) * Math.sin(ms / 11), wide: 1 - 0.07 * z * load(ms) + 0.13 * z * kick(ms) });
      const lanes: Spot[] = [[19, -1], [45, -1], [65, 19], [65, 45], [45, 65], [19, 65], [-1, 45], [-1, 19]];
      return {
        ...Object.fromEntries([0, 1, 2, 3].map((i) => [String(i), { pivot: [32, 32] as Spot, at: (ms: number) => ({ wide: 1 - 0.1 * z * load(ms) + 0.14 * z * kick(ms) }) }])),
        "4": { pivot: [32, 32], at: chip },
        "5": { pivot: [32, 32], at: (ms) => ({ ...chip(ms), wide: 1 + 0.18 * load(ms) + 0.12 * z * kick(ms) }) },
        "6": { pivot: [32, 34], at: (ms) => ({ ...chip(ms), wide: 1 + 0.35 * load(ms) + 0.35 * z * kick(ms), seen: ms < out ? 1 - 0.6 * load(ms) * (Math.sin(ms / 24) > 0 ? 1 : 0) : 1 }) },
        ...Object.fromEntries(lanes.map(([x, y], i) => ["abcdefgh"[i], { pivot: [32, 32] as Spot, at: (ms: number) => { const from = out + 14 * i, t = ramp(ms, from, from + 420, eased.out), edge = Math.abs(x - 32) > 30; return { x: edge ? (x - 32) * (0.55 + 0.68 * t) : x - 32, y: edge ? y - 32 : (y - 32) * (0.55 + 0.68 * t), wide: tiny(1.1 - ramp(t, 0.6, 1, eased.in)), seen: during(ms, from, from + 420) }; } }])),
      };
    },
  },
  // One thing leads to the next: a light runs the whole web
  embedding: {
    ms: 1500,
    cast: (p) => [behind(1, pearl(52, 24, 5, p.gold))],
    tracks: (how) => {
      const z = zest[how], from = 90, end = 1000;
      const way = (ms: number) => ramp(ms, from, end, eased.even);
      const meets = (i: number) => from + (end - from) * reached[i];
      return {
        ...Object.fromEntries(nodes.map((at, i) => [String(i + 1), { pivot: at, at: (ms: number) => ({ wide: 1 + 0.42 * z * knock(ms, meets(i) - 40, 2.8, 0.24) }) }])),
        a: { pivot: [52, 24], at: (ms) => { const { x, y } = web(way(ms)); return { x, y, wide: 1 + 0.12 * Math.sin(ms / 30), seen: during(ms, from, end) }; } },
      };
    },
  },
  // Said out loud, and there it is in writing
  speech: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], turn = 560, back = 1230;
      const talk = (ms: number, i: number) => Math.sin(ms / 38 + i * 2.1) * dent(ms, 0, turn + 60) ** 0.6;
      const text = (ms: number, i: number) => ramp(ms, turn + 45 * i, turn + 190 + 45 * i, eased.over) - ramp(ms, back + 30 * i, back + 160 + 30 * i, eased.both);
      const bar = (i: number) => { const x = 24 + 8 * i, long = i === 1 ? 20 : 10, wants = [28, 28, 17][i]; return { pivot: [x, 28.5] as Spot, at: (ms: number) => { const t = text(ms, i); return { x: (32 - (28 - wants) / 2 - x) * t, y: (-8 + 8 * i) * t, turn: 90 * t, tall: 1 + 0.5 * z * talk(ms, i) + (wants / long - 1) * t, wide: 1 }; } }; };
      const bubble = { pivot: [20, 54] as Spot, at: (ms: number) => ({ wide: 1 + 0.025 * z * talk(ms, 0) + 0.06 * z * knock(ms, turn + 120, 3, 0.27), tall: 1 - 0.035 * z * talk(ms, 0) - 0.06 * z * knock(ms, turn + 120, 3, 0.27) }) };
      return { "0": bubble, "1": bar(0), "2": bar(1), "3": bar(2) };
    },
  },
  // Runs wild in there, and nothing gets out
  sandbox: {
    ms: 1550,
    tracks: (how) => {
      const z = zest[how], bumps = [330, 500, 670], out = 850;
      const inside = (ms: number) => ramp(ms, 90, 250, eased.in) - spring(ms, out, 2.6, 0.33);
      const side = (i: number) => (i % 2 ? -1 : 1);
      const shove = (ms: number) => bumps.reduce((n, at, i) => n + side(i) * dent(ms, at, at + 190), 0), any = (ms: number) => bumps.reduce((n, at) => n + dent(ms, at, at + 190), 0);
      const crate = (ms: number) => ({ x: 4.5 * z * shove(ms), turn: 5 * z * shove(ms), wide: 1 + z * (0.05 * any(ms) + 0.07 * knock(ms, 250, 3, 0.3)), tall: 1 - z * (0.03 * any(ms) + 0.1 * knock(ms, 250, 3, 0.3)) });
      return {
        "0": { pivot: [32, 55], at: crate },
        "1": { pivot: [32, 21], at: (ms) => ({ x: 4 * shove(ms), y: -9 * dent(ms, 0, 200) + 22 * inside(ms), turn: 360 * ramp(ms, 60, out + 260, eased.both), wide: 1 - 0.3 * Math.max(0, inside(ms)) }) },
        "2": { pivot: [32, 55], at: crate },
      };
    },
  },
  // Flicked off the screen. A moment later there is another one
  debug: {
    ms: 1750,
    tracks: (how) => {
      const z = zest[how], flick = 560, next = 980, there = 1340;
      const creep = (ms: number) => ramp(ms, 60, 400, eased.both);
      const legs = (ms: number) => Math.sin(ms / 14) * (dent(ms, 40, 420) + dent(ms, next, there));
      return {
        "0": { pivot: [32, 45], at: (ms) => ({ y: 1.5 * z * knock(ms, flick, 3.2, 0.27) }) },
        "3": { pivot: [20, 26], at: (ms) => ({ x: -5 * z * dent(ms, 360, flick + 10) + 9 * z * dent(ms, flick - 60, flick + 200), y: 5 * dent(ms, flick - 60, flick + 200), wide: 1 + 0.15 * z * dent(ms, flick - 60, flick + 200) }) },
        "4": { pivot: [45, 46], at: (ms) => {
          if (ms < flick) return { x: -9 * creep(ms), y: -10 * creep(ms), turn: -24 * creep(ms) + 7 * legs(ms) };
          if (ms < next - 20) { const t = ramp(ms, flick, flick + 330, eased.even); return { x: -9 + 52 * t, y: -10 - 52 * t + 60 * t * t, turn: -24 + 620 * t, wide: 1 - 0.3 * t, seen: 1 - ramp(t, 0.7, 1, eased.even) }; }
          const t = ramp(ms, next, there, eased.out); return { x: 9 * (1 - t), y: 26 * (1 - t), turn: -18 * (1 - t) + 7 * legs(ms), seen: ramp(ms, next, next + 110, eased.even) };
        } },
        "4.0": { pivot: [45, 46], at: (ms) => ({ turn: 9 * legs(ms) }) },
      };
    },
  },
  // Pulled across to see one, then the other
  compare: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how];
      const at = (ms: number) => 13 * ramp(ms, 30, 330, eased.both) - 26 * ramp(ms, 430, 800, eased.both) + 13 * spring(ms, 880, 2.5, 0.3);
      return {
        "0": { pivot: [8, 32], at: (ms) => ({ wide: (20 + at(ms)) / 20, tall: 1 + 0.004 * at(ms) }) },
        "1": { pivot: [56, 32], at: (ms) => ({ wide: (20 - at(ms)) / 20, tall: 1 - 0.004 * at(ms) }) },
        "2": { pivot: [32, 32], at: (ms) => ({ x: at(ms) }) },
        "2.1": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.2 * z * (ramp(ms, 0, 120, eased.over) - ramp(ms, 860, 1000, eased.both)) }) },
      };
    },
  },
  // Read from top to bottom, and the yes rolls in
  approve: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], stop = 760;
      const roll = (ms: number) => ramp(ms, 330, stop, eased.out);
      const sheet = { pivot: [31, 57] as Spot, at: (ms: number) => ({ x: 2.6 * z * knock(ms, stop - 60, 3, 0.27), turn: 2.4 * z * knock(ms, stop - 60, 3, 0.27) }) };
      return {
        "0": sheet,
        "1": { pivot: [31, 57], at: (ms) => ({ ...sheet.at(ms), drawn: ms < 25 ? 1 : tiny(ramp(ms, 60, 420, eased.both)) }) },
        "2": { pivot: [44, 42], at: (ms) => (ms < 180 ? { wide: tiny(1 - ramp(ms, 0, 120, eased.in)), seen: ms < 120 ? 1 : 0 } : { x: -52 * (1 - roll(ms)) + 3 * z * knock(ms, stop - 60, 2.8, 0.25), turn: -300 * (1 - roll(ms)) + 14 * z * knock(ms, stop - 60, 2.8, 0.22), seen: ramp(ms, 330, 410, eased.even) }) },
      };
    },
  },
};
