import { dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { arrows } from "../arrows";
import { behind, ring } from "./props";
import { wave, type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];
/** Goes round the ring with its tail held back, then lets the tail catch up. */
const stretched = (by: (ms: number) => number) => (x: number, y: number, ms: number): Spot => {
  const dx = x - 32, dy = y - 32, far = Math.hypot(dx, dy);
  const turn = ((Math.atan2(dx, -dy) + 2 * Math.PI + 0.01) % (2 * Math.PI)) * by(ms);
  return [32 + far * Math.sin(turn), 32 - far * Math.cos(turn)];
};

export const webOne: Record<string, Score> = {
  // On to the next: out on the right, and the next one comes in from the left
  chevronright: {
    ms: 1050,
    tracks: (how) => {
      const z = zest[how], gone = 300;
      return {
        "0": {
          pivot: mid,
          at: (ms) => ms < gone
            ? { x: -5 * z * dent(ms, 0, 200) + 34 * ramp(ms, 90, gone, eased.in), wide: 1 + 0.3 * ramp(ms, 120, gone, eased.in) - 0.14 * z * dent(ms, 0, 200), tall: 1 - 0.12 * ramp(ms, 120, gone, eased.in), seen: 1 - ramp(ms, 200, gone - 10, eased.even) }
            : { x: -34 * (1 - spring(ms, gone, 2.6, 0.38)), wide: 1 + 0.3 * fall(ms, gone, 460) - 0.13 * z * knock(ms, 420, 3, 0.3), tall: 1 - 0.12 * fall(ms, gone, 460) + 0.08 * z * knock(ms, 420, 3, 0.3), seen: ramp(ms, gone + 10, gone + 100, eased.even) },
        },
      };
    },
  },
  // One goes ahead to have a look, and the other jumps after it
  chevronleft: {
    ms: 1150,
    cast: (p) => [behind(0, arrows.chevronleft.draw({ ...p, blue: p.sky })[0])],
    tracks: (how) => {
      const z = zest[how], leap = 330, back = 640;
      const main = (ms: number) => 9 * spring(ms, 60, 2.8, 0.4) - 20 * spring(ms, leap, 2.8, 0.42) + 11 * spring(ms, back, 2.6, 0.4);
      return {
        "0": { pivot: mid, at: (ms) => ({ x: main(ms), wide: 1 - 0.13 * z * knock(ms, leap + 60, 3, 0.3), tall: 1 + 0.07 * z * knock(ms, leap + 60, 3, 0.3) }) },
        a: { pivot: mid, at: (ms) => ({ x: ms < back ? -11 * spring(ms, 60, 2.8, 0.4) : main(ms), seen: ms > 60 && ms < back ? 1 : 0 }) },
      };
    },
  },
  // Folds down flat, on through, and flicks up again
  chevronup: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], up = 440;
      const fold = (ms: number) => 1 - 2 * spring(ms, 40, 2.7, 0.62) + 2 * spring(ms, up, 2.6, 0.55);
      return { "0": { pivot: mid, at: (ms) => { const f = fold(ms); return { tall: Math.abs(f) < 0.16 ? 0.16 * (Math.sign(f) || 1) : f, wide: 1 + 0.1 * z * (1 - Math.min(1, f * f)), y: -3 * z * knock(ms, up + 120, 2.8, 0.3) }; } } };
    },
  },
  // Crouches and jumps
  arrowup: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], off = 170, down = 560;
      return { "0": { pivot: [32, 58], at: (ms) => ({ y: -15 * z * hop(ms, off, down), ...jelly(z * (0.24 * dent(ms, 0, off + 60) - 0.17 * dent(ms, off, off + 230) + 0.24 * knock(ms, down, 3.2, 0.28))) }) } };
    },
  },
  // Lifted, dropped on its point, and it feels that right through
  arrowdown: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], hit = 340, again = 560;
      return {
        "0": {
          pivot: [32, 58],
          at: (ms) => ({ y: -17 * ramp(ms, 0, 190, eased.out) * fall(ms, 190, hit) - 6 * z * hop(ms, hit + 20, again), ...jelly(z * (-0.12 * dent(ms, 170, hit + 20) + 0.38 * dent(ms, hit - 20, hit + 170) + 0.17 * knock(ms, again, 3.2, 0.3))) }),
        },
      };
    },
  },
  // Ticked in one go, and it lands
  checkcircle: {
    ms: 1100,
    cast: (p) => [behind(0, ring(p.green, 32, 32, 25))],
    tracks: (how) => {
      const z = zest[how], from = 170, land = 370;
      const press = (ms: number) => 1 + z * (-0.13 * dent(ms, 0, land) + 0.17 * knock(ms, land, 2.9, 0.3));
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: press(ms) }) },
        "1": { pivot: mid, at: (ms) => ({ wide: press(ms) + 0.1 * z * knock(ms, land + 20, 2.9, 0.3), drawn: ms < 90 ? 1 : ramp(ms, from, land, eased.soft), seen: ms < 90 ? 1 - ramp(ms, 0, 80, eased.even) : ms > from + 15 ? 1 : 0 }) },
        a: wave(land - 20, 420, mid, 0.95, 1.32),
      };
    },
  },
  // The bar jumps, and comes down on its own dot
  alertcircle: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], hits = [350, 640];
      const thud = (ms: number) => dent(ms, hits[0] - 10, hits[0] + 170) + 0.6 * dent(ms, hits[1] - 10, hits[1] + 170);
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ y: 1.5 * z * thud(ms), ...jelly(0.09 * z * thud(ms) + 0.05 * z * knock(ms, hits[1] + 130, 3, 0.3)) }) },
        "1": { pivot: [32, 37], at: (ms) => ({ y: 4 * z * thud(ms) - 6 * z * hop(ms, 90, hits[0]) - 3.5 * z * hop(ms, hits[0], hits[1]), tall: 1 + z * (-0.22 * dent(ms, 0, 160) + 0.18 * dent(ms, 110, 300) - 0.22 * thud(ms)), wide: 1 + 0.12 * z * thud(ms) }) },
        "2": { pivot: [32, 48], at: (ms) => jelly(0.4 * z * thud(ms)) },
      };
    },
  },
  // Crossed out: one stroke, then the other, and it takes both
  errorcircle: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], cuts = [190, 390];
      const jolt = (ms: number) => ({ x: 3.4 * z * (dent(ms, cuts[0] + 50, cuts[0] + 230) - knock(ms, cuts[1] + 90, 3.2, 0.24)), y: 3 * z * (dent(ms, cuts[0] + 50, cuts[0] + 230) + knock(ms, cuts[1] + 90, 3.2, 0.24)) });
      const stroke = (from: number, way: number) => ({ pivot: mid, at: (ms: number) => ({ ...jolt(ms), drawn: ms < 100 ? 1 : ramp(ms, from, from + 120, eased.soft), seen: ms < 100 ? 1 - ramp(ms, 0, 90, eased.even) : ms > from + 12 ? 1 : 0, turn: 5 * way * z * knock(ms, cuts[1] + 100, 3, 0.28) }) });
      return {
        "0": { pivot: mid, at: (ms) => ({ ...jolt(ms), wide: 1 - 0.06 * z * (dent(ms, cuts[0] + 20, cuts[0] + 190) + dent(ms, cuts[1] + 20, cuts[1] + 190)) }) },
        "1": stroke(cuts[0], 1),
        "2": stroke(cuts[1], 1),
      };
    },
  },
  // Round and round, reaching ahead and pulling itself after
  loading: {
    ms: 1700,
    tracks: () => ({
      "1": {
        pivot: mid,
        at: (ms) => ({ turn: 720 * (0.8 * ramp(ms, 0, 1700, eased.soft) + 0.1 * (ramp(ms, 0, 850, eased.soft) + ramp(ms, 850, 1700, eased.soft))) }),
        bend: stretched((ms) => 1 + 0.75 * (dent(ms, 0, 820) + dent(ms, 760, 1640)) - 0.55 * dent(ms, 560, 1060)),
      },
    }),
  },
  // Twelve hours in one second
  clock: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], stop = 1050;
      const hours = (ms: number) => ramp(ms, 60, stop, eased.both);
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + z * (-0.05 * dent(ms, 0, 220) + 0.07 * knock(ms, stop - 60, 2.8, 0.3)) }) },
        "2": { pivot: mid, at: (ms) => ({ turn: 360 * hours(ms) + 5 * z * knock(ms, stop - 60, 2.6, 0.3) }) },
        "3": { pivot: mid, at: (ms) => ({ turn: 1080 * hours(ms) + 11 * z * knock(ms, stop - 60, 2.6, 0.3) }) },
        "4": { pivot: mid, at: (ms) => ({ wide: tiny(1 + 0.3 * z * knock(ms, stop - 40, 3, 0.35)) }) },
      };
    },
  },
};
