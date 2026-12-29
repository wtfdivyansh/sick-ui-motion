import { box, line } from "../parts";
import { dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, sheet } from "./props";

const gone = (ms: number, from: number, to: number) => during(ms, from, to) * (1 - ramp(ms, from + (to - from) * 0.5, to, eased.even));

export const desk: Record<string, Score> = {
  // A quick burst of typing, and enter
  keyboard: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], order = [2, 9, 4, 6, 3, 8, 1, 7], enter = 600;
      const key = (i: number, x: number, y: number) => {
        const at = order.indexOf(i) < 0 ? -1 : 20 + order.indexOf(i) * 62;
        return { pivot: [x, y] as Spot, at: (ms: number) => (at < 0 ? {} : { y: 2.6 * dent(ms, at, at + 150), wide: 1 - 0.22 * dent(ms, at, at + 150) }) };
      };
      const keys = Object.fromEntries(order.map((i) => [String(i), key(i, 13.5 + ((i - 1) % 5) * 9, i > 5 ? 32.5 : 22.5)]));
      return {
        ...keys,
        all: { pivot: [32, 51], at: (ms) => ({ y: 0.9 * z * Math.abs(Math.sin((ms / 124) * Math.PI)) * (1 - ramp(ms, 480, 540)), ...jelly(z * (-0.05 * dent(ms, 480, enter) + 0.2 * knock(ms, enter, 3.6, 0.24))), turn: 4 * z * knock(ms, enter, 3, 0.26) }) },
        "10": { pivot: [49.5, 32.5], at: (ms) => ({ y: -1.5 * dent(ms, 490, enter + 20) + 3 * dent(ms, enter - 20, enter + 150), wide: 1 + 0.16 * dent(ms, 490, enter + 20) - 0.25 * dent(ms, enter - 10, enter + 150) }) },
      };
    },
  },
  // Slides across the desk, and clicks
  mouse: {
    ms: 1150,
    cast: (p) => [line("M14 4L9 -2M24 -1L22 -8M7 13L0 10", p.blue.line, 3)],
    tracks: (how) => {
      const z = zest[how], click = 610;
      const glide = (ms: number) => ramp(ms, 0, 230) - 2 * ramp(ms, 190, 440) + ramp(ms, 400, 560);
      const speed = (ms: number) => (glide(ms + 15) - glide(ms - 15)) / 0.3;
      return {
        all: { pivot: [32, 58], at: (ms) => ({ x: 10 * z * glide(ms), turn: 7 * z * speed(ms), ...jelly(z * (0.17 * dent(ms, click - 60, click + 90) + 0.08 * knock(ms, click + 60, 3.6, 0.26))) }) },
        "2": { pivot: [32, 19.5], at: (ms) => ({ y: 3.5 * z * glide(ms) + 2 * dent(ms, click - 60, click + 100), tall: 1 - 0.2 * dent(ms, click - 60, click + 100), wide: 1 }) },
        a: { pivot: [32, 26], at: (ms) => ({ wide: 0.8 + 0.25 * ramp(ms, click, click + 260, eased.out), seen: gone(ms, click, click + 280) }) },
      };
    },
  },
  // Takes a sheet in at the top and rolls it out at the front
  print: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], from = 230, done = 760;
      const out = (ms: number) => ramp(ms, from, done, eased.soft);
      const chug = (ms: number) => Math.sin(((ms - from) / 133) * Math.PI) ** 2 * during(ms, from, done);
      return {
        all: { pivot: [32, 53], at: (ms) => jelly(z * (0.045 * chug(ms) + 0.15 * knock(ms, done, 3.4, 0.24))) },
        "0": { pivot: [32, 30], at: (ms) => ({ y: 13 * out(ms) - 13 * spring(ms, done + 60, 2.8, 0.34) }) },
        "2": { pivot: [48, 27], at: (ms) => ({ wide: 1 + 0.5 * chug(ms) }) },
        "3": { pivot: [32, 34], at: (ms) => (ms < from - 20 ? { y: 15 * ramp(ms, 0, from - 40, eased.in), seen: 1 - ramp(ms, 90, from - 40, eased.even) } : { wide: 1, tall: tiny(out(ms) + 0.2 * z * knock(ms, done, 3, 0.26)) }) },
      };
    },
  },
  // The clip lets go, the page flips over, and the next one is filled in
  clipboard: {
    ms: 1250,
    cast: (p) => [behind(1, box(p.paper, 16, 17, 32, 35, 3))],
    tracks: (how) => {
      const z = zest[how], over = 330;
      const page = (ms: number) => ({ tall: Math.max(0.02, 1 - 1 * ramp(ms, 90, over, eased.in)), wide: 1 + 0.12 * ramp(ms, 90, over, eased.in), skew: -9 * dent(ms, 60, over + 40) });
      return {
        all: { pivot: [32, 57], at: (ms) => jelly(z * (0.07 * dent(ms, 0, 160) + 0.13 * knock(ms, over + 60, 3.6, 0.24))) },
        "1": { pivot: [32, 17], at: (ms) => (ms < over ? page(ms) : { seen: ms > 900 ? 1 : 0 }) },
        "2": { pivot: [32, 17], at: (ms) => (ms < over ? page(ms) : { drawn: ramp(ms, 400, 820, eased.even), seen: ms < 410 ? 0 : 1 }) },
        "3": { pivot: [32, 20], at: (ms) => ({ y: -7 * z * (ramp(ms, 0, 130, eased.out) - ramp(ms, over - 40, over + 60, eased.in)) - 2 * z * knock(ms, over + 60, 4, 0.26), wide: 1 + 0.1 * z * knock(ms, over + 60, 3.6, 0.26) }) },
        a: { at: (ms) => ({ seen: during(ms, 0, 1240) }) },
      };
    },
  },
  // Three keys, three digits, equals
  calculator: {
    ms: 1300,
    cast: (p) => [line("M22 15.5H26L23.5 20.5", p.slate.line, 2.2), line("M30 15.5V18.5H34M33 15.5V20.5", p.slate.line, 2.2), line("M39 16.5L41 15.5V20.5", p.slate.line, 2.2)],
    tracks: (how) => {
      const z = zest[how], press = [120, 290, 460], equals = 660;
      const key = (x: number, y: number, at: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ y: 1.6 * dent(ms, at - 70, at + 100), wide: 1 - 0.34 * dent(ms, at - 70, at + 80) + 0.24 * z * dent(ms, at + 50, at + 210) }) });
      const digit = (i: number, x: number) => ({ pivot: [x, 18] as Spot, at: (ms: number) => ({ wide: tiny(spring(ms, press[i], 3.4, 0.36)), y: -3 * z * dent(ms, equals + 45 * i, equals + 45 * i + 190), seen: during(ms, press[i], 1190) * (1 - ramp(ms, 1080, 1180, eased.even)) }) });
      return {
        all: { pivot: [32, 58], at: (ms) => ({ ...jelly(z * (press.reduce((n, at) => n + 0.05 * dent(ms, at - 60, at + 100), 0) + 0.15 * knock(ms, equals - 20, 3.4, 0.24))) }) },
        "2": key(20, 33, press[0]),
        "5": key(32, 44, press[1]),
        "4": key(32, 33, press[2]),
        "7": key(44, 44, equals),
        a: digit(0, 24),
        b: digit(1, 32),
        c: digit(2, 40),
      };
    },
  },
  // Lies down along a length and counts it off
  ruler: {
    ms: 1200,
    cast: (p) => [line("M6 9V17M6 13H58M58 9V17", p.red.line, 2.8)],
    tracks: (how) => {
      const z = zest[how], down = 170, end = 640;
      return {
        all: { pivot: [32, 43], at: (ms) => ({ y: -5 * z * dent(ms, 0, down + 30) }) },
        "0": { pivot: [32, 43], at: (ms) => jelly(z * (0.22 * knock(ms, down, 3.6, 0.26) + 0.1 * knock(ms, end, 3.4, 0.28))) },
        "1": { pivot: [32, 22], at: (ms) => ({ drawn: ms < 100 ? 1 : ramp(ms, down + 20, end - 40, eased.even), seen: ms < 100 ? 1 - ramp(ms, 0, 100, eased.even) : ms < down + 25 ? 0 : 1, wide: 1, tall: 1 + 0.3 * z * knock(ms, end, 3.4, 0.28) }) },
        a: { pivot: [32, 13], at: (ms) => ({ drawn: ramp(ms, down, end, eased.even), y: -2.5 * z * knock(ms, end, 3.4, 0.26), seen: during(ms, down + 10, 1080) * (1 - ramp(ms, 940, 1080, eased.even)) }) },
      };
    },
  },
  // Hops up, a page slides in under it, and it grips
  attach: {
    ms: 1250,
    cast: (p) => [behind(0, sheet(p, 10, 25, 44, 34))],
    tracks: (how) => {
      const z = zest[how], grip = 440;
      const lift = (ms: number) => ramp(ms, 0, 190, eased.out) - ramp(ms, 290, grip, eased.in);
      const held = (ms: number) => knock(ms, grip, 3.4, 0.24);
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ y: -17 * z * lift(ms) + 2.5 * z * held(ms), turn: 5 * z * knock(ms, grip + 20, 2.8, 0.24), ...jelly(z * (0.08 * dent(ms, 0, 130) - 0.08 * lift(ms) + 0.15 * held(ms))) }) },
        a: { pivot: [32, 30], at: (ms) => ({ y: 26 * (1 - ramp(ms, 90, 300, eased.out)) + 3 * z * held(ms) + 22 * ramp(ms, 880, 1090, eased.in), turn: -4 * z * knock(ms, grip + 20, 2.8, 0.24), seen: ramp(ms, 90, 200, eased.even) * (1 - ramp(ms, 940, 1090, eased.even)) }) },
      };
    },
  },
  // Snip, snip, up the line
  cut: {
    ms: 1200,
    cast: (p) => [behind(0, line("M32 -12V9", p.slate.shade, 3))],
    tracks: (how) => {
      const z = zest[how], one = 270, two = 520;
      const blades = (ms: number) => 13 * ramp(ms, 30, 160, eased.out) - 37 * ramp(ms, 180, one, eased.in) + 37 * ramp(ms, one + 20, 420, eased.out) - 37 * ramp(ms, 430, two, eased.in) + 24 * spring(ms, two + 50, 2.8, 0.3);
      const up = (ms: number) => 5 * dent(ms, 0, 190) - z * (7 * ramp(ms, 180, one + 60, eased.out) + 7 * ramp(ms, 430, two + 60, eased.out) - 14 * spring(ms, 720, 2.4, 0.42));
      const half = (side: number) => ({ pivot: [32, 33] as Spot, at: (ms: number) => ({ y: up(ms), turn: side * blades(ms) }) });
      const pin = { at: (ms: number) => ({ y: up(ms) }) };
      return {
        "0": half(1),
        "1": half(-1),
        "2": pin,
        "3": pin,
        a: { at: (ms) => ({ drawn: 1 - 0.5 * ramp(ms, 180, one + 60, eased.out) - 0.5 * ramp(ms, 430, two + 60, eased.out), seen: ramp(ms, 0, 100, eased.even) * during(ms, 0, two + 50) }) },
      };
    },
  },
  // Lid up, page in, lid down
  archive: {
    ms: 1200,
    cast: (p) => [behind(0, sheet(p, 19, 24, 26, 26))],
    tracks: (how) => {
      const z = zest[how], inside = 460, shut = 640;
      const body = { pivot: [32, 56] as Spot, at: (ms: number) => jelly(z * (0.08 * dent(ms, 0, 150) + 0.1 * dent(ms, inside - 20, inside + 120) + 0.18 * knock(ms, shut, 3.5, 0.24))) };
      return {
        all: body,
        "3": { pivot: [8, 23], at: (ms) => ({ turn: -76 * (ms < 500 ? spring(ms, 40, 2.6, 0.5) : 1 - ramp(ms, 500, shut, eased.in)) - 7 * z * dent(ms, shut, shut + 130) }) },
        a: { pivot: [32, 37], at: (ms) => ({ y: -46 * (1 - ramp(ms, 190, inside, eased.in)), turn: 10 * (1 - ramp(ms, 190, inside, eased.in)), seen: ramp(ms, 190, 260, eased.even) * during(ms, 0, shut + 40) }) },
      };
    },
  },
};
