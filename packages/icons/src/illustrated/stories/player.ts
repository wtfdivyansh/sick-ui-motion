import { bust } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, rider, spring, type Frame, type Score, type Track } from "../score";
import type { Spot } from "./media";
import { tiny, zest } from "./post";

type Bend = NonNullable<Track["bend"]>;

/** Swallowed by the bar, and the next one is already coming up behind it. The other way round for Previous. */
const skip: Score = {
  ms: 1150,
  tracks: (how) => {
    const z = zest[how], gone = 290, come = 330;
    const gulp = (ms: number) => dent(ms, gone - 110, gone + 90);
    return {
      "0.0": {
        pivot: [45, 32],
        at: (ms) => {
          if (ms < come) { const t = ramp(ms, 110, gone, eased.in); return { x: -6 * z * dent(ms, 0, 210) + 3 * t, wide: tiny((1 + 0.12 * z * dent(ms, 60, 250)) * (1 - t)), tall: 1 - 0.55 * t, seen: ms < gone ? 1 : 0 }; }
          const size = tiny(spring(ms, come, 2.7, 0.6));
          return { x: -34 * (1 - spring(ms, come, 2.4, 0.5)), wide: size, tall: size, seen: ms < come + 20 ? 0 : 1 };
        },
      },
      "0.1": { pivot: [50.5, 32], at: (ms) => ({ x: 2 * z * dent(ms, gone - 60, gone + 120), wide: 1 + z * (0.42 * gulp(ms) - 0.18 * knock(ms, gone + 60, 3.2, 0.28)), tall: 1 - z * (0.16 * gulp(ms) - 0.1 * knock(ms, gone + 60, 3.2, 0.28)) }) },
    };
  },
};

const asked = rider("M23 25C23 14 42 14 42 25C42 32 32 31 32 38");

export const player: Record<string, Score> = {
  // The two bars are Play until you press it
  pause: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], press = 380;
      const play = (ms: number) => ramp(ms, 20, 210, eased.both) - ramp(ms, press, press + 130, eased.out);
      // The right bar becomes the whole triangle and the left one hides behind it. Bars are drawn 16 by 48, from their own corner
      const spread = (x: number) => (x < 7 ? x * 1.14 : x < 9 ? 8 + (x - 7) * 13 : 34 + (x - 9) * 1.29);
      const into = (left: number, wide: (x: number) => number): Bend => (x, y, ms) => {
        const at = 14 + wide(x), tall = 1 - (at - 14) / 48, k = play(ms);
        return [x + (at - left - x) * k, 24 + (y - 24) * (1 + (tall - 1) * k)];
      };
      const squash = (way: number) => (ms: number): Frame => ({ x: way * 4 * z * knock(ms, press + 50, 2.9, 0.27), wide: 1 + z * (0.05 * dent(ms, 20, 260) - 0.14 * dent(ms, press - 60, press + 110) + 0.08 * knock(ms, press + 90, 3, 0.28)), tall: 1 + z * (0.05 * dent(ms, 20, 260) - 0.1 * dent(ms, press - 60, press + 110) + 0.08 * knock(ms, press + 90, 3, 0.28)) });
      return { "0": { pivot: [32, 32], at: squash(-1), bend: into(11, (x) => 2 + 0.8 * x) }, "1": { pivot: [32, 32], at: squash(1), bend: into(37, spread) } };
    },
  },
  previous: skip,
  next: skip,
  // Has something to tell you
  info: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], say = 60, done = 720;
      const tail = (ms: number) => spring(ms, say, 2.8, 0.42) - ramp(ms, done, done + 150, eased.both);
      const words = [170, 360, 550];
      const talk = (ms: number) => words.reduce((n, at) => n + dent(ms, at, at + 180), 0);
      const bubble: Bend = (x, y, ms) => {
        const dx = x - 32, dy = y - 32, far = Math.hypot(dx, dy), off = (Math.atan2(dy, dx) * 180) / Math.PI - 128;
        const out = 1 + 0.56 * tail(ms) * Math.exp(-((off / 15) ** 2));
        return far < 15 ? [x, y] : [32 + dx * out, 32 + dy * out];
      };
      const disc = { pivot: [32, 55] as Spot, at: (ms: number) => jelly(z * (0.09 * dent(ms, 0, 150) - 0.035 * talk(ms) + 0.1 * knock(ms, done + 110, 3.2, 0.28))) };
      return {
        "0": { ...disc, bend: bubble },
        "1": { ...disc, bend: bubble },
        "2": disc,
        "3": { pivot: [32, 20], at: (ms) => ({ y: -5 * z * words.reduce((n, at) => n + hop(ms, at, at + 170), 0) }) },
        "4": { pivot: [32, 47], at: (ms) => ({ tall: 1 - z * (0.1 * talk(ms) - 0.1 * knock(ms, done, 3.2, 0.28)), wide: 1 + 0.06 * z * talk(ms) }) },
      };
    },
  },
  // The dot writes the question, and drops underneath it
  help: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], from = 170, end = 520, land = 640;
      const way = (ms: number) => ramp(ms, from, end, eased.soft);
      const drop = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(z * (0.04 * dent(ms, 0, 160) + 0.13 * knock(ms, land, 3.4, 0.26))) };
      return {
        "0": drop,
        "1": drop,
        "2": drop,
        "3": { pivot: [32, 38], at: (ms) => ({ drawn: ms < 110 ? 1 : way(ms), seen: ms < 110 ? 1 - ramp(ms, 0, 100, eased.even) : ms < from + 15 ? 0 : 1, tall: 1 - 0.13 * z * knock(ms, land, 3.2, 0.26), wide: 1 + 0.08 * z * knock(ms, land, 3.2, 0.26) }) },
        "4": {
          pivot: [32, 49],
          at: (ms) => {
            const path = asked(way(ms)), up = ramp(ms, 0, from, eased.both);
            if (ms < from) return { x: -9 * up, y: -21 * up - 5 * dent(ms, 0, from) };
            if (ms < end) return { x: path.x, y: path.y - 8, wide: 1.08 };
            return { y: -8 * (1 - ramp(ms, end, land, eased.in)) - 5 * z * hop(ms, land, land + 190), wide: 1 + 0.4 * z * dent(ms, land - 20, land + 90), tall: 1 - 0.3 * z * dent(ms, land - 20, land + 90) };
          },
        },
      };
    },
  },
  // And more, and more: they keep coming
  more: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], steps = [40, 230, 420];
      const moved = (ms: number) => steps.reduce((n, at) => n + ramp(ms, at, at + 190, eased.both), 0) + 0.2 * z * knock(ms, 590, 3, 0.27);
      const speed = (ms: number) => Math.min(1, Math.abs(moved(ms + 12) - moved(ms - 12)) * 5);
      const bead = (i: number) => ({
        pivot: [13 + 19 * i, 32] as Spot,
        // off the end on the right, and on again at the left
        at: (ms: number) => { const on = (i + moved(ms) + 6) % 3, place = on > 2.5 ? on - 3 : on, size = tiny(on <= 2 ? 1 : Math.abs(on - 2.5) * 2); return { x: 19 * (place - i), wide: size * (1 + 0.13 * z * speed(ms)), tall: size * (1 - 0.14 * z * speed(ms)) }; },
      });
      return { "0": bead(0), "1": bead(1), "2": bead(2) };
    },
  },
  // Set, set, set, and all back again
  adjust: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const knob = (i: number, by: number) => {
        const on = (ms: number) => spring(ms, 20 + 130 * i, 2.9, 0.5) - spring(ms, 610, 2.6, 0.38);
        const speed = (ms: number) => Math.min(0.3, Math.abs(on(ms + 12) - on(ms - 12)));
        return { pivot: [i === 1 ? 43 : 20, 14 + 18 * i] as Spot, at: (ms: number) => ({ x: by * on(ms), wide: 1 + 1.5 * z * speed(ms), tall: 1 - z * speed(ms) + 0.14 * z * dent(ms, 600, 700) }) };
      };
      return { "2": knob(0, 25), "5": knob(1, -24), "8": knob(2, 19) };
    },
  },
  // Pulled down into the box like a slingshot, and let go
  external: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], go = 230, S = Math.SQRT1_2;
      const long = (ms: number) => 1 - 0.95 * ramp(ms, 0, 180, eased.both) + 0.95 * spring(ms, go, 2.6, 0.27);
      const kick = (ms: number) => knock(ms, go + 10, 3, 0.27);
      return {
        "0": { pivot: [28, 57], at: (ms) => ({ x: -4 * z * kick(ms), y: 4 * z * kick(ms), ...jelly(z * (0.12 * dent(ms, 60, go + 40) + 0.04 * kick(ms))) }) },
        "1": {
          at: (ms) => ({ x: -2 * z * dent(ms, 60, go + 20), y: 2 * z * dent(ms, 60, go + 20) }),
          // only the shaft gets shorter and longer, and the head rides on the end of it
          bend: (x, y, ms) => { const along = Math.min(20, Math.max(0, (x - 24) * S - (y - 39) * S)), by = along * (1 - long(ms)) * S; return [x - by, y + by]; },
        },
      };
    },
  },
  // Swings right round and lands back with whoever wrote
  reply: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 190, land = 420;
      const envelope = { pivot: [32, 55] as Spot, at: (ms: number) => ({ x: -4.5 * z * knock(ms, land - 20, 2.9, 0.27), ...jelly(z * (0.05 * dent(ms, 40, 220) + 0.12 * knock(ms, land - 10, 3.3, 0.27))) }) };
      return {
        "0": envelope,
        "1": envelope,
        "2": {
          pivot: [44, 34],
          at: (ms) => (ms < go
            ? { turn: 75 * ramp(ms, 0, 160, eased.in), wide: tiny(1 - ramp(ms, 40, 160, eased.in)), seen: ms < 160 ? 1 : 0 }
            : { turn: 125 * (1 - spring(ms, go, 2.3, 0.4)), wide: tiny(spring(ms, go, 2.6, 0.58)) * (1 + 0.14 * z * dent(ms, go + 60, land + 60)), tall: tiny(spring(ms, go, 2.6, 0.58)) }),
        },
      };
    },
  },
  // Scrolling through everybody you know
  contacts: {
    ms: 1250,
    cast: (p) => [p.gold, p.green].map((c) => bust(c, 32.8, 31.6, 0.68)),
    tracks: (how) => {
      const z = zest[how], stop = 640;
      const rolled = (ms: number) => 3 * ramp(ms, 40, stop, eased.soft) + 0.24 * z * knock(ms, stop - 40, 2.8, 0.27);
      const person = (i: number) => ({
        pivot: [32.8, 33] as Spot,
        at: (ms: number): Frame => {
          // the first one is also the last
          const on = (i === 0 && rolled(ms) > 1.5 ? 3 : i) - rolled(ms), away = Math.min(1, Math.abs(on));
          return { y: 19 * on, wide: tiny(1 - 0.7 * away ** 1.5), seen: 1 - ramp(away, 0.55, 0.95, eased.even) };
        },
      });
      return {
        all: { pivot: [32, 58], at: (ms) => jelly(z * (0.05 * dent(ms, 0, 190) - 0.03 * dent(ms, 150, stop) + 0.08 * knock(ms, stop - 20, 3.2, 0.27))) },
        "6": person(0),
        a: person(1),
        b: person(2),
      };
    },
  },
};
