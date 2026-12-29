import { group, line, oval, pearl, rect, tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { ray } from "../utilities";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const devices: Record<string, Score> = {
  // The day goes all the way across, then the night does
  theme: {
    ms: 1900,
    cast: (p) => [behind(2, oval(32, 32, 18, 18, p.gold.base)), behind(2, oval(32, 32, 19.8, 19.8, p.slate.base)), line([-45, 0, 45].map(ray).join(""), p.gold.base, 4)],
    tracks: (how) => {
      const z = zest[how];
      const day = (ms: number) => ramp(ms, 60, 380, eased.both) - 2 * ramp(ms, 640, 1040, eased.both) + ramp(ms, 1300, 1580, eased.both);
      const rays = (ms: number, shown: number) => ({ wide: 0.72 + 0.28 * shown + 0.09 * z * dent(ms, 330, 560), turn: 24 * day(ms), seen: Math.min(1, 1.6 * shown) });
      const some = (n: number) => Math.min(1, Math.max(0, n));
      const night = (ms: number) => some(1 - 1.8 * day(ms)) * (1 + 0.45 * z * some(-day(ms)));
      return {
        "2": { pivot: [40, 27], at: (ms) => ({ wide: tiny(night(ms)), turn: 90 * z * some(-day(ms)) }) },
        "3": { pivot: [38, 39], at: (ms) => ({ wide: tiny(night(ms)) }) },
        "4": { pivot: [32, 32], at: (ms) => rays(ms, some(1 + 1.5 * day(ms))) },
        a: { pivot: [32, 32], at: (ms) => ({ wide: tiny(some(day(ms))), tall: 1, seen: day(ms) > 0.01 ? 1 : 0 }) },
        b: { pivot: [32, 32], at: (ms) => ({ wide: tiny(some(-day(ms))), tall: 1, seen: day(ms) < -0.01 ? 1 : 0 }) },
        c: { pivot: [32, 32], at: (ms) => rays(ms, some(2.4 * day(ms) - 1.4)) },
      };
    },
  },
  // A question goes in, and comes out answered
  support: {
    ms: 1750,
    cast: (p) => [
      tube(p.violet, "M26.5 26.5Q26.5 20.5 32 20.5Q37.5 20.5 37.5 26Q37.5 29.5 33.8 31Q32 31.8 32 34.6M32 41.4V41.6", 7),
      tube(p.green, "M24.5 31.5L30 37L39.5 25.5", 8),
    ],
    tracks: (how) => {
      const z = zest[how], ask = 120, answer = 860;
      const hears = (ms: number) => dent(ms, 400, 560) + dent(ms, 580, 740);
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.05 * z * knock(ms, answer, 2.8, 0.28), tall: 1 }) },
        "1": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.05 * z * knock(ms, answer, 2.8, 0.28), tall: 1 }) },
        "2": { pivot: [12, 37], at: (ms) => ({ x: 2.4 * z * hears(ms) - 2 * z * knock(ms, answer, 2.8, 0.28), wide: 1 + 0.1 * z * hears(ms) }) },
        "3": { pivot: [52, 37], at: (ms) => ({ x: -2.4 * z * hears(ms) + 2 * z * knock(ms, answer, 2.8, 0.28), wide: 1 + 0.1 * z * hears(ms) }) },
        "4": { pivot: [52, 44], at: (ms) => ({ turn: 9 * z * (dent(ms, 640, 900) + 0.7 * dent(ms, 900, 1100)) }) },
        a: { pivot: [32, 32], at: (ms) => ({ y: -16 * (1 - spring(ms, ask, 2.5, 0.45)), wide: tiny(spring(ms, ask, 2.6, 0.4) * (1 - ramp(ms, answer - 130, answer, eased.in))), turn: 9 * z * (dent(ms, 400, 560) - dent(ms, 580, 740)), seen: during(ms, ask, answer) }) },
        b: { pivot: [32, 32], at: (ms) => ({ wide: tiny(spring(ms, answer, 2.9, 0.32) * (1 - ramp(ms, 1490, 1640, eased.in))), seen: during(ms, answer, 1640) }) },
      };
    },
  },
  // Red and blue are brought together, and make violet
  palette: {
    ms: 1600,
    cast: (p) => [behind(2, pearl(17, 31, 5, p.red)), behind(2, pearl(37, 16, 5, p.blue))],
    tracks: (how) => {
      const z = zest[how], go = 260, meet = 640;
      const lean = (ms: number) => ({ turn: 5 * z * (dent(ms, 60, 520) - 0.8 * knock(ms, meet, 2.2, 0.32)) });
      const all: Spot = [32, 58];
      const runs = (x: number, y: number) => ({ pivot: [x + 0, y] as Spot, at: (ms: number) => { const t = ramp(ms, go, meet, eased.in); return { x: (25 - x) * t, y: (19 - y) * t, wide: 1 + 0.18 * z * dent(ms, go, meet), seen: during(ms, go, meet + 20) }; } });
      const pot = (from: Spot, at: (ms: number) => number) => ({ pivot: from, at: (ms: number) => ({ wide: tiny(at(ms)) }) });
      return {
        "0": { pivot: all, at: lean },
        "1": pot([17, 31], (ms) => 1 - 0.38 * (ramp(ms, go, go + 120, eased.both) - spring(ms, meet + 160, 2.6, 0.34))),
        "2": pot([25, 19], (ms) => (ms < meet - 10 ? 1 - ramp(ms, 0, 150, eased.in) : 0.8 + 0.2 * spring(ms, meet, 2.8, 0.22) + 0.42 * z * knock(ms, meet, 2.6, 0.26))),
        "3": pot([37, 16], (ms) => 1 - 0.38 * (ramp(ms, go, go + 120, eased.both) - spring(ms, meet + 160, 2.6, 0.34))),
        "4": pot([47, 25], (ms) => 1 + 0.1 * z * knock(ms, meet + 60, 2.8, 0.28)),
        "5": { pivot: all, at: lean },
        a: runs(17, 31),
        b: runs(37, 16),
      };
    },
  },
  // The wind gets under it twice, but it holds on at the top
  sticky: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const lift = (ms: number) => 0.4 * dent(ms, 60, 480) + 0.24 * dent(ms, 480, 820) - 0.07 * knock(ms, 800, 3, 0.27);
      const note = { pivot: [32, 7] as Spot, at: (ms: number) => ({ tall: 1 - z * lift(ms), wide: 1 + 0.1 * z * lift(ms), skew: 13 * z * (dent(ms, 60, 480) - 0.7 * dent(ms, 480, 820)) }) };
      return { "0": note, "1": note, "2": note };
    },
  },
  // Over there, back here in a flash, and click
  cursor: {
    ms: 1350,
    cast: (p) => [line("M5 14L.5 13M6.5 6.5L3 2.5M14 4.5L15.5 0", p.gold.base, 3.4)],
    tracks: (how) => {
      const z = zest[how], stop = 520, click = 700;
      const away = (ms: number) => ramp(ms, 0, 260, eased.both) - ramp(ms, 330, stop, eased.both);
      return {
        "0": { pivot: [12, 8], at: (ms) => ({
          x: 12 * away(ms) - 1.6 * z * knock(ms, stop - 20, 4, 0.4), y: 11 * away(ms) - 1.2 * z * knock(ms, stop - 20, 4, 0.4),
          turn: 14 * z * (dent(ms, 0, 260) - dent(ms, 320, stop + 20)),
          wide: 1 - 0.2 * z * dent(ms, click - 80, click + 110) + 0.07 * z * knock(ms, click + 100, 3.2, 0.28),
        }) },
        a: { pivot: [12, 8], at: (ms) => { const t = ramp(ms, click, click + 330, eased.out); return { wide: 0.5 + 0.75 * t, seen: during(ms, click, click + 330) * (1 - ramp(ms, click + 170, click + 330, eased.even)) }; } },
      };
    },
  },
  // One click, and a window opens under it
  desktop: {
    ms: 1650,
    cast: (p) => [behind(5, group("translate(0)", rect(15, 14, 27, 20, 3, p.violet.base, p.violet.line, 2), line("M19 18.6H25", p.paper.shine, 3.6), line("M28 24.6H37M28 29.8H34", p.paper.shine, 3.6)))],
    tracks: (how) => {
      const z = zest[how], click = 400, shut = 1120;
      return {
        "5": { pivot: [31, 18], at: (ms) => {
          const there = ramp(ms, 40, 320, eased.both) - ramp(ms, shut + 30, shut + 330, eased.both);
          return { x: -13 * there, y: 3 * there - 2 * hop(ms, 40, 320), wide: 1 - 0.26 * z * (dent(ms, click - 70, click + 90) + dent(ms, shut - 110, shut + 40)) };
        } },
        a: { pivot: [18, 21], at: (ms) => ({ wide: tiny(spring(ms, click, 2.7, 0.4) * (1 - ramp(ms, shut, shut + 160, eased.in))), seen: during(ms, click, shut + 160) }) },
      };
    },
  },
  // Turned on its side, and the picture turns itself upright
  tablet: {
    ms: 1800,
    tracks: (how) => {
      const z = zest[how], back = 880;
      const turn = (ms: number) => -90 * (spring(ms, 40, 1.9, 0.6) - spring(ms, back, 1.9, 0.55));
      const picture = (ms: number) => 90 * (spring(ms, 300, 2.5, 0.42) - spring(ms, back + 260, 2.5, 0.42));
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ turn: turn(ms) }) },
        "1": { pivot: [32, 30], at: (ms) => {
          const a = (turn(ms) * Math.PI) / 180;
          return { x: -2 * Math.sin(-a), y: 2 - 2 * Math.cos(a), turn: turn(ms) + picture(ms), wide: 1 - 0.1 * z * (dent(ms, 300, 520) + dent(ms, back + 260, back + 480)) };
        } },
      };
    },
  },
  // Rolled down the paper, and what it has been over is on the computer
  scanner: {
    ms: 1900,
    cast: (p) => [34, 43.5, 52].map((y, i) => behind(5, line(`M19 ${y}H${[42, 45, 37][i]}`, p.paper.shine, 3.8))),
    tracks: (how) => {
      const z = zest[how], from = 380, to = 1040;
      const y = (ms: number) => -22 * ramp(ms, 0, 320, eased.both) + 46 * ramp(ms, from, to, eased.soft) - 24 * ramp(ms, 1220, 1560, eased.both);
      const over = (line: number) => (ms: number) => ({ seen: ramp(31 + y(ms), line - 2, line + 3, eased.even) });
      return {
        "2": { pivot: [32, 5.5], at: (ms) => ({ tall: tiny((28.5 + Math.min(y(ms), 21.5)) / 28.5), wide: 1 }) },
        "3": { at: over(13) },
        "4": { at: over(21.5) },
        "5": { pivot: [32, 38.5], at: (ms) => ({ y: y(ms), wide: 1 + 0.06 * z * dent(ms, from, to) }) },
        "6": { pivot: [32, 31], at: (ms) => ({ y: y(ms), ...jelly(0.2 * z * (dent(ms, from - 90, from + 130) + 0.7 * dent(ms, to - 90, to + 110))) }) },
        a: { at: over(34) }, b: { at: over(43.5) }, c: { at: over(52) },
      };
    },
  },
  // Its light comes on, and it cocks its head at you
  webcam: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how], on = 260;
      const cock = (ms: number) => 13 * z * (ramp(ms, 380, 560, eased.both) - 2 * ramp(ms, 760, 960, eased.both) + ramp(ms, 1160, 1340, eased.both));
      const head = (ms: number) => ({ turn: cock(ms), y: -1.6 * z * dent(ms, on, on + 200) });
      const zoom = (ms: number) => 1 - 0.34 * ramp(ms, 0, 160, eased.both) + 0.34 * ramp(ms, on, on + 140, eased.both) + 0.2 * z * (dent(ms, 540, 780) + dent(ms, 940, 1180));
      const neck: Spot = [32, 47], lens = (ms: number) => { const a = (cock(ms) * Math.PI) / 180; return { x: 18 * Math.sin(a), y: 18 * (1 - Math.cos(a)) + head(ms).y }; };
      return {
        "1": { pivot: neck, at: head },
        "2": { pivot: neck, at: head },
        "3": { pivot: [32, 29], at: (ms) => ({ ...lens(ms), wide: zoom(ms) }) },
        "4": { pivot: neck, at: (ms) => ({ ...head(ms), seen: 1 - 0.85 * (ramp(ms, 0, 90, eased.even) - ramp(ms, on - 30, on, eased.even)) }) },
      };
    },
  },
  // The two rings of the day are closed
  smartwatch: {
    ms: 1550,
    cast: (p) => [behind(3, line("M32 20A12 12 0 1 1 31.9 20", p.slate.line, 4.6)), behind(3, line("M32 27A5 5 0 1 1 31.9 27", p.slate.line, 4))],
    tracks: (how) => {
      const z = zest[how], done = 960;
      const ring = (from: number, to: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => (ms < 170 ? { seen: 1 - ramp(ms, 0, 130, eased.even), wide: 1 } : { seen: ms > from ? 1 : 0, drawn: ramp(ms, from, to, eased.both), wide: 1 + 0.16 * z * knock(ms, done, 2.8, 0.28) }) });
      const thump = { pivot: [32, 32] as Spot, at: (ms: number) => ({ wide: 1 - 0.05 * z * dent(ms, 60, 300) + 0.09 * z * knock(ms, done, 2.8, 0.28) }) };
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ tall: 1 + 0.03 * z * knock(ms, done, 2.8, 0.28), wide: 1 }) },
        "1": { at: (ms) => ({ x: 1.8 * z * knock(ms, done, 2.8, 0.28) }) },
        "2": thump,
        "3": ring(200, 860), "4": ring(360, 940),
        a: { ...thump, at: (ms) => ({ ...thump.at(ms), seen: 0.5 }) },
        b: { ...thump, at: (ms) => ({ ...thump.at(ms), seen: 0.5 }) },
      };
    },
  },
};
