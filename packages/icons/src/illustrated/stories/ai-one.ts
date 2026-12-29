import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";

const drawn = (from: number, to: number, away = 120) => ({ at: (ms: number) => { const t = ms < from ? 1 - ramp(ms, 0, away) : ramp(ms, from, to, eased.soft); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } });

export const aiOne: Record<string, Score> = {
  // Both fans run up to speed, and the card hums
  gpu: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how];
      const hum = (ms: number) => 0.9 * z * Math.sin(ms / 12) * dent(ms, 120, 1250);
      const run = (ms: number) => 1080 * ramp(ms, 20, 1390, (t) => 1 - (1 - t) ** 2.4 * (1 + 1.4 * t));
      const fan = (x: number, way: number) => ({ pivot: [x, 30] as Spot, at: (ms: number) => ({ turn: way * run(ms) }) });
      return { "0": { at: (ms) => ({ y: hum(ms) }) }, "1": { at: (ms) => ({ y: hum(ms) }) }, "2": { at: (ms) => ({ y: hum(ms) }) }, "1.1": fan(20.5, 1), "2.1": fan(45.5, -1) };
    },
  },
  // Something small in the answer slides out of it, and opens up as a window
  artifact: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], go = 310;
      const inn = (ms: number) => ramp(ms, 0, 200) - spring(ms, go, 2.5, 0.42);
      return { "0": { pivot: [14, 56], at: (ms) => ({ ...jelly(0.12 * z * dent(ms, 170, go + 90)), turn: -4 * z * knock(ms, go, 2.8, 0.3) }) }, "1": { pivot: [40, 22], at: (ms) => ({ x: -16 * inn(ms), y: 16 * inn(ms), wide: tiny(1 - 0.72 * inn(ms)) }) } };
    },
  },
  // Marked line by line: right, right, wrong
  evaluation: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      return { "0": { pivot: [32, 59], at: (ms) => ({ y: 1.2 * z * (dent(ms, 330, 440) + dent(ms, 550, 660)), turn: 3 * z * knock(ms, 860, 3.2, 0.28) }) }, "1": drawn(200, 360), "2": drawn(430, 580), "3": drawn(660, 870) };
    },
  },
  // The words come out behind the light, a line at a time
  streaming: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], from = [150, 480, 790], to = [430, 730, 1010], x0 = [9, 9, 9], x1 = [56, 50, 35], y = [14, 31, 48];
      const row = (i: number) => ({ at: (ms: number) => { const t = ms < from[i] ? 1 - ramp(ms, 0, 110) : ramp(ms, from[i], to[i], eased.even); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } });
      return {
        "0": row(0),
        "1": row(1),
        "2": row(2),
        "3": { pivot: [39, 48], at: (ms) => {
          let x = 39, h = 48;
          [0, 1, 2].forEach((i) => { const start = i ? to[i - 1] : 0, jump = ramp(ms, start, from[i]); x += (x0[i] - x) * jump; h += (y[i] - h) * jump; x += (x1[i] + 4 - x) * ramp(ms, from[i], to[i], eased.even); });
          return { x: x - 39, y: h - 48, wide: 1 + 0.12 * z * Math.sin(ms / 28) * ramp(ms, 0, 100) * (1 - ramp(ms, 950, 1050)) + 0.28 * z * knock(ms, 1010, 3, 0.3) };
        } },
      };
    },
  },
  // Looks up, nods, and that sets off the spark
  assistant: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how];
      const up = (ms: number) => ramp(ms, 0, 160) - ramp(ms, 300, 420), nod = (ms: number) => dent(ms, 350, 540) + 0.8 * dent(ms, 540, 720);
      return {
        "0": { pivot: [32, 60], at: (ms) => ({ y: -1.6 * up(ms) + 3.6 * z * nod(ms), tall: 1 - 0.04 * z * nod(ms), wide: 1 }) },
        "1": { pivot: [32, 41], at: (ms) => ({ y: -5.5 * up(ms) + 7 * z * nod(ms) }) },
        "2": { pivot: [32, 12], at: (ms) => ({ y: 3.6 * z * nod(ms) - 6 * z * hop(ms, 700, 960), wide: 1 + 0.5 * z * knock(ms, 700, 2.5, 0.25), turn: 90 * ramp(ms, 700, 1000, eased.out) * (ms < 1130 ? 1 : 0) }) },
      };
    },
  },
  // Three cables, three clicks
  mcpserver: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], clicks = [330, 510, 690];
      const cable = (i: number) => ({ at: (ms: number) => ({ y: 13 * (ramp(ms, 0, 170) - ramp(ms, clicks[i] - 120, clicks[i], eased.in)) - 2.6 * z * knock(ms, clicks[i], 3.6, 0.32) }) });
      return { "0": cable(0), "1": cable(1), "2": cable(2), "3": { pivot: [32, 33], at: (ms) => ({ y: -3.4 * z * clicks.reduce((n, at) => n + knock(ms, at, 3.6, 0.32), 0), turn: z * (-2.2 * knock(ms, clicks[0], 3.4, 0.3) + 2.2 * knock(ms, clicks[2], 3.4, 0.3)) }) } };
    },
  },
  // Turned over once, and the skill is switched on
  agentskill: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], end = 420, on = 560;
      const face = (ms: number) => Math.cos(2 * Math.PI * ramp(ms, 30, end));
      return {
        "0": { pivot: [29, 31], at: (ms) => ({ wide: Math.sign(face(ms) || 1) * Math.max(0.08, Math.abs(face(ms))), tall: 1 + 0.06 * z * (1 - Math.abs(face(ms))), turn: 3 * z * knock(ms, on, 3, 0.3) }) },
        "1": { pivot: [46, 46], at: (ms) => ({ wide: tiny(ms < 220 ? 1 - ramp(ms, 0, 130, eased.in) : spring(ms, on - 90, 2.9, 0.28)) }) },
        "1.2": { pivot: [46, 46], at: (ms) => ({ wide: 1 + 0.4 * z * knock(ms, on + 60, 2.8, 0.26), turn: 14 * z * knock(ms, on + 60, 3.4, 0.24) }) },
      };
    },
  },
  // Opens, takes hold, and gives the nut one good turn
  toolcall: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], grip = 330;
      const turn = (ms: number) => -30 * z * ramp(ms, 400, 640) + 30 * z * spring(ms, 720, 2.6, 0.42);
      const open = (ms: number) => ramp(ms, 0, 170) - ramp(ms, 230, grip, eased.in);
      return {
        "0": { pivot: [32, 12], at: (ms) => ({ turn: turn(ms), y: -1.5 * z * knock(ms, grip, 3.4, 0.3) }) },
        "1": { pivot: [32, 12], at: (ms) => ({ turn: turn(ms), y: 4 * open(ms) }) },
        "1.0": { at: (ms) => ({ x: -5.5 * open(ms) }) },
        "1.1": { at: (ms) => ({ x: 5.5 * open(ms) }) },
        "2": { pivot: [32, 12], at: (ms) => ({ turn: turn(ms), y: 4 * open(ms) }) },
      };
    },
  },
  // Each thing in the picture is found, and boxed
  detection: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], one = 210, two = 430;
      const snap = (x: number, y: number, at: number, big: number, dx: number, dy: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const out = ms < at ? 1 : 1 - spring(ms, at, 2.9, 0.36); const far = ms < 130 ? 0 : out; return { wide: 1 + (big - 1) * far, x: dx * far, y: dy * far, seen: ms < 130 ? 1 - ramp(ms, 0, 110) : ramp(ms, at - 40, at + 50) }; } });
      return { "1": { pivot: [21.5, 39], at: (ms) => jelly(-0.16 * z * knock(ms, one + 130, 3, 0.3)) }, "2": { pivot: [45, 44.5], at: (ms) => ({ y: -5 * z * hop(ms, two + 110, two + 330) }) }, "3": snap(21.5, 28, one, 1.75, 9, 4), "4": snap(45, 36.7, two, 2.4, -12, -4) };
    },
  },
  // One lets go, the other has it, and pulls it over to its side
  handoff: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const give = (ms: number) => 5 * z * dent(ms, 0, 300) - 8 * ramp(ms, 240, 460) + 8 * spring(ms, 820, 2.6, 0.45);
      const take = (ms: number) => 3 * z * dent(ms, 0, 280) + 8 * ramp(ms, 260, 500) - 8 * spring(ms, 800, 2.5, 0.45);
      const l = { at: (ms: number) => ({ x: give(ms) }) }, r = { at: (ms: number) => ({ x: take(ms) }) };
      return { "0": l, "1": r, "2": { pivot: [49, 40], at: (ms) => ({ x: take(ms), turn: 7 * z * dent(ms, 240, 620) - 3 * z * knock(ms, 860, 3, 0.3) }) }, "3": l, "4": r };
    },
  },
};
