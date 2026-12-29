import { tracer } from "../geometry";
import { gap } from "../making";
import { box, group, line, tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { scribble } from "../asking";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const aiFive: Record<string, Score> = {
  // Thinks a little, thinks harder, thinks as hard as it can
  reasoningeffort: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], at = [230, 470, 740];
      const push = (ms: number) => at.reduce((n, t, i) => n + (0.07 + 0.06 * i) * knock(ms, t, 2.7, 0.3), 0);
      const half = (way: number) => ({ at: (ms: number) => ({ x: way * z * (1.2 * dent(ms, at[1], at[1] + 220) + 3 * dent(ms, at[2], at[2] + 320)) }) });
      const step = (i: number) => ({ at: (ms: number) => { const t = ms < 200 ? 1 - ramp(ms, 0, 130) : ramp(ms, at[i], at[i] + 130, eased.out); return { drawn: t, seen: t > 0.03 ? 1 : 0, y: -2.6 * z * hop(ms, at[i], at[i] + 200) }; } });
      return { "0": { pivot: [32, 40], at: (ms) => ({ wide: 1 + z * push(ms) }) }, "0.0": half(-1), "0.1": half(1), "2": step(0), "3": step(1), "4": step(2) };
    },
  },
  // It tugs at the message, the line is cut, and the hook drops out
  promptinjection: {
    ms: 1550,
    tracks: (how) => {
      const z = zest[how], cut = 560, back = 980;
      const tug = (ms: number) => dent(ms, 60, 290) + dent(ms, 290, cut);
      const lower = (ms: number) => 1 - spring(ms, back, 2.4, 0.5);
      return {
        "0": { pivot: [32, 50], at: (ms) => ({ y: -4.5 * z * tug(ms) * (ms < cut ? 1 : 0) + 2.4 * z * knock(ms, cut, 3, 0.28), turn: 4 * z * knock(ms, cut, 3, 0.25) }) },
        "1": { pivot: [40, 0], at: (ms) => (ms < 900 ? { y: -5 * tug(ms), tall: tiny(1 - ramp(ms, cut, cut + 110, eased.out)), wide: 1, seen: ms < cut + 105 ? 1 : 0 } : { wide: 1, tall: tiny(1 - lower(ms)), seen: ms > back + 20 ? 1 : 0 }) },
        "2": { pivot: [33, 27], at: (ms) => (ms < 900 ? { y: -5 * tug(ms) * (ms < cut ? 1 : 0) + 40 * ramp(ms, cut, cut + 280, eased.in), turn: -75 * ramp(ms, cut, cut + 280, eased.in), wide: 1 - 0.5 * ramp(ms, cut + 120, cut + 280), seen: 1 - ramp(ms, cut + 210, cut + 280) } : { y: -17 * lower(ms), wide: tiny(1 - 0.8 * lower(ms)), seen: ms > back + 20 ? 1 : 0 }) },
      };
    },
  },
  // Frame after frame is made, and between them the ball bounces
  videogeneration: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], at = [270, 470, 670], stops: Spot[] = [[53, 12], [16, 33], [32, 33], [48, 33], [53, 12]], times = [40, at[0], at[1], at[2], 980];
      const star = (ms: number) => { let [x, y] = stops[0], lift = 0; for (let i = 1; i < 5; i++) { const t = ramp(ms, i === 4 ? at[2] + 90 : times[i - 1], times[i], eased.soft); x += (stops[i][0] - stops[i - 1][0]) * t; y += (stops[i][1] - stops[i - 1][1]) * t; lift += (i < 2 ? 4 : 9) * 4 * t * (1 - t); } return { x: x - 53, y: y - 12 - lift, turn: 360 * ramp(ms, 40, 980, eased.soft), wide: 1 - 0.25 * dent(ms, 40, 980) + 0.3 * z * knock(ms, 980, 2.7, 0.3) }; };
      const cell = (i: number) => ({ pivot: [16 + 16 * i, 33] as Spot, at: (ms: number) => (ms < 200 ? { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 128 ? 1 : 0 } : { wide: tiny(spring(ms, at[i] - 20, 3, 0.45)), seen: ms > at[i] - 15 ? 1 : 0 }) });
      return { "0": { pivot: [32, 53], at: (ms) => ({ y: 1.6 * z * at.reduce((n, t) => n + knock(ms, t, 3.8, 0.35), 0) }) }, "1": cell(0), "2": cell(1), "3": cell(2), "4": { pivot: [53, 12], at: star } };
    },
  },
  // Says it straight, begins to waver, and gets flagged
  hallucination: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], flag = 800;
      const swing = (ms: number) => 5 * (1 - ramp(ms, 0, 150) + ramp(ms, 280, 780) * (1 + 0.5 * dent(ms, 500, 1100)));
      return {
        "0": { pivot: [18, 54], at: (ms) => ({ turn: 2.6 * z * Math.sin(ms / 60) * dent(ms, 420, 900) + 3 * z * knock(ms, flag, 3, 0.3) }) },
        "1": { at: () => ({}), bend: (x, _, ms) => [x, 27 + swing(ms) * Math.sin(((x - 15) / 34) * 4 * Math.PI + 4 * Math.PI * ramp(ms, 280, 1250, eased.soft))] },
        "2": { pivot: [45, 60], at: (ms) => (ms < 400 ? { y: 6 * ramp(ms, 0, 140), wide: tiny(1 - ramp(ms, 0, 140, eased.in)), seen: ms < 138 ? 1 : 0 } : { y: -26 * (1 - ramp(ms, flag - 190, flag, eased.in)), seen: ramp(ms, flag - 190, flag - 130), turn: 12 * z * knock(ms, flag, 3.2, 0.22) }) },
        "2.1": { pivot: [46, 42], at: (ms) => ({ skew: 13 * z * knock(ms, flag, 2.4, 0.16) }) },
      };
    },
  },
  // Looks up one way and down the other, and takes the middle
  modelrouting: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], go = 520, there = 760, back = 900;
      const cube = (i: number, look: number) => ({ pivot: [50, 12 + 20 * i] as Spot, at: (ms: number) => ({ wide: 1 + (i === 1 ? 0.26 * z * knock(ms, there - 30, 2.7, 0.28) : 0.12 * z * dent(ms, look, look + 220)) }) });
      return {
        "3": cube(0, 130),
        "4": cube(1, 0),
        "5": cube(2, 330),
        "6": { pivot: [9, 32], at: (ms) => {
          if (ms >= there) return { wide: tiny(spring(ms, back, 2.8, 0.36)), seen: ms > back + 10 ? 1 : 0 };
          const way = dent(ms, 90, 330) - dent(ms, 300, 530), run = ramp(ms, go, there, eased.in);
          return { x: 7 * Math.abs(way) - 2.5 * dent(ms, go - 60, go + 100) + 41 * run, y: -7.5 * way, wide: 1 + 0.16 * run, tall: 1 - 0.16 * run };
        } },
      };
    },
  },
  // Tab goes down, and what was only a suggestion is written
  codecompletion: {
    ms: 1350,
    cast: (p) => [behind(2, line("M33 21H52", p.sky.base, 5.6))],
    tracks: (how) => {
      const z = zest[how], press = 260, done = 560, undo = 900;
      const typed = (ms: number) => ramp(ms, press + 20, done, eased.soft) - ramp(ms, undo, undo + 170);
      return {
        "2": { at: (ms) => ({ x: 24 * typed(ms) }) },
        "3": { pivot: [32, 60], at: (ms) => ({ y: 4 * z * dent(ms, press - 130, press + 170), tall: 1 - 0.17 * z * dent(ms, press - 130, press + 170), wide: 1 }) },
        "3.1": { at: (ms) => ({ x: 3.4 * z * knock(ms, press, 3, 0.35) }) },
        a: { at: (ms) => ({ drawn: typed(ms), seen: typed(ms) > 0.03 ? 1 : 0 }) },
      };
    },
  },
  // One word is struck out, and a better one is written there
  editwithai: {
    ms: 1700,
    cast: (p) => [behind(2, line("M29 55H57", p.red.shade, 3.6))],
    tracks: (how) => {
      const z = zest[how], a = 160, b = 370, c = 560, d = 860;
      const over = (ms: number) => ramp(ms, a, b, eased.soft) - ramp(ms, b + 30, c) + ramp(ms, c, d, eased.soft) - ramp(ms, d + 60, d + 290);
      const down = (ms: number) => ramp(ms, 0, a) - ramp(ms, d + 20, d + 220) - 0.5 * dent(ms, b, c);
      return {
        "1": { pivot: [42, 55], at: (ms) => (ms < c ? { tall: tiny(1 - ramp(ms, b, b + 110, eased.in)), wide: 1, seen: ms < b + 105 ? 1 : 0 } : { drawn: ramp(ms, c, d, eased.soft), seen: ms > c + 15 ? 1 : 0 }) },
        "2": { at: (ms) => ({ x: -4 * ramp(ms, 0, a) + 4 * ramp(ms, d + 60, d + 290) + 24 * over(ms), y: 7 * down(ms) + 1.1 * z * Math.sin(ms / 20) * during(ms, c, d) }) },
        "3": { pivot: [14, 20], at: (ms) => ({ turn: 360 * ramp(ms, c, d + 60, eased.soft), wide: 1 - 0.2 * dent(ms, c, d) + 0.42 * z * knock(ms, d, 2.6, 0.27) }) },
        a: { pivot: [42, 55], at: (ms) => ({ drawn: ramp(ms, a, b, eased.soft), tall: tiny(1 - ramp(ms, b, b + 110, eased.in)), wide: 1, seen: during(ms, a + 15, b + 105) }) },
      };
    },
  },
  // Once over the gap and the picture is whole. Then the next bit is brushed out
  inpaint: {
    ms: 1750,
    tracks: (how) => {
      const z = zest[how], on = tracer(gap), [x1, y1] = on(1), fill = 620, open = 990;
      const left = (ms: number) => 1 - ramp(ms, 110, fill, eased.soft) + ramp(ms, open, open + 340, eased.soft);
      return {
        "0": { pivot: [29, 57], at: (ms) => jelly(-0.07 * z * knock(ms, fill, 2.8, 0.28)) },
        "1": { at: (ms) => ({ drawn: left(ms), seen: left(ms) > 0.03 ? 1 : 0 }) },
        "2": { pivot: [x1, y1], at: (ms) => { const [x, y] = on(left(ms)); return { x: x - x1, y: y - y1 - 5 * dent(ms, fill, open), turn: z * (12 * Math.sin((left(ms) - 1) * 9) + 8 * dent(ms, fill, open)) }; } },
      };
    },
  },
  // Riffles through page after page, and there it is
  deepresearch: {
    ms: 1650,
    cast: (p) => [0, 1, 2].map((i) => behind(3, group("translate(0)", box(p.paper, 5, 12, 38, 46, 5), line(["M12 21H34M12 30H28M12 39H34", "M12 21H28M12 30H34M12 39H24", "M12 21H34M12 30H34M12 39H20"][i], p.slate.shade, 3.4)))),
    tracks: (how) => {
      const z = zest[how], found = 800;
      const flip = (i: number) => ({ pivot: [24, 12] as Spot, at: (ms: number) => { const t = ramp(ms, 130 + 130 * i, 330 + 130 * i, eased.in); return { tall: tiny(1 - t), wide: 1 + 0.06 * t, y: -4 * t, seen: ms > 60 && t < 0.97 ? 1 : 0 }; } });
      const over = (ms: number) => ramp(ms, 500, found, eased.soft) - ramp(ms, 1130, 1330);
      return {
        "0": { at: (ms) => ({ y: -1.6 * z * dent(ms, 130, 660) }) },
        "1": { at: (ms) => ({ y: -0.8 * z * dent(ms, 130, 660) }) },
        "2.2": { at: (ms) => { const t = ms < 300 ? 1 - ramp(ms, 0, 60) : ramp(ms, found - 60, found + 130); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } },
        "3": { pivot: [43, 43], at: (ms) => ({ x: -17 * over(ms), y: -12.5 * over(ms), wide: 1 + 0.16 * z * knock(ms, found, 2.7, 0.32) }) },
        c: flip(0),
        b: flip(1),
        a: flip(2),
      };
    },
  },
  // The tangle is pulled straight and laid down as one clean line
  improveprompt: {
    ms: 1600,
    cast: (p) => [behind(1, tube(p.violet, scribble, 7.5))],
    tracks: (how) => {
      const z = zest[how], pull = 160, flat = 420, down = 620, again = 830;
      return {
        "0": { at: (ms) => { const t = ramp(ms, again, again + 420, eased.soft); return ms < pull ? { x: 0.9 * z * Math.sin(ms / 9) * dent(ms, 0, pull) } : { drawn: t, seen: t > 0.02 ? 1 : 0 }; } },
        "1": { pivot: [32, 50], at: (ms) => (ms < 400 ? { x: 24 * ramp(ms, 0, 150, eased.in), wide: tiny(1 - ramp(ms, 0, 150, eased.in)), tall: 1, seen: ms < 145 ? 1 : 0 } : { y: 2.4 * z * knock(ms, down, 3, 0.3), seen: ms >= down ? 1 : 0 }) },
        "2": { pivot: [54, 20], at: (ms) => ({ turn: 360 * ramp(ms, pull, down + 80, eased.soft), wide: 1 - 0.25 * dent(ms, pull, down) + 0.4 * z * knock(ms, down, 2.6, 0.27) }) },
        a: { at: (ms) => ({ y: 28 * ramp(ms, flat, down, eased.in), seen: ms >= pull && ms < down ? 1 : 0 }), bend: (x, y, ms) => { const t = ramp(ms, pull, flat, eased.in); return [x + ((8 + ((x - 7) / 36) * 48) - x) * t, 22 + (y - 22) * (1 - t)]; } },
      };
    },
  },
};
