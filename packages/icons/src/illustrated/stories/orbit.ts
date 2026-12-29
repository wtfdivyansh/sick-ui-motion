import { box, group, line, path, pearl } from "../parts";
import { dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { during, thrown, wave as ripple, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, drop, ring } from "./props";

export const orbit: Record<string, Score> = {
  // Draws back, rears up and breaks
  wave: {
    ms: 1400,
    cast: (p) => [behind(0, drop(p.sky, 50, 22, 0.6)), behind(0, drop(p.blue, 44, 14, 0.7)), behind(0, drop(p.sky, 34, 9, 0.5))],
    tracks: (how) => {
      const z = zest[how], crash = 560;
      const low = (ms: number) => ramp(ms, 0, 240, eased.both) - spring(ms, 260, 2.1, 0.3);
      return {
        "0": { pivot: [14, 50], at: (ms) => ({ x: -5 * z * low(ms) + 4 * z * dent(ms, 380, 900), tall: 1 - 0.55 * low(ms), wide: 1 + 0.08 * low(ms), turn: 9 * z * dent(ms, 400, 820) }) },
        "0.1": { pivot: [31, 49], at: (ms) => ({ x: 5 * z * low(ms), wide: 1 - 0.5 * ramp(ms, 0, 240) + 0.5 * spring(ms, 420, 2.2, 0.35) }) },
        a: thrown(crash, 560, 15, 13, 110, [50, 22]),
        b: thrown(crash - 50, 600, 19, 17, 90, [44, 14]),
        c: thrown(crash - 80, 600, 7, 14, 60, [34, 9]),
      };
    },
  },
  // Hangs, lets go, and bounces once
  apple: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], go = 330, land = 540, again = 800;
      const high = (ms: number) => ramp(ms, 0, 150, eased.out) - ramp(ms, go, land, eased.in);
      const hop = (ms: number) => { const t = ramp(ms, land, again, eased.even); return 4 * t * (1 - t); };
      const thud = (ms: number) => knock(ms, land, 3.4, 0.3) + 0.55 * knock(ms, again, 3.2, 0.27);
      return {
        all: { pivot: [32, 56], at: (ms) => ({ y: -9 * high(ms) - 5 * hop(ms), ...jelly(z * (0.2 * thud(ms) - 0.04 * high(ms))) }) },
        "0": { pivot: [32, 22], at: (ms) => ({ turn: 10 * z * knock(ms, land, 3, 0.22) }) },
        "1": { pivot: [31, 17], at: (ms) => ({ turn: z * (24 * dent(ms, go, land + 60) - 38 * knock(ms, land, 2.7, 0.2) + 7 * Math.sin(ms / 60) * ramp(ms, 40, 120) * (1 - ramp(ms, 240, go))) }) },
      };
    },
  },
  // Comes rocking down out of the sky
  snowflake: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], from = 170, end = 1250;
      const left = (ms: number) => 1 - ramp(ms, from, end, eased.out), rock = (ms: number) => Math.sin(((ms - from) / (end - from)) * Math.PI * 3);
      return { all: { pivot: [32, 32], at: (ms) => (ms < from
        ? { y: 11 * ramp(ms, 0, 150, eased.in), turn: 0, seen: 1 - ramp(ms, 30, 150, eased.even), wide: 1 - 0.15 * ramp(ms, 0, 150) }
        : { x: 13 * z * rock(ms) * Math.sqrt(left(ms)) * ramp(ms, from, from + 160), y: -30 * left(ms) + 4 * Math.abs(rock(ms)) * left(ms), turn: -120 * left(ms) + 14 * z * rock(ms) * left(ms), wide: 0.78 + 0.22 * (1 - left(ms)), seen: ramp(ms, from, from + 150, eased.even) }) } };
    },
  },
  // A moon goes right round it, behind and in front
  saturn: {
    ms: 1650,
    cast: (p) => [behind(0, pearl(32, 32, 5, p.sky)), pearl(32, 32, 5, p.sky)],
    tracks: (how) => {
      const z = zest[how], end = 1300, tilt = (-19 * Math.PI) / 180;
      const angle = (ms: number) => Math.PI * (1.05 + 2.9 * ramp(ms, 40, end, eased.even));
      const moon = (front: boolean) => ({ pivot: [32, 32] as Spot, at: (ms: number) => { const a = angle(ms), x = 33 * Math.cos(a), y = 10.5 * Math.sin(a), near = Math.sin(a); return { x: x * Math.cos(tilt) - y * Math.sin(tilt), y: x * Math.sin(tilt) + y * Math.cos(tilt), wide: tiny((0.85 + 0.25 * near) * (ramp(ms, 40, 180, eased.over) - ramp(ms, end - 120, end, eased.in))), seen: during(ms, 40, end) && near >= 0 === front ? 1 : 0 }; } });
      const hoop = { pivot: [32, 32] as Spot, at: (ms: number) => ({ turn: 7 * z * Math.sin(ms / 170) * dent(ms, 0, end + 100), tall: 1 + 0.02 * z * Math.sin(ms / 110) * dent(ms, 0, end + 100), wide: 1 }) };
      return { "0": hoop, "2": hoop, "1": { pivot: [32, 32], at: (ms) => ({ turn: -5 * z * Math.sin(ms / 170) * dent(ms, 0, end + 100) }) }, a: moon(false), b: moon(true) };
    },
  },
  // Adrift, with the Earth going by in the visor
  astronaut: {
    ms: 1900,
    cast: (p) => [group("translate(0)", pearl(32, 28.5, 6.4, p.blue), path("M28.5 25.5Q31 24 33 26Q32 28.5 29.5 28.5ZM32 31Q35 29 36.4 30.6Q35 33.5 33 33Z", p.green.base))],
    tracks: (how) => {
      const z = zest[how], end = 1420;
      const on = (ms: number) => dent(ms, 0, end + 180) ** 0.6;
      const drift = { pivot: [32, 30] as Spot, at: (ms: number) => ({ y: z * on(ms) * (-4 - 2 * Math.sin(ms / 230)), x: 3.5 * z * on(ms) * Math.sin(ms / 300), turn: 9 * z * on(ms) * Math.sin(ms / 260) }) };
      return {
        all: drift,
        "4": { pivot: [32, 26], at: (ms) => ({ x: 5 * dent(ms, 100, end) }) },
        a: { pivot: [32, 28.5], at: (ms) => { const t = ramp(ms, 120, end - 60, eased.both); return { x: -9 + 18 * t, y: 3 - 5 * Math.sin(Math.PI * t), turn: 50 * t, wide: tiny(ramp(ms, 120, 300, eased.out) - ramp(ms, end - 240, end - 60, eased.in)), seen: during(ms, 120, end - 60) }; } },
      };
    },
  },
  // Gone past, and back in with its tail streaming
  comet: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], out = 210, stop = 520;
      const far = (ms: number) => (ms < out ? -ramp(ms, 0, out, eased.in) : 1 - ramp(ms, out, stop, eased.out));
      const fly = (ms: number) => ({ x: 34 * far(ms) - 5 * z * knock(ms, stop - 30, 2.8, 0.27), y: -30 * far(ms) + 4.5 * z * knock(ms, stop - 30, 2.8, 0.27), seen: ms < out ? 1 - ramp(ms, 90, out - 20, eased.even) : ramp(ms, out, out + 120, eased.even) });
      const ball = { pivot: [22, 42] as Spot, at: (ms: number) => ({ ...fly(ms) }) };
      return {
        "0": { pivot: [18, 46], at: (ms) => ({ ...fly(ms), wide: 1 + z * (0.22 * dent(ms, out, stop + 80) - 0.2 * knock(ms, stop + 40, 3, 0.25)), turn: 5 * z * Math.sin(ms / 45) * dent(ms, out, 950) }) },
        "1": ball,
        "2": ball,
      };
    },
  },
  // Beam on, one cow, beam off
  ufo: {
    ms: 1800,
    cast: (p) => [
      behind(0, path("M22 36H42L54 66H10Z", p.gold.light)),
      behind(0, group("translate(0)", line("M27 62V66M36 62V66", p.slate.line, 2.6), box(p.paper, 24, 54, 16, 9.5, 3.5), pearl(41, 54.5, 4, p.rose), path("M28 56Q33 54.5 34 57.5Q33 61 29 60Z", p.slate.line))),
    ],
    tracks: (how) => {
      const z = zest[how], on = 260, off = 1060;
      const up = (ms: number) => ramp(ms, 0, on, eased.both) - spring(ms, 1200, 2.5, 0.35);
      const lit = (ms: number) => ramp(ms, on, on + 110, eased.out) - ramp(ms, off, off + 100, eased.in);
      const lamp = (at: number, x: number) => ({ pivot: [x, 38] as Spot, at: (ms: number) => ({ wide: 1 + 0.35 * z * Math.max(0, Math.sin((ms - at) / 60)) * during(ms, on, off) }) });
      return {
        "0": { pivot: [32, 34], at: (ms) => ({ y: -13 * up(ms) + 0.8 * Math.sin(ms / 70) * lit(ms) - 3 * z * dent(ms, off - 40, off + 160), turn: 3 * z * Math.sin(ms / 130) * dent(ms, 0, 1300), wide: 1 - 0.14 * up(ms) }) },
        "0.2": lamp(0, 16),
        "0.3": lamp(125, 32),
        "0.4": lamp(250, 48),
        a: { pivot: [32, 34], at: (ms) => ({ y: -10, wide: tiny(lit(ms)), tall: 1.1, seen: 0.75 * (ms > on ? 1 : 0) * lit(ms) }) },
        b: { pivot: [32, 59], at: (ms) => { const lift = ramp(ms, on + 150, off - 20, eased.in); return { y: -34 * lift, turn: 190 * lift, wide: tiny(ramp(ms, 60, on, eased.over) * (1 - 0.65 * lift)), seen: during(ms, 60, off - 20) }; } },
      };
    },
  },
  // Folded for the launch, then one panel, then the other
  satellite: {
    ms: 1350,
    cast: (p) => [behind(3, ring(p.gold, 32, 5, 9, 9, 1.8)), behind(3, ring(p.gold, 32, 5, 9, 9, 1.8))],
    tracks: (how) => {
      const z = zest[how], left = 330, right = 480, call = 720;
      const fold = (at: number) => (ms: number) => 1 - ramp(ms, 0, 200, eased.in) + spring(ms, at, 2.7, 0.33);
      const panel = (at: number, x: number) => ({ pivot: [x, 34] as Spot, at: (ms: number) => ({ wide: tiny(fold(at)(ms)), tall: 1 - 0.08 * (1 - Math.min(1, fold(at)(ms))) }) });
      const kick = (ms: number) => z * (knock(ms, left, 3, 0.25) - knock(ms, right, 3, 0.25));
      const body = { pivot: [32, 34] as Spot, at: (ms: number) => ({ turn: 7 * kick(ms) }) };
      return {
        "0": { pivot: [32, 34], at: (ms) => ({ wide: tiny(Math.min(1, 0.4 + 0.6 * fold(right)(ms), 0.4 + 0.6 * fold(left)(ms))), tall: 1 }) },
        "1": panel(left, 28),
        "2": panel(right, 36),
        "3": { pivot: [32, 34], at: (ms) => ({ turn: 7 * kick(ms), y: -2 * z * dent(ms, call - 60, call + 120) }) },
        "4": body,
        "5": { pivot: [32, 34], at: (ms) => ({ turn: 7 * kick(ms) }) },
        a: ripple(call, 420, [32, 5], 0.4, 1.7),
        b: ripple(call + 130, 420, [32, 5], 0.4, 1.7),
      };
    },
  },
  // Looks about the sky until it hears something
  antenna: {
    ms: 1500,
    cast: (p) => [0, 1].map(() => line("M50 9Q56 13 56 20", p.blue.shade, 3)),
    tracks: (how) => {
      const z = zest[how], found = 640;
      const look = (ms: number) => -44 * (ramp(ms, 0, 250, eased.both) - 0.55 * ramp(ms, 290, 420, eased.both) - 0.45 * ramp(ms, 500, found, eased.in)) - 9 * z * knock(ms, found, 3, 0.25);
      const heard = (at: number) => ({ pivot: [41, 13] as Spot, at: (ms: number) => { const t = ramp(ms, at, at + 300, eased.even); return { x: 13 * (1 - t) - 5, y: -13 * (1 - t) + 5, wide: 1.45 - 0.75 * t, seen: during(ms, at, at + 300) * Math.min(1, t * 5, (1 - t) * 4) }; } });
      const ping = (ms: number) => knock(ms, found + 270, 3.4, 0.3) + knock(ms, found + 420, 3.4, 0.25);
      return {
        "0": { pivot: [34, 57], at: (ms) => jelly(0.1 * z * knock(ms, found, 3, 0.27)) },
        "1": { pivot: [33, 45], at: (ms) => ({ turn: look(ms) }) },
        "1.2": { pivot: [41, 13], at: (ms) => ({ wide: 1 + 0.45 * z * ping(ms) }) },
        "2": { pivot: [41, 13], at: (ms) => ({ wide: tiny(ms < 400 ? 1 - ramp(ms, 0, 120, eased.in) : spring(ms, 1130, 2.7, 0.4)), seen: ms < 130 || ms > 1130 ? 1 : 0 }) },
        a: heard(found),
        b: heard(found + 150),
      };
    },
  },
  // What are you? it asks, from one side and then the other
  alien: {
    ms: 1550,
    tracks: (how) => {
      const z = zest[how];
      const lean = (ms: number) => ramp(ms, 60, 300, eased.over) - 2 * ramp(ms, 520, 780, eased.over) + ramp(ms, 1000, 1200, eased.both);
      const look = (ms: number) => ramp(ms, 0, 160, eased.out) - 2 * ramp(ms, 440, 620, eased.out) + ramp(ms, 960, 1100, eased.both);
      const blink = (ms: number) => dent(ms, 340, 470) + dent(ms, 840, 960);
      return {
        all: { pivot: [32, 57], at: (ms) => ({ turn: 15 * z * lean(ms), tall: 1 + 0.05 * z * dent(ms, 500, 720), wide: 1 }) },
        "1": { pivot: [32, 26], at: (ms) => ({ x: 4.5 * z * look(ms), y: -1.5 * Math.abs(look(ms)), wide: 1 + 0.06 * Math.abs(look(ms)), tall: tiny(1.0 + 0.1 * Math.abs(look(ms)) - 0.93 * Math.min(1, blink(ms))) }) },
      };
    },
  },
};
