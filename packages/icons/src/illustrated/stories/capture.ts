import { form, group, oval, rect } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const capture: Record<string, Score> = {
  // Too long for the page, and what is left over goes round to the next line
  wrap: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], edge = 420;
      return {
        "0": { pivot: [7, 13], at: (ms) => ({ wide: 1 + 0.3 * ramp(ms, 60, edge, eased.both) - 0.3 * spring(ms, edge, 2.8, 0.4), tall: 1 - 0.14 * z * dent(ms, 120, edge + 60) }) },
        "2": { pivot: [7, 47], at: (ms) => (ms < 760 ? { seen: 1 - ramp(ms, 20, 130, eased.even), wide: 1 } : { wide: tiny(spring(ms, 780, 2.6, 0.34)), tall: 1, seen: ramp(ms, 770, 800, eased.even) }) },
        "3.0": { at: (ms) => (ms < edge ? { seen: 1 - ramp(ms, 20, 130, eased.even) } : { seen: ramp(ms, edge, edge + 20, eased.even), drawn: ramp(ms, edge + 10, 740, eased.soft) }) },
        "3.1": { pivot: [39, 48], at: (ms) => (ms < 690 ? { seen: 1 - ramp(ms, 20, 130, eased.even), wide: 1 } : { wide: tiny(spring(ms, 690, 2.9, 0.34)) }) },
      };
    },
  },
  // Solid, then clear as glass
  opacity: {
    ms: 1700,
    cast: (p) => [group("translate(0)", oval(32, 32, 24, 24, p.blue.base, p.blue.line))],
    tracks: () => ({
      a: { pivot: [32, 32], at: (ms) => ({ seen: ramp(ms, 0, 340, eased.soft) * (1 - ramp(ms, 520, 1020, eased.soft)) }) },
      "2": { pivot: [32, 32], at: (ms) => ({ seen: 1 - ramp(ms, 380, 460, eased.even) + ramp(ms, 1180, 1420, eased.soft) }) },
    }),
  },
  // Rolled down the wall and back up, and the colour stays behind it
  paintroller: {
    ms: 1550,
    cast: (p) => [behind(0, rect(9, 2, 37, 34, 3, p.violet.base))],
    tracks: (how) => {
      const z = zest[how];
      const y = (ms: number) => -7 * ramp(ms, 0, 200, eased.both) + 23 * ramp(ms, 220, 640, eased.both) - 16 * ramp(ms, 700, 1080, eased.both);
      const roll = (ms: number) => ({ y: y(ms) + 1.6 * z * knock(ms, 1060, 3, 0.3) });
      return {
        "0": { at: roll },
        "1": { pivot: [30, 40], at: (ms) => ({ ...roll(ms), turn: 7 * z * (dent(ms, 220, 640) - dent(ms, 700, 1080)) }) },
        "2": { pivot: [27, 18], at: (ms) => ({ ...roll(ms), tall: 1 - 0.13 * z * (dent(ms, 220, 640) + dent(ms, 700, 1080)), wide: 1 }) },
        a: { pivot: [27, 2], at: (ms) => ({ tall: tiny(ramp(ms, 220, 640, eased.both)), wide: 1, seen: during(ms, 230, 1480) * (1 - ramp(ms, 1180, 1470, eased.soft)) }) },
      };
    },
  },
  // What is on it comes off it, and goes over to somebody else
  screenshare: {
    ms: 1450,
    cast: (p) => [group("translate(0)", rect(12, 12, 40, 29, 3.5, p.sky.base, p.sky.line, 2), form(p.green, "M32 15L46 29H38V39H26V29H18Z"))],
    tracks: (how) => {
      const z = zest[how], go = 260, next = 760;
      return {
        "1": { pivot: [32, 46], at: (ms) => jelly(z * (0.07 * dent(ms, 60, go + 40) - 0.06 * dent(ms, go, go + 260))) },
        "4": { pivot: [32, 38], at: (ms) => (ms < next ? { seen: ms < go ? 1 : 0, y: 2.5 * z * dent(ms, 60, go + 60) } : { wide: tiny(spring(ms, next, 2.6, 0.32)) }) },
        a: { pivot: [32, 26], at: (ms) => { const t = ramp(ms, go, go + 560, eased.in); return { x: 24 * t, y: -34 * t - 3 * z * hop(ms, go, go + 260), wide: 1 + 0.06 * z * dent(ms, go, go + 200) - 0.62 * t, turn: 12 * z * t, seen: during(ms, go, go + 560) * (1 - ramp(t, 0.62, 1, eased.even)) }; } },
      };
    },
  },
  // Has a look to either side of the line, and shuts its eye
  cameraoff: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], shut = 860;
      const look = (ms: number) => -4.5 * ramp(ms, 60, 220, eased.both) + 9 * ramp(ms, 380, 560, eased.both) - 4.5 * ramp(ms, 700, 830, eased.both);
      return {
        "0": { pivot: [32, 51], at: (ms) => ({ x: 0.35 * z * look(ms), ...jelly(0.09 * z * dent(ms, shut, shut + 240)) }) },
        "1": { pivot: [32, 51], at: (ms) => ({ x: 0.5 * look(ms), ...jelly(0.09 * z * dent(ms, shut, shut + 240)) }) },
        "2": { pivot: [32, 35], at: (ms) => ({ x: look(ms), tall: 1 - 0.92 * (ramp(ms, shut - 20, shut + 90, eased.both) - ramp(ms, shut + 230, shut + 360, eased.both)), wide: 1 }) },
        "3": { pivot: [32, 32], at: (ms) => ({ y: 1.6 * z * knock(ms, shut + 40, 3.2, 0.27), wide: 1 + 0.05 * z * dent(ms, shut - 110, shut + 60) }) },
      };
    },
  },
  // One bar goes, and the next, and the last one
  wifioff: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], back = 1220;
      const bar = (i: number) => { const lost = 160 + 210 * i; return { pivot: [32, 18 + 12 * i] as Spot, at: (ms: number) => ({ y: 3.5 * z * dent(ms, lost, lost + 240), seen: 1 - 0.8 * ramp(ms, lost + 40, lost + 190, eased.even) * (1 - ramp(ms, back, back + 150, eased.even)) }) }; };
      return {
        "0": bar(0), "1": bar(1), "2": bar(2),
        "3": { pivot: [32, 53], at: (ms) => ({ x: 2.2 * z * knock(ms, 760, 5, 0.2), wide: 1 - 0.2 * z * dent(ms, 740, 940) }) },
        "4": { pivot: [32, 32], at: (ms) => ({ turn: 2.4 * z * knock(ms, 760, 3, 0.27) }) },
      };
    },
  },
  // The light goes down it once, and the corners snap to it
  qrscan: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], read = 900;
      const corner = (x: number, y: number) => ({ at: (ms: number) => { const in_ = 4.2 * z * (dent(ms, read, read + 200) + 0.35 * dent(ms, read + 200, read + 360)) - 2.6 * z * dent(ms, 0, read); return { x: x * in_, y: y * in_ }; } });
      const lit = (i: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ tall: 1 + 0.13 * z * knock(ms, read + 14 * i, 3, 0.3), wide: 1 }) });
      return {
        "0": corner(1, 1), "1": corner(-1, 1), "2": corner(-1, -1), "3": corner(1, -1),
        ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(5 + i), lit(i)])),
        "4": { pivot: [32, 32], at: (ms) => jelly(0.06 * z * knock(ms, read, 3, 0.3)) },
        "10": { pivot: [32, 32], at: (ms) => ({ y: -14 * ramp(ms, 0, 220, eased.both) + 28 * ramp(ms, 250, 780, eased.soft) - 14 * ramp(ms, 860, 1120, eased.both), wide: 1 + 0.07 * z * dent(ms, 250, 780), tall: 1 }) },
      };
    },
  },
  // Undone to the top, zipped up tight, and smaller for it
  zip: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], from = 520, to = 960;
      const pull = (ms: number) => -28 * (ramp(ms, 40, 400, eased.both) - ramp(ms, from, to, eased.both));
      const small = (ms: number) => ({ wide: 1 - 0.12 * z * dent(ms, to - 160, to + 200) + 0.04 * z * knock(ms, to + 170, 3, 0.27), tall: 1 });
      const sheet = { pivot: [32, 58] as Spot, at: small };
      const tooth = (i: number) => ({ at: (ms: number) => { const apart = ramp(ms, 400 - 72 * (i + 1), 480 - 72 * (i + 1), eased.both) * (1 - ramp(ms, from + 100 + 62 * i, from + 180 + 62 * i, eased.both)); return { x: (i % 2 ? 1 : -1) * 4.4 * apart }; } });
      return {
        "0": sheet,
        "1": sheet,
        ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(2 + i), tooth(i)])),
        "7": { pivot: [30.5, 38], at: (ms) => ({ y: pull(ms) + 1.8 * z * knock(ms, to, 3, 0.27), turn: 9 * z * knock(ms, to - 20, 2.6, 0.26) }) },
      };
    },
  },
  // The front drops open, and the paper jumps up to be read
  folderopen: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], open = 430;
      const shut = (ms: number) => ramp(ms, 0, 220, eased.both) - spring(ms, open, 2.4, 0.34);
      return {
        "0": { pivot: [32, 52], at: (ms) => jelly(0.05 * z * knock(ms, open + 90, 3, 0.27)) },
        "1": { pivot: [31, 48], at: (ms) => ({ y: 11 * (ramp(ms, 0, 200, eased.both) - spring(ms, open + 90, 2.5, 0.32)) }) },
        "2": { pivot: [29, 53], at: (ms) => ({ x: -2 * shut(ms), wide: 1 - 0.1 * shut(ms), tall: 1 + 0.34 * shut(ms) }) },
      };
    },
  },
  // Press plus, and a clean sheet rolls down
  fileplus: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], roll = 260;
      const sheet = { pivot: [32, 6] as Spot, at: (ms: number) => (ms < roll ? { tall: tiny(1 - ramp(ms, 60, 210, eased.in)), wide: 1, seen: ms < 210 ? 1 : 0 } : { tall: tiny(spring(ms, roll, 2.1, 0.58)), wide: 1 - 0.05 * z * knock(ms, roll + 140, 2.6, 0.3) }) };
      return {
        "0": sheet,
        "1": sheet,
        "2": { at: (ms) => (ms < 700 ? { seen: 1 - ramp(ms, 0, 90, eased.even) } : { seen: 1, drawn: ramp(ms, 710, 1080, eased.soft) }) },
        "3": { pivot: [46, 45], at: (ms) => ({ wide: 1 - 0.24 * z * dent(ms, 0, 210) + 0.12 * z * knock(ms, 180, 3, 0.27), turn: 90 * ramp(ms, 140, 520, eased.out) + 270 * ramp(ms, 520, 521, eased.even) }) },
      };
    },
  },
};
