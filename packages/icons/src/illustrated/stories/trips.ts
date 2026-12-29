import { bigP } from "../lines";
import { box, dot, group, line } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, puff, ring } from "./props";

const gone = (ms: number, from: number, to: number) => during(ms, from, to) * (1 - ramp(ms, from + (to - from) * 0.5, to, eased.even));
const parked = rider(bigP);

export const trips: Record<string, Score> = {
  // Pulls up at the stop, and the door slides open and shut
  bus: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], back = 200, stop = 520, open = 640, shut = 980;
      const x = (ms: number) => -15 * (ramp(ms, 0, back, eased.soft) - ramp(ms, back, stop, eased.out));
      // the wheels turn exactly as far as the bus has gone, and never leave the road
      const wheel = (at: number) => ({ pivot: [at, 50] as Spot, at: (ms: number) => ({ turn: ((x(ms) / 7) * 180) / Math.PI }) });
      return {
        all: { at: (ms) => ({ x: x(ms) }) },
        "0": { pivot: [32, 50], at: (ms) => ({ turn: z * (-2.5 * dent(ms, back - 40, back + 220) + 5 * knock(ms, stop - 70, 2.8, 0.26)), ...jelly(z * (0.05 * dent(ms, open - 30, open + 170) + 0.07 * knock(ms, shut, 3.6, 0.28))) }) },
        "0.7": { pivot: [36, 32], at: (ms) => ({ wide: 1 - 0.8 * (ramp(ms, open, open + 130, eased.out) - ramp(ms, shut - 120, shut, eased.in)), tall: 1 }) },
        "1": wheel(15),
        "2": wheel(53),
      };
    },
  },
  // Ready, and the sign on the roof lights up
  taxi: {
    ms: 1150,
    cast: (p) => [behind(0, line("M18 12L10 9M22 5L16 -1M32 1V-7M42 5L48 -1M46 12L54 9", p.gold.line, 3))],
    tracks: (how) => {
      const z = zest[how], on = 250;
      const ride = (ms: number) => z * (0.13 * dent(ms, 0, on + 30) + 0.15 * knock(ms, on, 3.2, 0.24));
      return {
        "0": { pivot: [32, 18], at: (ms) => ({ y: 5 * ramp(ms, 0, 190, eased.out) - 5 * spring(ms, on - 10, 3, 0.24), wide: 1 + 0.36 * z * knock(ms, on, 2.9, 0.25) }) },
        "1": { pivot: [32, 52], at: (ms) => jelly(ride(ms)) },
        a: { pivot: [32, 14], at: (ms) => ({ wide: 0.6 + 0.45 * ramp(ms, on, on + 260, eased.out), seen: during(ms, on, 760) * (1 - 0.8 * dent(ms, 440, 540)) * (1 - ramp(ms, 640, 760, eased.even)) }) },
      };
    },
  },
  // Chuffs along: every puff is a push on the wheels
  train: {
    ms: 1350,
    cast: (p) => [behind(0, puff(p.paper, 46, 9, 5)), behind(0, puff(p.paper, 46, 9, 5)), behind(0, puff(p.paper, 46, 9, 5.6))],
    tracks: (how) => {
      const z = zest[how], chuffs = [130, 370, 610];
      const turn = (ms: number) => 720 * ramp(ms, 60, 960, eased.soft);
      const push = (ms: number) => chuffs.reduce((n, at) => n + dent(ms, at - 40, at + 170), 0);
      const body = { pivot: [32, 50] as Spot, at: (ms: number) => ({ y: -1.8 * z * push(ms), ...jelly(z * (0.07 * dent(ms, 0, 130) - 0.05 * push(ms) + 0.08 * knock(ms, 800, 3.2, 0.26))) }) };
      const wheel = (x: number) => ({ pivot: [x, 51] as Spot, at: (ms: number) => ({ turn: turn(ms) }) });
      const smoke = (from: number) => ({ pivot: [46, 9] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 520, eased.out); return { x: -25 * t, y: 4 - 17 * t, wide: 0.45 + 0.95 * t, seen: gone(ms, from, from + 520) }; } });
      return {
        all: { at: (ms) => ({ x: z * (-3 * dent(ms, 0, 200) + 5 * dent(ms, 150, 1150)) }) },
        "0": { pivot: [46, 24], at: (ms) => ({ y: body.at(ms).y, tall: 1 - 0.24 * z * chuffs.reduce((n, at) => n + dent(ms, at - 90, at + 30) - dent(ms, at, at + 140), 0), wide: 1 + 0.16 * z * push(ms) }) },
        "1": body,
        "2": body,
        "3": body,
        "4": body,
        "5": wheel(14),
        "6": wheel(32),
        "7": wheel(50),
        "8": { at: (ms) => { const a = (turn(ms) * Math.PI) / 180; return { x: -2.6 * Math.sin(a), y: 2.6 * Math.cos(a) - 2.6 }; } },
        a: smoke(chuffs[0]),
        b: smoke(chuffs[1]),
        c: smoke(chuffs[2]),
      };
    },
  },
  // One good kick, and a hop
  scooter: {
    ms: 1150,
    cast: (p) => [behind(0, line("M-3 30H6M-6 38H4", p.sky.line, 3))],
    tracks: (how) => {
      const z = zest[how], up = 260, land = 590;
      const wheel = (x: number) => ({ pivot: [x, 48] as Spot, at: (ms: number) => ({ turn: 720 * ramp(ms, 60, 900, eased.soft) }) });
      return {
        all: { pivot: [15, 55], at: (ms) => ({ x: -4 * dent(ms, 0, 220) + 5 * z * dent(ms, 160, 800), y: -15 * z * hop(ms, up, land), turn: z * (-17 * dent(ms, up - 60, 480) + 7 * dent(ms, 420, land + 60)), ...jelly(z * (0.13 * dent(ms, 120, up + 50) - 0.08 * dent(ms, up, 460) + 0.17 * knock(ms, land, 3.6, 0.25))) }) },
        "0": wheel(15),
        "1": wheel(50),
        a: { at: (ms) => ({ x: 5 - 11 * ramp(ms, 170, 460, eased.out), seen: dent(ms, 170, 500) }) },
      };
    },
  },
  // Handle up, tipped onto its wheels, off for a roll, and back
  suitcase: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], down = 880;
      const lean = (ms: number) => ramp(ms, 190, 340, eased.out) - ramp(ms, 740, down, eased.in);
      const roll = (ms: number) => ramp(ms, 270, 520, eased.soft) - ramp(ms, 500, 770, eased.soft);
      return {
        all: { pivot: [43, 57], at: (ms) => ({ x: -9 * z * roll(ms), turn: 17 * lean(ms) + 3 * z * hop(ms, down, down + 130), ...jelly(z * 0.14 * knock(ms, down, 3.6, 0.27)) }) },
        "0": { pivot: [21, 54], at: (ms) => ({ turn: -360 * roll(ms) }) },
        "1": { pivot: [43, 54], at: (ms) => ({ turn: -360 * roll(ms) }) },
        "2": { at: (ms) => ({ y: -7 * z * (spring(ms, 30, 3.4, 0.36) - ramp(ms, down, down + 90, eased.in)) }) },
      };
    },
  },
  // Opened at a clean page, stamped, and shut
  passport: {
    ms: 1350,
    cast: (p) => [behind(0, group("translate(0)", box(p.paper, 12, 6, 40, 52), line("M22 47H44", p.paper.line, 3))), behind(0, group("translate(0)", ring(p.red, 33, 28, 10, 10, 3.4), line("M27 28L31.5 32.5L39 24", p.red.line, 3.4)))],
    tracks: (how) => {
      const z = zest[how], thump = 470, shut = 960;
      const open = (ms: number) => ramp(ms, 0, 240, eased.soft) - ramp(ms, 780, shut, eased.in);
      const face = (ms: number) => Math.cos(Math.PI * 0.86 * open(ms));
      const cover = { pivot: [12, 32] as Spot, at: (ms: number) => ({ wide: Math.sign(face(ms)) * Math.max(0.04, Math.abs(face(ms))) * (face(ms) < 0 ? 0.62 : 1), tall: 1, skew: -7 * Math.sin(Math.PI * open(ms)) }) };
      const print = { pivot: cover.pivot, at: (ms: number) => ({ ...cover.at(ms), seen: face(ms) < 0.04 ? 0 : 1 }) };
      return {
        all: { pivot: [32, 58], at: (ms) => ({ x: 8 * open(ms), ...jelly(z * (0.14 * knock(ms, thump, 3.6, 0.26) + 0.12 * knock(ms, shut, 3.6, 0.27))) }) },
        "0": cover,
        "1": print,
        "2": print,
        a: { at: (ms) => ({ seen: during(ms, 20, shut + 20) }) },
        b: { pivot: [33, 28], at: (ms) => ({ wide: 1 + 1.1 * (1 - ramp(ms, thump - 130, thump, eased.in)) - 0.12 * z * knock(ms, thump, 3.8, 0.26), turn: -24 * (1 - ramp(ms, thump - 130, thump, eased.in)), seen: ramp(ms, thump - 130, thump - 60, eased.even) * during(ms, 0, shut) }) },
      };
    },
  },
  // Everybody is out, then home one by one
  hotel: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], order = [4, 7, 2, 5, 6, 3];
      const at = (i: number) => 210 + 85 * order.indexOf(i);
      const room = (i: number) => {
        const n = i - 2, x = 21.5 + 12 * Math.floor(n / 2), y = 19.5 + 12 * (n % 2);
        return { pivot: [x, y] as Spot, at: (ms: number) => ({ seen: 1 - 0.8 * (ramp(ms, 20, 130, eased.even) - ramp(ms, at(i), at(i) + 40, eased.even)), wide: 1 + 0.55 * z * knock(ms, at(i), 3.2, 0.26) }) };
      };
      const tower = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(z * (0.07 * dent(ms, 0, 190) - order.reduce((n, i) => n + 0.025 * dent(ms, at(i), at(i) + 130), 0) + 0.11 * knock(ms, 720, 3.3, 0.26))) };
      return { all: tower, ...Object.fromEntries(order.map((i) => [String(i), room(i)])) };
    },
  },
  // Given a spin, and it finds north again
  compass: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], north = 520;
      return {
        all: { pivot: [32, 32], at: (ms) => ({ turn: z * (-7 * dent(ms, 0, 260) + 6 * knock(ms, 200, 2.4, 0.24)), wide: 1 + 0.07 * z * knock(ms, 130, 3, 0.26) }) },
        "2": { pivot: [32, 32], at: (ms) => ({ turn: -28 * dent(ms, 0, 170) + 720 * ramp(ms, 90, north, (t) => 1 - (1 - t) ** 2) + 46 * z * knock(ms, north - 20, 2.1, 0.2) }) },
      };
    },
  },
  // Shaken open, the way is drawn, and the pin drops on it
  streetmap: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], open = 180, land = 700;
      const fold = (ms: number) => ramp(ms, 0, 150, eased.in) - spring(ms, open, 2.8, 0.3);
      return {
        "0": { pivot: [32, 55], at: (ms) => ({ wide: 1 - 0.72 * fold(ms), tall: 1 + 0.07 * fold(ms) - 0.1 * z * knock(ms, land, 3.6, 0.26) }) },
        "0.3": { at: (ms) => ({ drawn: ms < 60 ? 1 : ramp(ms, 330, land - 60, eased.soft), seen: ms < 60 ? 1 - ramp(ms, 0, 60, eased.even) : ms < 345 ? 0 : 1 }) },
        "1": { pivot: [41, 35], at: (ms) => ({ y: ms < land - 200 ? -9 * ramp(ms, 0, 110, eased.out) : -26 * (1 - ramp(ms, land - 200, land, eased.in)), seen: ms < land - 200 ? 1 - ramp(ms, 20, 110, eased.even) : ramp(ms, land - 200, land - 140, eased.even), turn: 11 * z * knock(ms, land, 3.4, 0.2), ...jelly(z * (0.24 * dent(ms, land - 10, land + 130) - 0.08 * dent(ms, land + 110, land + 260))) }) },
      };
    },
  },
  // Torn at the line, and clicked back together
  ticket: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], rip = 170, back = 760;
      const off = (ms: number) => spring(ms, rip, 2.7, 0.42) - ramp(ms, 610, back, eased.in);
      const main = { pivot: [32, 48] as Spot, at: (ms: number) => ({ x: -2.5 * z * off(ms) - 2 * z * knock(ms, back, 3.8, 0.26), turn: z * (3 * dent(ms, 0, rip) - 4 * off(ms)), ...jelly(z * 0.1 * knock(ms, back, 3.6, 0.26)) }) };
      return {
        "0": main,
        "1": { pivot: [50, 48], at: (ms) => ({ x: 8 * z * off(ms) - 2 * dent(ms, 0, rip) + 2 * z * knock(ms, back, 3.8, 0.26), y: -6 * z * off(ms), turn: z * (24 * off(ms) - 4 * dent(ms, 0, rip) + 3 * knock(ms, back, 3.4, 0.26)) }) },
        "2": { pivot: [32, 48], at: (ms) => ({ ...main.at(ms), seen: 1 - ramp(ms, rip - 40, rip + 20, eased.even) + ramp(ms, back - 10, back + 50, eased.even) }) },
        "3": { pivot: [24, 32], at: (ms) => ({ x: main.at(ms).x, wide: 1 + 0.26 * z * knock(ms, rip, 3, 0.25) + 0.2 * z * knock(ms, back, 3, 0.25), turn: main.at(ms).turn }) },
      };
    },
  },
  // A little car drives in and leaves the letter behind it
  parking: {
    ms: 1250,
    cast: (p) => [group("translate(24 35)", box(p.red, -6, -4.5, 13, 9, 3.5), dot(-1.5, 0, 2.2, p.sky.light))],
    tracks: (how) => {
      const z = zest[how], go = 110, stop = 690;
      const way = (ms: number) => ramp(ms, go, stop, eased.soft);
      return {
        all: { pivot: [32, 57], at: (ms) => jelly(z * (0.06 * dent(ms, 0, 150) + 0.14 * knock(ms, stop, 3.4, 0.25))) },
        "1": { pivot: [32, 32], at: (ms) => ({ drawn: ms < 90 ? 1 : way(ms), seen: ms < 90 ? 1 - ramp(ms, 0, 90, eased.even) : ms < go + 40 ? 0 : 1, wide: 1 + 0.13 * z * knock(ms, stop + 60, 3.2, 0.26) }) },
        a: { pivot: [24, 35], at: (ms) => ({ ...parked(way(ms)), wide: tiny(ramp(ms, 50, 140, eased.over) * (1 - ramp(ms, stop + 20, stop + 140, eased.in))), seen: during(ms, 50, stop + 140) }) },
      };
    },
  },
};
