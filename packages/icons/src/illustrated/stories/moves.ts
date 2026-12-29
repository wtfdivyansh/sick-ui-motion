import { dent, eased, jelly, knock, ramp, spring, type Frame, type Score, type Track } from "../score";
import { type Spot } from "./media";
import { zest } from "./post";

/** A fist, until the thumb springs out of it and the whole hand goes the same way. */
const thumb = (way: 1 | -1): Score => ({
  ms: 1150,
  tracks: (how) => {
    const z = zest[how], out = 250;
    const long = (ms: number) => 1 - ramp(ms, 0, 150, eased.both) + spring(ms, out, 2.8, 0.36);
    const push = (ms: number) => 5 * dent(ms, 60, out + 60) - 13 * dent(ms, out - 10, out + 260) + 3 * knock(ms, out + 230, 3, 0.28);
    const hand: Track["bend"] = (x, y, ms) => [x, y < 25 ? 25 - (25 - y) * Math.max(0.02, long(ms)) : y];
    const whole = { pivot: [way > 0 ? 14 : 50, way > 0 ? 54 : 10] as Spot, at: (ms: number): Frame => ({ y: way * z * push(ms), turn: z * (6 * dent(ms, 60, out + 40) - 11 * dent(ms, out, out + 260) + 4 * knock(ms, out + 230, 3, 0.28)), ...jelly(z * (0.09 * dent(ms, 60, out + 30) - 0.07 * dent(ms, out, out + 180) + 0.08 * knock(ms, out + 200, 3.2, 0.28))) }) };
    const palm = { pivot: [32, 40] as Spot, at: (ms: number) => ({ wide: 1 + 0.03 * dent(ms, 40, out + 40) }), bend: hand };
    return { "0": whole, [way > 0 ? "0.0" : "0.0.0"]: palm };
  },
});

export const moves: Record<string, Score> = {
  // Two loose things pushed together, and one frame snaps round both
  group: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], meet = 330, snap = 480;
      const apart = (ms: number) => ramp(ms, 0, 170, eased.out) - ramp(ms, 170, meet, eased.in);
      const bump = (ms: number) => knock(ms, meet, 3.2, 0.27);
      const size = (ms: number) => (ms < 240 ? 1 + 0.3 * ramp(ms, 0, 150, eased.out) : 1.42 - 0.42 * ramp(ms, snap - 150, snap, eased.in) - 0.07 * z * knock(ms, snap, 3.2, 0.28));
      const seen = (ms: number) => (ms < 240 ? 1 - ramp(ms, 20, 140, eased.even) : ramp(ms, snap - 150, snap - 60, eased.even));
      const grip = (x: number, y: number) => ({ pivot: [32 + x, 32 + y] as Spot, at: (ms: number) => ({ x: x * (size(ms) - 1), y: y * (size(ms) - 1), wide: 1 + 0.3 * z * knock(ms, snap, 3.2, 0.28), seen: seen(ms) }) });
      const thing = (way: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ x: way * z * (12 * apart(ms) + 2.5 * bump(ms)), y: way * z * (10 * apart(ms) + 2 * bump(ms)), wide: 1 + z * (0.08 * apart(ms) - 0.13 * bump(ms)) }) });
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: size(ms), seen: seen(ms) }) },
        "1": grip(-21.5, -21.5),
        "2": grip(21.5, -21.5),
        "3": grip(21.5, 21.5),
        "4": grip(-21.5, 21.5),
        "5": thing(-1, [28, 28]),
        "6": thing(1, [37, 37]),
      };
    },
  },
  // The arrow drags the block all the way round with it
  rotate: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], go = 130, stop = 560;
      const turned = (ms: number, late: number) => 16 * z * dent(ms, 0, 2 * go) - 360 * ramp(ms, go + late, stop + late, eased.soft) - 19 * z * knock(ms, stop + late - 50, 2.6, 0.27);
      return {
        "0": { pivot: [32, 36], at: (ms) => ({ turn: turned(ms, 45), wide: 1 - 0.13 * z * dent(ms, go, stop + 60) + 0.09 * z * knock(ms, stop, 3, 0.28) }) },
        "1": { pivot: [32, 34], at: (ms) => ({ turn: turned(ms, 0), wide: 1 + 0.05 * z * dent(ms, go, stop) }) },
      };
    },
  },
  // Up, right, down, left: it goes where the arrow points
  move: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], long = 230;
      const pull = (ms: number, i: number) => dent(ms, 20 + 155 * i, 20 + 155 * i + long);
      const x = (ms: number) => 6 * z * (pull(ms, 1) - pull(ms, 3)), y = (ms: number) => 6 * z * (pull(ms, 2) - pull(ms, 0));
      const arrow = (i: number, dx: number, dy: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ x: x(ms) + 2 * z * dx * pull(ms, i), y: y(ms) + 2 * z * dy * pull(ms, i), wide: 1 + z * (dx ? 0.2 : 0.08) * pull(ms, i) + 0.05 * z * knock(ms, 730, 3, 0.28), tall: 1 + z * (dy ? 0.2 : 0.08) * pull(ms, i) + 0.05 * z * knock(ms, 730, 3, 0.28) }) });
      return { "0": arrow(0, 0, -1), "1": arrow(1, 1, 0), "2": arrow(2, 0, 1), "3": arrow(3, -1, 0), "4": { pivot: [32, 32], at: (ms) => ({ x: 1.35 * x(ms), y: 1.35 * y(ms), wide: 1 + 0.2 * z * knock(ms, 720, 3, 0.28) }) } };
    },
  },
  like: thumb(1),
  dislike: thumb(-1),
  // Sent off to the right, and brought straight back
  returns: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], gone = 230, home = 520;
      const x = (ms: number) => (ms < gone ? -4 * z * dent(ms, 0, 130) + 25 * ramp(ms, 50, gone, eased.in) : 26 * (1 - ramp(ms, gone + 20, home, eased.out)) - 5 * z * knock(ms, home - 70, 2.8, 0.27));
      const seen = (ms: number) => (ms < gone ? 1 - ramp(ms, gone - 90, gone, eased.even) : ramp(ms, gone + 20, gone + 100, eased.even));
      const box = { pivot: [32, 53] as Spot, at: (ms: number) => ({ x: x(ms), skew: z * (-7 * dent(ms, 60, gone + 40) + 9 * dent(ms, gone, home) - 5 * knock(ms, home - 60, 2.8, 0.27)), seen: seen(ms), tall: 1 - 0.07 * z * knock(ms, home - 40, 3.2, 0.28), wide: 1 }) };
      return {
        "0": box,
        "1": box,
        // out in front on the way back, pulling
        "2": { pivot: [53, 44], at: (ms) => ({ x: x(ms) - 9 * z * dent(ms, gone, home + 70), wide: 1 + z * (0.2 * dent(ms, gone + 40, home + 90) - 0.1 * knock(ms, home + 60, 3, 0.28)), tall: 1, seen: seen(ms) }) },
      };
    },
  },
  // Takes the bends, and always looks where it is going
  navigation: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], end = 760;
      const way = (ms: number) => ramp(ms, 30, end, eased.soft);
      const x = (ms: number) => 9 * z * Math.sin(2 * Math.PI * way(ms)) * (1 - 0.25 * way(ms));
      return { "0": { pivot: [32, 34], at: (ms) => ({ x: x(ms), y: 3 * z * dent(ms, 0, 160) - 6 * z * dent(ms, 90, end + 60), turn: 3.1 * (x(ms + 25) - x(ms - 25)) * 2.4 + 5 * z * knock(ms, end - 20, 2.6, 0.27), ...jelly(z * (0.09 * dent(ms, 0, 160) - 0.07 * dent(ms, 110, end) + 0.1 * knock(ms, end - 10, 3, 0.28))) }) } };
    },
  },
  // One in front, and the other two step out from behind
  team: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], hide = 170;
      const out = (ms: number, from: number) => (ms < from ? 1 - ramp(ms, 0, hide, eased.both) : spring(ms, from, 2.7, 0.33));
      const mate = (way: number, from: number) => ({ pivot: [32 + 13 * way, 47] as Spot, at: (ms: number) => { const k = out(ms, from); return { x: -13 * way * (1 - k), y: 5 * (1 - k) - 6 * z * dent(ms, from, from + 210), wide: 0.8 + 0.2 * k, turn: way * 7 * z * dent(ms, from, from + 230) }; } });
      return {
        "0": mate(-1, 230),
        "1": mate(1, 330),
        "2": { pivot: [32, 57], at: (ms) => jelly(z * (0.12 * dent(ms, 40, 250) + 0.05 * dent(ms, 250, 420) - 0.1 * knock(ms, 380, 3.1, 0.28))) },
      };
    },
  },
  // The name lights up, and the line whips round it
  mention: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], from = 170, end = 480;
      return {
        all: { pivot: [32, 34], at: (ms) => ({ wide: 1 + 0.11 * z * knock(ms, end - 20, 3, 0.27), turn: -9 * z * knock(ms, end - 20, 2.6, 0.27) }) },
        "0": { pivot: [31, 32], at: (ms) => ({ drawn: ms < 130 ? 1 - ramp(ms, 0, 130, eased.in) : ramp(ms, from, end, eased.soft), seen: ms < 125 || ms > from + 12 ? 1 : 0, turn: 130 * (1 - ramp(ms, from, end + 40, eased.out)) * (ms < 130 ? 0 : 1) }) },
        "1": { pivot: [31, 32], at: (ms) => ({ wide: 1 + z * (-0.25 * dent(ms, 0, 200) + 0.42 * dent(ms, 100, 330) - 0.12 * dent(ms, 300, 520)) }) },
      };
    },
  },
  // Four bars fly in from four sides and lock together
  hashtag: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how];
      const bar = (dx: number, dy: number, from: number, pivot: Spot) => ({
        pivot,
        at: (ms: number) => {
          const land = from + 170, off = ms < 180 ? ramp(ms, 0, 150, eased.in) : 1 - ramp(ms, from, land, eased.in), hit = z * knock(ms, land, 3.1, 0.27);
          return { x: dx * (19 * off - 5 * hit), y: dy * (19 * off - 5 * hit), wide: dx ? 1 - 0.1 * hit : 1 + 0.16 * hit, tall: dy ? 1 - 0.1 * hit : 1 + 0.16 * hit, seen: ms < 180 ? 1 - ramp(ms, 60, 150, eased.even) : ramp(ms, from, from + 80, eased.even) };
        },
      });
      return { "0": bar(0, -1, 180, [22, 32]), "1": bar(0, 1, 260, [42, 32]), "2": bar(-1, 0, 340, [32, 22]), "3": bar(1, 0, 420, [32, 42]) };
    },
  },
};
