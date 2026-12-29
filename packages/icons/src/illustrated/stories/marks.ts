import { group, line } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, drop, rays } from "./props";

export const marks: Record<string, Score> = {
  // Typing: the three dots roll along like a wave, twice
  chat: {
    ms: 1050,
    tracks: (how) => {
      const z = zest[how];
      const typed = (x: number, late: number) => ({
        pivot: [x, 33.7] as Spot,
        at: (ms: number) => ({ y: -10 * z * (hop(ms, 40 + late, 300 + late) + 0.75 * hop(ms, 360 + late, 600 + late)), ...jelly(0.32 * dent(ms, 0 + late, 90 + late) + 0.36 * dent(ms, 280 + late, 390 + late) + 0.3 * knock(ms, 600 + late, 4, 0.26)) }),
      });
      return { "1": typed(20, 0), "2": typed(32, 85), "3": typed(44, 170) };
    },
  },
  // Pulled right apart, then the two halves snap together and rattle
  link: {
    ms: 1050,
    cast: (p) => [group("translate(0)", rays(p.gold, 32, 32, 27, 34, 4, 45))],
    tracks: (how) => {
      const z = zest[how], snap = 400;
      const gap = (ms: number) => 9.5 * z * (ramp(ms, 0, 210, eased.out) - ramp(ms, 250, snap, eased.in)) - 3.6 * z * knock(ms, snap, 3.8, 0.2);
      const left = { at: (ms: number) => ({ x: -gap(ms) }) };
      return {
        all: { pivot: [32, 32], at: (ms) => ({ turn: z * (-9 * dent(ms, 0, snap) + 13 * knock(ms, snap, 3.3, 0.18)), wide: 1 + 0.12 * z * knock(ms, snap, 3.8, 0.2) }) },
        "0.0": left,
        "0.1": { at: (ms) => ({ x: gap(ms) }) },
        "0.2": left,
        "0.3": left,
        a: { pivot: [32, 32], at: (ms) => ({ wide: 0.75 + 0.35 * ramp(ms, snap, snap + 240, eased.out), seen: during(ms, snap, snap + 240) * (1 - ramp(ms, snap + 90, snap + 240, eased.even)) }) },
      };
    },
  },
  // One swallows the other two, and flings them out again
  share: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], from: Spot = [15, 32];
      const out = (ms: number, go: number) => 1 - ramp(ms, 0, 200, eased.in) + spring(ms, go, 2.7, 0.27);
      const arm = (go: number) => ({ pivot: from, at: (ms: number) => ({ drawn: Math.min(1, Math.max(0, out(ms, go))), wide: Math.max(1, out(ms, go)), seen: out(ms, go) < 0.06 ? 0 : 1 }) });
      const ball = (go: number, x: number, y: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ x: (out(ms, go) - 1) * (x - 15), y: (out(ms, go) - 1) * (y - 32), wide: 1 - 0.35 * (1 - Math.min(1, out(ms, go))) }) });
      return {
        "0": arm(270),
        "1": arm(270),
        "2": arm(400),
        "3": arm(400),
        "4": { pivot: from, at: (ms) => ({ wide: 1 + z * (0.34 * dent(ms, 140, 330) + 0.2 * dent(ms, 370, 520) + 0.12 * knock(ms, 500, 3.6, 0.2)), x: -3 * z * (dent(ms, 260, 390) + dent(ms, 390, 520)) }) },
        "5": ball(270, 47, 15),
        "6": ball(400, 47, 49),
      };
    },
  },
  // The arrow ducks, bursts out through the top, and the next one is already coming up
  upload: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], go = 150, gone = 330, next = 370;
      const cloud = { pivot: [32, 53] as Spot, at: (ms: number) => ({ y: -4 * z * knock(ms, go + 60, 2.6, 0.22), ...jelly(z * (0.14 * dent(ms, 0, go + 60) - 0.13 * dent(ms, go + 40, gone + 40) - 0.13 * knock(ms, next + 90, 3.4, 0.2))) }) };
      return {
        "0": cloud,
        "1": cloud,
        "2": cloud,
        "3": {
          pivot: [32, 56],
          at: (ms) => ({
            y: ms < gone ? 5 * dent(ms, 0, go + 60) - 52 * ramp(ms, go, gone, eased.in) : 26 * (1 - spring(ms, next, 2.7, 0.3)),
            ...jelly(ms < gone ? 0.24 * dent(ms, 0, go + 40) - 0.2 * ramp(ms, go, gone) : -0.18 * dent(ms, next, next + 200)),
            seen: ms < gone ? 1 - ramp(ms, gone - 60, gone, eased.even) : ramp(ms, next, next + 60, eased.even),
          }),
        },
      };
    },
  },
  // Rolled up with a snap, let go, and the star is thumped back on
  bookmark: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], drop = 210, hit = 470;
      const long = (ms: number) => 1 - 0.76 * (ramp(ms, 40, 180, eased.in) - spring(ms, drop, 2.9, 0.26));
      return {
        "0": { pivot: [32, 10], at: (ms) => ({ tall: long(ms), wide: 1 + 0.1 * (1 - Math.min(1, long(ms))) - 0.06 * z * knock(ms, drop, 2.9, 0.2), turn: 7 * z * knock(ms, drop + 60, 2.4, 0.16), y: 3 * z * knock(ms, hit, 4, 0.2) }) },
        "0.1": { pivot: [32, 28], at: (ms) => ({ wide: tiny(1 - ramp(ms, 0, 110, eased.in) + (ms < hit - 90 ? 0 : 1 + 0.65 * (1 - ramp(ms, hit - 90, hit, eased.in)) + 0.28 * -knock(ms, hit, 3.8, 0.2))), turn: -72 * (1 - ramp(ms, hit - 90, hit)) * (ms > 200 ? 1 : 0), seen: ms > 110 && ms < hit - 90 ? 0 : 1 }) },
      };
    },
  },
  // A wave runs through the cloth from the pole to the tip
  flag: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], blown = (ms: number) => 2 * (ms / 1500 - (0.6 * Math.sin((2 * Math.PI * ms) / 1500)) / (2 * Math.PI));
      const wave = (x: number, turns: number) => {
        const s = Math.max(0, (x - 15) / 41);
        return -3.5 * z * Math.min(1, s * 1.7) * Math.sin(2 * Math.PI * (s * 0.95 - turns));
      };
      return {
        "1": {
          pivot: [15, 24],
          at: (ms) => ({ skew: 2.5 * z * Math.sin(2 * Math.PI * blown(ms)) }),
          bend: (x, y, ms) => [x + 0.35 * (wave(x, blown(ms)) - wave(x, 0)) * Math.max(0, (x - 15) / 41), y + wave(x, blown(ms)) - wave(x, 0)],
        },
      };
    },
  },
  // Flicked, it swings on its hole while a new price is scribbled on
  tag: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const swing = { pivot: [18, 18] as Spot, at: (ms: number) => ({ turn: 36 * z * knock(ms, 30, 2.3, 0.13), wide: 1 + 0.08 * z * knock(ms, 30, 4.6, 0.16) }) };
      return { "0": swing, "0.2": { at: (ms) => ({ drawn: ms < 90 ? 1 : ramp(ms, 300, 700, eased.soft), seen: ms < 90 ? 1 - ramp(ms, 0, 90, eased.even) : ms < 300 ? 0 : 1 }) } };
    },
  },
  // Click, and the hand sweeps once round the dial. One soft ring when it gets there
  timer: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], done = 960;
      return {
        all: { pivot: [32, 58], at: (ms) => jelly(z * (0.1 * dent(ms, 0, 200) + 0.12 * knock(ms, done, 2.8, 0.32))) },
        "0": { at: (ms) => ({ y: 5 * dent(ms, 20, 200) - 2.5 * z * dent(ms, done - 20, done + 170) }) },
        "1.3": { pivot: [0, 0], at: (ms) => ({ turn: 360 * ramp(ms, 120, done, eased.soft) }) },
      };
    },
  },
  // The hand sweeps up to the hour, and it rings: a couple of swings and it is done
  alarm: {
    ms: 1450,
    cast: (p) => [line("M5 5L0 1M2 14L-4 14", p.red.line, 3), line("M59 5L64 1M62 14L68 14", p.red.line, 3)],
    tracks: (how) => {
      const z = zest[how], hour = 620;
      const swing = (ms: number) => knock(ms, hour, 3.4, 0.24);
      const bell = (side: number) => ({ pivot: [32 + side * 18, 22] as Spot, at: (ms: number) => ({ turn: 14 * z * knock(ms, hour + 30, 3.4, 0.2), wide: 1 + 0.16 * z * dent(ms, hour - 20, hour + 200) }) });
      const noise = (side: number) => ({ at: (ms: number) => ({ x: side * (-2 + 6 * ramp(ms, hour, hour + 380, eased.out)), y: 1 - 3 * ramp(ms, hour, hour + 380, eased.out), seen: during(ms, hour, hour + 400) * (1 - ramp(ms, hour + 220, hour + 400, eased.even)) }) });
      return {
        all: { pivot: [32, 55], at: (ms) => ({ turn: 10 * z * swing(ms), y: -5 * z * hop(ms, hour, hour + 230), ...jelly(z * (0.09 * dent(ms, hour - 170, hour + 20) + 0.12 * knock(ms, hour + 230, 3.2, 0.32))) }) },
        "1.0": bell(-1),
        "1.1": bell(1),
        "2.3": { pivot: [0, 0], at: (ms) => ({ turn: 360 * ramp(ms, 0, hour, eased.soft) }) },
        a: noise(-1),
        b: noise(1),
      };
    },
  },
  // The cloud rolls over, wrings itself out, and the sun shoves it aside
  weather: {
    ms: 1350,
    cast: (p) => [behind(0, group("translate(0)", rays(p.gold, 41, 21, 18, 24, 9, 10))), ...[29, 39, 49].map((x) => behind(1, drop(p.sky, x, 44, 0.75)))],
    tracks: (how) => {
      const z = zest[how], over = 190, back = 560;
      const cover = (ms: number) => ramp(ms, 0, over, eased.soft) - spring(ms, back, 2.6, 0.3);
      const rain = (late: number) => ({ at: (ms: number) => ({ y: 27 * ramp(ms, 210 + late, 460 + late, eased.in), seen: during(ms, 210 + late, 460 + late) * (1 - ramp(ms, 400 + late, 460 + late, eased.even)) }) });
      return {
        "0": { pivot: [41, 21], at: (ms) => ({ y: 9 * cover(ms), x: -3 * cover(ms), wide: 1 - 0.22 * cover(ms) }) },
        "1": { pivot: [30, 52], at: (ms) => ({ x: 9 * z * cover(ms), y: -3 * cover(ms), ...jelly(z * (0.2 * dent(ms, 190, 340) + 0.17 * dent(ms, 330, 480) - 0.1 * dent(ms, 470, 600) + 0.11 * knock(ms, back, 3.4, 0.2))) }) },
        a: { pivot: [41, 21], at: (ms) => ({ wide: 0.6 + 0.45 * spring(ms, back + 20, 2.8, 0.34), turn: 55 * ramp(ms, back, back + 520, eased.out), seen: during(ms, back + 20, back + 560) * (1 - ramp(ms, back + 330, back + 560, eased.even)) }) },
        b: rain(0),
        c: rain(110),
        d: rain(50),
      };
    },
  },
};
