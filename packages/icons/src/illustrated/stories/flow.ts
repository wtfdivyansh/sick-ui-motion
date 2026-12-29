import { tokenRows } from "../intelligence";
import { form, line, pearl, rect } from "../parts";
import { dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const flow: Record<string, Score> = {
  // A file, a chat and a picture: everything it is given to go on
  context: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], lands = [400, 610, 820];
      const taken = (ms: number) => lands.reduce((n, at) => n + knock(ms, at, 3.3, 0.32), 0);
      const given = (at: number, x: number, turn: number, pivot: Spot) => ({ pivot, at: (ms: number) => {
        if (ms < 190) return { tall: tiny(1 - ramp(ms, 0, 170, eased.in)), wide: 1, seen: ms < 170 ? 1 : 0 };
        const t = ramp(ms, at - 240, at, eased.in);
        return { x: x * (1 - t), y: -40 * (1 - t) + 4 * z * knock(ms, at, 3, 0.27), turn: turn * (1 - t), seen: ramp(ms, at - 240, at - 150, eased.even) };
      } });
      return {
        "0": given(lands[0], -10, -22, [17, 43]),
        "1": given(lands[1], 10, 24, [47, 42]),
        "2": given(lands[2], 0, -12, [32, 34]),
        "3": { pivot: [32, 58], at: (ms) => jelly(0.13 * z * taken(ms)) },
        "4": { pivot: [32, 46], at: (ms) => ({ y: 1.5 * z * taken(ms), wide: 1 + 0.5 * z * knock(ms, lands[2] + 60, 2.6, 0.27), turn: 90 * ramp(ms, lands[2], lands[2] + 420, eased.over) - (ms > 1300 ? 90 : 0) }) },
      };
    },
  },
  // A written message, cut into the pieces it is counted in
  tokens: {
    ms: 1650,
    cast: (p) => [0, 1, 2].map((row) => { const of = tokenRows.filter(([, y]) => y === tokenRows[3 * row][1]), last = of[of.length - 1]; return behind(1, rect(10.5, of[0][1] + 1.6, last[0] + last[2] - 10.5, 5.2, 2.6, p.slate.shade)); }),
    tracks: (how) => {
      const z = zest[how], cut = (i: number) => 420 + 85 * i;
      const row = (n: number) => { const of = tokenRows.map((chip, i) => ({ chip, i })).filter(({ i }) => Math.floor(i / 3) === n), end = of[of.length - 1].chip, right = end[0] + end[2], full = right - 10.5;
        return { pivot: [right, tokenRows[3 * n][1] + 4.2] as Spot, at: (ms: number) => ({ tall: 1, wide: tiny(of.reduce((left, { chip: [, , w], i }, k) => left - ((w + (k < of.length - 1 ? 2 : 0)) / full) * ramp(ms, cut(i) - 20, cut(i) + 40, eased.even), 1)), seen: during(ms, 90, cut(of[of.length - 1].i) + 30) }) }; };
      return {
        "0": { pivot: [22, 57], at: (ms) => jelly(0.05 * z * knock(ms, 380, 3, 0.27)) },
        ...Object.fromEntries(tokenRows.map(([x, y, w], i) => [String(i + 1), { pivot: [x + w / 2, y + 4.2] as Spot, at: (ms: number) => (ms < cut(i) ? { seen: 1 - ramp(ms, 60, 160, eased.even), wide: ms < 160 ? 1 : 0.7 } : { wide: 0.7 + 0.3 * spring(ms, cut(i), 3, 0.28), tall: 0.5 + 0.5 * spring(ms, cut(i), 3, 0.22), y: -2.5 * z * dent(ms, cut(i), cut(i) + 200) }) }])),
        a: row(0), b: row(1), c: row(2),
      };
    },
  },
  // Round and round, faster and faster. Stop
  stop: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], halt = 620;
      const press = (ms: number) => dent(ms, halt - 80, halt + 120);
      const turn = (ms: number) => 360 * ramp(ms, 0, halt, (t) => t * t);
      const settle = (ms: number) => 16 * z * knock(ms, halt, 3.4, 0.24);
      const button = (ms: number) => ({ wide: 1 - 0.13 * z * press(ms) + 0.05 * z * knock(ms, halt + 60, 3, 0.27) });
      return {
        "0": { pivot: [32, 32], at: button },
        "1": { pivot: [32, 32], at: (ms) => ({ turn: turn(ms) + settle(ms), ...button(ms) }) },
      };
    },
  },
  // Shivers right down, then shoots up
  temperature: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], hot = 560;
      const cold = (ms: number) => ramp(ms, 0, 300, eased.both) - spring(ms, hot, 2.4, 0.3);
      const shiver = (ms: number) => 0.9 * z * Math.sin(ms / 13) * dent(ms, 220, hot + 60);
      const glass = { pivot: [32, 57] as Spot, at: (ms: number) => ({ x: shiver(ms), tall: 1 + 0.04 * z * knock(ms, hot + 90, 2.8, 0.27), wide: 1 - 0.03 * z * knock(ms, hot + 90, 2.8, 0.27) }) };
      return {
        "0": glass,
        "1": { pivot: [32, 45], at: (ms) => ({ x: shiver(ms), wide: 1 - 0.16 * z * cold(ms) }) },
        "2": { pivot: [32, 46], at: (ms) => ({ x: shiver(ms), tall: Math.min(1.13, 1 - 0.74 * cold(ms)), wide: 1 }) },
        "3": { pivot: [45, 18], at: (ms) => ({ x: 3 * z * knock(ms, hot + 120, 2.8, 0.27) }) },
      };
    },
  },
  // Done, done, done, and signed off
  plan: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], ticks = [170, 340, 510], sign = 760;
      const tickAt = (i: number, y: number) => ({ pivot: [23, y] as Spot, at: (ms: number) => (ms < 130 ? { wide: tiny(1 - ramp(ms, 0, 120, eased.in)), seen: ms < 120 ? 1 : 0 } : { wide: tiny(spring(ms, ticks[i], 3.2, 0.38)), turn: -35 * (1 - ramp(ms, ticks[i], ticks[i] + 130, eased.out)), seen: ms > ticks[i] ? 1 : 0 }) });
      const nod = (ms: number) => ticks.reduce((n, at) => n + dent(ms, at, at + 140), 0);
      const sheet = { pivot: [32, 56] as Spot, at: (ms: number) => ({ y: 0.9 * z * nod(ms), ...jelly(0.12 * z * knock(ms, sign, 3.2, 0.27)) }) };
      return {
        "0": sheet,
        "1": sheet,
        "2": tickAt(0, 23),
        "3": tickAt(1, 33),
        "4": tickAt(2, 43),
        "5": { pivot: [46, 46], at: (ms) => (ms < 400 ? { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 130 ? 1 : 0 } : { wide: tiny(spring(ms, sign - 60, 2.8, 0.36)), turn: -90 * (1 - ramp(ms, sign - 60, sign + 150, eased.out)), seen: ms > sign - 60 ? 1 : 0 }) },
      };
    },
  },
  // Off it goes from the top, and each branch does its part
  workflow: {
    ms: 1450,
    cast: (p) => [behind(1, pearl(32, 20, 4.4, p.sky)), behind(1, pearl(32, 20, 4.4, p.sky))],
    tracks: (how) => {
      const z = zest[how], go = 160, turn = 330, end = 640;
      const run = (way: number) => ({ pivot: [32, 20] as Spot, at: (ms: number) => { const down = ramp(ms, go, turn, eased.even), over = ramp(ms, turn, 500, eased.even), last = ramp(ms, 500, end, eased.even); return { x: way * 17 * over, y: 13 * down + 13 * last, wide: 1 + 0.15 * Math.sin(ms / 40), seen: during(ms, go - 20, end + 30) }; } });
      const task = (x: number, at: number) => ({ pivot: [x, 57] as Spot, at: (ms: number) => ({ y: -7 * z * dent(ms, at, at + 260), ...jelly(z * (0.2 * dent(ms, at - 70, at + 50) + 0.17 * knock(ms, at + 230, 3.2, 0.27))) }) });
      return {
        "1": { pivot: [32, 23], at: (ms) => jelly(z * (0.24 * dent(ms, 0, go + 60) - 0.1 * knock(ms, go + 40, 3.2, 0.27))) },
        "2": task(15, end),
        "3": task(49, end + 110),
        a: run(-1),
        b: run(1),
      };
    },
  },
  // Opens, looks one way and the other, and locks on
  vision: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], lock = 960;
      const lid = (ms: number) => 1 - 0.94 * ramp(ms, 0, 120, eased.in) + 0.94 * spring(ms, 170, 2.9, 0.4);
      const look = (ms: number) => -8 * ramp(ms, 330, 440, eased.both) + 16 * ramp(ms, 580, 710, eased.both) - 8 * ramp(ms, 830, lock, eased.both);
      const grip = (ms: number) => -4.5 * (ramp(ms, 200, 420, eased.both) - ramp(ms, lock - 110, lock, eased.in)) + 4.5 * z * knock(ms, lock, 2.9, 0.25);
      const corners: Spot[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
      return {
        ...Object.fromEntries(corners.map(([x, y], i) => [String(i), { at: (ms: number) => ({ x: x * grip(ms), y: y * grip(ms) }) }])),
        "4": { pivot: [32, 32], at: (ms) => ({ tall: tiny(lid(ms)), wide: 1 }) },
        "5": { pivot: [32, 32], at: (ms) => ({ x: look(ms), wide: 1 + 0.22 * z * knock(ms, lock, 2.8, 0.25), tall: tiny(Math.min(1, lid(ms)) * (1 + 0.22 * z * knock(ms, lock, 2.8, 0.25))), seen: ms > 105 && ms < 185 ? 0 : 1 }) },
      };
    },
  },
  // One calls, the other answers
  connect: {
    ms: 1350,
    cast: (p) => [behind(1, pearl(16, 32, 7.5, p.gold)), behind(1, pearl(48, 32, 7.5, p.gold))],
    tracks: (how) => {
      const z = zest[how], call = 130, heard = 390, reply = 560, back = 820;
      const apart = (ms: number) => ramp(ms, 0, 140, eased.both) - spring(ms, 900, 2.6, 0.33);
      const lump = (from: number, to: number, way: number) => ({ pivot: [way > 0 ? 16 : 48, 32] as Spot, at: (ms: number) => ({ x: way * (42 * ramp(ms, from, to, eased.both) - 5), tall: 0.9, wide: 1.1, seen: during(ms, from, to) }) });
      const end = (x: number, way: number, send: number, gets: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => ({
        x: way * 5 * apart(ms) + way * z * 5 * knock(ms, gets, 2.9, 0.27) + way * 3 * z * dent(ms, send - 150, send + 30),
        wide: 1 - 0.24 * apart(ms) - 0.16 * z * dent(ms, send - 150, send + 40) + 0.24 * z * knock(ms, gets, 2.9, 0.27),
      }) });
      return { "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.25 * apart(ms) + 0.12 * z * (knock(ms, heard, 2.9, 0.27) + knock(ms, back, 2.9, 0.27)), tall: 1 }) }, "1": end(16, -1, call, back), "2": end(48, 1, reply, heard), a: lump(call, heard, 1), b: lump(reply, back, -1) };
    },
  },
  // Turned over, runs right through, and turned over again
  waiting: {
    ms: 1900,
    cast: (p) => [form(p.gold, "M20 18H44L32 32Z"), form(p.gold, "M20 53L32 40L44 53Z"), line("M32 31V50", p.gold.base, 3)],
    tracks: (how) => {
      const z = zest[how], over = 280, dry = 1000, again = 1290;
      const turn = (ms: number) => 180 * ramp(ms, 0, over, eased.over) + 180 * ramp(ms, dry, again, eased.over);
      const run = (ms: number) => ramp(ms, over + 20, dry - 30, eased.even);
      const thud = (ms: number) => knock(ms, over + 40, 3, 0.25) + knock(ms, again + 30, 3, 0.25);
      const flipped = (ms: number) => Math.PI * ramp(ms, dry, again, eased.over);
      const shown = (ms: number) => during(ms, over + 20, 1500) * (1 - ramp(ms, again + 40, 1480, eased.even));
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ turn: turn(ms), y: 1.6 * z * thud(ms) }) },
        "0.1": { at: (ms) => ({ seen: ms < over + 10 ? 1 : ms < again + 20 ? 0 : ramp(ms, again + 20, 1440, eased.even) }) },
        a: { pivot: [32, 32], at: (ms) => ({ wide: tiny(1 - run(ms)), seen: run(ms) < 1 ? during(ms, over, dry - 30) : 0 }) },
        b: { pivot: [32, 53], at: (ms) => { const a = flipped(ms), full = 1 + 0.32 * run(ms); return { x: -21 * Math.sin(a), y: 21 * Math.cos(a) - 21, turn: (a * 180) / Math.PI, wide: Math.min(1, full), tall: full, seen: shown(ms) }; } },
        c: { pivot: [32, 31], at: (ms) => ({ tall: tiny(ramp(ms, over, over + 110, eased.in)), wide: 1, y: 14 * ramp(ms, dry - 110, dry - 30, eased.in), seen: during(ms, over, dry - 40) * (1 - ramp(ms, dry - 110, dry - 40, eased.even)) }) },
      };
    },
  },
  // Blown up from its tail, and the star goes on last
  feedback: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], say = 200, land = 640;
      const bubble = (ms: number) => tiny(1 - 0.72 * ramp(ms, 0, say - 20, eased.in) + 0.72 * spring(ms, say, 2.6, 0.33));
      const both = { pivot: [17, 55] as Spot, at: (ms: number) => ({ wide: bubble(ms) + 0.07 * z * knock(ms, land, 3.2, 0.27), tall: bubble(ms) - 0.1 * z * knock(ms, land, 3.2, 0.27) }) };
      return {
        "0": both,
        "1": { pivot: [32, 28], at: (ms) => (ms < 330 ? { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), turn: -70 * ramp(ms, 0, 130), seen: ms < 130 ? 1 : 0 } : { wide: 1 + 1.1 * (1 - ramp(ms, 430, land, eased.in)) - 0.17 * z * knock(ms, land, 3.2, 0.27), turn: -144 * (1 - ramp(ms, 400, land, eased.out)), y: -18 * (1 - ramp(ms, 400, land, eased.in)), seen: ramp(ms, 400, 480, eased.even) }) },
      };
    },
  },
};
