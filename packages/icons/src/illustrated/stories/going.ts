import { box, cloud, form, group, line, pearl } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { zest } from "./post";
import { behind, puff } from "./props";

const gone = (ms: number, from: number, to: number) => during(ms, from, to) * (1 - ramp(ms, from + (to - from) * 0.5, to, eased.even));

export const going: Record<string, Score> = {
  // The clasp lets go, the notes jump up, and it snaps shut on them
  wallet: {
    ms: 1200,
    cast: (p) => [behind(0, box(p.mint, 17, 15, 30, 18))],
    tracks: (how) => {
      const z = zest[how], shut = 790;
      const out = (ms: number, late: number) => (ms < 640 ? spring(ms, 130 + late, 2.8, 0.34) : 1 - ramp(ms, 640, shut, eased.in));
      const clasp = { at: (ms: number) => ({ x: 5 * (ramp(ms, 30, 130, eased.out) - ramp(ms, shut - 60, shut + 10, eased.in)) - 2.5 * z * knock(ms, shut + 10, 4, 0.26) }) };
      return {
        all: { pivot: [32, 55], at: (ms) => jelly(z * (0.12 * dent(ms, 0, 170) - 0.07 * dent(ms, 120, 300) + 0.19 * knock(ms, shut, 3.6, 0.22))) },
        "0": { at: (ms) => ({ y: -9 * z * out(ms, 0) }) },
        "2": clasp,
        "3": clasp,
        a: { at: (ms) => ({ y: -18 * z * out(ms, 50) }) },
      };
    },
  },
  // Lifted, tapped, and paid
  card: {
    ms: 1100,
    cast: (p) => [line("M26 7Q32 3 38 7", p.green.line, 3.4), line("M20 1Q32 -7 44 1", p.green.line, 3.4)],
    tracks: (how) => {
      const z = zest[how], tap = 330;
      const beep = (from: number) => ({ pivot: [32, 12] as Spot, at: (ms: number) => ({ y: 5 - 7 * ramp(ms, from, from + 360, eased.out), wide: 0.75 + 0.3 * ramp(ms, from, from + 360, eased.out), seen: gone(ms, from, from + 420) }) });
      return {
        all: { pivot: [32, 51], at: (ms) => ({ y: -10 * z * (ramp(ms, 0, 190, eased.out) - ramp(ms, 210, tap, eased.in)), turn: -7 * z * dent(ms, 0, tap), ...jelly(z * (-0.05 * dent(ms, 120, tap) + 0.22 * knock(ms, tap, 3.5, 0.22))) }) },
        "3": { pivot: [43.5, 39], at: (ms) => ({ wide: 1 + 0.42 * z * knock(ms, tap, 3, 0.24) }) },
        a: beep(tap + 20),
        b: beep(tap + 110),
      };
    },
  },
  // The awning drops with a flap and the door swings open
  shop: {
    ms: 1300,
    cast: (p) => [behind(2, box(p.gold, 36, 32, 11, 24, 3))],
    tracks: (how) => {
      const z = zest[how], drop = 190, shut = 960;
      const door = (ms: number) => (ms < 780 ? spring(ms, 330, 2.6, 0.42) : 1 - ramp(ms, 780, shut, eased.in));
      return {
        all: { pivot: [32, 56], at: (ms) => jelly(z * (0.08 * dent(ms, 0, 190) + 0.12 * knock(ms, drop + 80, 3.6, 0.24) + 0.05 * knock(ms, shut, 4, 0.26))) },
        "2": { pivot: [36, 44], at: (ms) => ({ wide: 1 - 0.72 * door(ms) - 0.1 * knock(ms, shut, 4, 0.3), tall: 1, skew: 7 * door(ms) }) },
        "3": { pivot: [32, 9], at: (ms) => ({ wide: 1, tall: 1 - 0.46 * (ramp(ms, 0, 160, eased.in) - spring(ms, drop, 3.1, 0.22)) }) },
        a: { at: (ms) => ({ seen: during(ms, 325, shut) }) },
      };
    },
  },
  // Dropped at the door: it lands on a corner and rocks flat
  parcel: {
    ms: 1200,
    cast: (p) => [behind(0, puff(p.paper, 12, 52, 5)), behind(0, puff(p.paper, 53, 52, 4.4))],
    tracks: (how) => {
      const z = zest[how], land = 400, flat = 540;
      const rock = (ms: number) => 15 * z * (ramp(ms, 130, 330, eased.soft) - ramp(ms, land, flat, eased.in)) + 6 * z * hop(ms, flat, flat + 170) + 2 * z * hop(ms, flat + 170, flat + 270);
      const dust = (from: number, side: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ x: side * 11 * ramp(ms, from, from + 340, eased.out), y: -3 * ramp(ms, from, from + 340, eased.out), wide: 0.4 + 0.9 * ramp(ms, from, from + 340, eased.out), seen: gone(ms, from, from + 340) }) });
      return {
        all: { pivot: [55, 56], at: (ms) => ({ turn: rock(ms), y: -19 * z * hop(ms, 110, land), ...jelly(z * (0.14 * dent(ms, 0, 170) + 0.1 * dent(ms, land - 10, land + 110) + 0.14 * knock(ms, flat, 3.8, 0.26))) }) },
        a: dust(flat - 10, -1, [12, 52]),
        b: dust(land, 1, [53, 52]),
      };
    },
  },
  // Off down the road, round the block, and the nose dips as it brakes
  delivery: {
    ms: 1350,
    cast: (p) => [behind(0, line("M-3 27H5", p.slate.shade, 3)), behind(0, line("M-6 36H5", p.slate.shade, 3))],
    tracks: (how) => {
      const z = zest[how], go = 160, away = 430, back = 470, stop = 860;
      const along = (ms: number) => (ms < away + 20 ? -4 * dent(ms, 0, go + 90) + 44 * ramp(ms, go, away, eased.in) : -46 * (1 - ramp(ms, back, stop, eased.out)));
      const wheel = (x: number) => ({ pivot: [x, 48] as Spot, at: (ms: number) => ({ turn: ms < away + 20 ? 540 * ramp(ms, go, away, eased.in) : 540 + 540 * ramp(ms, back, stop, eased.out) }) });
      const wind = (late: number) => ({ at: (ms: number) => ({ x: -7 * ramp(ms, back + late, back + late + 260), seen: dent(ms, back + late, back + late + 280) }) });
      return {
        all: { at: (ms) => ({ x: along(ms), seen: ms < away + 20 ? 1 - ramp(ms, away - 70, away, eased.even) : ramp(ms, back, back + 70, eased.even) }) },
        "0": { pivot: [32, 50], at: (ms) => ({ turn: z * (-5 * dent(ms, go - 40, away) + 5.5 * dent(ms, stop - 220, stop + 90) - 3 * knock(ms, stop + 60, 3, 0.26)), ...jelly(z * (0.09 * dent(ms, 0, go + 60) + 0.1 * knock(ms, stop - 60, 3.4, 0.26))) }) },
        "1": wheel(17),
        "2": wheel(48),
        a: wind(0),
        b: wind(50),
      };
    },
  },
  // Banks one way, banks the other, while the clouds rush by
  travel: {
    ms: 1300,
    cast: (p) => [behind(0, group("translate(1 20) scale(.36)", cloud(p.sky))), behind(0, group("translate(42 20) scale(.36)", cloud(p.sky)))],
    tracks: (how) => {
      const z = zest[how];
      const sway = (ms: number) => dent(ms, 90, 520) - dent(ms, 400, 900);
      const cloud = (from: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ y: -34 + 70 * ramp(ms, from, from + 420, eased.even), seen: during(ms, from, from + 420) * ramp(ms, from, from + 90, eased.even) * (1 - ramp(ms, from + 300, from + 420, eased.even)) }) });
      return {
        "0": { pivot: [32, 36], at: (ms) => ({ x: -8 * z * sway(ms), y: 4 * dent(ms, 0, 200) - 6 * z * dent(ms, 120, 900), turn: -19 * z * sway(ms) + 3 * z * knock(ms, 880, 3, 0.26), wide: 1 - 0.24 * Math.abs(sway(ms)), tall: 1 - 0.1 * dent(ms, 0, 200) + 0.06 * dent(ms, 140, 500) }) },
        a: cloud(420),
        b: cloud(130),
      };
    },
  },
  // Over a bump: front wheel, back wheel, and the springs take it
  car: {
    ms: 1200,
    cast: (p) => [behind(0, form(p.gold, "M-7 53Q0 43 7 53Z")), behind(0, line("M-6 30H1M-9 39H0", p.slate.shade, 3))],
    tracks: (how) => {
      const z = zest[how], from = 40, long = 520;
      const met = (x: number) => from + ((72 - x) / 86) * long;
      const front = (ms: number) => 6 * dent(ms, met(46) - 75, met(46) + 95), rear = (ms: number) => 6 * dent(ms, met(18) - 75, met(18) + 95);
      const roll = (ms: number) => 720 * ramp(ms, 0, 760, eased.out);
      const settle = (ms: number) => knock(ms, met(18) + 70, 3.2, 0.24);
      return {
        "0": { pivot: [32, 46], at: (ms) => ({ y: -0.75 * z * (front(ms) + rear(ms)) + 3.2 * z * settle(ms), turn: z * 1.7 * (rear(ms) - front(ms)) + 2.5 * z * settle(ms), ...jelly(z * 0.1 * settle(ms)) }) },
        "1": { pivot: [18, 46], at: (ms) => ({ y: -rear(ms), turn: roll(ms) }) },
        "2": { pivot: [46, 46], at: (ms) => ({ y: -front(ms), turn: roll(ms) }) },
        a: { at: (ms) => ({ x: 72 - 86 * ramp(ms, from, from + long, eased.even), seen: during(ms, from, from + long) * ramp(ms, from, from + 60, eased.even) * (1 - ramp(ms, from + long - 60, from + long, eased.even)) }) },
        b: { at: (ms) => ({ x: 4 - 7 * ramp(ms, 60, 480, eased.even), seen: dent(ms, 60, 520) }) },
      };
    },
  },
  // Pushed in, turned over, click, and turned back
  key: {
    ms: 1150,
    cast: (p) => [line("M20 53L14 51M44 53L50 51M23 61L18 65M41 61L46 65", p.gold.line, 3)],
    tracks: (how) => {
      const z = zest[how], click = 400;
      const over = (ms: number) => ramp(ms, 150, click, eased.soft) + ramp(ms, 620, 850, eased.soft);
      return {
        "0": { pivot: [32, 58], at: (ms) => { const face = Math.cos(Math.PI * over(ms)); return { y: 4 * (ramp(ms, 40, 140, eased.in) - spring(ms, 850, 2.8, 0.34)) - 5 * dent(ms, 0, 100), wide: Math.sign(face) * Math.max(0.12, Math.abs(face)) * (1 + 0.14 * z * knock(ms, click, 3.8, 0.24)), tall: 1 - z * (0.13 * dent(ms, 60, 220) + 0.12 * knock(ms, click, 3.8, 0.24) + 0.08 * knock(ms, 850, 3.6, 0.26)) }; } },
        a: { pivot: [32, 56], at: (ms) => ({ wide: 0.75 + 0.35 * ramp(ms, click - 10, click + 260, eased.out), seen: gone(ms, click - 10, click + 280) }) },
      };
    },
  },
  // Something flies at it, and bounces straight off
  safety: {
    ms: 1100,
    cast: (p) => [pearl(7, 30, 5, p.red), line("M7 19L2 14M4 30H-3M7 41L2 46", p.gold.line, 3)],
    tracks: (how) => {
      const z = zest[how], hit = 240;
      const off = (ms: number) => ramp(ms, hit, hit + 420, eased.out);
      return {
        "0": { pivot: [32, 54], at: (ms) => ({ x: 6 * z * knock(ms, hit, 2.8, 0.24), turn: 9 * z * knock(ms, hit, 2.8, 0.24), wide: 1 - 0.13 * z * knock(ms, hit, 3.8, 0.24), tall: 1 + 0.07 * z * knock(ms, hit, 3.8, 0.24) }) },
        "1": { pivot: [32, 33], at: (ms) => ({ x: 8 * z * knock(ms, hit, 2.8, 0.24), turn: 9 * z * knock(ms, hit, 2.8, 0.24), wide: 1 + 0.42 * z * knock(ms, hit + 20, 2.9, 0.26) }) },
        a: { pivot: [7, 30], at: (ms) => (ms < hit ? { x: -26 * (1 - ramp(ms, 40, hit, eased.even)), y: -9 * (1 - ramp(ms, 40, hit, eased.even)), wide: 1, seen: ramp(ms, 40, 90, eased.even) } : { x: -24 * off(ms), y: -30 * hop(ms, hit, hit + 560) * 0.7 + 14 * ramp(ms, hit, hit + 420, eased.in), wide: 1 - 0.3 * dent(ms, hit - 30, hit + 60), tall: 1 + 0.2 * dent(ms, hit - 30, hit + 60), seen: gone(ms, hit, hit + 420) }) },
        b: { at: (ms) => ({ x: 3 - 5 * ramp(ms, hit, hit + 220, eased.out), seen: gone(ms, hit, hit + 240) }) },
      };
    },
  },
  // The dot hops, and every landing sends the signal up a bar
  wifi: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], first = 270;
      const arc = (late: number) => ({ pivot: [32, 50] as Spot, at: (ms: number) => { const on = spring(ms, first + late, 3, 0.3); return { wide: 1 - 0.4 * (ramp(ms, 0, 130, eased.in) - on), seen: Math.max(1 - ramp(ms, 20, 130, eased.even), ramp(ms, first + late, first + late + 50, eased.even)) }; } });
      return {
        "0": { pivot: [32, 55], at: (ms) => ({ y: -12 * z * hop(ms, 70, first), ...jelly(z * (0.22 * dent(ms, 0, 110) - 0.1 * dent(ms, 70, 200) + 0.32 * knock(ms, first, 3.4, 0.24))) }) },
        "1": arc(20),
        "2": arc(130),
      };
    },
  },
};
