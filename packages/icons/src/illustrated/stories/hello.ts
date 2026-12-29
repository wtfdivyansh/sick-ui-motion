import { loop, written } from "../lines";
import { box, group, line, pearl } from "../parts";
import { dent, eased, fall, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, drop, puff } from "./props";

const pen = rider(written);
const meridian = "M32 8C45.3 8 56 18.7 56 32S45.3 56 32 56";

export const hello: Record<string, Score> = {
  // The sun goes in, it rains, and the sun comes out again
  forecast: {
    ms: 1350,
    cast: (p) => [18, 31, 44].map((x) => behind(1, drop(p.blue, x, 50, 1.05))),
    tracks: (how) => {
      const z = zest[how], out = 720;
      const away = (ms: number) => ramp(ms, 0, 200, eased.both) - spring(ms, out, 2.5, 0.33);
      const rain = (i: number, from: number) => ({ pivot: [18 + 13 * i, 50] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 300, (n) => n * n); return { y: -6 + 22 * t, tall: 1 + 0.2 * t, wide: 1, seen: during(ms, from, from + 300) * (1 - ramp(t, 0.7, 1, eased.even)) }; } });
      return {
        "0": { pivot: [42, 22], at: (ms) => ({ x: -10 * away(ms), y: 15 * away(ms), wide: 1 - 0.2 * away(ms) }) },
        "1": { pivot: [31, 54], at: (ms) => ({ y: -5 * z * (ramp(ms, 60, 250, eased.both) - ramp(ms, 650, 850, eased.both)), ...jelly(z * (0.09 * dent(ms, 120, 330) - 0.05 * dent(ms, 330, 660) + 0.09 * knock(ms, out + 40, 3, 0.28))) }) },
        a: rain(0, 210),
        b: rain(1, 330),
        c: rain(2, 260),
      };
    },
  },
  // Pulled out, and straight back into the middle
  focus: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], hit = 340;
      const shock = (ms: number) => knock(ms, hit, 3.3, 0.27);
      const board = (more: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ x: -3.5 * z * shock(ms), y: 3.5 * z * shock(ms), wide: 1 - more * z * shock(ms) }) });
      return {
        "0": board(0.08),
        "1": board(0.12),
        "2": board(0.22),
        "3": {
          pivot: [37, 27],
          at: (ms) => {
            const off = ms < 200 ? ramp(ms, 0, 190, eased.out) : 1 - ramp(ms, 200, hit, eased.in);
            return { x: 19 * off - 3.5 * z * shock(ms), y: -19 * off + 3.5 * z * shock(ms), turn: 15 * z * knock(ms, hit, 4.4, 0.16), wide: 1 + 0.1 * off };
          },
        },
      };
    },
  },
  // Listen up! And again
  announce: {
    ms: 1200,
    cast: (p) => [line("M55 21Q61 30 55 39", p.red.line, 3.6), line("M55 21Q61 30 55 39", p.red.line, 3.6)],
    tracks: (how) => {
      const z = zest[how], shouts = [170, 440];
      const loud = (ms: number) => shouts.reduce((n, at) => n + dent(ms, at - 20, at + 230), 0), breath = (ms: number) => dent(ms, 0, 190) + 0.6 * dent(ms, 330, 460);
      const body = { pivot: [8, 32] as Spot, at: (ms: number) => ({ x: -3.5 * z * loud(ms) + 2 * z * knock(ms, 690, 3, 0.28), wide: 1 + z * (0.07 * loud(ms) - 0.08 * breath(ms)), tall: 1 + z * (0.05 * loud(ms) - 0.05 * breath(ms)) }) };
      const call = (from: number) => ({ pivot: [44, 30] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 330, eased.out); return { x: 7 * t, wide: 0.75 + 0.75 * t, seen: during(ms, from, from + 330) * (1 - ramp(t, 0.6, 1, eased.even)) }; } });
      return {
        "0": body,
        "1": body,
        "2": body,
        "3": { pivot: [44, 30], at: (ms) => ({ x: z * (-1.5 * loud(ms) - 3 * breath(ms) + 2 * knock(ms, 690, 3, 0.28)), wide: 1 + z * (0.2 * loud(ms) - 0.12 * breath(ms)), tall: 1 + z * (0.13 * loud(ms) - 0.1 * breath(ms)) }) },
        "4": { pivot: [44, 30], at: (ms) => (ms < 400 ? { wide: 1 - 0.25 * ramp(ms, 0, 110), seen: 1 - ramp(ms, 0, 110, eased.even) } : { wide: 0.7 + 0.3 * spring(ms, 640, 2.8, 0.35), seen: ramp(ms, 640, 690, eased.even) }) },
        a: call(shouts[0]),
        b: call(shouts[1]),
      };
    },
  },
  // Two things dropped in, and the bag feels both
  bag: {
    ms: 1300,
    cast: (p) => [behind(0, group("translate(0)", box(p.gold, 14, 20, 17, 17, 3), line("M22.5 21V36", p.red.line, 3))), behind(0, pearl(36, 28, 8.5, p.green))],
    tracks: (how) => {
      const z = zest[how], falls = [60, 330], long = 230;
      const thud = (ms: number) => falls.reduce((n, at) => n + knock(ms, at + long - 20, 3.2, 0.3), 0);
      const item = (from: number, turn: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ y: 8 - 42 * fall(ms, from, from + long), turn: turn * (1 - ramp(ms, from, from + long, eased.even)), seen: ramp(ms, from, from + 70, eased.even) * during(ms, 0, from + long + 60) }) });
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ ...jelly(z * 0.13 * thud(ms)), turn: 3 * z * (knock(ms, falls[0] + long, 2.6, 0.3) - knock(ms, falls[1] + long, 2.6, 0.3)) }) },
        a: item(falls[0], -35, [22, 28]),
        b: item(falls[1], 40, [36, 28]),
      };
    },
  },
  // Jotted down, and ticked off
  notes: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const ink = (from: number, to: number) => ({ at: (ms: number) => ({ drawn: ms < 100 ? 1 : ramp(ms, from, to, eased.even), seen: ms < 100 ? 1 - ramp(ms, 0, 90, eased.even) : ms < from + 10 ? 0 : 1 }) });
      const ticks = [500, 660];
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ turn: z * (0.9 * Math.sin(ms / 30) * dent(ms, 110, 500) + 2.6 * knock(ms, 700, 3, 0.28)), ...jelly(z * (0.03 * dent(ms, 0, 160) + ticks.reduce((n, at) => n + 0.06 * dent(ms, at, at + 130), 0) + 0.05 * knock(ms, 760, 3.2, 0.28))) }) },
        "0.6": ink(110, 460),
        "0.5": ink(450, 740),
      };
    },
  },
  // Once round in the air
  plane: {
    ms: 1300,
    cast: (p) => [behind(0, line(loop, p.gold.base, 2.8))],
    tracks: (how) => {
      const z = zest[how], from = 130, home = 720;
      const round = (ms: number) => ramp(ms, from, home, eased.soft);
      const fly = {
        pivot: [32, 32] as Spot,
        at: (ms: number) => {
          const a = 2 * Math.PI * round(ms), small = 1 - 0.36 * (ramp(ms, 60, from + 130, eased.both) - ramp(ms, home - 120, home + 60, eased.both));
          return { x: 14 * Math.sin(a) - 5 * z * dent(ms, 0, 230) + 4 * z * knock(ms, home - 30, 2.4, 0.3), y: -14 * (1 - Math.cos(a)) + 2 * Math.sin(a / 2), turn: ms < home ? -360 * round(ms) : -360 - 6 * z * knock(ms, home, 2.4, 0.3), wide: small * (1 + 0.08 * z * dent(ms, 130, 420)), tall: small };
        },
      };
      return { "0": fly, "1": fly, "2": fly, "3": fly, "4": fly, a: { at: (ms) => ({ drawn: round(ms), seen: during(ms, from + 20, home + 180) * (1 - ramp(ms, home - 60, home + 180, eased.even)) }) } };
    },
  },
  // Back to the start of the line, and written again
  pencil: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], from = 210, end = 760;
      const way = (ms: number) => ramp(ms, from, end, eased.even);
      return {
        "0": { at: (ms) => ({ drawn: ms < 150 ? 1 : way(ms), seen: ms < 150 ? 1 - ramp(ms, 0, 130, eased.even) : ms < from + 12 ? 0 : 1 }) },
        "1": {
          pivot: [46, 52],
          at: (ms) => {
            const back = ramp(ms, 0, from - 20, eased.both), start = pen(0);
            if (ms < from) return { x: start.x * back, y: start.y * back - 9 * dent(ms, 0, from), turn: 9 * back };
            const { x, y } = pen(way(ms));
            return { x, y: y - 6 * z * dent(ms, end, end + 230), turn: 9 * (1 - way(ms)) - 9 * z * Math.sin(way(ms) * 15) * (1 - way(ms)) * 0.6 + 5 * z * knock(ms, end + 200, 3, 0.28) };
          },
        },
      };
    },
  },
  // Reads left to right, line after line, and has the answer
  agent: {
    ms: 1300,
    cast: (p) => [behind(0, puff(p.gold, 32, 9, 5))],
    tracks: (how) => {
      const z = zest[how], got = 640;
      const reading = (ms: number) => -6 * dent(ms, 0, 200) + 6 * dent(ms, 110, 340) - 6 * dent(ms, 250, 480) + 6 * dent(ms, 390, 630);
      const head = { pivot: [32, 54] as Spot, at: (ms: number) => ({ x: 0.25 * z * reading(ms), y: -3 * z * dent(ms, got, got + 200), ...jelly(z * (0.07 * dent(ms, got - 90, got + 40) - 0.05 * dent(ms, got, got + 180) + 0.08 * knock(ms, got + 170, 3.2, 0.28))) }) };
      return {
        "0": head,
        "1": { pivot: [32, 14], at: (ms) => ({ x: 0.4 * z * reading(ms), y: head.at(ms).y - 3 * z * dent(ms, got, got + 170), wide: 1 + 0.4 * z * dent(ms, got - 20, got + 190) }) },
        "2": head,
        "3": head,
        "4": head,
        "5": { pivot: [32, 34], at: (ms) => ({ x: reading(ms), y: head.at(ms).y - 2 * z * dent(ms, got, got + 260), tall: 1 + 0.35 * dent(ms, got - 20, got + 180) - 0.9 * dent(ms, got + 200, got + 330), wide: 1 }) },
        a: { pivot: [32, 9], at: (ms) => ({ y: head.at(ms).y, wide: 1 + 1.5 * ramp(ms, got, got + 280, eased.out), seen: 0.7 * during(ms, got, got + 280) * (1 - ramp(ms, got + 60, got + 280, eased.even)) }) },
      };
    },
  },
  // Turned like a real globe: every line comes round from the left
  globe: {
    ms: 1300,
    cast: (p) => [0, 1, 2].map(() => line(meridian, p.sky.line, 2.6)),
    tracks: (how) => {
      const z = zest[how], stop = 820;
      const spun = (ms: number) => 540 * ramp(ms, 20, stop, (t) => 1 - (1 - t) ** 2.4);
      const side = (i: number, ms: number) => -90 + ((i * 60 + spun(ms)) % 180);
      const arc = (i: number) => ({
        at: (ms: number) => ({ seen: during(ms, 10, stop) * (Math.abs(side(i, ms)) > 82 ? 0 : 1) }),
        bend: (x: number, y: number, ms: number): Spot => [32 + (x - 32) * Math.sin((side(i, ms) * Math.PI) / 180), y],
      });
      const ball = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(z * (0.07 * dent(ms, 0, 190) + 0.05 * knock(ms, 190, 3, 0.28))) };
      return { all: ball, "1": { at: (ms) => ({ seen: ms <= 10 || ms > stop ? 1 : 0 }) }, a: arc(0), b: arc(1), c: arc(2) };
    },
  },
  // One says something, and the other answers
  bubbles: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], say = 180, answer = 460;
      const pop = (pivot: Spot, from: number, lean: number) => ({ pivot, at: (ms: number) => { const size = tiny(ms < from ? 1 - ramp(ms, 0, 130, eased.in) : spring(ms, from, 2.9, 0.5)); return { wide: size, tall: size, turn: lean * z * knock(ms, from + 60, 2.6, 0.25), seen: ms < 130 || ms > from ? 1 : 0 }; } });
      const front = pop([12, 45], say, -9);
      return { "0": pop([52, 57], answer, 11), "1": front };
    },
  },
};
