import { box } from "../parts";
import { clamp, dent, eased, fall, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import type { Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];
const over = rider("M9 30V26Q9 17 18 17H54.5"), under = rider("M55 34V38Q55 47 46 47H9.5");

export const webFour: Record<string, Score> = {
  // One press and it is empty, one more and it fills up and is ticked
  checkbox: {
    ms: 1350,
    cast: (p) => [box(p.paper, 13, 13, 38, 38, 8.5)],
    tracks: (how) => {
      const z = zest[how], off = 110, on = 560;
      const press = (ms: number) => 1 - 0.14 * z * (dent(ms, 0, off + 110) + dent(ms, on - 110, on + 100)) + 0.13 * z * knock(ms, on + 80, 3, 0.3);
      const empty = (ms: number) => ramp(ms, off - 20, off + 130, eased.out) - ramp(ms, on - 10, on + 130, eased.both);
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: press(ms) }) },
        "1": { pivot: mid, at: (ms) => ({ wide: press(ms) * (1 + 0.18 * z * dent(ms, on + 180, on + 400)), drawn: ms < on ? 1 - ramp(ms, off - 40, off + 90, eased.soft) : ramp(ms, on + 40, on + 230, eased.soft), seen: ms < off + 85 || ms > on + 52 ? 1 : 0 }) },
        a: { pivot: mid, at: (ms) => ({ wide: tiny(empty(ms) * press(ms)), seen: empty(ms) > 0.03 ? 1 : 0 }) },
      };
    },
  },
  // Ducks out of the window, and comes up into it again: shoulders first, then the head
  usercircle: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], up = 300;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.1 * z * knock(ms, up + 180, 3, 0.28) }) },
        "1": { pivot: [32, 53.8], at: (ms) => { const t = 1 - ramp(ms, 0, 190, eased.in) + spring(ms, up, 3, 0.32); return { tall: tiny(t), wide: 0.7 + 0.3 * clamp(t), seen: t > 0.04 ? 1 : 0 }; } },
        "2": { pivot: [32, 32], at: (ms) => { const t = 1 - ramp(ms, 0, 170, eased.in) + spring(ms, up + 90, 2.8, 0.3); return { y: 21 * (1 - t), wide: tiny(clamp(0.35 + 0.65 * t)), tall: tiny(clamp(0.35 + 0.65 * t)) + 0.1 * z * dent(ms, up + 100, up + 260), seen: t > 0.12 ? 1 : 0 }; } },
      };
    },
  },
  // Written in one stroke, and struck through from the top
  dollar: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], from = 110, to = 520, hit = 660;
      const jolt = (ms: number) => ({ y: 5 * z * knock(ms, hit, 3, 0.27) });
      return {
        "0": { pivot: [32, 6], at: (ms) => ({ ...jolt(ms), tall: tiny(1 - ramp(ms, 0, 110, eased.in) + ramp(ms, to - 10, hit, eased.in)), wide: 1, seen: ms < 105 || ms > to ? 1 : 0 }) },
        "1": { pivot: mid, at: (ms) => ({ ...jolt(ms), drawn: ms < 100 ? 1 : ramp(ms, from, to, eased.soft), seen: ms < 100 ? 1 - ramp(ms, 10, 95, eased.even) : ms > from + 12 ? 1 : 0, wide: 1 + 0.11 * z * knock(ms, hit, 3, 0.27), tall: 1 - 0.08 * z * knock(ms, hit, 3, 0.27) }) },
      };
    },
  },
  // The arrow runs at the panel and pushes it shut
  closepanel: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], hit = 270, shut = 400, back = 700;
      const push = (ms: number) => ramp(ms, hit, shut, eased.out) - spring(ms, back, 2.8, 0.4);
      return {
        "0": { pivot: [32, 55], at: (ms) => ({ x: -2.5 * z * knock(ms, shut - 30, 3.2, 0.3) }) },
        "1": { pivot: [9, 31], at: (ms) => ({ x: -2.5 * z * knock(ms, shut - 30, 3.2, 0.3), wide: tiny(1 - 0.72 * push(ms)), tall: 1 }) },
        "2": { pivot: [42, 31.5], at: (ms) => ({ x: 5 * z * dent(ms, 0, 200) - 10 * ramp(ms, 110, hit, eased.in) * (1 - ramp(ms, back, back + 170, eased.soft)) - 11 * push(ms) * (ms < back + 170 ? 1 : 0.3), wide: 1 - 0.16 * z * dent(ms, hit - 20, shut + 40) }) },
      };
    },
  },
  // The arrow takes the edge along with it, and the panel is out
  openpanel: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 170, back = 760;
      const pull = (ms: number) => spring(ms, go, 2.7, 0.42) - ramp(ms, back, back + 190, eased.soft) - 0.18 * z * knock(ms, back + 170, 3, 0.32);
      return {
        "0": { pivot: [32, 55], at: (ms) => ({ x: 2 * z * knock(ms, go + 120, 3, 0.3) }) },
        "1": { pivot: [9, 31], at: (ms) => ({ x: 2 * z * knock(ms, go + 120, 3, 0.3), wide: tiny(1 + 1.55 * pull(ms) - 0.15 * dent(ms, 0, go)), tall: 1 }) },
        "2": { pivot: [34, 31.5], at: (ms) => ({ x: 14 * pull(ms) - 4 * z * dent(ms, 0, go + 40), wide: 1 + 0.12 * z * dent(ms, go, go + 200) }) },
      };
    },
  },
  // Tried the wrong way round, turned back, and in it goes
  puzzle: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], turn = 110, no = 400, right = 560, click = 860;
      const lift = (ms: number) => ramp(ms, 0, 170, eased.out) * fall(ms, 740, click);
      return {
        "0": {
          pivot: [31, 36],
          at: (ms) => ({
            y: -5 * lift(ms) + 5.5 * dent(ms, no - 50, no + 110),
            turn: -90 * (spring(ms, turn, 3, 0.42) - spring(ms, right, 3, 0.42)),
            wide: 1 + 0.07 * lift(ms) - 0.07 * dent(ms, no - 40, no + 90) - 0.17 * z * dent(ms, click - 20, click + 110) + 0.09 * z * knock(ms, click + 100, 3.2, 0.3),
          }),
        },
      };
    },
  },
  // Slides down into itself, and goes up again floor by floor
  building: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], down = 210;
      const rise = (n: number) => (ms: number) => 13 * n * ramp(ms, 0, down, eased.soft) - 13 * Array.from({ length: n }, (_, i) => spring(ms, down + 30 + 130 * i, 3, 0.36)).reduce((a, b) => a + b, 0);
      const floor = (n: number) => ({ pivot: [32, 58] as Spot, at: (ms: number) => ({ y: rise(n)(ms), wide: 1 + 0.05 * z * knock(ms, down + 30 + 130 * (n - 1), 3, 0.3), tall: 1 }) });
      return { "0": floor(3), "1": floor(2), "2": floor(1), "3": { pivot: [32, 58], at: (ms) => jelly(0.12 * z * dent(ms, down - 50, down + 110)) } };
    },
  },
  // Two hops back, and it is up against the end
  firstpage: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], one = 330, two = 520;
      const x = (ms: number) => 13 * ramp(ms, 0, 160, eased.soft) - 6 * ramp(ms, 170, one, eased.even) - 11 * ramp(ms, one + 10, two, eased.even) + 4 * spring(ms, two, 2.8, 0.34);
      return {
        "0": { pivot: [26, 58], at: (ms) => ({ x: x(ms), y: -8 * z * hop(ms, 170, one) - 8 * z * hop(ms, one + 10, two), wide: 1 - 0.2 * z * dent(ms, two - 20, two + 130) + 0.08 * dent(ms, one - 40, one + 60), tall: 1 + 0.1 * z * dent(ms, two - 20, two + 130) - 0.13 * z * dent(ms, one - 40, one + 60) }) },
        "1": { pivot: [12, 57], at: (ms) => ({ turn: -11 * z * knock(ms, two, 2.7, 0.25) }) },
      };
    },
  },
  // Across the top, back along the bottom, and it starts again
  repeat: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const way = (from: number) => (ms: number) => (ms < from ? 1 : ramp(ms, from, from + 330, eased.soft));
      const seen = (ms: number, from: number) => (ms < from ? 1 - ramp(ms, from - 90, from - 5, eased.even) : ms > from + 14 ? 1 : 0);
      const pair = (ride: typeof over, from: number, dir: number, pivot: Spot) => [
        { pivot, at: (ms: number) => ({ drawn: way(from)(ms), seen: seen(ms, from) }) },
        { pivot, at: (ms: number) => { const spot = ride(way(from)(ms)); return { ...spot, x: spot.x + dir * 5 * z * knock(ms, from + 300, 3, 0.28), wide: 1 + 0.16 * z * knock(ms, from + 300, 3, 0.28), seen: seen(ms, from) }; } },
      ];
      const [a, b] = pair(over, 110, 1, [54, 17]), [c, d] = pair(under, 430, -1, [10, 47]);
      return { "0": a, "1": b, "2": c, "3": d };
    },
  },
  // The cloud wrings itself out, and out it drops
  clouddownload: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], out = 380;
      return {
        "0": { pivot: [32, 26], at: (ms) => ({ wide: 1 + z * (0.1 * dent(ms, 60, 240) - 0.2 * dent(ms, 220, out + 60) + 0.12 * knock(ms, out + 20, 3, 0.28)), tall: 1 + z * (0.04 * dent(ms, 60, 240) + 0.14 * dent(ms, 220, out + 60) - 0.1 * knock(ms, out + 20, 3, 0.28)) }) },
        "1": {
          pivot: [32, 30],
          at: (ms) => ms < out - 20
            ? { y: -10 * ramp(ms, 0, 170, eased.in), tall: tiny(1 - 0.85 * ramp(ms, 20, 170, eased.in)), wide: 1 - 0.6 * ramp(ms, 20, 170, eased.in), seen: ms < 165 ? 1 : 0 }
            : { y: -14 * (1 - spring(ms, out - 20, 2.6, 0.3)), tall: tiny(0.2 + 0.8 * spring(ms, out - 20, 3, 0.4)), wide: 0.5 + 0.5 * clamp(spring(ms, out - 20, 3, 0.4)), seen: 1 },
        },
      };
    },
  },
};
