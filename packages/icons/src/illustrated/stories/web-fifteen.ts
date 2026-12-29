import { pearl } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, ring } from "./props";

const mid: Spot = [32, 32];

export const webFifteen: Record<string, Score> = {
  // Everything it was holding back is tipped out of it
  removefilter: {
    ms: 1450,
    cast: (p) => [behind(0, pearl(19, 6, 5, p.gold)), behind(0, pearl(31, 4, 5.6, p.gold)), behind(0, pearl(42, 6, 4.6, p.gold))],
    tracks: (how) => {
      const z = zest[how], tip = 330, back = 800;
      const over = (ms: number) => ramp(ms, tip, 520, eased.both) - spring(ms, back, 2.4, 0.42);
      const ball = (i: number, x: number, y: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => {
        const go = 400 + 45 * i, t = Math.max(0, ms - go) / 1000;
        return { x: -7 * ramp(ms, tip, go) - (14 - 5 * (i - 1)) * ramp(ms, go, go + 260, eased.out) - 3 * i * ramp(ms, tip, go), y: 11 * (1 - spring(ms, 20 + 50 * i, 3, 0.42)) + 6 * ramp(ms, tip, go) + 330 * t * t, wide: tiny(1 - ramp(ms, go + 260, go + 370)), seen: during(ms, 25 + 50 * i, go + 370) };
      } });
      return {
        "0": { pivot: [29, 30], at: (ms) => ({ turn: -104 * over(ms), y: 2.5 * z * dent(ms, 120, 330) }) },
        "1": { pivot: [50, 48], at: (ms) => ({ x: 4 * over(ms), wide: 1 - 0.25 * z * dent(ms, 220, 400) + 0.14 * z * knock(ms, 400, 3, 0.3) }) },
        a: ball(0, 19, 6),
        b: ball(1, 31, 4),
        c: ball(2, 42, 6),
      };
    },
  },
  // Z was on top; the two change places, and the arrow drops the matter
  sortaz: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const swap = (ms: number) => ramp(ms, 0, 260) - ramp(ms, 460, 760);
      const letter = (dir: number, y: number) => ({ pivot: [17.5, y] as Spot, at: (ms: number) => ({ y: dir * 31 * swap(ms) + dir * -2.6 * z * knock(ms, 740, 3, 0.3), x: dir * 7 * z * (dent(ms, 0, 260) - dent(ms, 460, 760)) }) });
      return { "0": letter(1, 17), "1": letter(-1, 48), "2": { pivot: [46.5, 58], at: (ms) => ({ y: -5 * z * ramp(ms, 200, 420) + 5 * z * spring(ms, 560, 2.8, 0.34) }) } };
    },
  },
  // Lub-dub, lub-dub
  stethoscope: {
    ms: 1500,
    cast: (p) => [behind(0, ring(p.red, 48, 29, 10, 10, 3)), behind(0, ring(p.red, 48, 29, 10, 10, 3))],
    tracks: (how) => {
      const z = zest[how], beats = [60, 230, 660, 830];
      const beat = (ms: number, lag = 0) => beats.reduce((n, at, i) => n + (i % 2 ? 0.7 : 1) * dent(ms, at + lag, at + lag + 170), 0);
      const wave = (at: number) => ({ pivot: [48, 29] as Spot, at: (ms: number) => ({ wide: 1 + 0.62 * ramp(ms, at, at + 330, eased.out), seen: during(ms, at, at + 330) * (1 - ramp(ms, at + 60, at + 330)) }) });
      return {
        "0": { pivot: [23, 40], at: (ms) => ({ x: 0.8 * z * beat(ms, 50) }) },
        "1": { pivot: [23, 36], at: (ms) => ({ y: -1.6 * z * beat(ms, 90), wide: 1 + 0.05 * z * beat(ms, 90), tall: 1 }) },
        "2": { pivot: [48, 29], at: (ms) => ({ wide: 1 + 0.24 * z * beat(ms) }) },
        a: wave(130),
        b: wave(730),
      };
    },
  },
  // Swilled one way and the other, and up come the bubbles
  testtube: {
    ms: 1600,
    cast: (p) => [pearl(27, 50, 2.8, p.paper), pearl(36, 51, 3.4, p.paper), pearl(31, 52, 2.4, p.paper)],
    tracks: (how) => {
      const z = zest[how];
      const tip = (ms: number) => 15 * z * Math.sin(ms / 95) * ramp(ms, 0, 80) * (1 - ramp(ms, 560, 900));
      const body = { pivot: [32, 9] as Spot, at: (ms: number) => ({ turn: tip(ms) }) };
      const bubble = (x: number, y: number, from: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ y: -21 * ramp(ms, from, from + 420, eased.soft), x: 2.2 * Math.sin((ms - from) / 60), wide: tiny(ramp(ms, from, from + 120) * (1 + 0.4 * ramp(ms, from + 340, from + 420)) * (ms > from + 420 ? 0 : 1)), seen: during(ms, from, from + 420) }) });
      return { "0": body, "1": { pivot: [32, 9], at: (ms) => ({ turn: tip(ms), skew: -1.1 * tip(ms - 40) }) }, "2": body, "3": body, a: bubble(27, 50, 520), b: bubble(36, 51, 640), c: bubble(31, 52, 800) };
    },
  },
  // The hook has lost its dot, and tosses it round until it lands where it should
  unknownfile: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 130, land = 660;
      const paper = { pivot: [32, 58] as Spot, at: (ms: number) => jelly(0.06 * z * dent(ms, land - 10, land + 140)) };
      return {
        "0": paper,
        "1": paper,
        "2": { pivot: [31.5, 42], at: (ms) => ({ turn: -9 * z * dent(ms, 0, go + 90) + 13 * z * knock(ms, go + 20, 2.3, 0.28), y: 2 * z * dent(ms, land - 20, land + 120) }) },
        "3": { pivot: [31.5, 51.8], at: (ms) => { const t = ramp(ms, go, land, eased.even); return { x: 15 * Math.sin(Math.PI * t), y: -38 * z * hop(ms, go, land) - 4 * z * hop(ms, land + 60, land + 210), ...jelly(0.4 * z * (dent(ms, 0, go + 60) + dent(ms, land - 5, land + 110))) }; } },
      };
    },
  },
  // The seal is rolled in along the bottom, and stops the right way up
  approvedfile: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], stop = 590;
      const away = (ms: number) => ramp(ms, 0, 200, eased.in) - ramp(ms, 220, stop, eased.out);
      const paper = { pivot: [32, 58] as Spot, at: (ms: number) => ({ turn: -2.6 * z * knock(ms, stop - 60, 2.9, 0.3) }) };
      return { "0": paper, "1": paper, "2": paper, "3": { pivot: [44, 45], at: (ms) => ({ x: 24 * away(ms) - 3 * z * knock(ms, stop - 60, 2.9, 0.3), turn: ms < 210 ? 100 * away(ms) : -360 + 360 * (1 - ramp(ms, 220, stop, eased.out)) * 0.28 + 6 * z * knock(ms, stop - 60, 2.9, 0.3), wide: tiny(1 - 0.9 * away(ms)), seen: away(ms) > 0.96 ? 0 : 1 }) } };
    },
  },
  // The last day is picked up at the first one, and carried on to where it ends
  daterange: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 330;
      const shut = (ms: number) => ramp(ms, 0, 220) - spring(ms, go, 2.4, 0.42);
      return {
        "1": { pivot: [32, 24], at: (ms) => ({ y: -1.6 * z * knock(ms, 520, 3, 0.3) }) },
        "2": { at: (ms) => ({ drawn: Math.min(1, Math.max(0.02, 1 - shut(ms))), seen: shut(ms) > 0.97 ? 0 : 1 }) },
        "3": { pivot: [18.5, 40.5], at: (ms) => ({ wide: 1 + 0.35 * z * dent(ms, 170, go + 80) }) },
        "4": { pivot: [45.5, 40.5], at: (ms) => ({ x: -27 * Math.max(-0.12, shut(ms)), y: -4 * z * dent(ms, go, 600), wide: 1 + 0.2 * z * dent(ms, go - 60, 640) }) },
      };
    },
  },
  // Shut like a fan, and it springs open
  asterisk: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 290;
      const shut = (ms: number) => ramp(ms, 0, 210) - spring(ms, go, 2.4, 0.3);
      const arm = (deg: number) => ({ pivot: mid, at: (ms: number) => ({ turn: -deg * shut(ms), wide: 1 - 0.1 * z * dent(ms, 130, go + 90) }) });
      return { "0": arm(-2), "1": arm(60), "2": arm(120) };
    },
  },
  // Breathes in on one half turn and out on the other
  cloudsync: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how];
      const air = (ms: number) => z * (0.1 * dent(ms, 40, 420) - 0.08 * dent(ms, 330, 700) + 0.1 * dent(ms, 560, 940) - 0.05 * dent(ms, 860, 1160));
      return { "0": { pivot: [32, 48], at: (ms) => ({ wide: 1 + air(ms) }) }, "1": { pivot: [33, 34.5], at: (ms) => ({ turn: 180 * spring(ms, 60, 2.1, 0.62) + 180 * spring(ms, 560, 2.1, 0.62), wide: 1 + air(ms) }) } };
    },
  },
  // Pressed right in, and let go: it is running
  record: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 290;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.06 * z * ramp(ms, 60, 200) * (1 - ramp(ms, go, go + 40)) + 0.17 * z * knock(ms, go + 30, 2.6, 0.3) }) },
        "1": { pivot: mid, at: (ms) => ({ wide: 1 - 0.42 * (ramp(ms, 0, 190) - spring(ms, go, 2.9, 0.26)) }) },
      };
    },
  },
};
