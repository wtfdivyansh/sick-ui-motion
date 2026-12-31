import { group, oval, rect, dot, path } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32], white = "#ffffff";

export const brandTwo: Record<string, Score> = {
  // Pulls up, and loops the loop
  telegramlogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const loop = (ms: number) => 360 * ramp(ms, 170, 800, eased.soft);
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.05 * z * knock(ms, 800, 2.8, 0.3) }) }, "1": { pivot: [30, 25], at: (ms) => ({ turn: -loop(ms), wide: 1 - 0.32 * dent(ms, 120, 860), x: -4 * dent(ms, 0, 300) + 3 * z * knock(ms, 810, 2.8, 0.32), y: 3 * dent(ms, 0, 300) - 2 * z * knock(ms, 810, 2.8, 0.32) }) } };
    },
  },
  // For a moment the apple is whole. Then somebody takes a bite
  applelogo: {
    ms: 1350,
    cast: () => [oval(45.6, 33, 4.4, 8.6, white), dot(49, 31, 1.7, white), dot(50, 36, 1.3, white)],
    tracks: (how) => {
      const z = zest[how], bite = 520;
      const crumb = (x: number, y: number, side: number, up: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const t = ramp(ms, bite, bite + 330, eased.even); return { x: side * t, y: -4 * up * t * (1 - t) + 13 * t * t, seen: t > 0 && t < 1 ? 1 - ramp(t, 0.7, 1) : 0 }; } });
      return {
        "1": { pivot: [32, 50], at: (ms) => ({ turn: -9 * z * knock(ms, bite, 3, 0.24), ...jelly(0.07 * z * dent(ms, bite - 60, bite + 120)) }) },
        "2": { pivot: [32, 21], at: (ms) => ({ turn: 26 * z * knock(ms, bite, 2.5, 0.18), x: -0.8 * knock(ms, bite, 3, 0.24) }) },
        a: { pivot: [42, 33], at: (ms) => ({ wide: tiny(ramp(ms, 40, 230, eased.out)), tall: ms < bite ? tiny(0.6 + 0.4 * ramp(ms, 40, 230)) : 1, seen: ms > 50 && ms < bite ? 1 : 0 }) },
        b: crumb(49, 31, 6, 4),
        c: crumb(50, 36, 3, 2),
      };
    },
  },
  // Four live tiles, turned over one by one
  microsoftlogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const turn = (i: number, x: number, y: number, side: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const at = 60 + 130 * i, t = ramp(ms, at, at + 380, eased.soft), c = Math.cos(2 * Math.PI * t); const flat = Math.sign(c || 1) * Math.max(0.05, Math.abs(c)); return { wide: side ? flat : 1 + 0.05 * z * (1 - Math.abs(c)), tall: side ? 1 + 0.05 * z * (1 - Math.abs(c)) : flat }; } });
      return { "0": turn(0, 18.9, 18.9, 1), "1": turn(1, 45.1, 18.9, 0), "3": turn(2, 45.1, 45.1, 1), "2": turn(3, 18.9, 45.1, 0) };
    },
  },
  // Something was funny
  redditlogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], on = (ms: number) => ramp(ms, 40, 150) - ramp(ms, 780, 920);
      const shake = (ms: number) => -2.6 * z * Math.abs(Math.sin((ms - 100) / 62)) * on(ms);
      const tip = (ms: number) => 7 * z * Math.sin((ms - 100) / 124) * on(ms);
      const part = (at: (ms: number) => object) => ({ pivot: [32, 48] as Spot, at: (ms: number) => ({ y: shake(ms), turn: tip(ms), ...at(ms) }) });
      return {
        "0": { pivot: [32, 60], at: (ms) => jelly(0.05 * z * dent(ms, 0, 200)) },
        "1": part(() => ({})),
        "2": part(() => ({})),
        "2.0": { pivot: [23.5, 35], at: (ms) => ({ wide: 1 + 0.25 * on(ms), tall: 1 - 0.74 * on(ms) }) },
        "2.1": { pivot: [40.7, 35], at: (ms) => ({ wide: 1 + 0.25 * on(ms), tall: 1 - 0.74 * on(ms) }) },
        "3": part((ms) => ({ tall: 1 + 0.5 * on(ms), wide: 1 + 0.12 * on(ms), y: shake(ms) - 3 * on(ms) })),
      };
    },
  },
  // Comes apart into four, the middle one spins, and they build the big one again
  vercellogo: {
    ms: 1300,
    cast: () => ["M32 17.28L40.5 32H23.5Z", "M23.5 32L32 46.72H15Z", "M40.5 32L49 46.72H32Z", "M23.5 32H40.5L32 46.72Z"].map((d) => group("translate(0)", path(d, "#ffffff"))),
    tracks: (how) => {
      const z = zest[how], from = 30, hit = 680, done = hit + 20;
      const away = (ms: number) => ramp(ms, from, 250, eased.out) - ramp(ms, hit - 170, hit, eased.in);
      const seen = (ms: number) => (ms > from && ms < done ? 1 : 0);
      const piece = (x: number, y: number) => ({ at: (ms: number) => ({ x: x * away(ms), y: y * away(ms), seen: seen(ms) }) });
      return {
        "1": { pivot: [32, 36.9], at: (ms) => ({ seen: ms > from && ms < hit ? 0 : 1, wide: 1 + 0.14 * z * knock(ms, hit, 2.8, 0.28) }) },
        a: piece(0, -7.5), b: piece(-6.5, 3.8), c: piece(6.5, 3.8),
        d: { pivot: [32, 36.9], at: (ms) => ({ turn: 360 * ramp(ms, 60, hit - 60, eased.soft), wide: 1 - 0.12 * Math.min(1, Math.max(0, away(ms))), seen: seen(ms) }) },
      };
    },
  },
  // Wakes up and has a look round, one way and the other
  androidlogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const look = (ms: number) => ramp(ms, 130, 290) - 2 * ramp(ms, 480, 670) + ramp(ms, 880, 1040);
      return { "0": { pivot: [32, 50], at: (ms) => ({ turn: -7 * z * look(ms) + 3 * z * knock(ms, 1040, 3, 0.3), ...jelly(z * (0.09 * dent(ms, 0, 160) + 0.06 * dent(ms, 440, 620))) }) }, "1": { pivot: [32, 50], at: (ms) => ({ turn: -7 * z * look(ms) + 3 * z * knock(ms, 1040, 3, 0.3), x: -4.6 * look(ms), ...jelly(z * (0.09 * dent(ms, 0, 160) + 0.06 * dent(ms, 440, 620))) }) } };
    },
  },
  // Opens like a shutter, and snaps shut round the blue
  chromelogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], shut = 560;
      const open = (ms: number) => ramp(ms, 20, 250, eased.out) - ramp(ms, shut - 170, shut, eased.in) - 0.16 * z * knock(ms, shut, 3, 0.32);
      const blade = (deg: number) => { const a = (deg * Math.PI) / 180; return { pivot: mid, at: (ms: number) => ({ x: 4.2 * Math.cos(a) * open(ms), y: 4.2 * Math.sin(a) * open(ms), turn: 34 * z * open(ms) }) }; };
      return { "0": blade(-90), "1": blade(30), "2": blade(150), "3": { pivot: mid, at: (ms) => ({ wide: 1 + 0.14 * open(ms) }) }, "3.1": { pivot: mid, at: (ms) => ({ wide: 1 + 0.08 * open(ms) - 0.3 * z * dent(ms, shut - 60, shut + 110) + 0.12 * z * knock(ms, shut + 80, 2.8, 0.3) }) } };
    },
  },
  // Install one thing, and more come with it
  npmlogo: {
    ms: 1400,
    cast: () => ["#cb3837", "#e0605f", "#a92b2a"].map((colour, i) => behind(0, group("translate(0)", rect([13, 38, 25][i], -1, 12, 12, 2, colour)))),
    tracks: (how) => {
      const z = zest[how], at = [300, 520, 740];
      const parcel = (i: number) => ({ pivot: [[19, 44, 31][i], 5] as Spot, at: (ms: number) => ({ y: -9 + 23 * ramp(ms, at[i] - 240, at[i], eased.in), turn: [-16, 14, -10][i] * (1 - ramp(ms, at[i] - 240, at[i])), wide: ramp(ms, at[i] - 240, at[i] - 150, eased.out) || 0.001, seen: ms > at[i] - 232 && ms < at[i] + 20 ? 1 : 0 }) });
      const bump = { pivot: [32, 58] as Spot, at: (ms: number) => jelly(0.075 * z * at.reduce((n, t) => n + knock(ms, t - 20, 3.6, 0.34), 0)) };
      return { "0": bump, "1": bump, a: parcel(0), b: parcel(1), c: parcel(2) };
    },
  },
  // One says something, and then the other
  wechatlogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const say = (from: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ y: -5 * z * hop(ms, from, from + 210), turn: (pivot[0] < 30 ? -1 : 1) * 6 * z * dent(ms, from, from + 300), ...jelly(z * (0.14 * dent(ms, from - 100, from + 50) + 0.14 * dent(ms, from + 195, from + 320))) }) });
      return { "0": say(120, [14, 46]), "1": say(520, [54, 56]) };
    },
  },
  // Folded out of paper: one cheek, the other, and the chin
  gitlablogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const fold = (from: number, pivot: Spot, down = false) => ({ pivot, at: (ms: number) => { const t = tiny(ms < 170 ? 1 - ramp(ms, 0, 130, eased.in) : spring(ms, from, 2.7, 0.55)); return { wide: down ? 1 : t, tall: down ? t : 1, seen: t > 0.02 ? 1 : 0 }; } });
      return { "0": { pivot: [32, 58], at: (ms) => ({ y: 1.6 * z * (knock(ms, 300, 3.4, 0.35) + knock(ms, 460, 3.4, 0.35)) }) }, "2": fold(190, [32, 43]), "1": fold(340, [32, 43]), "3": fold(500, [32, 43], true) };
    },
  },
};
