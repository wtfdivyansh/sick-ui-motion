import { box, group, line, rect } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const finding: Record<string, Score> = {
  // A line on the page is marked, and lifted out as the quote
  cite: {
    ms: 1450,
    cast: (p) => [behind(1, rect(12, 19.4, 28, 7.6, 2.4, p.gold.base))],
    tracks: (how) => {
      const z = zest[how], lift = 560, home = 800;
      return {
        "0": { pivot: [26, 57], at: (ms) => jelly(0.06 * z * knock(ms, home, 3, 0.27)) },
        "2": { pivot: [43, 44], at: (ms) => {
          if (ms < lift) return { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 130 ? 1 : 0 };
          const t = ramp(ms, lift, home, eased.both), over = knock(ms, home, 3, 0.27);
          return { x: -17 * (1 - t), y: -20.8 * (1 - t) - 5 * z * dent(ms, lift, home), wide: 0.9 + 0.1 * t + 0.09 * z * over, tall: 0.3 + 0.7 * t - 0.09 * z * over, seen: 1 };
        } },
        a: { pivot: [12, 23], at: (ms) => ({ wide: tiny(ramp(ms, 170, 460, eased.soft)), tall: 1, seen: during(ms, 170, lift + 30) }) },
      };
    },
  },
  // The letter goes across, and is turned over into the other language
  translate: {
    ms: 1500,
    cast: (p) => [line("M35 49.5L42.5 33L50 49.5M38.4 44H46.6", p.red.shine, 3.5)],
    tracks: (how) => {
      const z = zest[how], land = 480, flip = 620, half = 740, done = 860;
      const over = (ms: number) => (ms < half ? 1 - ramp(ms, flip, half, eased.in) : ramp(ms, half, done, eased.out));
      const card = (ms: number) => ({ wide: tiny(over(ms)) + 0.12 * z * knock(ms, done, 3, 0.27), tall: 1 + 0.1 * z * dent(ms, flip, done) - 0.1 * z * dent(ms, land - 40, land + 110) - 0.05 * z * knock(ms, done, 3, 0.27) });
      const at: Spot = [42.5, 40.5];
      return {
        "0": { pivot: [20, 38], at: (ms) => jelly(0.1 * z * dent(ms, 70, 240)) },
        "1": { pivot: [20, 38], at: (ms) => jelly(0.1 * z * dent(ms, 70, 240)) },
        "2": { pivot: at, at: card },
        "3": { pivot: at, at: (ms) => (ms < half ? { wide: tiny(1 - ramp(ms, 0, 120, eased.in)), seen: ms < 120 ? 1 : 0 } : card(ms)) },
        a: { pivot: at, at: (ms) => {
          const t = ramp(ms, 170, land, eased.soft), flying = ms < land;
          return { x: -22 * (1 - t), y: -18 * (1 - t) - 11 * z * hop(ms, 170, land), ...(flying ? { wide: 1 } : card(ms)), seen: during(ms, 170, half) };
        } },
      };
    },
  },
  // Goes from place to place, and opens a page at each
  browse: {
    ms: 1900,
    cast: (p) =>
      ([[17, 21], [46, 17], [21, 45]] as Spot[]).map(([x, y], i) =>
        behind(1, group("translate(0)", box(p.paper, x - 10, y - 8.5, 20, 17, 3), rect(x - 8.6, y - 7.1, 17.2, 4.6, 1.6, [p.rose, p.violet, p.green][i].base), line(`M${x - 5.5} ${y + 1.4}H${x + 5.5}M${x - 5.5} ${y + 5}H${x + 1.5}`, p.paper.line, 1.8)))
      ),
    tracks: (how) => {
      const z = zest[how], stops: Spot[] = [[0, 0], [-17, -13], [12, -17], [-13, 11], [0, 0]];
      const taps = [300, 660, 1020], legs = [[60, 270], [390, 630], [750, 990], [1220, 1470]];
      const go = (ms: number, axis: 0 | 1) => legs.reduce((v, [a, b], i) => v + (stops[i + 1][axis] - stops[i][axis]) * ramp(ms, a, b, eased.both), 0);
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.045 * z * taps.reduce((n, at) => n + dent(ms, at - 40, at + 120), 0) }) },
        "1": { pivot: [34, 34], at: (ms) => ({ x: go(ms, 0), y: go(ms, 1), wide: 1 - 0.2 * z * taps.reduce((n, at) => n + dent(ms, at - 50, at + 90), 0) }) },
        ...Object.fromEntries(taps.map((at, i) => ["abc"[i], { pivot: [34 + stops[i + 1][0], 34 + stops[i + 1][1]] as Spot, at: (ms: number) => { const shut = 1260 + 60 * i; return { wide: tiny(spring(ms, at + 20, 3, 0.4) * (1 - ramp(ms, shut, shut + 130, eased.in))), seen: during(ms, at + 20, shut + 130) }; } }])),
      };
    },
  },
  // Leafs through the drawer until it has the right one
  retrieval: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], found = 800;
      const sheet = (order: number) => ({ pivot: [32, 58] as Spot, at: (ms: number) => ({ y: 7 * z * (dent(ms, 170 + 75 * order, 330 + 75 * order) + dent(ms, 470 + 75 * order, 630 + 75 * order)) + 1.6 * z * knock(ms, found + 60, 3.2, 0.27) }) });
      return {
        "0": sheet(2),
        "1": { pivot: [32, 45], at: (ms) => ({ y: 23 * (ramp(ms, 0, 170, eased.both) - spring(ms, found, 2.5, 0.36)), tall: 1 + 0.08 * z * dent(ms, found, found + 200) }) },
        "2": sheet(1),
        "3": sheet(0),
        "4": { pivot: [32, 59], at: (ms) => jelly(0.09 * z * knock(ms, found, 3, 0.27)) },
        "5": { pivot: [32, 59], at: (ms) => jelly(0.09 * z * knock(ms, found, 3, 0.27)) },
      };
    },
  },
  // Foot down: from nothing to flat out
  speed: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], top = 880;
      const flat = (ms: number) => dent(ms, top - 120, 1480) ** 0.6;
      return {
        "all": { pivot: [32, 34], at: (ms) => ({ x: 0.7 * z * flat(ms) * Math.sin(ms / 11) }) },
        "5": { pivot: [32, 34], at: (ms) => ({ turn: -186 * (ramp(ms, 0, 240, eased.both) - ramp(ms, 330, top, (t) => t * t * (1.9 - 0.9 * t))) + 9 * z * knock(ms, top, 4, 0.18) + 2.5 * z * flat(ms) * Math.sin(ms / 14) }) },
      };
    },
  },
  // Pulled apart so that each one shows, then dropped back in a pile
  layers: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], lands = [0, 660, 780];
      const apart = (i: number) => ({ pivot: [32, 57 - 11 * i] as Spot, at: (ms: number) => {
        const up = spring(ms, 40 + 50 * i, 2.4, 0.5) - ramp(ms, lands[i] - 150, lands[i], eased.in);
        const shoved = 2.4 * z * (knock(ms, lands[1], 3.4, 0.3) + (i < 2 ? knock(ms, lands[2], 3.4, 0.3) : 0));
        return i ? { y: -(i === 1 ? 8 : 16) * (ms < lands[i] ? up : spring(ms, 40 + 50 * i, 2.4, 0.5) - 1) + (ms > lands[i] ? shoved : 0), tall: 1 - 0.14 * z * knock(ms, lands[i], 3, 0.27) } : { y: shoved, tall: 1 - 0.1 * z * knock(ms, lands[1], 3, 0.27) };
      } });
      return { "0": apart(0), "1": apart(1), "2": apart(2) };
    },
  },
  // Jumps up and comes down on the sign, hard
  warning: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], bang = 430;
      const sign = (ms: number) => ({ x: 2.6 * z * knock(ms, bang, 6.5, 0.12), ...jelly(z * (0.13 * dent(ms, bang - 20, bang + 170) - 0.05 * dent(ms, 60, 260))) });
      return {
        "0": { pivot: [32, 55], at: sign },
        "1": { pivot: [32, 50], at: (ms) => (ms < bang
          ? { y: -6 * z * ramp(ms, 60, 270, eased.out) * (1 - ramp(ms, 290, bang, eased.in)), tall: 1 - 0.22 * z * dent(ms, 0, 130) + 0.16 * z * dent(ms, 100, bang), wide: 1 + 0.12 * z * dent(ms, 0, 130) - 0.1 * z * dent(ms, 100, bang) }
          : { ...sign(ms), ...jelly(0.42 * z * knock(ms, bang, 3, 0.27)) }) },
      };
    },
  },
  // Pulled, pushed home, and what it is plugged into wakes up
  plugin: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], home = 600;
      const out = (ms: number) => -10 * (ramp(ms, 0, 260, eased.both) - ramp(ms, 440, home, eased.in)) + 2.4 * z * knock(ms, home, 3.2, 0.27);
      const block = (ms: number) => jelly(z * (0.16 * dent(ms, home - 20, home + 170) - 0.05 * knock(ms, home + 160, 3, 0.27)));
      return {
        "0": { pivot: [50, 4], at: (ms) => ({ y: out(ms) }) },
        "1": { at: (ms) => ({ y: out(ms) }) },
        "2": { pivot: [32, 32], at: (ms) => ({ y: out(ms), ...jelly(0.1 * z * dent(ms, home, home + 180)) }) },
        "3": { pivot: [32, 59], at: block },
        "4": { pivot: [32, 48.5], at: (ms) => { const lit = spring(ms, home + 40, 2.6, 0.3); return { wide: 1 - 0.55 * (ramp(ms, 60, 240, eased.both) - lit), turn: 90 * ramp(ms, home + 40, home + 460, eased.out) - 90 * ramp(ms, 60, 240, eased.both) }; } },
      };
    },
  },
  // It starts to play, and one after another they come to watch
  views: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const seat = (x: number, at: number) => ({ pivot: [x, 60] as Spot, at: (ms: number) => {
        if (ms < at) return { y: 14 * ramp(ms, 0, 150, eased.in), tall: tiny(1 - ramp(ms, 0, 150, eased.in)), wide: 1, seen: ms < 150 ? 1 : 0 };
        const up = spring(ms, at, 2.6, 0.38);
        return { y: 9 * (1 - up), tall: 0.45 + 0.55 * up, wide: 1.1 - 0.1 * up, seen: ramp(ms, at, at + 60, eased.even) };
      } });
      return {
        "0": { pivot: [32, 43], at: (ms) => jelly(0.05 * z * knock(ms, 260, 3, 0.27)) },
        "0.1": { pivot: [32.5, 21.6], at: (ms) => ({ wide: 1 - 0.3 * z * dent(ms, 150, 330) + 0.12 * z * knock(ms, 320, 3, 0.27) }) },
        "1": seat(13.5, 400),
        "3": seat(32, 560),
        "2": seat(50.5, 720),
      };
    },
  },
  // A desk that goes up to stand at, with everything on it
  workspace: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how];
      const up = (ms: number) => 9 * (ramp(ms, 40, 420, eased.both) - ramp(ms, 860, 1200, eased.both));
      const jolt = (ms: number) => knock(ms, 400, 3.4, 0.27) - knock(ms, 1180, 3.4, 0.27);
      const ride = (loose: number) => ({ at: (ms: number) => ({ y: -up(ms) - loose * z * (hop(ms, 390, 560) + 0.7 * hop(ms, 1180, 1320)) }) });
      return {
        "0": { pivot: [32, 47], at: (ms) => ({ y: -up(ms) }) },
        "1": { pivot: [32, 57], at: (ms) => ({ wide: 1, tall: 1 + up(ms) / 10 }) },
        "2": ride(0),
        "3": { pivot: [26, 38], at: (ms) => ({ y: -up(ms), turn: 2.5 * z * jolt(ms) }) },
        "4": { pivot: [26, 38], at: (ms) => ({ y: -up(ms), turn: 2.5 * z * jolt(ms) }) },
        "5": { pivot: [51, 28], at: (ms) => ({ y: -up(ms) - 3 * z * (hop(ms, 390, 560) + 0.7 * hop(ms, 1180, 1320)), turn: 9 * z * jolt(ms), tall: 1 + 0.06 * z * jolt(ms) }) },
        "6": ride(3),
      };
    },
  },
};
