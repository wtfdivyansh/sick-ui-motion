import { box, group, line } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";

export const people: Record<string, Score> = {
  // One job done, the next one done, the last one done: that is the milestone
  milestone: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], jobs = [210, 400, 590], here = 800;
      const job = (i: number, x: number, y: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => (ms < jobs[i] ? { seen: 1 - ramp(ms, 0, 130, eased.even), wide: 1 } : { wide: tiny(ramp(ms, jobs[i], jobs[i] + 210, eased.out) + 0.05 * z * knock(ms, jobs[i] + 190, 3, 0.27)), tall: 1, seen: 1 }) });
      return {
        "0": job(0, 4, 11.5),
        "1": job(1, 17, 25.5),
        "2": job(2, 5, 42.5),
        "3": { pivot: [47, 42], at: (ms) => ({ wide: 1 - 0.7 * (ramp(ms, 0, 180, eased.both) - spring(ms, here, 2.6, 0.3)), turn: 180 * ramp(ms, here, here + 420, eased.out) + 180 * ramp(ms, 0, 180, eased.both) }) },
        "3.1": { at: (ms) => (ms < here ? { seen: 1 - ramp(ms, 0, 110, eased.even) } : { seen: ms < here + 220 ? 0 : 1, drawn: ramp(ms, here + 230, here + 420, eased.both) }) },
      };
    },
  },
  // Handed on, and handed on again
  repost: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], turns = [60, 560];
      const round = (ms: number) => ({ turn: 180 * turns.reduce((n, at) => n + spring(ms, at, 2.4, 0.52), 0) });
      const mid: Spot = [32, 32];
      return {
        "0": { pivot: mid, at: round },
        "1": { pivot: mid, at: round },
        "2": { pivot: mid, at: (ms) => ({ wide: tiny(Math.abs(Math.cos(Math.PI * turns.reduce((n, at) => n + ramp(ms, at + 40, at + 330, eased.soft), 0)))), tall: 1 + 0.16 * z * turns.reduce((n, at) => n + dent(ms, at + 40, at + 330), 0) }) },
      };
    },
  },
  // Press minus, and off they go
  unfollow: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], press = 120;
      return {
        "0": { pivot: [26, 55], at: (ms) => {
          if (ms < 960) { const t = ramp(ms, 330, 640, eased.in); return { x: -34 * t + 2.5 * z * dent(ms, press + 60, 420), y: -4 * z * (hop(ms, 330, 480) + hop(ms, 480, 640)), turn: -9 * z * ramp(ms, 300, 480) * 1, seen: 1 - ramp(ms, 500, 640, eased.even) }; }
          return { tall: 0.8 + 0.2 * spring(ms, 960, 2.8, 0.36), wide: 1, seen: ramp(ms, 960, 1080, eased.even) };
        } },
        "1": { pivot: [48, 43], at: (ms) => ({ wide: 1 - 0.24 * z * dent(ms, 0, press + 130) + 0.12 * z * knock(ms, press + 100, 3, 0.27) }) },
      };
    },
  },
  // Turned over like a coin, and the other side says yes
  verified: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], from = 60, to = 620;
      const face = (ms: number) => Math.cos(2 * Math.PI * ramp(ms, from, to, eased.both));
      const coin = (ms: number) => ({ wide: Math.max(0.05, Math.abs(face(ms))) + 0.07 * z * knock(ms, to, 3, 0.27), tall: 1 + 0.08 * z * dent(ms, from, to) - 0.07 * z * knock(ms, to, 3, 0.27) });
      return {
        "0": { pivot: [32, 32], at: coin },
        "1": { pivot: [32, 32], at: (ms) => (ms < 340 ? { ...coin(ms), seen: face(ms) > 0 && ms < 300 ? 1 : 0 } : { ...coin(ms), seen: ms < to - 30 ? 0 : 1, drawn: ramp(ms, to - 20, to + 230, eased.both) }) },
      };
    },
  },
  // Junk mail, and none of it gets past
  spam: {
    ms: 1500,
    cast: (p) => [0, 1, 2].map((i) => group("translate(0)", box([p.paper, p.gold, p.sky][i], -4, 25, 19, 14, 3), line("M-1.5 28.6L5.5 33L12.5 28.6", [p.paper, p.gold, p.sky][i].line, 2.2))),
    tracks: (how) => {
      const z = zest[how], hits = [300, 560, 820];
      const junk = (i: number) => {
        const hit = hits[i], drop = [-15, 13, -2][i], up = [-1, 1, -1][i];
        return { pivot: [5.5, 32] as Spot, at: (ms: number) => {
          const t = ramp(ms, hit - 230, hit, eased.even), back = ramp(ms, hit, hit + 330, eased.out);
          return { x: -19 * (1 - t) - 17 * back, y: drop + 20 * up * back + 14 * back ** 2, turn: 10 * (1 - t) + 130 * up * back, seen: during(ms, hit - 230, hit + 330) * ramp(ms, hit - 230, hit - 150, eased.even) * (1 - ramp(ms, hit + 170, hit + 320, eased.even)), wide: 1 - 0.25 * z * dent(ms, hit - 30, hit + 80) };
        } };
      };
      const sign = (ms: number) => ({ x: 2.6 * z * hits.reduce((n, at) => n + knock(ms, at, 4, 0.3), 0), wide: 1 - 0.05 * z * hits.reduce((n, at) => n + dent(ms, at - 10, at + 110), 0), tall: 1 });
      return { "0": { pivot: [58, 32], at: sign }, "1": { pivot: [58, 32], at: sign }, a: junk(0), b: junk(1), c: junk(2) };
    },
  },
  // Ringing away, all in one piece, and stopped dead
  belloff: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], hush = 600;
      const bell = { pivot: [32, 8] as Spot, at: (ms: number) => ({ turn: 16 * z * Math.sin(ms / 50) * ramp(ms, 0, 90, eased.even) * (1 - ramp(ms, hush - 50, hush + 40, eased.out)), y: 1.5 * z * knock(ms, hush + 60, 3.4, 0.27) }) };
      return {
        "0": bell,
        "1": bell,
        "2": { at: (ms) => (ms < 150 ? { seen: 1 - ramp(ms, 0, 110, eased.even) } : { seen: ms < hush - 80 ? 0 : 1, drawn: ramp(ms, hush - 80, hush + 90, eased.out) }) },
      };
    },
  },
  // It wants to speak, and the line holds it down
  micoff: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], tries = [60, 380], shut = 760;
      const up = (ms: number) => tries.reduce((n, at) => n + dent(ms, at, at + 300), 0);
      const mic = (ms: number) => ({ y: -4.5 * z * up(ms) + 2.4 * z * knock(ms, shut, 3, 0.27), ...jelly(z * (0.2 * dent(ms, shut - 30, shut + 160) - 0.05 * up(ms))) });
      return {
        "0": { pivot: [32, 58], at: (ms) => jelly(0.09 * z * dent(ms, shut - 10, shut + 180)) },
        "1": { pivot: [32, 39], at: mic },
        "2": { pivot: [32, 32], at: (ms) => ({ y: -2 * z * up(ms) - 5 * z * dent(ms, shut - 210, shut + 10) + 1.6 * z * knock(ms, shut, 3.2, 0.27), wide: 1 + 0.13 * z * dent(ms, shut - 230, shut + 30), turn: 2.4 * z * (dent(ms, 60, 360) - dent(ms, 380, 680)) }) },
      };
    },
  },
  // Away from the ear, and down
  hangup: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], down = 600;
      return {
        "0": { pivot: [32, 44], at: (ms) => {
          const up = ramp(ms, 0, 260, eased.both) - ramp(ms, 390, down, eased.in);
          return { y: -13 * up, turn: -62 * up + 5 * z * knock(ms, down, 3.6, 0.24), ...jelly(z * (0.26 * dent(ms, down - 20, down + 150) - 0.08 * knock(ms, down + 130, 3, 0.27))) };
        } },
      };
    },
  },
  // It comes in, and the phone starts to ring
  incoming: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], here = 430;
      return {
        "0": { pivot: [22, 40], at: (ms) => ({ turn: 9 * z * Math.sin((ms - here) / 27) * (dent(ms, here, here + 330) ** 0.6 + dent(ms, here + 390, here + 700) ** 0.6), wide: 1 - 0.08 * z * dent(ms, here - 20, here + 120) }) },
        "1": { pivot: [46, 18], at: (ms) => {
          if (ms < 170) return { x: -4 * ramp(ms, 0, 160, eased.in), y: 4 * ramp(ms, 0, 160, eased.in), seen: 1 - ramp(ms, 40, 160, eased.even), wide: 1 };
          const t = ramp(ms, 180, here, eased.in), off = 24 * (1 - t) + 4 * z * knock(ms, here, 2.8, 0.27);
          return { x: off, y: -off, seen: ramp(ms, 180, 270, eased.even) };
        } },
      };
    },
  },
  // Reaches out once, no answer, and once more
  outgoing: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], tries = [190, 700];
      const reach = (ms: number) => 1 - ramp(ms, 0, 140, eased.in) + spring(ms, tries[0], 2.6, 0.45) - ramp(ms, 520, 660, eased.in) + spring(ms, tries[1], 2.5, 0.3);
      return {
        "0": { pivot: [18, 50], at: (ms) => ({ turn: -6 * z * tries.reduce((n, at) => n + knock(ms, at, 2.8, 0.28), 0) }) },
        "1": { pivot: [35, 29], at: (ms) => ({ wide: tiny(reach(ms)), seen: reach(ms) > 0.04 ? 1 : 0 }) },
      };
    },
  },
};
