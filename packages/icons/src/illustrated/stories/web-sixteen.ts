import { box, form, line, pearl, group } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];

export const webSixteen: Record<string, Score> = {
  // Runs backwards: they file out at the front, and more come in behind
  rewind: {
    ms: 1150,
    cast: (p) => [form(p.blue, "M58 13Q58 8.5 54 11.6L34 28.6Q30.5 32 34 35.4L54 52.4Q58 55.5 58 51Z", "M53.5 17.5L39.5 29.4")],
    tracks: (how) => {
      const z = zest[how], end = 700;
      // Two whole places in all, slowly at first
      const way = (ms: number) => ramp(ms, 90, end, (t) => t * t * (2.2 - 1.2 * t));
      const back = (ms: number) => 4.5 * dent(ms, 0, 200) - 3.5 * z * knock(ms, end - 20, 2.7, 0.3);
      const place = (at: number) => (ms: number) => {
        // Where it is in the queue: 2 is still outside, 1 and 0 are the two places, -1 is gone
        const n = ((((at - 2 * way(ms) + 1) % 3) + 3) % 3) - 1;
        const size = n < 0 ? 1 + n : n > 1 ? 2 - n : 1;
        return { x: 28 * (n - at) + back(ms) + (n < 0 ? -28 * n * 0.72 : n > 1 ? -28 * (n - 1) * 0.72 : 0), wide: tiny(size), seen: size > 0.04 ? 1 : 0 };
      };
      const third = place(2);
      return {
        "0": { pivot: [16.5, 32], at: (ms) => (ms < end ? place(0)(ms) : { x: back(ms) }) },
        "1": { pivot: [44.5, 32], at: (ms) => (ms < end ? place(1)(ms) : { x: back(ms) }) },
        a: { pivot: [44.5, 32], at: (ms) => { const f = third(ms); return { ...f, x: f.x + 28, seen: ms > 95 && ms < end ? f.seen : 0 }; } },
      };
    },
  },
  // As people speak: the line that has been said moves up, and the next comes in
  captions: {
    ms: 1500,
    cast: (p) => [group("translate(0)", line("M14 41H24", p.gold.base, 5), line("M33 41H50", p.gold.base, 5))],
    tracks: (how) => {
      const z = zest[how], up = [80, 640];
      const step = (ms: number, at: number) => 12 * spring(ms, at, 3, 0.62);
      return {
        "0": { pivot: [32, 53], at: (ms) => jelly(0.035 * z * (dent(ms, up[0], up[0] + 200) + dent(ms, up[1], up[1] + 200))) },
        "1": { at: (ms) => (ms < up[1] ? { y: -0.6 * step(ms, up[0]), seen: 1 - ramp(ms, up[0], up[0] + 110) } : { y: 12 - step(ms, up[1]), seen: 1 }) },
        "2": { at: (ms) => (ms < up[1] ? { y: -step(ms, up[0]), seen: 1 } : { x: -12 * (1 - spring(ms, up[1] + 90, 3, 0.55)), seen: ramp(ms, up[1] + 90, up[1] + 170) }) },
        a: { at: (ms) => ({ x: -12 * (1 - spring(ms, up[0] + 90, 3, 0.55)), seen: ms < up[1] ? ramp(ms, up[0] + 90, up[0] + 170) : 0 }) },
      };
    },
  },
  // Teeters on one corner, then on the other
  filewarning: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const left = (ms: number) => hop(ms, 40, 330) + 0.38 * hop(ms, 640, 830), right = (ms: number) => 0.7 * hop(ms, 340, 620) + 0.15 * hop(ms, 840, 970);
      const hit = [330, 620, 830];
      const paper = { pivot: [31, 58] as Spot, at: (ms: number) => ({ y: 1.1 * z * hit.reduce((n, at) => n + dent(ms, at - 15, at + 90), 0) }) };
      return { "0": paper, "1": paper, "2": paper, "3": { pivot: [44, 57.5], at: (ms) => { const l = 21 * z * left(ms), r = 21 * z * right(ms), lift = (deg: number) => 14 * Math.sin((deg * Math.PI) / 180); return { turn: r - l, y: -lift(l + r) }; } } };
    },
  },
  // Down, up, down, up, in one stroke of the pen, and underlined
  worddocument: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const ink = (from: number, to: number) => ({ at: (ms: number) => { const t = ms < from ? 1 - ramp(ms, 0, 110) : ramp(ms, from, to, eased.soft); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } });
      const paper = { pivot: [32, 58] as Spot, at: (ms: number) => ({ turn: 2.6 * z * Math.sin((ms - 180) / 60) * dent(ms, 170, 640), y: 1.2 * z * dent(ms, 870, 1010) }) };
      return { "0": paper, "1": paper, "2": ink(180, 620), "3": ink(690, 880) };
    },
  },
  // Down it goes, right in among the papers, has a rummage, and pops out
  searchfolder: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], out = 800;
      const deep = (ms: number) => ramp(ms, 60, 270, eased.in) - spring(ms, out, 2.8, 0.34);
      const root = (ms: number) => Math.sin((ms - 270) / 42) * ramp(ms, 270, 310) * (1 - ramp(ms, 720, out));
      return {
        "0": { pivot: [32, 55], at: (ms) => ({ x: -0.9 * z * root(ms), turn: 0.9 * z * root(ms) }) },
        "1": { pivot: [33, 37], at: (ms) => ({ y: -3 * z * dent(ms, 0, 160) + 12.5 * deep(ms), wide: 1 - 0.12 * deep(ms), x: 5.5 * root(ms), turn: 7 * root(ms) }) },
        "2": { pivot: [32, 55.5], at: (ms) => ({ x: 1.2 * z * root(ms), turn: 1.4 * z * root(ms), tall: 1 + 0.12 * z * knock(ms, out, 3, 0.3), wide: 1 }) },
      };
    },
  },
  // Jumps, and comes down hard on the folder
  deletefolder: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], up = 100, hit = 430;
      return {
        "0": { pivot: [30, 56], at: (ms) => jelly(z * (0.27 * dent(ms, hit - 15, hit + 150) - 0.12 * dent(ms, hit + 110, hit + 280) + 0.05 * dent(ms, hit + 260, hit + 420))) },
        "1": { pivot: [47, 59], at: (ms) => ({ y: -20 * z * hop(ms, up, hit) + 5 * z * dent(ms, hit - 15, hit + 150) - 6 * z * hop(ms, hit + 100, hit + 330), x: -5 * z * dent(ms, up, hit + 330), ...jelly(z * (0.12 * dent(ms, 0, up + 60) + 0.2 * dent(ms, hit - 10, hit + 120))) }) },
      };
    },
  },
  // All three jump, and land one upon the other
  serverstack: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const box = (y: number, high: number, land: number) => ({ pivot: [32, y] as Spot, at: (ms: number) => ({ y: 1.5 * dent(ms, 0, 120) - high * z * hop(ms, 60, land) + 2.6 * z * [350, 440, 540].filter((at) => at > land).reduce((n, at) => n + dent(ms, at - 10, at + 90), 0), ...jelly(0.2 * z * dent(ms, land - 15, land + 110)) }) });
      return { "0": box(57.5, 4, 350), "1": box(39.5, 9, 440), "2": box(21.5, 14, 540) };
    },
  },
  // The letter slips down inside, and springs up out of it to be read
  openmail: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], go = 350;
      const press = (ms: number) => z * (0.1 * dent(ms, 170, go + 60) - 0.07 * dent(ms, go, go + 200));
      const cover = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(press(ms)) };
      return { "0": cover, "1": { pivot: [32, 51], at: (ms) => ({ tall: 1 - 0.52 * (ramp(ms, 20, 240, eased.in) - ramp(ms, go, go + 90)), wide: 1, y: -13 * z * hop(ms, go + 20, 860), turn: 3 * z * dent(ms, go + 40, 860) }) }, "2": cover };
    },
  },
  // The brackets clap, and every time there is something else between them
  variable: {
    ms: 1450,
    cast: (p) => [pearl(32, 32, 12, p.gold), box(p.green, 21, 21, 22, 22, 5)],
    tracks: (how) => {
      const z = zest[how], claps = [190, 520, 850];
      const shut = (ms: number) => claps.reduce((n, at) => n + ramp(ms, at - 110, at, eased.in) - spring(ms, at, 3.4, 0.36), 0);
      const thing = (from: number, to: number) => (ms: number) => ({ wide: tiny(ms < to - 110 ? (from < 0 ? 1 : spring(ms, from, 3.4, 0.36)) : 1 - 0.75 * ramp(ms, to - 110, to, eased.in)), seen: during(ms, from, to) });
      const last = thing(claps[2], 9999), first = thing(-1, claps[0]);
      return {
        "0": { pivot: [11, 32], at: (ms) => ({ x: 6 * z * shut(ms) }) },
        "1": { pivot: [53, 32], at: (ms) => ({ x: -6 * z * shut(ms) }) },
        "2": { pivot: mid, at: (ms) => (ms < claps[2] ? first(ms) : last(ms)) },
        a: { pivot: mid, at: thing(claps[0], claps[1]) },
        b: { pivot: mid, at: thing(claps[1], claps[2]) },
      };
    },
  },
  // Tries every corner of the screen, and goes back to its own
  pip: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], at = [30, 300, 570, 840];
      const go = (ms: number, i: number) => spring(ms, at[i], 3.1, 0.6);
      return {
        "2": { pivot: [41.5, 38.5], at: (ms) => ({ x: -19 * (go(ms, 0) - go(ms, 2)), y: -13 * (go(ms, 1) - go(ms, 3)), wide: 1 + 0.13 * z * (dent(ms, at[0], at[0] + 190) + dent(ms, at[2], at[2] + 190)) - 0.08 * z * (dent(ms, at[1], at[1] + 190) + dent(ms, at[3], at[3] + 190)), tall: 1 - 0.09 * z * (dent(ms, at[0], at[0] + 190) + dent(ms, at[2], at[2] + 190)) + 0.13 * z * (dent(ms, at[1], at[1] + 190) + dent(ms, at[3], at[3] + 190)) }) },
      };
    },
  },
};
