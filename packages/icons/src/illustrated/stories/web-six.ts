import { dent, eased, fall, jelly, knock, ramp, spring, type Score } from "../score";
import type { Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];

export const webSix: Record<string, Score> = {
  // The four marks draw back, and shoot in on the middle
  crosshair: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], shot = 330;
      const mark = (x: number, y: number) => ({ pivot: mid, at: (ms: number) => { const out = 5.5 * ramp(ms, 0, 220, eased.out) * fall(ms, 240, shot) - 6 * z * knock(ms, shot, 3.1, 0.28); return { x: x * out, y: y * out }; } });
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.12 * ramp(ms, 0, 220, eased.out) * fall(ms, 240, shot) - 0.17 * z * knock(ms, shot, 3.1, 0.28), turn: 90 * ramp(ms, 60, shot, eased.soft) }) },
        "1": mark(0, -1),
        "2": mark(1, 0),
        "3": mark(0, 1),
        "4": mark(-1, 0),
        "5": { pivot: mid, at: (ms) => ({ wide: tiny(1 - 0.4 * dent(ms, 0, shot) + 1.1 * z * knock(ms, shot, 3, 0.36)) }) },
      };
    },
  },
  // Slides out from the right-hand edge, and the text makes room for it
  rightpanel: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], open = 480;
      const wide = (ms: number) => 1 - ramp(ms, 0, 200, eased.both) + spring(ms, open, 2.8, 0.36);
      return {
        "1": { pivot: [12, 30], at: (ms) => ({ wide: 1 + 0.95 * (1 - wide(ms)), tall: 1 }) },
        "2": { pivot: [55.5, 31], at: (ms) => ({ wide: tiny(wide(ms)), tall: 1, seen: wide(ms) > 0.02 ? 1 : 0 }) },
        "0": { pivot: [32, 55], at: (ms) => ({ x: -2 * z * knock(ms, open + 60, 3, 0.3) }) },
      };
    },
  },
  // Shuts flat like a folding cup, and pops back up a ring at a time
  filterlines: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], shut = 260;
      const bar = (y: number, low: number, up: number) => ({ pivot: [32, y] as Spot, at: (ms: number) => ({ y: low * (ramp(ms, 30, shut, eased.in) - spring(ms, up, 3, 0.36)) + 3 * z * dent(ms, shut - 10, shut + 130) }) });
      return { "0": bar(16, 24, 430), "1": bar(32, 12, 400), "2": { pivot: [32, 48], at: (ms) => ({ y: 3 * z * dent(ms, shut - 10, shut + 130) - 3 * z * dent(ms, 390, 560) }) } };
    },
  },
  // Drops out of nowhere on to the page, which dips under it
  downloadfile: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], hit = 400;
      const dip = (ms: number) => 4.5 * z * knock(ms, hit, 3, 0.27);
      const page = { pivot: [32, 58] as Spot, at: (ms: number) => ({ y: dip(ms), ...jelly(0.09 * z * knock(ms, hit, 3, 0.27)) }) };
      return {
        "0": page,
        "1": page,
        "2": { pivot: [31.5, 53], at: (ms) => ms < 190 ? { y: 5 * dent(ms, 0, 120), wide: tiny(1 - ramp(ms, 40, 170, eased.in)), seen: ms < 165 ? 1 : 0 } : { y: -34 * fall(ms, 200, hit) + 1.5 * dip(ms), tall: 1 + 0.18 * dent(ms, 220, hit) - 0.26 * z * dent(ms, hit - 15, hit + 130), wide: 1 - 0.08 * dent(ms, 220, hit) + 0.2 * z * dent(ms, hit - 15, hit + 130), seen: ramp(ms, 200, 260, eased.even) } },
      };
    },
  },
  // All as short as each other, and every one goes a step further than the last
  sortascending: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const row = (i: number, short: number) => ({ pivot: [31, 12 + 13.5 * i] as Spot, at: (ms: number) => ({ wide: 1 - (1 - short) * (ramp(ms, 0, 180, eased.both) - spring(ms, 190 + 100 * i, 2.9, 0.36)), tall: 1 }) });
      return { "0": { pivot: [17, 58], at: (ms) => ({ tall: 1 - 0.16 * z * dent(ms, 0, 240) + 0.13 * z * dent(ms, 230, 720), wide: 1, y: -3 * z * dent(ms, 300, 720) }) }, "1": row(0, 1), "2": row(1, 0.56), "3": row(2, 0.4), "4": row(3, 0.32) };
    },
  },
  // Dropped in over the rim, and it rolls from side to side until it lies in the middle
  radioselected: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], land = 340;
      return {
        "0": { pivot: mid, at: (ms) => ({ y: 3.5 * z * knock(ms, land, 3, 0.28), wide: 1 + 0.05 * z * knock(ms, land, 3, 0.28) }) },
        "1": { pivot: mid, at: (ms) => {
          if (ms < 140) return { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 125 ? 1 : 0 };
          const roll = 8.5 * Math.exp(-(Math.max(0, ms - land)) / 260) * Math.cos((ms - land) / 74) * ramp(ms, 140, land, eased.even) + 14 * (1 - ramp(ms, 140, land, eased.even));
          return { x: roll, y: -36 * fall(ms, 140, land) + (ms > land ? 3.4 * (1 - (roll / 8.5) ** 2) * Math.exp(-(ms - land) / 260) : 3.4 * (1 - fall(ms, 140, land))), ...jelly(0.2 * z * dent(ms, land - 10, land + 110)), seen: ramp(ms, 140, 190, eased.even) };
        } },
      };
    },
  },
  // Pressed right down, and the arrow is written while it is held
  enterkey: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], hit = 130, up = 560;
      const down = (ms: number) => 7 * (ramp(ms, 20, hit, eased.in) - spring(ms, up, 3.1, 0.3));
      const gone = (ms: number) => 1 - ramp(ms, 30, hit, eased.even);
      return {
        "0": { pivot: [32, 58], at: (ms) => jelly(0.08 * z * dent(ms, hit - 20, hit + 130)) },
        "1": { pivot: [32, 49], at: (ms) => ({ y: down(ms) }) },
        "1.1": { at: (ms) => ({ drawn: ms < hit ? 1 : ramp(ms, 190, 420, eased.soft), seen: ms < hit ? gone(ms) : ms > 200 ? 1 : 0 }) },
        "1.2": { pivot: [20.5, 29], at: (ms) => ({ wide: ms < hit ? 1 : tiny(spring(ms, 400, 3.4, 0.34)), seen: ms < hit ? gone(ms) : ms > 405 ? 1 : 0 }) },
      };
    },
  },
  // Rolled up to the top, and dropped open
  scroll: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], drop = 380, end = 560;
      const open = (ms: number) => 1 - ramp(ms, 0, 280, eased.both) + 1 - fall(ms, drop, end) + 0.16 * z * knock(ms, end, 3, 0.27);
      return {
        "0": { pivot: [32, 12], at: (ms) => ({ tall: tiny(open(ms)), wide: 1 }) },
        "1": { pivot: [32, 14], at: (ms) => ({ tall: tiny(open(ms)), wide: 1, seen: open(ms) > 0.12 ? 1 : 0 }) },
        "2": { pivot: [32, 11], at: (ms) => ({ y: 1.6 * z * knock(ms, end, 3, 0.27), wide: 1 + 0.03 * dent(ms, 0, 280) }) },
        "3": { pivot: [32, 53], at: (ms) => ({ y: -36 * (1 - open(ms)), tall: 1 + 0.22 * dent(ms, 60, drop + 120), wide: 1 }) },
      };
    },
  },
  // The arrow goes, and pulls the whole button up after it
  arrowupcircle: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 160, down = 560;
      const at = (ms: number, late: number, high: number) => -high * z * (spring(ms, go + late, 3, 0.42) - ramp(ms, down + late, down + late + 150, eased.in)) + 4 * z * knock(ms, down + late + 140, 3.2, 0.28);
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ y: at(ms, 90, 8), tall: 1 - 0.1 * z * dent(ms, 0, go + 60) + 0.09 * z * dent(ms, go + 40, go + 260) - 0.12 * z * dent(ms, down + 210, down + 350), wide: 1 + 0.08 * z * dent(ms, 0, go + 60) + 0.08 * z * dent(ms, down + 210, down + 350) }) },
        "1": { pivot: [32, 48], at: (ms) => ({ y: 3 * z * dent(ms, 0, go + 60) + at(ms, 0, 14), tall: 1 - 0.16 * z * dent(ms, 0, go + 60) + 0.14 * z * dent(ms, go, go + 220), wide: 1 }) },
      };
    },
  },
  // Dragged in from the side, and dropped on the page
  imagefile: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], drop = 520;
      const page = { pivot: [32, 58] as Spot, at: (ms: number) => jelly(0.1 * z * knock(ms, drop, 3, 0.28)) };
      const off = (ms: number) => ramp(ms, 0, 200, eased.out) * (1 - ramp(ms, 250, drop - 60, eased.both));
      const high = (ms: number) => ramp(ms, 0, 200, eased.out) * fall(ms, drop - 100, drop);
      return { "0": page, "1": page, "2": { pivot: [31.5, 38.5], at: (ms) => ({ x: 17 * off(ms), y: 3 * off(ms) - 4 * high(ms), turn: 15 * z * off(ms) + 5 * z * knock(ms, drop, 3, 0.26), wide: 1 + 0.13 * high(ms) - 0.09 * z * dent(ms, drop - 10, drop + 120) }) } };
    },
  },
};
