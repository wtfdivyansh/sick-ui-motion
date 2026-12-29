import { line, pearl } from "../parts";
import { clamp, dent, eased, fall, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const gone = (ms: number, from: number, to: number) => during(ms, from, to) * (1 - ramp(ms, from + (to - from) * 0.5, to, eased.even));

/** The arrow swings one way and the scribble under it is taken back, or put back. */
const takeBack = (way: 1 | -1): Score => ({
  ms: 1200,
  cast: (p) => [line(way < 0 ? "M5 57Q9 49 13 56T21 56T29 56T37 56" : "M27 56Q31 49 35 56T43 56T51 56T59 57", p.red.line, 3.4)],
  tracks: (how) => {
    const z = zest[how], go = 230, land = 470;
    const swing = (ms: number) => -0.8 * ramp(ms, 0, go, eased.out) + 1.8 * ramp(ms, go, land - 70, eased.in) - ramp(ms, land - 70, land + 40, eased.out) + 0.75 * knock(ms, land - 60, 2.7, 0.24);
    const pivot: Spot = [32 - way * 20, 52];
    return {
      "0": { pivot, at: (ms) => ({ turn: way * 17 * z * swing(ms), x: way * 5 * z * swing(ms), wide: 1 + 0.12 * z * Math.max(0, swing(ms)) }) },
      a: { at: (ms) => (way < 0 ? { drawn: 1 - ramp(ms, go, land, eased.soft), seen: ramp(ms, 20, 130, eased.even) * during(ms, 0, land - 10) } : { drawn: ramp(ms, go, land, eased.soft), seen: during(ms, go + 15, 1100) * (1 - ramp(ms, 920, 1090, eased.even)) }) },
    };
  },
});

const typed: [y: number, from: number, to: number, at: number, till: number][] = [[20.5, 17, 35, 120, 290], [28, 21, 46, 340, 550], [35.5, 17, 30, 600, 740]];

export const pages: Record<string, Score> = {
  // Somebody is typing on it: three lines, with the cursor running ahead
  laptop: {
    ms: 1350,
    cast: (p) => [
      ...[p.slate, p.red, p.slate].map((c, i) => line(`M${typed[i][1]} ${typed[i][0]}H${typed[i][2]}`, c.line, 3.2)),
      line("M17 18V23", p.slate.line, 2.4),
    ],
    tracks: (how) => {
      const z = zest[how], clear = 1010;
      const text = (i: number) => {
        const [y, , , at, till] = typed[i];
        return { pivot: [32, y] as Spot, at: (ms: number) => ({ drawn: ramp(ms, at, till, eased.even), y: -5 * ramp(ms, clear, clear + 130, eased.in), seen: ms < at + 15 ? 0 : 1 - ramp(ms, clear, clear + 130, eased.even) }) };
      };
      const caret = (ms: number) => {
        const i = Math.max(0, typed.findLastIndex(([, , , at]) => ms >= at - 25)), [y, from, to, at, till] = typed[i];
        return { x: from + (to - from) * clamp((ms - at) / (till - at)) + (ms > at ? 3 : 0) - 17, y: y - 20.5 };
      };
      const tap = (ms: number) => typed.reduce((n, [, , , , till]) => n + dent(ms, till - 40, till + 110), 0);
      return {
        all: { pivot: [32, 55], at: (ms) => jelly(z * 0.055 * tap(ms)) },
        "0.2": { at: (ms) => ({ seen: 1 - ramp(ms, 0, 90, eased.even) + ramp(ms, clear + 60, clear + 200, eased.even) }) },
        "2": { pivot: [32, 49], at: (ms) => ({ y: 0.9 * Math.abs(Math.sin(ms / 45)) * during(ms, 110, 740), wide: 1 + 0.25 * z * tap(ms), tall: 1 }) },
        a: text(0),
        b: text(1),
        c: text(2),
        d: { at: (ms) => ({ ...caret(ms), seen: ramp(ms, 40, 90, eased.even) * (ms > 800 && ms < 890 ? 0 : 1) * during(ms, 0, clear) }) },
      };
    },
  },
  // Shutter back, written, shutter home with a clunk
  save: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], open = 130, shut = 680;
      const slot = (ms: number) => ramp(ms, 20, open, eased.in) - ramp(ms, shut - 110, shut, eased.in);
      return {
        all: { pivot: [32, 57], at: (ms) => ({ x: z * (-2.5 * knock(ms, open, 4, 0.3) + 4 * knock(ms, shut, 3, 0.26)), ...jelly(z * (0.09 * knock(ms, open, 4, 0.3) + 0.15 * knock(ms, shut, 3.5, 0.25))) }) },
        "4": { at: (ms) => ({ x: -9.5 * slot(ms) - 1.5 * z * knock(ms, shut, 4, 0.3) }) },
        "6": { at: (ms) => ({ drawn: ms < 110 ? 1 : ramp(ms, 190, shut - 90, eased.even), seen: ms < 110 ? 1 - ramp(ms, 0, 110, eased.even) : ms < 205 ? 0 : 1 }) },
      };
    },
  },
  // Through the typewriter: a line, up a notch, a line, up a notch
  document: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], notches = [360, 580, 800];
      const down = (ms: number) => 15 * (ramp(ms, 0, 130) - notches.reduce((n, at) => n + spring(ms, at, 4, 0.42) / 3, 0));
      return {
        all: { pivot: [32, 58], at: (ms) => ({ y: z * down(ms), x: z * 2 * notches.reduce((n, at, i) => n + (i % 2 ? 1 : -1) * dent(ms, at, at + 130), 0), ...jelly(z * (0.12 * dent(ms, 40, 220) + notches.reduce((n, at) => n - 0.09 * dent(ms, at, at + 170), 0))) }) },
        "3": { at: (ms) => ({ drawn: ms < 110 ? 1 : ([10, 22, 17].reduce((n, long, i) => n + long * ramp(ms, 185 + 220 * i, 345 + 220 * i, eased.even), 0) / 49), seen: ms < 110 ? 1 - ramp(ms, 0, 110, eased.even) : ms < 200 ? 0 : 1 }) },
        "4": { pivot: [37, 21], at: (ms) => ({ wide: 1 + 0.24 * z * knock(ms, notches[2], 3, 0.24) }) },
      };
    },
  },
  // Press the plus, and a folder jumps out of it
  newfolder: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], press = 250;
      const out = (ms: number) => tiny(1 - ramp(ms, 0, 140, eased.in) + spring(ms, press, 2.9, 0.44));
      const folder = { pivot: [45, 44] as Spot, at: (ms: number) => ({ wide: out(ms), tall: out(ms) * (1 - 0.1 * z * knock(ms, press + 90, 3.4, 0.24)), turn: 9 * z * knock(ms, press, 2.4, 0.24) }) };
      return {
        "0": folder,
        "1": folder,
        "2": folder,
        "3": { pivot: [45, 44], at: (ms) => ({ wide: 1 + z * (0.12 * dent(ms, 0, 170) - 0.34 * dent(ms, 150, press + 70) + 0.24 * knock(ms, press + 50, 3.2, 0.26)), turn: 90 * ramp(ms, press - 20, press + 330, eased.over) - (ms > press + 330 ? 90 : 0) }) },
      };
    },
  },
  // Peeled off, and slapped back on
  paste: {
    ms: 1050,
    tracks: (how) => {
      const z = zest[how], slap = 340;
      const off = (ms: number) => ramp(ms, 0, 200, eased.out) - ramp(ms, 230, slap, eased.in);
      const board = { pivot: [29, 56] as Spot, at: (ms: number) => ({ ...jelly(z * (-0.04 * dent(ms, 60, slap) + 0.15 * knock(ms, slap, 3.6, 0.24))), turn: 4 * z * knock(ms, slap, 3, 0.26) }) };
      return {
        "0": board,
        "1": board,
        "2": board,
        "3": { pivot: [40, 40], at: (ms) => ({ x: 7 * z * off(ms), y: -13 * z * off(ms) + 2 * z * knock(ms, slap, 3.6, 0.24), turn: 13 * z * off(ms) + 4 * z * knock(ms, slap, 3, 0.26), wide: 1 + 0.17 * off(ms) + 0.2 * z * knock(ms, slap, 3.6, 0.24), tall: 1 + 0.17 * off(ms) - 0.2 * z * knock(ms, slap, 3.6, 0.24) }) },
      };
    },
  },
  undo: takeBack(-1),
  redo: takeBack(1),
  // All sorts go in, one kind comes out
  filter: {
    ms: 1300,
    cast: (p) => [behind(0, pearl(20, 6, 4, p.red)), behind(0, pearl(32, 6, 4, p.gold)), behind(0, pearl(43, 6, 4, p.green)), behind(0, pearl(32, 50, 4, p.gold))],
    tracks: (how) => {
      const z = zest[how], gulps = [250, 340, 430], out = 640;
      const goesIn = (i: number) => ({ at: (ms: number) => ({ y: -22 * fall(ms, gulps[i] - 210, gulps[i]) + 13 * ramp(ms, gulps[i], gulps[i] + 60, eased.even), seen: ramp(ms, gulps[i] - 210, gulps[i] - 150, eased.even) * during(ms, 0, gulps[i] + 60) }) });
      const full = (ms: number) => gulps.reduce((n, at) => n + dent(ms, at - 20, at + 130), 0);
      return {
        all: { pivot: [32, 10], at: (ms) => ({ turn: z * 5 * Math.sin((ms - 430) / 42) * dent(ms, 420, out + 20), wide: 1 + z * (0.08 * full(ms) - 0.12 * dent(ms, 500, out + 60) + 0.08 * knock(ms, out + 40, 3.4, 0.26)), tall: 1 - z * (0.07 * full(ms) - 0.13 * dent(ms, 520, out + 80) + 0.1 * knock(ms, out + 40, 3.4, 0.26)) }) },
        a: goesIn(0),
        b: goesIn(2),
        c: goesIn(1),
        d: { pivot: [32, 50], at: (ms) => ({ y: 26 * ramp(ms, out, out + 330, eased.in), wide: 0.8 + 0.25 * ramp(ms, out, out + 130), seen: during(ms, out - 20, out + 330) * (1 - ramp(ms, out + 230, out + 330, eased.even)) }) },
      };
    },
  },
  // One up, one down, and over again the other way
  sort: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how];
      const push = (ms: number) => -0.9 * ramp(ms, 0, 180) + 2 * ramp(ms, 180, 380) - 1.1 * spring(ms, 420, 2.5, 0.24);
      const arrow = (up: 1 | -1, x: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => ({ y: -up * 9 * z * push(ms), tall: 1 + 0.2 * z * (push(ms + 20) - push(ms - 20)) * 1.2, wide: 1 - 0.14 * z * Math.abs(push(ms + 20) - push(ms - 20)) }) });
      return { "0": arrow(1, 21), "1": arrow(-1, 43) };
    },
  },
  // Up, aimed, and in it goes
  pin: {
    ms: 1050,
    cast: (p) => [line("M23 58L15 55M41 58L49 55", p.red.line, 3)],
    tracks: (how) => {
      const z = zest[how], stab = 330;
      return {
        "0": { pivot: [32, 60], at: (ms) => ({ y: -15 * z * (ramp(ms, 0, 200, eased.out) - ramp(ms, 235, stab, eased.in)), turn: 9 * z * knock(ms, stab, 4, 0.17) - 8 * z * dent(ms, 0, 270), ...jelly(z * (0.08 * dent(ms, 0, 130) - 0.08 * dent(ms, 80, stab) + 0.24 * dent(ms, stab - 10, stab + 130))) }) },
        a: { pivot: [32, 60], at: (ms) => ({ wide: 0.7 + 0.5 * ramp(ms, stab, stab + 240, eased.out), seen: gone(ms, stab, stab + 260) }) },
      };
    },
  },
  // Snaps into a cross, and back into three
  menu: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const cross = (ms: number) => (ms < 700 ? spring(ms, 40, 2.7, 0.36) : 1 - spring(ms, 700, 2.7, 0.36));
      const bar = (y: number, side: number) => ({ pivot: [32, y] as Spot, at: (ms: number) => ({ y: -side * 16 * Math.min(1.12, cross(ms)), turn: -side * 45 * cross(ms), wide: 1 + 0.05 * z * dent(ms, 60, 300) }) });
      return {
        "0": bar(16, -1),
        "1": { pivot: [32, 32], at: (ms) => ({ wide: tiny(1 - 1.02 * Math.max(0, cross(ms))), tall: 1, seen: cross(ms) > 0.93 ? 0 : 1 }) },
        "2": bar(48, 1),
      };
    },
  },
};
