import { group, line, oval } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { offshoot, ticket } from "../studio";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const outward = rider(offshoot.branch), inward = rider(offshoot.merge);

export const building: Record<string, Score> = {
  // One is finished and goes over to done, and the next one is started
  board: {
    ms: 1700,
    cast: (p) => [ticket(p, 1, 0), ticket(p, 0, 1)],
    tracks: (how) => {
      const z = zest[how], one = 140, two = 660, fresh = 1130;
      const carry = (from: number, x: number, y: number) => (ms: number) => {
        const t = ramp(ms, from + 60, from + 420, eased.both), up = dent(ms, from, from + 460);
        return { x: x * t, y: y * t - 5 * up, turn: 9 * z * up, wide: 1 + 0.12 * up, seen: during(ms, from, from + 580) * (1 - ramp(ms, from + 440, from + 570, eased.even)) };
      };
      return {
        "0": { pivot: [32, 57], at: (ms) => jelly(0.035 * z * (knock(ms, one + 420, 3, 0.3) + knock(ms, two + 420, 3, 0.3))) },
        "2": { pivot: [16.5, 41], at: (ms) => (ms < two ? {} : { wide: ms < fresh ? 0.001 : tiny(spring(ms, fresh, 2.8, 0.34)), seen: ms < fresh ? 0 : 1 }) },
        "3": { pivot: [32, 21.5], at: (ms) => ({ seen: ms < one ? 1 : ramp(ms, two + 420, two + 440, eased.even), ...(ms > two + 420 ? jelly(0.16 * z * knock(ms, two + 420, 3, 0.28)) : { wide: 1 }) }) },
        "5": { pivot: [47.5, 41], at: (ms) => jelly(0.2 * z * knock(ms, one + 420, 3, 0.28)) },
        a: { pivot: [32, 21.5], at: carry(one, 15.5, 19.5) },
        b: { pivot: [16.5, 41], at: carry(two, 15.5, -19.5) },
      };
    },
  },
  // Getting there, getting there, done
  project: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how], done = 1000;
      const way = (ms: number) => 0.38 * ramp(ms, 240, 440, eased.both) + 0.24 * ramp(ms, 500, 660, eased.both) + 0.38 * ramp(ms, 740, done, eased.in);
      const folder = { pivot: [32, 52] as Spot, at: (ms: number) => ({ y: -4 * z * hop(ms, done + 20, done + 240), ...jelly(z * (0.07 * dent(ms, done - 140, done + 40) + 0.09 * dent(ms, done + 220, done + 400))) }) };
      return {
        "0": folder, "1": folder, "2": folder, "3": folder,
        "4": { pivot: [12.7, 34], at: (ms) => ({ ...(ms < 190 ? { seen: 1 - ramp(ms, 0, 160, eased.even), wide: 1 } : { wide: tiny(0.1 + 0.9 * way(ms)), seen: ms > 230 ? 1 : 0 }), tall: 1, y: folder.at(ms).y }) },
        "5": { pivot: [46, 46], at: (ms) => (ms < 170 ? { wide: tiny(1 - ramp(ms, 0, 150, eased.in)) } : { wide: tiny(spring(ms, done, 2.8, 0.28)), turn: -60 * (1 - spring(ms, done, 2.6, 0.45)), seen: ms < done ? 0 : 1 }) },
      };
    },
  },
  // Tap, tap, tap on the glass: you had not forgotten, had you?
  reminder: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], taps = [300, 520, 740];
      const hit = (ms: number, n: number) => taps.reduce((sum, t, i) => sum + (0.7 + 0.25 * i) * (ms > t ? knock(ms, t, n, 0.35) : 0), 0);
      const up = (ms: number) => ramp(ms, 60, 220, eased.out) * (1 - ramp(ms, 230, 300, eased.in)) + hop(ms, 300, 520) * 0.8 + hop(ms, 520, 740);
      return {
        "0": { pivot: [29, 56], at: (ms) => ({ turn: -5.5 * z * hit(ms, 3), x: -1.4 * z * hit(ms, 3) }) },
        "1": { pivot: [47, 17], at: (ms) => ({ x: 6.5 * z * up(ms) - 2.6 * z * dent(ms, 740, 940), y: -7.5 * z * up(ms) + 2.6 * z * dent(ms, 740, 940), turn: 13 * z * up(ms), wide: 1 + 0.17 * z * taps.reduce((sum, t) => sum + dent(ms, t - 30, t + 110), 0) }) },
      };
    },
  },
  // Rolls along the days, and leaves something in each
  schedule: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how];
      const x = (ms: number) => -30 * (ramp(ms, 60, 600, eased.both) - ramp(ms, 740, 1300, eased.both));
      const day = (at: number, y: number) => ({ pivot: [at, y] as Spot, at: (ms: number) => {
        const edge = 44 + x(ms);
        return ms < 670 ? { seen: edge < at + 3 ? 0 : 1 } : { wide: tiny(edge > at ? spring(ms, back(at), 3, 0.28) : 0), seen: edge > at ? 1 : 0 };
      } });
      const back = (at: number) => { let t = 740; while (44 + x(t) < at && t < 1300) t += 5; return t - 20; };
      return {
        "0": { pivot: [30, 54], at: (ms) => jelly(0.05 * z * knock(ms, 1290, 3, 0.3)) },
        "4": day(16, 33), "5": day(16, 44), "6": day(26, 33),
        "7": { pivot: [44, 43], at: (ms) => ({ x: x(ms) + 1.6 * z * knock(ms, 1280, 3, 0.3), turn: (x(ms) / 15) * 57.3 }) },
      };
    },
  },
  // One is waiting, and then the other one joins
  meeting: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how], joins = 780;
      const alone = (ms: number) => ramp(ms, 80, 340, eased.both) - spring(ms, joins, 2.5, 0.5);
      return {
        "1": { pivot: [8.5, 27], at: (ms) => ({ wide: 1 + 1.09 * alone(ms), tall: 1 }) },
        "2": { pivot: [19.75, 42], at: (ms) => ({ x: 12.25 * alone(ms), wide: 1 + 0.15 * clamp(alone(ms)), turn: 9 * z * (dent(ms, 420, 580) - dent(ms, 580, 740)) }) },
        "3": { pivot: [55.5, 27], at: (ms) => ({ wide: tiny(1 - alone(ms)), tall: 1, seen: alone(ms) > 0.97 ? 0 : 1 }) },
        "3.1": { pivot: [44.25, 42], at: (ms) => ({ y: -3.4 * z * (hop(ms, joins + 230, joins + 370) + 0.6 * hop(ms, joins + 370, joins + 480)) }) },
      };
    },
  },
  // The brackets open, and line by line the code jumps out of them
  code: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], first = 260, beat = 130, long = 330;
      const places: Spot[] = [[17.5, 15.2], [37.5, 15.2], [26.5, 24.7], [21.5, 34.2], [16, 43.7]];
      const kick = (ms: number) => places.reduce((sum, _, i) => sum + dent(ms, first + beat * i - 60, first + beat * i + 110), 0);
      const tile = (ms: number) => jelly(0.09 * z * kick(ms));
      const bracket = (way: number) => ({ pivot: [44, 46.5] as Spot, at: (ms: number) => ({ x: 2.6 * way * z * kick(ms), ...tile(ms) }) });
      return {
        "0": { pivot: [29, 52], at: (ms) => jelly(0.05 * z * knock(ms, first + 4 * beat + long, 3, 0.3)) },
        ...Object.fromEntries(places.map(([x, y], i) => {
          const go = first + beat * i, land = go + long;
          return [String(1 + i), { pivot: [x, y] as Spot, at: (ms: number) => {
            if (ms < go) return { wide: tiny(1 - ramp(ms, 25 * (4 - i), 110 + 25 * (4 - i), eased.in)), seen: ms < 220 ? 1 : 0 };
            const t = ramp(ms, go, land, eased.even);
            return { x: (42 - x) * (1 - t), y: (45 - y) * (1 - t) - 13 * 4 * t * (1 - t), turn: 50 * z * t * (1 - t) * 2, wide: tiny(0.25 + 0.75 * ramp(ms, go + 60, land, eased.out) + 0.22 * z * dent(ms, land - 10, land + 170)), tall: tiny(0.5 + 0.5 * ramp(ms, go, land, eased.out) - 0.25 * z * dent(ms, land - 10, land + 170)) };
          } }];
        })),
        "6": { pivot: [44, 59], at: tile },
        "7": bracket(-1), "8": bracket(1), "9": { pivot: [44, 46.5], at: tile },
      };
    },
  },
  // Typed, sent, and it is ready for the next one
  terminal: {
    ms: 1700,
    cast: (p) => [line("M31 38H43", p.paper.light, 4.4), group("translate(0)", line("M16 31L24 38L16 45", p.green.light, 4.4), line("M31 38H43", p.paper.light, 4.4))],
    tracks: (how) => {
      const z = zest[how], sent = 960;
      const typed = (ms: number) => [160, 290, 400, 560, 680].reduce((sum, t) => sum + 0.2 * ramp(ms, t, t + 50, eased.even), 0);
      const next = (ms: number) => (ms < sent ? 0 : 12 * (1 - spring(ms, sent + 40, 2.6, 0.5)));
      return {
        "0": { pivot: [32, 54], at: (ms) => jelly(0.05 * z * dent(ms, sent - 40, sent + 140)) },
        "4": { at: (ms) => ({ y: next(ms), seen: ms < sent ? 1 : ramp(ms, sent + 50, sent + 170, eased.even) }) },
        "5": { at: (ms) => ({ x: ms < sent ? 12 * typed(ms) : 0, y: next(ms), seen: ms < sent ? 1 : ramp(ms, sent + 50, sent + 170, eased.even) * (1 - during(ms, 1290, 1390)) }) },
        a: { at: (ms) => ({ drawn: typed(ms), seen: during(ms, 165, sent) }) },
        b: { at: (ms) => ({ y: -12 * ramp(ms, sent, sent + 240, eased.out), seen: during(ms, sent, sent + 240) * (1 - ramp(ms, sent + 40, sent + 220, eased.even)) }) },
      };
    },
  },
  // Up go the wing cases, off the ground for a moment, and down
  bug: {
    ms: 1700,
    cast: (p) => [behind(5, group("rotate(38 32 26)", oval(32, 45, 6.5, 19, p.sky.light, p.sky.line, 2))), behind(5, group("rotate(-38 32 26)", oval(32, 45, 6.5, 19, p.sky.light, p.sky.line, 2)))],
    tracks: (how) => {
      const z = zest[how], open = 160, land = 1130;
      const spread = (ms: number) => spring(ms, open, 2.6, 0.42) - ramp(ms, land - 40, land + 120, eased.both) * spring(ms, open, 2.6, 0.42);
      const fly = (ms: number) => ramp(ms, 380, 620, eased.out) - ramp(ms, 900, land, eased.in);
      const body = (ms: number) => ({ y: -8 * fly(ms) + 1.6 * z * dent(ms, land, land + 180), x: 2.6 * z * Math.sin(ms / 88) * fly(ms), turn: 5 * z * Math.sin(ms / 88) * fly(ms) });
      const mid: Spot = [32, 40], a = (deg: number) => (deg * Math.PI) / 180;
      const hung = (ms: number, spin: number) => { const b = body(ms); return { x: b.x + 16 * Math.sin(a(b.turn)), y: b.y + 16 * (1 - Math.cos(a(b.turn))), turn: b.turn + spin }; };
      const legs = (way: number) => ({ pivot: mid, at: (ms: number) => ({ ...body(ms), wide: 1 - 0.16 * fly(ms), tall: 1 + 0.1 * z * dent(ms, land, land + 160) + way * 0.05 * fly(ms) }) });
      const wing = (way: number) => ({ pivot: [32, 26] as Spot, at: (ms: number) => ({ ...hung(ms, way * (32 * (1 - clamp(spread(ms))) - 14 * Math.sin(ms / 13) * fly(ms) - 24 * clamp(spread(ms)))), seen: spread(ms) > 0.05 ? 1 : 0 }) });
      return {
        "0": legs(1), "1": legs(-1), "2": { pivot: mid, at: body }, "3": { pivot: mid, at: body }, "4": { pivot: mid, at: body },
        "5": { pivot: [32, 24], at: (ms) => hung(ms, 44 * spread(ms)) },
        "6": { pivot: [32, 24], at: (ms) => hung(ms, -44 * spread(ms)) },
        a: wing(-1), b: wing(1),
      };
    },
  },
  // Leaves the trunk, and goes its own way
  branch: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], go = 260, end = 760;
      const way = (ms: number) => ramp(ms, go, end, eased.both);
      return {
        "0": { at: (ms) => (ms < go ? { seen: 1 - ramp(ms, 0, 130, eased.even), drawn: ms < 150 ? 1 : 0 } : { drawn: way(ms), seen: way(ms) > 0.01 ? 1 : 0 }) },
        "3": { pivot: [17, 49], at: (ms) => ({ wide: 1 + 0.24 * z * dent(ms, 120, go + 120) - 0.07 * z * dent(ms, go + 100, go + 280) }) },
        "4": { pivot: [47, 15], at: (ms) => {
          if (ms < go - 40) return { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 130 ? 1 : 0 };
          const { x, y } = outward(way(ms));
          return { x, y: y - 2.4 * z * knock(ms, end - 30, 2.8, 0.28), wide: tiny(0.45 * ramp(ms, go - 40, go + 60, eased.out) + 0.25 * way(ms) + 0.3 * spring(ms, end - 40, 2.8, 0.26)) };
        } },
      };
    },
  },
  // Goes home along its own line, and the two are one
  merge: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], go = 120, home = 640, again = 1040;
      const out = (ms: number) => 1 - ramp(ms, go, home, eased.both);
      return {
        "0": { at: (ms) => (ms < again ? { drawn: out(ms), seen: out(ms) < 0.02 ? 0 : 1 } : { drawn: ramp(ms, again, again + 240, eased.out), seen: 1 }) },
        "1": { pivot: [17, 32], at: (ms) => ({ wide: 1 + 0.2 * z * knock(ms, home, 2.8, 0.28), tall: 1 }) },
        "2": { pivot: [17, 15], at: (ms) => ({ wide: 1 + 0.42 * z * dent(ms, home - 60, home + 230) - 0.1 * z * dent(ms, home + 200, home + 380) }) },
        "4": { pivot: [47, 49], at: (ms) => {
          if (ms >= home) return { wide: tiny(spring(ms, again + 130, 2.8, 0.28)), seen: ms < again + 130 ? 0 : 1 };
          const { x, y } = inward(out(ms));
          return { x, y: y + 2 * dent(ms, 0, go + 60), wide: 1 - 0.3 * ramp(ms, home - 180, home, eased.in) };
        } },
      };
    },
  },
};
