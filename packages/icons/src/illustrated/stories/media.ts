import { rect } from "../drawing";
import { box, burst, dot, group, line, pearl, tube } from "../parts";
import { clamp, dent, eased, fall, hop, jelly, knock, ramp, spring, type Frame, type Score } from "../score";
import { tiny, zest } from "./post";
import { behind, rays, ring } from "./props";

export type Spot = [x: number, y: number];
export const during = (ms: number, from: number, to: number) => (ms >= from && ms <= to ? 1 : 0);
/** Thrown from where it is, with gravity pulling it back down. */
export const thrown = (from: number, long: number, x: number, up: number, turn: number, pivot: Spot) => ({
  pivot,
  at: (ms: number): Frame => {
    const t = clamp((ms - from) / long);
    return { x: x * t, y: -4 * up * t * (1 - t) + 16 * t * t, turn: turn * t, seen: during(ms, from, from + long) * (1 - ramp(t, 0.72, 1, eased.even)) };
  },
});
/** A ring that opens outward and is gone. */
export const wave = (from: number, long: number, pivot: Spot, small: number, big: number) => ({
  pivot,
  at: (ms: number): Frame => ({ wide: small + (big - small) * ramp(ms, from, from + long, eased.out), seen: during(ms, from, from + long) * (1 - ramp(ms, from + long * 0.35, from + long, eased.even)) }),
});

export const media: Record<string, Score> = {
  // Head ducks into its shoulders, pops up, and an arm comes out to wave hello
  user: {
    ms: 1250,
    cast: (p) => [behind(0, group("translate(0)", tube(p.blue, "M47 50Q57 44 56 29", 9), pearl(56, 25, 6, p.blue)))],
    tracks: (how) => {
      const z = zest[how];
      const arm = (ms: number) => spring(ms, 130, 3, 0.36) * (1 - ramp(ms, 800, 950, eased.in));
      return {
        "0.0.0": { pivot: [0, 23], at: (ms) => jelly(z * (0.16 * dent(ms, 0, 200) - 0.1 * dent(ms, 150, 330) + 0.12 * knock(ms, 420, 3.4, 0.2) + 0.12 * knock(ms, 930, 4, 0.22))) },
        "0.0.1": {
          pivot: [0, 2],
          at: (ms) => ({ y: 5 * dent(ms, 0, 200) - 9 * z * hop(ms, 120, 420) + 2.5 * z * knock(ms, 420, 3.4, 0.2), turn: z * (-13 * (ramp(ms, 170, 330, eased.soft) - ramp(ms, 760, 920, eased.soft))), ...jelly(0.12 * dent(ms, 0, 190) + 0.12 * dent(ms, 400, 520)) }),
        },
        a: { pivot: [46, 52], at: (ms) => ({ turn: 62 * (1 - arm(ms)) + 17 * z * Math.sin((ms - 300) / 62) * ramp(ms, 300, 380) * (1 - ramp(ms, 700, 800)), wide: 0.5 + 0.5 * Math.min(1.1, arm(ms)), seen: during(ms, 130, 940) }) },
      };
    },
  },
  // Shutter snaps, the light goes off, and the camera kicks back
  camera: {
    ms: 1000,
    cast: (p) => [group("translate(0)", rays(p.gold, 51, 21, 6, 15, 8, 12)), burst(51, 21, 11, p.paper)],
    tracks: (how) => {
      const z = zest[how], snap = 210;
      const iris = { pivot: [32, 32] as Spot, at: (ms: number) => ({ wide: tiny(1 - 0.88 * ramp(ms, 90, snap, eased.in) + 0.88 * spring(ms, snap + 50, 3, 0.26)) }) };
      return {
        all: { pivot: [32, 53], at: (ms) => ({ ...jelly(z * (0.13 * dent(ms, 0, snap) + 0.16 * knock(ms, snap, 3.6, 0.2))), turn: -7 * z * knock(ms, snap, 3.2, 0.2) }) },
        "0": { at: (ms) => ({ y: 4 * dent(ms, 60, snap + 90) }) },
        "3": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.17 * z * knock(ms, snap, 3.2, 0.2) }) },
        "5": iris,
        a: wave(snap, 330, [51, 21], 0.5, 1.45),
        b: { pivot: [51, 21], at: (ms) => ({ wide: 0.3 + 1.1 * ramp(ms, snap - 20, snap + 90, eased.out), turn: 50 * ramp(ms, snap, snap + 300, eased.out), seen: during(ms, snap - 20, snap + 280) * (1 - ramp(ms, snap + 120, snap + 280, eased.even)) }) },
      };
    },
  },
  // The sun drops behind the hills, it is night for a moment, and up it comes again
  image: {
    ms: 1250,
    cast: (p) => [behind(1, group("translate(0)", rect(8, 13, 48, 36, 4, p.blue.line), dot(17, 22, 1.7, p.gold.light), dot(29, 17, 1.4, p.gold.light), dot(48, 19, 1.7, p.gold.light), dot(24, 28, 1.2, p.gold.light)))],
    tracks: (how) => {
      const z = zest[how], down = 270, up = 520;
      return {
        all: { pivot: [32, 53], at: (ms) => jelly(z * 0.09 * knock(ms, up + 40, 3.4, 0.2)) },
        "1": { pivot: [41, 25], at: (ms) => ({ y: -5 * z * dent(ms, 0, 170) + 20 * ramp(ms, 90, down, eased.in) - 20 * spring(ms, up, 2.7, 0.36), wide: 1 - 0.4 * (ramp(ms, 150, down) - ramp(ms, up, up + 130)), seen: ms > down && ms < up ? 0 : 1 }) },
        "2": { pivot: [32, 51], at: (ms) => ({ wide: 1, tall: 1 - z * (0.15 * knock(ms, down - 30, 3.8, 0.24) - 0.24 * knock(ms, up, 3.2, 0.2)) }) },
        a: { at: (ms) => ({ seen: 0.9 * (ramp(ms, 150, down, eased.even) - ramp(ms, up, up + 120, eased.even)) }) },
      };
    },
  },
  // Pressed in, and it lunges forward
  play: {
    ms: 1000,
    cast: (p) => [behind(0, line("M4 22H16", p.green.shade, 3)), behind(0, line("M0 32H14", p.green.shade, 3)), behind(0, line("M4 42H16", p.green.shade, 3))],
    tracks: (how) => {
      const z = zest[how], go = 170;
      const rush = (late: number) => ({ at: (ms: number) => ({ x: 9 - 15 * ramp(ms, go + late, go + late + 230, eased.out), seen: dent(ms, go + late, go + late + 230) }) });
      return {
        "0": {
          pivot: [31, 32],
          at: (ms) => {
            const push = knock(ms, go, 2.7, 0.2);
            return { x: -7 * z * dent(ms, 0, go + 70) + 14 * z * push, wide: 1 - 0.24 * dent(ms, 0, go + 50) + 0.24 * z * push, tall: 1 + 0.06 * dent(ms, 0, go + 50) - 0.17 * z * push };
          },
        },
        a: rush(40),
        b: rush(0),
        c: rush(70),
      };
    },
  },
  // Three beats that lift the box off the floor
  volume: {
    ms: 1300,
    cast: (p) => [line("M8 31Q2 41 8 51", p.gold.line, 3), line("M56 31Q62 41 56 51", p.gold.line, 3)],
    tracks: (how) => {
      const z = zest[how], beats: [at: number, hard: number][] = [[70, 0.8], [340, 1], [610, 1.25]];
      const sum = (f: (at: number, hard: number) => number) => beats.reduce((n, [at, hard]) => n + f(at, hard), 0);
      const out = (side: number) => ({
        at: (ms: number) => ({ x: side * sum((at, hard) => 5 * hard * ramp(ms, at + 20, at + 220, eased.out) * during(ms, at + 20, at + 240)), seen: sum((at) => dent(ms, at + 10, at + 240)) }),
      });
      return {
        all: { pivot: [32, 58], at: (ms) => ({ y: -z * sum((at, hard) => 5 * hard * hop(ms, at + 40, at + 200)), ...jelly(z * sum((at, hard) => 0.08 * hard * dent(ms, at - 50, at + 60) - 0.07 * hard * dent(ms, at + 40, at + 170) + 0.1 * hard * dent(ms, at + 180, at + 290))) }) },
        "1": { pivot: [32, 18], at: (ms) => ({ wide: 1 + z * sum((at, hard) => 0.15 * hard * dent(ms, at + 90, at + 250)) }) },
        "2": { pivot: [32, 41], at: (ms) => ({ wide: 1 + z * sum((at, hard) => 0.15 * hard * dent(ms, at, at + 170) - 0.1 * hard * dent(ms, at + 140, at + 260)) }) },
        a: out(-1),
        b: out(1),
      };
    },
  },
  // Sings: the bars leap about and the whole stand gets into it
  mic: {
    ms: 1250,
    cast: (p) => [line("M9 14Q4 22 9 31", p.blue.line, 3), line("M55 14Q60 22 55 31", p.blue.line, 3)],
    tracks: (how) => {
      const z = zest[how], loud = (ms: number) => ramp(ms, 0, 90) * (1 - ramp(ms, 640, 1050, eased.even));
      const bar = (x: number, phase: number) => ({ pivot: [x, 23] as Spot, at: (ms: number) => ({ wide: 1, tall: Math.max(0.3, 1 + 0.72 * loud(ms) * Math.sin(ms / 52 + phase)) }) });
      const lean = (ms: number) => 11 * z * Math.sin((ms / 1000) * 2 * Math.PI * 2.4) * (1 - ramp(ms, 560, 1050, eased.even));
      const ringing = (side: number, ...at: number[]) => ({ at: (ms: number) => ({ seen: Math.max(...at.map((t) => dent(ms, t, t + 200))), x: side * Math.max(...at.map((t) => 5 * ramp(ms, t, t + 200, eased.out) * during(ms, t, t + 200))) }) });
      return {
        all: { pivot: [32, 56], at: (ms) => ({ turn: lean(ms), ...jelly(0.09 * z * Math.sin((ms / 1000) * 2 * Math.PI * 4.8) * (1 - ramp(ms, 500, 1000, eased.even))) }) },
        "2": bar(24, 0),
        "3": bar(32, 2.1),
        "4": bar(40, 4.2),
        a: ringing(-1, 280, 700),
        b: ringing(1, 70, 490),
      };
    },
  },
  // Plucked out of the map, dropped on the spot, and it stands there quivering
  location: {
    ms: 1200,
    cast: (p) => [behind(0, ring(p.red, 32, 55, 18, 4.6, 3))],
    tracks: (how) => {
      const z = zest[how], land = 420;
      const high = (ms: number) => 21 * z * (ms < 210 ? ramp(ms, 70, 210, eased.out) : fall(ms, 230, land));
      return {
        "0": { pivot: [32, 55], at: (ms) => ({ wide: 1 - 0.024 * high(ms) + 0.3 * z * knock(ms, land, 3.2, 0.2) }) },
        "1": { pivot: [32, 58], at: (ms) => ({ y: -high(ms), turn: 13 * z * knock(ms, land + 20, 4, 0.13), ...jelly(z * (0.14 * dent(ms, 0, 150) - 0.12 * dent(ms, 90, 250) + 0.24 * dent(ms, land - 10, land + 130))) }) },
        a: wave(land, 420, [32, 55], 0.4, 1.7),
      };
    },
  },
  // Two things tumble in, the springs take it, and it pulls a small wheelie
  cart: {
    ms: 1300,
    cast: (p) => [behind(0, box(p.gold, 25, 18, 13, 13, 3)), behind(0, pearl(45, 26, 6.5, p.red))],
    tracks: (how) => {
      const z = zest[how], one = 240, two = 390, off = 560;
      const press = (ms: number) => z * (0.13 * knock(ms, one, 4, 0.25) + 0.15 * knock(ms, two, 4, 0.2));
      const goods = (from: number, land: number, pivot: Spot, turn: number) => ({ pivot, at: (ms: number) => ({ y: -34 * fall(ms, from, land) + 3 * knock(ms, land, 4, 0.2), turn: turn * fall(ms, from, land), seen: ramp(ms, from, from + 50, eased.even) * during(ms, 0, 1200) }) });
      const wheel = (x: number) => ({ pivot: [x, 52] as Spot, at: (ms: number) => ({ turn: 360 * ramp(ms, off - 40, off + 330, eased.both) }) });
      return {
        all: { pivot: [24, 57], at: (ms) => ({ x: 9 * z * knock(ms, off, 2.1, 0.24) - 3 * dent(ms, off - 130, off + 60), turn: -15 * z * dent(ms, off, off + 270) + 4 * z * knock(ms, off + 260, 4, 0.2) }) },
        "0": { pivot: [35, 48], at: (ms) => jelly(press(ms)) },
        "1": wheel(24),
        "2": wheel(46),
        a: goods(20, one, [31, 25], -60),
        b: goods(170, two, [45, 26], 40),
      };
    },
  },
  // Can't sit still, and then the lid goes
  gift: {
    ms: 1300,
    cast: (p) => [
      behind(2, box(p.sky, 21, 20, 6, 6, 1.5)),
      behind(2, pearl(42, 22, 3.4, p.gold)),
      behind(2, burst(32, 20, 6, p.gold)),
      behind(2, box(p.violet, 37, 20, 6, 6, 1.5)),
      behind(2, pearl(25, 22, 3.2, p.green)),
    ],
    tracks: (how) => {
      const z = zest[how], pop = 330, land = 740;
      return {
        all: { pivot: [32, 56], at: (ms) => ({ turn: 5 * z * Math.sin(ms / 27) * ramp(ms, 0, 60) * (1 - ramp(ms, 230, 300)), ...jelly(z * (0.2 * dent(ms, 190, pop + 40) - 0.12 * dent(ms, pop, pop + 170) + 0.2 * knock(ms, land, 3.8, 0.2))) }) },
        "2": { pivot: [32, 26], at: (ms) => ({ y: -19 * z * hop(ms, pop, land) - 3 * hop(ms, land, land + 150), turn: -22 * z * dent(ms, pop, land) + 5 * z * knock(ms, land, 4, 0.2) }) },
        a: thrown(pop, 520, -25, 30, -240, [24, 23]),
        b: thrown(pop + 20, 540, 24, 27, 90, [42, 22]),
        c: thrown(pop, 580, 3, 38, 160, [32, 20]),
        d: thrown(pop + 30, 500, 13, 34, 260, [40, 23]),
        e: thrown(pop + 10, 520, -12, 35, -90, [25, 22]),
      };
    },
  },
  // Opens like a hand of cards and snaps shut
  folder: {
    ms: 1250,
    cast: (p) => [
      behind(2, group("translate(0)", box(p.sky, 13, 26, 37, 21), line("M20 32H38", p.sky.line, 2.6))),
      behind(3, group("translate(0)", box(p.paper, 12, 26, 39, 21), line("M20 32H41M20 37H34", p.paper.line, 2.6))),
    ],
    tracks: (how) => {
      const z = zest[how], shut = 820;
      const out = (ms: number, late: number) => (ms < 680 ? spring(ms, 110 + late, 2.7, 0.27) : 1 - ramp(ms, 680, shut, eased.in));
      const card = (late: number, up: number, turn: number, x: number) => ({ pivot: [32, 50] as Spot, at: (ms: number) => ({ y: -up * z * out(ms, late), x: x * out(ms, late), turn: turn * z * out(ms, late) }) });
      return {
        all: { pivot: [32, 54], at: (ms) => jelly(z * (0.13 * dent(ms, 0, 190) - 0.06 * dent(ms, 140, 320) + 0.2 * knock(ms, shut, 3.7, 0.2))) },
        a: card(0, 15, -15, -3),
        "2": card(45, 17, 1, 0),
        b: card(90, 12, 15, 3),
        "3": { pivot: [32, 54], at: (ms) => ({ wide: 1 + 0.05 * out(ms, 0), tall: 1 - 0.2 * out(ms, 0) }) },
      };
    },
  },
};
