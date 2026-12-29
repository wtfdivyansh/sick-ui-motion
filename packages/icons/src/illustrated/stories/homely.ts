import { box, bust, dot, form, group, line } from "../parts";
import { dent, eased, fall, hop, jelly, knock, ramp, spring, type Frame, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const homely: Record<string, Score> = {
  // The marks make room, and something is said between them
  quote: {
    ms: 1300,
    cast: (p) => [line("M14 27H50", p.sky.base, 5), line("M14 39H40", p.sky.base, 5)],
    tracks: (how) => {
      const z = zest[how], back = 730;
      const open = (ms: number) => spring(ms, 20, 3, 0.55) - spring(ms, back, 2.7, 0.4);
      const mark = (way: number, x: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => ({ x: way * 5 * open(ms), y: way * 20 * open(ms), wide: 1 - 0.42 * open(ms), turn: way * 5 * z * knock(ms, back + 100, 2.8, 0.27) }) });
      const said = (from: number, to: number) => ({ pivot: [32, 33] as Spot, at: (ms: number) => ({ drawn: ramp(ms, from, to, eased.soft), wide: 1 - 0.7 * ramp(ms, back - 60, back + 70, eased.in), seen: during(ms, from + 12, back + 70) }) });
      return { "0": mark(-1, 17), "1": mark(1, 46), a: said(200, 420), b: said(400, 560) };
    },
  },
  // A straight face, and then it can't help it
  emoji: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], grin = 300;
      const smile = (ms: number) => 1 - 1.1 * ramp(ms, 0, 170, eased.both) + 1.1 * spring(ms, grin, 2.6, 0.27);
      const glad = (ms: number) => dent(ms, grin, grin + 480);
      const eye = (x: number) => ({ pivot: [x, 28] as Spot, at: (ms: number) => ({ y: -3 * z * glad(ms), tall: 1 - 0.55 * glad(ms), wide: 1 + 0.35 * glad(ms) }) });
      return {
        all: { pivot: [32, 57], at: (ms) => ({ y: -5 * z * hop(ms, grin, grin + 250), ...jelly(z * (0.07 * dent(ms, 60, grin + 40) + 0.11 * knock(ms, grin + 240, 3.2, 0.27))) }) },
        "1": eye(24),
        "2": eye(41),
        "3": { pivot: [32, 38], at: (ms) => ({ wide: 1 - 0.28 * (1 - Math.min(1, smile(ms))) + 0.1 * z * glad(ms), tall: 1 }), bend: (x, y, ms) => [x, 36 + (y - 36) * smile(ms) + 4 * (1 - Math.min(1, smile(ms)))] },
      };
    },
  },
  // The bar swings across and locks
  block: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], lock = 400;
      const clunk = (ms: number) => knock(ms, lock, 3.2, 0.27);
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + z * (0.05 * dent(ms, 60, lock) - 0.11 * clunk(ms)), turn: 7 * z * clunk(ms) }) },
        "1": { pivot: [32, 32], at: (ms) => ({ turn: ms < lock ? 14 * z * dent(ms, 0, 200) - 180 + 180 * ramp(ms, 60, lock, (t) => t * t) : 15 * z * clunk(ms), wide: 1 - 0.1 * z * dent(ms, 120, lock) + 0.09 * z * clunk(ms) }) },
      };
    },
  },
  // Going on and on, and then it is not
  mutechat: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], off = 600;
      const words = [120, 230, 350, 460];
      const talk = (ms: number) => words.reduce((n, at) => n + dent(ms, at, at + 140), 0);
      const bubble = { pivot: [16, 52] as Spot, at: (ms: number): Frame => ({ wide: 1 + z * (0.045 * talk(ms) - 0.02 * knock(ms, off, 3.2, 0.27)), tall: 1 + z * (0.075 * talk(ms) - 0.13 * knock(ms, off, 3.2, 0.27)) }) };
      return {
        "0": bubble,
        "1": { ...bubble, at: (ms) => ({ ...bubble.at(ms), drawn: ms < 90 ? 1 : ramp(ms, 100, 540, eased.even), seen: ms < 90 ? 1 - ramp(ms, 0, 80, eased.even) : ms < 115 ? 0 : 1 }) },
        "2": { pivot: [45, 44], at: (ms) => (ms < 300 ? { wide: tiny(1 - ramp(ms, 0, 110, eased.in)), seen: during(ms, 0, 110) } : { wide: 1 + 0.9 * (1 - ramp(ms, off - 130, off, eased.in)) - 0.2 * z * knock(ms, off, 3.2, 0.27), seen: ramp(ms, off - 130, off - 70, eased.even) }) },
      };
    },
  },
  // The votes come in, and the middle one just gets there
  poll: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], from = 170;
      const reset = (ms: number) => 1 - ramp(ms, 0, 150, eased.both);
      const bar = (y: number, votes: [at: number, share: number][]) => ({ pivot: [15, y] as Spot, at: (ms: number) => ({ wide: Math.max(0.24, reset(ms) + (ms > from ? votes.reduce((n, [at, share]) => n + share * spring(ms, at, 3.2, 0.45), 0) : 0)), tall: 1 + 0.14 * z * votes.reduce((n, [at]) => n + dent(ms, at, at + 130), 0) }) });
      return {
        all: { pivot: [32, 56], at: (ms) => jelly(z * (0.05 * dent(ms, 0, 170) + 0.07 * knock(ms, 650, 3.2, 0.28))) },
        "1": bar(21, [[180, 0.6], [330, 0.4]]),
        "2": bar(32, [[230, 0.3], [430, 0.25], [590, 0.45]]),
        "3": bar(43, [[280, 0.45], [500, 0.55]]),
      };
    },
  },
  // Every spike on the line is a beat
  pulse: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], from = 90, end = 640;
      const beat = (ms: number) => 0.17 * dent(ms, 250, 400) + 0.24 * dent(ms, 380, 570) - 0.05 * dent(ms, 560, 720);
      return {
        "0": { pivot: [32, 34], at: (ms) => ({ wide: 1 + z * (beat(ms) - 0.05 * dent(ms, 60, 260)) }) },
        "1": { pivot: [32, 34], at: (ms) => ({ drawn: ms < 85 ? 1 : ramp(ms, from, end, eased.even), seen: ms < 85 ? 1 - ramp(ms, 0, 80, eased.even) : ms < from + 18 ? 0 : 1, wide: 1 + 0.5 * z * beat(ms) }) },
      };
    },
  },
  // Somebody has a look through them
  glasses: {
    ms: 1300,
    cast: (p) => [18, 46].map((x) => group("translate(0)", dot(x, 35, 5.6, p.slate.line), dot(x - 1.8, 33, 1.8, p.paper.shine))),
    tracks: (how) => {
      const z = zest[how], on = 120, off = 860;
      const look = (ms: number) => -5 * dent(ms, 190, 520) + 5 * dent(ms, 420, 770);
      const eye = (x: number) => ({ pivot: [x, 35] as Spot, at: (ms: number) => { const size = tiny(spring(ms, on, 3.2, 0.5) * (1 - ramp(ms, off - 110, off, eased.in))); return { x: look(ms), wide: size, tall: size, seen: during(ms, on, off) }; } });
      const frame = (pivot: Spot) => ({ pivot, at: (ms: number) => ({ x: 0.5 * look(ms), y: 4 * z * dent(ms, 0, 210) - 3 * z * knock(ms, 170, 2.8, 0.3) + 2.5 * z * knock(ms, off, 2.8, 0.3), wide: 1 + z * (0.07 * dent(ms, on, on + 200) + 0.08 * knock(ms, off, 3, 0.28)) }) });
      return { "0": frame([32, 35]), "1": frame([18, 35]), "2": frame([46, 35]), a: eye(18), b: eye(46) };
    },
  },
  // The lid pops up, two pills jump out, and it is shut again
  medicine: {
    ms: 1250,
    cast: (p) => [p.red, p.green].map((c) => behind(0, group("translate(32 19)", box(p.paper, -8, -4.5, 16, 9, 4.5), form(c, "M0 -4.5H3.5C9.5 -4.5 9.5 4.5 3.5 4.5H0Z")))),
    tracks: (how) => {
      const z = zest[how], pop = 170, shut = 780;
      const up = (ms: number) => (ms < 600 ? spring(ms, pop, 2.7, 0.4) : 1 - ramp(ms, 620, shut, eased.in));
      const jar = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(z * (0.11 * dent(ms, 0, pop + 50) - 0.05 * dent(ms, pop, pop + 190) + 0.13 * knock(ms, shut, 3.3, 0.27))) };
      const pill = (way: number, from: number) => ({ pivot: [32, 19] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 420, eased.even); return { x: way * 29 * t ** 0.7, y: 5 - 92 * z * t * (1 - t) + 6 * t, turn: way * 300 * t, seen: during(ms, from, from + 420) * (1 - ramp(t, 0.8, 1, eased.even)) }; } });
      return {
        "0": jar,
        "1": jar,
        "2": { pivot: [32, 57], at: (ms) => jar.at(ms) },
        "3": { pivot: [32, 13], at: (ms) => ({ y: -14 * z * up(ms) + 3 * z * dent(ms, 40, pop + 40) + 2 * z * knock(ms, shut, 3.3, 0.27), turn: 11 * z * knock(ms, pop, 2.2, 0.2) * up(ms), ...jelly(z * 0.2 * knock(ms, shut, 3.3, 0.27)) }) },
        a: pill(-1, pop + 30),
        b: pill(1, pop + 130),
      };
    },
  },
  // Somebody drops into it, and it takes the weight
  couch: {
    ms: 1350,
    cast: (p) => [behind(3, bust(p.gold, 32, 22, 0.8))],
    tracks: (how) => {
      const z = zest[how], sit = 270, go = 760;
      const sunk = (ms: number) => spring(ms, sit - 10, 2.8, 0.25) - spring(ms, go, 2.8, 0.27);
      return {
        "1": { pivot: [32, 45], at: (ms) => jelly(z * 0.09 * sunk(ms)) },
        "2": { pivot: [32, 45], at: (ms) => jelly(z * 0.09 * sunk(ms)) },
        "3": { pivot: [32, 49], at: (ms) => ({ tall: 1 - 0.26 * z * sunk(ms), wide: 1 + 0.03 * z * sunk(ms) }) },
        "4": { pivot: [11, 48], at: (ms) => ({ x: -1.5 * z * sunk(ms), turn: -5 * z * sunk(ms) }) },
        "5": { pivot: [53, 48], at: (ms) => ({ x: 1.5 * z * sunk(ms), turn: 5 * z * sunk(ms) }) },
        a: { pivot: [32, 40], at: (ms) => ({ y: ms < sit ? -26 * fall(ms, 40, sit) : 4 * z * sunk(ms) - 26 * ramp(ms, go, go + 190, eased.out), seen: ramp(ms, 40, 120, eased.even) * (1 - ramp(ms, go + 60, go + 190, eased.even)), ...(ms < go ? jelly(z * 0.2 * knock(ms, sit, 3, 0.27)) : jelly(-0.12 * dent(ms, go, go + 200))) }) },
      };
    },
  },
  // One long gust, from left to right
  wind: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const gust = (from: number) => ({
        pivot: [8, 33] as Spot,
        at: (ms: number) => (ms < 150 ? { x: 16 * ramp(ms, 0, 150, eased.in), seen: 1 - ramp(ms, 40, 150, eased.even) } : { x: -12 * (1 - ramp(ms, from, from + 300, eased.out)) + 4 * z * knock(ms, from + 300, 2.5, 0.27), wide: 1 + 0.13 * z * dent(ms, from + 60, from + 430), tall: 1, drawn: ramp(ms, from, from + 400, eased.soft), seen: ms > from + 15 ? 1 : 0 }),
      });
      return { "0": gust(170), "1": gust(250), "2": gust(340) };
    },
  },
};
