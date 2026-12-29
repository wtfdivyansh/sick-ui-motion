import { burst, line } from "../parts";
import { dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32];
const round = "M32 2.8C48.1 2.8 61.2 15.9 61.2 32C61.2 48.1 48.1 61.2 32 61.2C15.9 61.2 2.8 48.1 2.8 32C2.8 15.9 15.9 2.8 32 2.8";

export const webThree: Record<string, Score> = {
  // Leaps out along its own line with the air behind it, and rocks back
  arrowupright: {
    ms: 1050,
    cast: (p) => [line("M5 40L17 28", p.blue.shade, 3.4), line("M24 59L36 47", p.blue.shade, 3.4)],
    tracks: (how) => {
      const z = zest[how], go = 190;
      const way = (ms: number) => -6 * z * dent(ms, 0, go + 90) + 11 * z * (ramp(ms, go, 330, eased.out) - spring(ms, 360, 2.5, 0.36));
      const air = (late: number) => ({ at: (ms: number) => { const t = ramp(ms, go + late, go + late + 280, eased.out); return { x: 8 - 14 * t, y: -8 + 14 * t, seen: dent(ms, go + late, go + late + 280) }; } });
      return { "0": { pivot: mid, at: (ms) => ({ x: way(ms), y: -way(ms), wide: 1 - 0.1 * z * dent(ms, 0, go + 60) + 0.08 * z * dent(ms, go, 440) }) }, a: air(20), b: air(70) };
    },
  },
  // Its two halves come apart, and shut on each other with a bang
  shield: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], shut = 400;
      const half = (side: number) => ({ pivot: [32, 58] as Spot, at: (ms: number) => {
        const open = ramp(ms, 0, 210, eased.out) * fall(ms, 230, shut);
        return { x: side * (7 * open - 1.6 * z * dent(ms, shut - 10, shut + 110)), turn: side * 9 * z * open, wide: 1 + 0.12 * z * knock(ms, shut, 3, 0.27), tall: 1 - 0.09 * z * knock(ms, shut, 3, 0.27) };
      } });
      return { "0": half(-1), "1": half(1) };
    },
  },
  // Every beat kicks the cone, and sends the sound out one ring after the other
  volumeup: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], beats = [130, 560];
      const sent = (wait: number, x: number) => ({ pivot: [22, 32] as Spot, at: (ms: number) => {
        const out = ms < beats[1] + wait ? spring(ms, beats[0] + wait, 3.2, 0.4) : spring(ms, beats[1] + wait, 2.9, 0.34);
        const still = ms < beats[0] + wait ? 1 - ramp(ms, 0, 110, eased.even) : ms < beats[1] + wait ? 1 - ramp(ms, beats[1] - 90, beats[1] + 10, eased.even) : 1;
        return ms < beats[0] + wait ? { seen: still } : { x: x * (out - 1), wide: 0.62 + 0.38 * out, seen: still * Math.min(1, 4 * out) };
      } });
      const kick = (ms: number) => knock(ms, beats[0], 3.6, 0.34) + 1.25 * knock(ms, beats[1], 3.2, 0.28);
      return {
        "0": { pivot: [22, 32], at: (ms) => ({ x: -2 * z * kick(ms) }) },
        "1": { pivot: [16, 32], at: (ms) => ({ x: -2 * z * kick(ms), wide: 1 + 0.12 * z * kick(ms), tall: 1 + 0.13 * z * kick(ms) }) },
        "2": sent(30, 5),
        "3": sent(120, 7),
      };
    },
  },
  // Pressed, and the time runs once round the rim
  playcircle: {
    ms: 1350,
    cast: (p) => [behind(0, line(round, p.green.shade, 4))],
    tracks: (how) => {
      const z = zest[how], on = 190, end = 960;
      const press = (ms: number) => 1 - 0.13 * z * dent(ms, 0, on + 60) + 0.08 * z * knock(ms, on, 3, 0.28) + 0.08 * z * knock(ms, end, 3, 0.3);
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: press(ms) }) },
        "1": { pivot: [35, 32], at: (ms) => ({ wide: press(ms) - 0.12 * dent(ms, 0, on + 40), x: 5 * z * knock(ms, on - 20, 2.9, 0.3) }) },
        a: { pivot: mid, at: (ms) => ({ drawn: ramp(ms, on, end, eased.soft), seen: during(ms, on + 15, end + 210) * (1 - ramp(ms, end + 30, end + 210, eased.even)) }) },
      };
    },
  },
  // Up into the cloud, which gulps it down, and the next one is on its way
  cloudupload: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 150, gone = 330, next = 430;
      return {
        "0": { pivot: [32, 40], at: (ms) => ({ y: -2 * z * dent(ms, gone - 40, gone + 160), ...jelly(z * (-0.17 * dent(ms, gone - 70, gone + 90) + 0.13 * knock(ms, gone + 80, 3, 0.28))) }) },
        "1": {
          pivot: [32, 30],
          at: (ms) => ms < next - 30
            ? { y: 4 * dent(ms, 0, go + 60) - 13 * ramp(ms, go, gone, eased.in), wide: 1 - 0.75 * ramp(ms, go + 50, gone, eased.in), tall: 1 + 0.12 * z * dent(ms, go, gone) - 0.8 * ramp(ms, go + 70, gone, eased.in), seen: 1 - ramp(ms, gone - 50, gone, eased.even) }
            : { y: 24 * (1 - spring(ms, next, 2.6, 0.42)), tall: 1 + 0.14 * z * dent(ms, next, next + 200), wide: 1, seen: ramp(ms, next, next + 90, eased.even) },
        },
      };
    },
  },
  // Drawn back, flicked, and the stars fly off its tip
  magicwand: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], flick = 290;
      const swing = (ms: number) => (ms < 220 ? -20 * z * ramp(ms, 0, 200, eased.out) : -20 * z + 20 * z * spring(ms, 220, 3, 0.26));
      const star = (x: number, y: number, late: number, turn: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => {
        const from = flick + late, out = spring(ms, from, 2.4, 0.42);
        return ms < from ? { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 125 ? 1 : 0 } : { x: (42 - x) * (1 - out), y: (22 - y) * (1 - out), wide: tiny(out), turn: turn * (1 - out), seen: 1 };
      } });
      return { "0": { pivot: [12, 52], at: (ms) => ({ turn: swing(ms) }) }, "1": star(50, 13, 0, -120), "2": star(29, 12, 50, 90), "3": star(54, 37, 90, -90) };
    },
  },
  // One side has an idea, and hands it to the other
  brain: {
    ms: 1250,
    cast: (p) => [burst(18, 30, 9, p.gold)],
    tracks: (how) => {
      const z = zest[how], leap = 260, land = 620;
      const side = (dir: number, ...at: number[]) => ({ pivot: [32, 34] as Spot, at: (ms: number) => { const beat = at.reduce((sum, t) => sum + knock(ms, t, 3, 0.3), 0); return { wide: 1 + 0.15 * z * beat, tall: 1 + 0.08 * z * beat, x: dir * 1.4 * z * beat }; } });
      return {
        "0": side(-1, 60),
        "1": side(1, land - 10),
        a: { pivot: [18, 30], at: (ms) => {
          const over = ramp(ms, leap, land, eased.even);
          return { x: 28 * over, y: -21 * hop(ms, leap, land), turn: 180 * over, wide: tiny(spring(ms, 60, 3, 0.4) * (1 - ramp(ms, land + 60, land + 210, eased.in))), seen: during(ms, 60, land + 210) };
        } },
      };
    },
  },
  // It was a plus, until the upright was pulled out of it
  removecircle: {
    ms: 1150,
    cast: (p) => [line("M32 20.5V43.5", p.red.line, 6.4)],
    tracks: (how) => {
      const z = zest[how], pull = 380;
      const body = (ms: number) => 2.5 * dent(ms, 220, pull + 20) - 5 * z * knock(ms, pull, 3, 0.28);
      return {
        "0": { pivot: mid, at: (ms) => ({ y: body(ms), tall: 1 + 0.08 * z * knock(ms, pull, 3, 0.28), wide: 1 }) },
        "1": { pivot: mid, at: (ms) => ({ y: body(ms), wide: 1 + 0.16 * z * knock(ms, pull + 20, 3, 0.28), tall: 1 }) },
        a: { pivot: mid, at: (ms) => ({ y: body(ms) - 34 * ramp(ms, pull - 40, pull + 130, eased.in), tall: tiny(spring(ms, 40, 3, 0.55)) + 0.2 * dent(ms, pull - 40, pull + 130), wide: 1, seen: during(ms, 40, pull + 130) * (1 - ramp(ms, pull + 60, pull + 130, eased.even)) }) },
      };
    },
  },
  // Held shut, then the brackets spring open and the stroke is written between them
  codefile: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], open = 200;
      const part = (dir: number) => ({ pivot: [32, 39] as Spot, at: (ms: number) => ({ x: -dir * 8.5 * (ramp(ms, 0, 150, eased.soft) - spring(ms, open, 3, 0.34)) }) });
      const page = { pivot: [32, 58] as Spot, at: (ms: number) => jelly(z * (0.06 * dent(ms, 0, open + 40) - 0.07 * dent(ms, open, open + 200) + 0.07 * knock(ms, 560, 3.2, 0.28))) };
      return {
        "0": page,
        "1": page,
        "2": part(-1),
        "3": part(1),
        "4": { pivot: [32, 39], at: (ms) => ({ drawn: ms < 100 ? 1 : ramp(ms, 330, 540, eased.soft), seen: ms < 100 ? 1 - ramp(ms, 0, 90, eased.even) : ms > 345 ? 1 : 0, turn: 9 * z * knock(ms, 540, 3.2, 0.28) }) },
      };
    },
  },
  // Runs right up to the end, and the end gives a little
  lastpage: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], hit = 330;
      return {
        "0": { pivot: [38, 32], at: (ms) => ({ x: -7 * z * ramp(ms, 0, 190, eased.out) * fall(ms, 190, hit) + 9 * fall(ms, hit, 700) * ramp(ms, 240, hit, eased.in), wide: 1 - 0.26 * z * dent(ms, hit - 20, hit + 130) + 0.12 * dent(ms, 190, hit), tall: 1 + 0.15 * z * dent(ms, hit - 20, hit + 130) }) },
        "1": { pivot: [52, 57], at: (ms) => ({ turn: 13 * z * knock(ms, hit, 2.7, 0.24), x: 2.5 * z * knock(ms, hit, 2.7, 0.24) }) },
      };
    },
  },
};
