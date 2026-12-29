import { bust, line, path, pearl } from "../parts";
import { dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, thrown, wave, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, drop, ring } from "./props";

const gone = (ms: number, from: number, to: number) => during(ms, from, to) * (1 - ramp(ms, from + (to - from) * 0.5, to, eased.even));

export const life: Record<string, Score> = {
  // Ring ring: the handset jumps off its hook twice
  call: {
    ms: 1200,
    cast: (p) => [line("M4 26Q-1 18 4 10M-3 29Q-11 18 -3 7", p.red.line, 3), line("M60 26Q65 18 60 10M67 29Q75 18 67 7", p.red.line, 3)],
    tracks: (how) => {
      const z = zest[how], one = 330, two = 610;
      const noise = (side: number) => ({ at: (ms: number) => ({ x: side * 3 * (ramp(ms, 70, 300, eased.out) * during(ms, 0, 340) + ramp(ms, 360, 580, eased.out) * during(ms, 341, 700)), seen: Math.max(gone(ms, 70, 330), gone(ms, 360, 640)) }) });
      const base = { pivot: [32, 55] as Spot, at: (ms: number) => jelly(z * (0.1 * dent(ms, 0, 120) + 0.13 * dent(ms, one - 20, one + 110) + 0.16 * knock(ms, two, 3.6, 0.26))) };
      return {
        "0": base,
        "1": base,
        "2": { pivot: [32, 40], at: (ms) => ({ y: base.at(ms).tall! < 1 ? 1.5 * (1 - base.at(ms).tall!) * 10 : 0, wide: 1 + 0.4 * z * (dent(ms, 70, 300) + dent(ms, 360, 580)) }) },
        "3": { pivot: [32, 20], at: (ms) => ({ y: -13 * z * hop(ms, 60, one) - 10 * z * hop(ms, 350, two) + 2.5 * z * knock(ms, two, 3.8, 0.26), turn: z * (-13 * dent(ms, 60, one) + 11 * dent(ms, 350, two)) }) },
        a: noise(-1),
        b: noise(1),
      };
    },
  },
  // The lens finds you, and there's a friendly face
  videocall: {
    ms: 1300,
    cast: (p) => [bust(p.paper, 21, 36, 0.5)],
    tracks: (how) => {
      const z = zest[how], on = 270, off = 960;
      const here = (ms: number) => spring(ms, on, 3, 0.52) * (1 - ramp(ms, off, off + 110, eased.in));
      return {
        all: { pivot: [30, 50], at: (ms) => jelly(z * (0.08 * dent(ms, 0, 160) + 0.13 * knock(ms, on - 20, 3.4, 0.25))) },
        "0": { pivot: [41, 32], at: (ms) => ({ wide: 1 - 0.5 * (ramp(ms, 20, 150) - spring(ms, 180, 3, 0.26)), tall: 1 + 0.12 * z * knock(ms, 180, 3, 0.26) }) },
        "3": { pivot: [33, 23], at: (ms) => ({ wide: 1 + 0.55 * z * (dent(ms, on, on + 220) + dent(ms, 520, 740) + dent(ms, 770, 980)) }) },
        a: { pivot: [21, 45], at: (ms) => ({ wide: tiny(here(ms)), turn: 9 * z * Math.sin((ms - 420) / 75) * ramp(ms, 420, 520) * (1 - ramp(ms, 800, 940)), seen: during(ms, on, off + 110) }) },
      };
    },
  },
  // One tug, and the light drops out of it
  lamp: {
    ms: 1200,
    cast: (p) => [behind(0, path("M13 34H51L62 60H2Z", p.gold.light))],
    tracks: (how) => {
      const z = zest[how], on = 230;
      const lit = (ms: number) => Math.min(1.12, spring(ms, on, 3, 0.4));
      return {
        "0": { pivot: [32, 56], at: (ms) => jelly(z * 0.09 * knock(ms, on, 3.4, 0.25)) },
        "1": { pivot: [32, 33], at: (ms) => ({ y: 6 * ramp(ms, 0, 180, eased.out) - 6 * spring(ms, on - 20, 3, 0.26), wide: 1 + 0.24 * z * knock(ms, on, 3, 0.25) }) },
        "2": { pivot: [32, 34], at: (ms) => ({ y: 2 * dent(ms, 40, on + 20), turn: 5 * z * knock(ms, on, 2.6, 0.2), ...jelly(z * (0.09 * dent(ms, 40, on + 30) - 0.16 * knock(ms, on, 3.2, 0.24))) }) },
        a: { pivot: [32, 34], at: (ms) => ({ wide: 0.5 + 0.5 * lit(ms), tall: tiny(lit(ms)), seen: 0.62 * during(ms, on, 1130) * (1 - ramp(ms, 880, 1130, eased.even)) }) },
      };
    },
  },
  // One drop of water, and it shoots up
  plant: {
    ms: 1300,
    cast: (p) => [behind(1, drop(p.sky, 32, 26, 0.95))],
    tracks: (how) => {
      const z = zest[how], plip = 300, grow = 400;
      const up = (ms: number) => 1 - ramp(ms, 0, 130, eased.in) + spring(ms, grow, 2.6, 0.36);
      const pot = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(z * (0.13 * dent(ms, plip - 20, plip + 110) - 0.09 * knock(ms, grow, 3.2, 0.24))) };
      return {
        "0": { pivot: [31, 40], at: (ms) => ({ tall: tiny(up(ms)), wide: tiny(0.35 * Math.min(1, up(ms)) + 0.65 * (1 - ramp(ms, 0, 130, eased.in) + spring(ms, grow + 70, 2.7, 0.38))), turn: 9 * z * knock(ms, grow + 80, 1.9, 0.2), seen: up(ms) < 0.03 ? 0 : 1 }) },
        "1": pot,
        "2": pot,
        a: { pivot: [32, 26], at: (ms) => ({ y: -30 * fall(ms, 80, plip) + 8 * ramp(ms, plip - 30, plip + 20, eased.even), tall: 1 + 0.25 * dent(ms, 80, plip), wide: 1, seen: ramp(ms, 80, 130, eased.even) * during(ms, 0, plip + 20) }) },
      };
    },
  },
  // Pedals hard and pulls a wheelie
  bike: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], up = 180, down = 660;
      const roll = (ms: number) => 1080 * ramp(ms, 60, 980, eased.soft);
      const wheel = (x: number) => ({ pivot: [x, 43] as Spot, at: (ms: number) => ({ turn: roll(ms) }) });
      return {
        all: { pivot: [16, 55], at: (ms) => ({ x: -4 * dent(ms, 0, up + 70) + 6 * z * dent(ms, up, down + 160), turn: -31 * z * (ramp(ms, up, 390, eased.out) - ramp(ms, 470, down, eased.in)) - 5 * z * hop(ms, down, down + 160), ...jelly(z * (0.08 * dent(ms, 40, up + 60) + 0.13 * knock(ms, down, 3.6, 0.26))) }) },
        "0": wheel(16),
        "1": wheel(48),
      };
    },
  },
  // Picked up, swung along, and set down so the apples hop
  basket: {
    ms: 1300,
    cast: (p) => [behind(1, pearl(24, 23, 7, p.red)), behind(1, pearl(39, 23, 7, p.green))],
    tracks: (how) => {
      const z = zest[how], down = 740;
      const held = (ms: number) => ramp(ms, 40, 210, eased.out) - ramp(ms, 620, down, eased.in);
      const apple = (x: number, late: number) => ({ pivot: [x, 30] as Spot, at: (ms: number) => ({ y: 5 - 7 * held(ms) - 18 * z * hop(ms, down + late, down + late + 280), seen: during(ms, 60, 1080) * (ms > down + late + 270 ? 0 : 1) }) });
      return {
        all: { pivot: [32, 4], at: (ms) => ({ y: -9 * z * held(ms), turn: 13 * z * Math.sin(((ms - 130) / 270) * Math.PI) * ramp(ms, 130, 210) * (1 - ramp(ms, 600, down)) }) },
        "0": { pivot: [32, 24], at: (ms) => ({ tall: 1 + 0.12 * held(ms) - 0.16 * z * knock(ms, down, 3.4, 0.25), wide: 1 - 0.1 * held(ms) }) },
        "1": { pivot: [32, 53], at: (ms) => jelly(z * 0.16 * knock(ms, down, 3.5, 0.25)) },
        "2": { pivot: [32, 53], at: (ms) => jelly(z * 0.16 * knock(ms, down, 3.5, 0.25)) },
        "3": { pivot: [32, 53], at: (ms) => jelly(z * 0.16 * knock(ms, down, 3.5, 0.25)) },
        a: apple(24, 0),
        b: apple(39, 50),
      };
    },
  },
  // Every layer jumps, and it stacks itself up again
  food: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const lands = [380, 460, 550];
      const layer = (i: number, high: number, turn: number, y: number) => ({
        pivot: [32, y] as Spot,
        at: (ms: number) => ({ y: -high * z * hop(ms, 110, lands[i]) + (i + 1) * 1.4 * z * lands.slice(i).reduce((n, at) => n + dent(ms, at - 10, at + 120), 0), turn: turn * z * dent(ms, 110, lands[i]), ...jelly(z * (0.1 * dent(ms, 0, 160) + 0.17 * knock(ms, lands[i], 3.5, 0.25))) }),
      });
      return {
        "0": { pivot: [32, 53], at: (ms) => jelly(z * (0.12 * dent(ms, 0, 170) + lands.reduce((n, at) => n + 0.1 * dent(ms, at - 10, at + 120), 0) + 0.08 * knock(ms, lands[2] + 40, 3.4, 0.25))) },
        "1": layer(0, 9, 5, 42),
        "2": layer(1, 16, -8, 33),
        "3": layer(2, 25, 11, 27),
      };
    },
  },
  // Drips from high up, splashes flat, and pulls itself together
  water: {
    ms: 1200,
    cast: (p) => [behind(0, ring(p.sky, 32, 57, 20, 5, 3)), behind(0, drop(p.sky, 20, 50, 0.6)), behind(0, drop(p.sky, 44, 50, 0.6)), behind(0, drop(p.sky, 33, 40, 0.6))],
    tracks: (how) => {
      const z = zest[how], land = 370;
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ y: -22 * z * (ms < 170 ? ramp(ms, 0, 170, eased.out) : fall(ms, 190, land)), wide: 1 - 0.14 * dent(ms, 150, land) + 0.52 * z * knock(ms, land, 2.8, 0.24), tall: 1 + 0.17 * dent(ms, 150, land) - 0.58 * z * knock(ms, land, 2.8, 0.24) }) },
        a: wave(land, 420, [32, 57], 0.5, 1.6),
        b: thrown(land, 430, -18, 24, -60, [20, 50]),
        c: thrown(land, 430, 18, 24, 60, [44, 50]),
        d: thrown(land + 20, 460, 8, 42, 20, [33, 40]),
      };
    },
  },
  // To the chest, over the head, and dropped
  fitness: {
    ms: 1350,
    cast: (p) => [line("M6 56H-1M9 61L4 65M58 56H65M55 61L60 65", p.slate.line, 3)],
    tracks: (how) => {
      const z = zest[how], land = 780;
      const high = (ms: number) => 9 * ramp(ms, 90, 240, eased.out) + 15 * spring(ms, 370, 3, 0.46) * (ms < 640 ? 1 : 0) + (ms < 640 ? 0 : 15) - 24 * ramp(ms, 640, land, eased.in);
      const sag = (ms: number) => 2.4 * z * (-dent(ms, 90, 240) + dent(ms, 240, 370) - dent(ms, 370, 500) + 1.4 * dent(ms, land - 10, land + 120));
      const plate = (x: number, side: number, out: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => ({ x: side * out * 2.6 * z * dent(ms, land - 10, land + 170), y: out * sag(ms), ...jelly(z * 0.13 * knock(ms, land, 3.8, 0.28)) }) });
      return {
        all: { pivot: [32, 48], at: (ms) => ({ y: 3 * dent(ms, 0, 130) + 4 * dent(ms, 260, 400) - z * high(ms) - 5 * z * hop(ms, land, land + 190), turn: 3 * z * Math.sin(ms / 50) * dent(ms, 420, 650) }) },
        "1": plate(13.5, -1, 1),
        "2": plate(22.5, -1, 0.5),
        "3": plate(42.5, 1, 0.5),
        "4": plate(51.5, 1, 1),
        a: { at: (ms) => ({ y: -8, seen: gone(ms, land, land + 260) }) },
      };
    },
  },
};
