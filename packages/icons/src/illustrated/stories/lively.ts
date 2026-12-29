import { rect } from "../drawing";
import { box, form, group, line, path, pearl } from "../parts";
import { dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, thrown, wave, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, drop, note, puff, rays } from "./props";

const gone = (ms: number, from: number, to: number) => during(ms, from, to) * (1 - ramp(ms, from + (to - from) * 0.55, to, eased.even));

export const lively: Record<string, Score> = {
  // Swiped open: the bar flicks up the glass and the apps spring out of it
  phone: {
    ms: 1250,
    cast: (p) => [box(p.red, 22, 15, 9, 9, 2.6), box(p.gold, 33, 15, 9, 9, 2.6), box(p.green, 22, 27, 9, 9, 2.6), box(p.violet, 33, 27, 9, 9, 2.6)],
    tracks: (how) => {
      const z = zest[how], shut = 860;
      const app = (i: number, x: number, y: number) => {
        const go = 170 + 60 * i;
        return { pivot: [x, y] as Spot, at: (ms: number) => ({ y: 14 * (1 - Math.min(1, spring(ms, go, 3, 0.4))), wide: tiny(spring(ms, go, 3.2, 0.46) * (1 - ramp(ms, shut + 25 * i, shut + 110 + 25 * i, eased.in))), seen: during(ms, go, shut + 110 + 25 * i) }) };
      };
      return {
        all: { pivot: [32, 59], at: (ms) => ({ y: -5 * z * hop(ms, 90, 330), ...jelly(z * (0.1 * dent(ms, 0, 150) - 0.07 * dent(ms, 90, 270) + 0.12 * knock(ms, 330, 3.8, 0.24))) }) },
        "0.2": { pivot: [32, 54], at: (ms) => (ms < 260 ? { y: -36 * ramp(ms, 40, 250, eased.in), wide: 1 + 0.5 * dent(ms, 30, 250), tall: 1, seen: 1 - ramp(ms, 170, 250, eased.even) } : { y: 5 * (1 - spring(ms, shut, 3, 0.35)), seen: ramp(ms, shut, shut + 80, eased.even) }) },
        a: app(0, 26.5, 19.5),
        b: app(1, 37.5, 19.5),
        c: app(2, 26.5, 31.5),
        d: app(3, 37.5, 31.5),
      };
    },
  },
  // Jaw wide open, and clap
  video: {
    ms: 1050,
    cast: (p) => [line("M59 15L64 11M60 21H66M59 27L64 31", p.gold.line, 3)],
    tracks: (how) => {
      const z = zest[how], clap = 330;
      return {
        all: { pivot: [32, 55], at: (ms) => ({ turn: z * (-3 * dent(ms, 60, clap) + 4 * knock(ms, clap, 3.2, 0.24)), ...jelly(z * (-0.06 * dent(ms, 40, clap) + 0.19 * knock(ms, clap, 3.6, 0.22))) }) },
        "1": { pivot: [34, 38], at: (ms) => ({ wide: 1 - 0.16 * dent(ms, 60, clap) + 0.32 * z * knock(ms, clap, 3, 0.22) }) },
        "2": { pivot: [11, 20], at: (ms) => ({ turn: -34 * z * (ramp(ms, 20, 200, eased.out) - ramp(ms, 225, clap, eased.in)) - 9 * z * hop(ms, clap, clap + 150) }) },
        a: { at: (ms) => ({ x: -4 + 6 * ramp(ms, clap, clap + 240, eased.out), seen: gone(ms, clap, clap + 260) }) },
      };
    },
  },
  // Steps to the left, steps to the right, and a jump
  music: {
    ms: 1250,
    cast: (p) => [note(p.violet, 6, 22), note(p.violet, 57, 24)],
    tracks: (how) => {
      const z = zest[how], up = 520, land = 800;
      const left = (ms: number) => dent(ms, 20, 290), right = (ms: number) => dent(ms, 250, 520);
      const flies = (from: number, side: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ x: side * 7 * ramp(ms, from, from + 460, eased.out), y: 8 - 22 * ramp(ms, from, from + 460, eased.out), turn: side * 18 * Math.sin((ms - from) / 90), wide: 0.5 + 0.5 * ramp(ms, from, from + 150, eased.over), seen: gone(ms, from, from + 460) }) });
      return {
        all: { pivot: [30, 53], at: (ms) => ({ x: 3 * z * (right(ms) - left(ms)), turn: 11 * z * (right(ms) - left(ms)), y: -12 * z * hop(ms, up, land), ...jelly(z * (0.1 * dent(ms, 200, 310) + 0.17 * dent(ms, 430, up + 50) - 0.1 * dent(ms, up, up + 180) + 0.2 * knock(ms, land, 3.7, 0.22))) }) },
        "2": { pivot: [15, 48], at: (ms) => ({ y: -3 * z * right(ms), wide: 1 + 0.2 * z * dent(ms, land - 20, land + 130) }) },
        "3": { pivot: [45, 41], at: (ms) => ({ y: -3 * z * left(ms), wide: 1 + 0.2 * z * dent(ms, land - 20, land + 130) }) },
        a: flies(up + 20, -1, [6, 22]),
        b: flies(up + 90, 1, [57, 24]),
      };
    },
  },
  // Pulled wide, snapped on, and the bass kicks in both ears
  headphones: {
    ms: 1300,
    cast: (p) => [note(p.gold, 28, 36), note(p.gold, 38, 36)],
    tracks: (how) => {
      const z = zest[how], on = 270, beats = [430, 640, 850];
      const pull = (ms: number) => ramp(ms, 0, 170, eased.out) - ramp(ms, 185, on, eased.in) - 0.5 * knock(ms, on, 4, 0.3);
      const kick = (ms: number) => beats.reduce((n, at) => n + dent(ms, at, at + 190), 0);
      const band = { pivot: [32, 10] as Spot, at: (ms: number) => ({ wide: 1 + z * (0.15 * pull(ms) + 0.05 * kick(ms)), tall: 1 - z * (0.09 * pull(ms) + 0.04 * kick(ms)) }) };
      const cup = (side: number) => ({ pivot: [32 + side * 14, 42] as Spot, at: (ms: number) => ({ x: side * z * (4.5 * pull(ms) + 1.8 * kick(ms)), turn: -side * 9 * z * pull(ms), wide: 1 + 0.15 * z * kick(ms) }) });
      const flies = (from: number, side: number) => ({ pivot: [33, 36] as Spot, at: (ms: number) => ({ y: 8 - 24 * ramp(ms, from, from + 430, eased.out), x: side * 5 * Math.sin((ms - from) / 110), turn: side * 12, wide: 0.45 + 0.55 * ramp(ms, from, from + 160, eased.over), seen: gone(ms, from, from + 430) }) });
      return { "0": band, "1": band, "2": cup(-1), "3": cup(1), a: flies(beats[0] + 30, -1), b: flies(beats[1] + 30, 1) };
    },
  },
  // Tossed up, spun right round, caught with a thud, and the confetti goes
  trophy: {
    ms: 1350,
    cast: (p) => [behind(3, box(p.sky, 24, 8, 6, 6, 1.5)), behind(3, pearl(40, 11, 3.2, p.green)), behind(3, box(p.violet, 34, 8, 6, 6, 1.5)), behind(3, pearl(28, 11, 3, p.rose))],
    tracks: (how) => {
      const z = zest[how], up = 130, land = 560;
      return {
        all: {
          pivot: [32, 58],
          at: (ms) => {
            const { wide = 1, tall = 1 } = jelly(z * (0.17 * dent(ms, 0, up + 60) - 0.1 * dent(ms, up, up + 220) + 0.21 * knock(ms, land, 3.6, 0.2)));
            return { y: -17 * z * hop(ms, up, land), wide: wide * Math.max(0.08, Math.abs(Math.cos(Math.PI * 2 * ramp(ms, up, land - 10, eased.soft)))), tall };
          },
        },
        "4": { pivot: [32, 23], at: (ms) => ({ wide: 1 + 0.5 * z * knock(ms, land, 3, 0.22), turn: 72 * spring(ms, land, 2.4, 0.4) - 72 * ramp(ms, land + 1, land + 2, eased.even) }) },
        a: thrown(land, 520, -25, 34, -240, [27, 11]),
        b: thrown(land + 20, 520, 26, 32, 90, [40, 11]),
        c: thrown(land + 10, 560, 11, 42, 260, [37, 11]),
        d: thrown(land + 30, 540, -11, 40, -90, [28, 11]),
      };
    },
  },
  // Three, two, one: up it goes, and it sets itself down again on its own fire
  deploy: {
    ms: 1400,
    cast: (p) => [behind(0, puff(p.paper, 25, 57, 6)), behind(0, puff(p.paper, 39, 57, 6)), behind(0, puff(p.paper, 32, 58, 5))],
    tracks: (how) => {
      const z = zest[how], go = 190, away = 430, back = 540, land = 910;
      const high = (ms: number) => (ms < away ? 52 * ramp(ms, go, away, eased.in) : 46 * (1 - ramp(ms, back, land, eased.out)));
      const rocket = { pivot: [32, 60] as Spot, at: (ms: number) => ({ y: -high(ms), ...jelly(z * (0.17 * dent(ms, 0, go + 70) - 0.17 * dent(ms, go, away + 40) + 0.17 * knock(ms, land - 30, 3.6, 0.22))), seen: ms < 480 ? 1 - ramp(ms, away - 70, away, eased.even) : ramp(ms, back, back + 80, eased.even) }) };
      const smoke = (x: number, pivot: Spot) => ({
        pivot,
        at: (ms: number) => {
          const from = ms < 700 ? go - 30 : land - 170, t = ramp(ms, from, from + 400, eased.out);
          return { x: x * t, y: -3 * t, wide: 0.5 + 1.2 * t, seen: gone(ms, from, from + 400) };
        },
      });
      return {
        "0": { pivot: [32, 47], at: (ms) => ({ y: rocket.at(ms).y, wide: 1 + 0.12 * Math.sin(ms / 24) * during(ms, 60, land), tall: 1 - 0.5 * dent(ms, 0, go) + 0.75 * z * dent(ms, go - 40, away + 90) + 0.55 * z * dent(ms, back, land + 60) - 0.3 * z * dent(ms, land - 20, land + 170), seen: rocket.at(ms).seen }) },
        "1": rocket,
        "2": rocket,
        "3": rocket,
        a: smoke(-12, [25, 57]),
        b: smoke(12, [39, 57]),
        c: smoke(0, [32, 58]),
      };
    },
  },
  // Goes dark, flickers once, and there it is
  idea: {
    ms: 1200,
    cast: (p) => [
      behind(0, group("translate(0)", rays(p.gold, 32, 25, 25, 32, 7, 90 + 180 / 7))),
      group("translate(0)", form(p.slate, "M23 43Q23 38 18 34C-2 -3 65 -4 46 34Q41 39 41 43Z", "M18 22Q21 13 29 13"), line("M32 40V30L26 24M32 30L38 24", p.slate.line, 3)),
    ],
    tracks: (how) => {
      const z = zest[how], on = 400;
      const glass = (ms: number) => ({ ...jelly(z * (0.08 * dent(ms, on - 130, on) - 0.2 * knock(ms, on, 3.1, 0.2))) });
      return {
        "0": { pivot: [32, 57], at: (ms) => jelly(z * 0.16 * knock(ms, on, 3.1, 0.2)) },
        "1": { pivot: [32, 43], at: glass },
        a: wave(on, 440, [32, 25], 0.72, 1.06),
        b: { pivot: [32, 43], at: (ms) => ({ ...glass(ms), seen: ramp(ms, 0, 70, eased.even) - 0.75 * dent(ms, 170, 290) - ramp(ms, on - 40, on, eased.even) }) },
      };
    },
  },
  // Runs flat, then gulps itself full in three
  battery: {
    ms: 1300,
    cast: (p) => [rect(10, 21, 8, 22, 3, p.red.base, p.red.line, 2), path("M31 18L20 34H27L24 46L36 29H29Z", p.gold.base, p.gold.line, 2.4)],
    tracks: (how) => {
      const z = zest[how], gulps = [330, 470, 610];
      const full = (ms: number) => 1 - 0.8 * ramp(ms, 20, 230, eased.soft) + (0.8 / 3) * gulps.reduce((n, at) => n + spring(ms, at, 3.6, 0.42), 0);
      const swell = (ms: number) => gulps.reduce((n, at, i) => n + (0.6 + 0.35 * i) * knock(ms, at, 3.4, 0.34), 0);
      return {
        all: { pivot: [32, 48], at: (ms) => ({ y: -7 * z * hop(ms, 640, 850), wide: 1 + z * (0.09 * swell(ms) - 0.05 * dent(ms, 60, 320)), tall: 1 - z * (0.09 * swell(ms) - 0.16 * knock(ms, 850, 3.8, 0.24) * -1) }) },
        "2": { pivot: [10, 32], at: (ms) => ({ wide: Math.min(1.05, full(ms)), tall: 1, seen: 1 - ramp(ms, 170, 220, eased.even) + ramp(ms, 330, 370, eased.even) }) },
        a: { pivot: [14, 32], at: (ms) => ({ seen: ramp(ms, 170, 220, eased.even) - ramp(ms, 330, 370, eased.even), wide: 1 + 0.1 * dent(ms, 220, 340) }) },
        b: { pivot: [28, 32], at: (ms) => ({ wide: tiny(0.88 * spring(ms, 620, 3, 0.42) * (1 - ramp(ms, 1060, 1170, eased.in))), turn: -40 * (1 - Math.min(1, spring(ms, 620, 3, 0.4))), seen: during(ms, 620, 1170) }) },
      };
    },
  },
  // Plop goes the sugar, and the steam comes back up
  coffee: {
    ms: 1300,
    cast: (p) => [box(p.paper, 23, 14, 10, 10, 2), drop(p.slate, 21, 22, 0.55), drop(p.slate, 36, 22, 0.55), drop(p.slate, 29, 22, 0.45)],
    tracks: (how) => {
      const z = zest[how], plop = 300;
      const cup = { pivot: [28, 55] as Spot, at: (ms: number) => ({ ...jelly(z * (-0.05 * dent(ms, 150, plop) + 0.19 * knock(ms, plop, 3.4, 0.2))), turn: 4 * z * knock(ms, plop + 30, 2.6, 0.2) }) };
      const steam = (x: number, late: number) => ({ pivot: [x, 16] as Spot, at: (ms: number) => (ms < 400 ? { y: -7 * ramp(ms, 0, 160, eased.out), seen: 1 - ramp(ms, 0, 150, eased.even) } : { drawn: ramp(ms, 620 + late, 900 + late, eased.out), tall: 1 + 0.45 * z * dent(ms, 640 + late, 1150 + late), wide: 1, skew: 12 * z * knock(ms, 660 + late, 2.2, 0.2), seen: ms < 625 + late ? 0 : 1 }) });
      return {
        "0": cup,
        "1": cup,
        "2": { pivot: cup.pivot, at: cup.at },
        "3": steam(21, 0),
        "4": steam(33, 90),
        a: { pivot: [28, 25], at: (ms) => ({ y: -30 * fall(ms, 30, plop) + 2 * ramp(ms, plop - 20, plop + 60), turn: 90 * fall(ms, 30, plop), wide: 1, tall: tiny(1 - ramp(ms, plop - 30, plop + 70, eased.even)), seen: ramp(ms, 30, 90, eased.even) * during(ms, 0, plop + 70) }) },
        b: thrown(plop, 370, -13, 20, -70, [21, 22]),
        c: thrown(plop, 390, 13, 22, 70, [36, 22]),
        d: thrown(plop + 20, 360, 2, 27, 20, [29, 22]),
      };
    },
  },
  // One breath along the candles, and they light up again one by one
  birthday: {
    ms: 1400,
    cast: (p) => [line("M-4 8Q4 4 10 9M-6 15H8", p.sky.line, 3), ...[20, 32, 44].map((x) => puff(p.paper, x + 1, 12, 3))],
    tracks: (how) => {
      const z = zest[how], out = (i: number) => 150 + 75 * i, lit = (i: number) => 610 + 95 * i;
      const flame = (i: number, x: number) => ({
        pivot: [x, 16] as Spot,
        at: (ms: number) => {
          const o = out(i), l = lit(i), on = spring(ms, l, 3.2, 0.24);
          return ms < l ? { turn: 62 * ramp(ms, o - 90, o + 60, eased.in), wide: tiny(1 - ramp(ms, o, o + 80, eased.in)), tall: tiny(1 + 0.3 * dent(ms, o - 90, o + 40) - ramp(ms, o, o + 80, eased.in)), seen: ms < o + 80 ? 1 : 0 } : { wide: tiny(on), tall: tiny(on + 0.25 * z * dent(ms, l, l + 220)) };
        },
      });
      const candle = (i: number, x: number) => ({ pivot: [x, 27] as Spot, at: (ms: number) => ({ turn: z * 9 * dent(ms, out(i) - 90, out(i) + 130), tall: 1 + 0.2 * z * knock(ms, lit(i), 3.6, 0.24), wide: 1 }) });
      const smoke = (i: number, pivot: Spot) => ({ pivot, at: (ms: number) => { const from = out(i) + 60, t = ramp(ms, from, from + 400, eased.out); return { x: 6 * t, y: -13 * t, wide: 0.4 + 0.8 * t, seen: 0.9 * gone(ms, from, from + 400) }; } });
      const cake = { pivot: [32, 54] as Spot, at: (ms: number) => jelly(z * (0.05 * dent(ms, 60, 420) + [0, 1, 2].reduce((n, i) => n + (0.06 + 0.03 * i) * knock(ms, lit(i), 3.6, 0.3), 0))) };
      return {
        all: cake,
        "3": candle(0, 20),
        "4": flame(0, 20),
        "5": candle(1, 32),
        "6": flame(1, 32),
        "7": candle(2, 44),
        "8": flame(2, 44),
        a: { at: (ms) => ({ x: -6 + 13 * ramp(ms, 30, 330, eased.out), seen: gone(ms, 30, 340) }) },
        b: smoke(0, [21, 12]),
        c: smoke(1, [33, 12]),
        d: smoke(2, [45, 12]),
      };
    },
  },
};
