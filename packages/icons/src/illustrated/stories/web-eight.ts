import { box, line, pearl } from "../parts";
import { clamp, dent, eased, fall, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32];
const toLeft = rider("M32 51V38C32 28 15 33 15 23V13"), toRight = rider("M32 51V38C32 28 49 33 49 23V13");

export const webEight: Record<string, Score> = {
  // It reaches out until it touches all four sides, and lets go
  addsquare: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], touch = 300;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.07 * z * dent(ms, 0, 220) + 0.13 * z * dent(ms, touch - 40, touch + 190) - 0.06 * z * knock(ms, touch + 180, 3, 0.3) }) },
        "1": { pivot: mid, at: (ms) => ({ wide: 1 - 0.3 * dent(ms, 0, 190) + 0.86 * (ramp(ms, 130, touch, eased.out) - spring(ms, touch + 60, 2.9, 0.3)) }) },
      };
    },
  },
  // Quiet, and then somebody says something
  waveform: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries([7, 15.5, 24, 32, 40, 48.5, 57].map((x, i) => {
        const far = Math.abs(i - 3), from = 190 + 45 * far;
        return [String(i), { pivot: [x, 32] as Spot, at: (ms: number) => {
          const loud = ramp(ms, from, from + 90) * (1 - ramp(ms, 1000, 1240));
          const talk = 0.62 * Math.sin((ms - from) / 41 + 1.9 * i) * Math.cos((ms - from) / 97 + i);
          return { tall: tiny(1 - 0.72 * ramp(ms, 0, 130) + 0.72 * ramp(ms, from, from + 110) + z * loud * talk * (0.5 + 0.1 * far)), wide: 1 };
        } }];
      }));
    },
  },
  // Up the one line, and at the fork there are two of it
  fork: {
    ms: 1250,
    cast: (p) => [behind(3, pearl(32, 51, 5.4, p.gold)), behind(3, pearl(32, 51, 5.4, p.gold))],
    tracks: (how) => {
      const z = zest[how], go = 160, there = 560;
      const run = (ride: typeof toLeft, home: number) => ({ pivot: [32, 51] as Spot, at: (ms: number) => { const { x, y } = ride(ramp(ms, go, there, eased.soft)); return { x: x + home, y: y - 38, seen: during(ms, go, there + 20) }; } });
      const end = (x: number, y: number, at: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ y: -4 * z * knock(ms, at, 3, 0.27), wide: 1 + 0.3 * z * knock(ms, at, 3, 0.27) }) });
      return { a: run(toLeft, -17), b: run(toRight, 17), "3": end(15, 13, there - 20), "4": end(49, 13, there - 20), "5": { pivot: [32, 51], at: (ms) => jelly(z * (0.22 * dent(ms, 0, go + 30) - 0.16 * dent(ms, go, go + 200))) } };
    },
  },
  // Out at the top with a kick, and the next one climbs up the page
  uploadfile: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 150, out = 320, next = 400;
      const kick = (ms: number) => 5 * z * knock(ms, out - 60, 3, 0.28);
      const page = { pivot: [32, 58] as Spot, at: (ms: number) => ({ y: 0.6 * kick(ms), ...jelly(z * (0.05 * dent(ms, 0, go + 50) + 0.09 * knock(ms, out - 60, 3, 0.28))) }) };
      return {
        "0": page,
        "1": page,
        "2": { pivot: [31.5, 54], at: (ms) => ms < next - 20
          ? { y: 4 * dent(ms, 0, go + 40) - 34 * ramp(ms, go, out, eased.in), tall: 1 - 0.13 * dent(ms, 0, go) + 0.26 * dent(ms, go, out + 40), wide: 1 - 0.1 * dent(ms, go, out + 40), seen: 1 - ramp(ms, out - 50, out, eased.even) }
          : { y: 0.6 * kick(ms), tall: tiny(spring(ms, next, 2.8, 0.36)), wide: 0.55 + 0.45 * clamp(spring(ms, next, 2.8, 0.36)) } },
      };
    },
  },
  // Something on this side, something on that side, and it hangs level
  scale: {
    ms: 1650,
    cast: (p) => [behind(4, pearl(11, 30, 5.6, p.gold)), behind(4, pearl(53, 30, 5.6, p.gold))],
    tracks: (how) => {
      const z = zest[how], one = 230, two = 700, off = 1230;
      const tip = (ms: number) => 15 * z * (spring(ms, one, 2.3, 0.3) - spring(ms, two, 2.3, 0.3));
      const drop = (ms: number) => Math.sin((tip(ms) * Math.PI) / 180) * 22;
      const pan = (dir: number, x: number) => ({ pivot: [x, 16] as Spot, at: (ms: number) => ({ y: dir * drop(ms), x: 0, turn: -0.35 * dir * tip(ms) }) });
      const coin = (dir: number, land: number) => ({ at: (ms: number) => ({ y: ms < land ? -30 * fall(ms, land - 190, land) : dir * drop(ms), seen: during(ms, land - 190, off) * (1 - ramp(ms, off - 120, off, eased.even)) }) });
      const beam = { pivot: [32, 13] as Spot, at: (ms: number) => ({ turn: -tip(ms) }) };
      return { "2": beam, "3": beam, "4": pan(1, 11), "5": pan(-1, 53), a: coin(1, one), b: coin(-1, two) };
    },
  },
  // The fingers go down one after another, and all fly open again
  hand: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], open = 560;
      const finger = (x: number, i: number, lean: number) => ({ pivot: [x, 40] as Spot, at: (ms: number) => { const t = 1 - 0.62 * (ramp(ms, 20 + 85 * i, 170 + 85 * i, eased.both) - spring(ms, open, 3, 0.28)); return { tall: t, wide: 1, turn: lean * z * dent(ms, open, open + 260) }; } });
      return {
        "0": finger(20.5, 3, -9),
        "1": finger(29.5, 2, -3),
        "2": finger(38.5, 1, 3),
        "3": finger(47.5, 0, 9),
        "4": { pivot: [35, 60], at: (ms) => ({ ...jelly(z * (0.05 * dent(ms, 200, open + 30) - 0.08 * dent(ms, open, open + 200) + 0.05 * knock(ms, open + 180, 3, 0.3))) }) },
      };
    },
  },
  // Off, and on
  switch: {
    ms: 1300,
    cast: (p) => [behind(1, box(p.slate, 4, 15, 56, 34, 17))],
    tracks: (how) => {
      const z = zest[how], off = 60, on = 600;
      const way = (ms: number) => spring(ms, off, 3, 0.46) - spring(ms, on, 3, 0.4);
      const fast = (ms: number) => dent(ms, off, off + 220) + dent(ms, on, on + 230);
      return {
        "0": { pivot: mid, at: (ms) => ({ x: -1.8 * z * knock(ms, off + 130, 3, 0.3) + 1.8 * z * knock(ms, on + 130, 3, 0.3) }) },
        a: { at: (ms) => ({ x: -1.8 * z * knock(ms, off + 130, 3, 0.3), seen: ramp(ms, off + 50, off + 150, eased.even) * (1 - ramp(ms, on + 50, on + 150, eased.even)) }) },
        "1": { pivot: [43, 32], at: (ms) => ({ x: -22 * way(ms), wide: 1 + 0.3 * z * fast(ms), tall: 1 - 0.12 * z * fast(ms) }) },
      };
    },
  },
  // Nods, nods again, and that is a yes
  usercheck: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], yes = 520;
      const nod = (ms: number) => dent(ms, 40, 240) + dent(ms, 250, 450);
      return {
        "0.0": { pivot: [0, 23], at: (ms) => jelly(z * (0.05 * nod(ms) + 0.12 * knock(ms, yes + 130, 3, 0.28))) },
        "0.1": { pivot: [0, 2], at: (ms) => ({ y: 5.5 * z * nod(ms) + 3 * z * knock(ms, yes + 130, 3, 0.28), tall: 1 - 0.13 * z * nod(ms), wide: 1 + 0.03 * nod(ms) }) },
        "1": { pivot: [47, 35], at: (ms) => ({ drawn: ms < 90 ? 1 - ramp(ms, 0, 85, eased.in) : ramp(ms, yes, yes + 190, eased.soft), seen: ms < 78 || ms > yes + 12 ? 1 : 0, wide: 1 + 0.24 * z * knock(ms, yes + 150, 3, 0.28) }) },
      };
    },
  },
  // Ticked so hard that it swings on its hook
  clipboardcheck: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], tick = 170, end = 380;
      const swing = (ms: number) => 11 * z * knock(ms, end - 40, 2.3, 0.17) - 3 * z * dent(ms, 60, end);
      const on = (extra?: (ms: number) => object) => ({ pivot: [32, 6] as Spot, at: (ms: number) => ({ turn: swing(ms), ...extra?.(ms) }) });
      return { "0": on(), "1": on(), "2": on((ms) => ({ drawn: ms < 90 ? 1 - ramp(ms, 0, 85, eased.in) : ramp(ms, tick, end, eased.soft), seen: ms < 78 || ms > tick + 12 ? 1 : 0 })), "3": { pivot: [32, 6], at: (ms) => ({ turn: 0.35 * swing(ms) }) } };
    },
  },
  // Opened, something is jotted down, and it is shut
  notebook: {
    ms: 1450,
    cast: (p) => [behind(3, line("M12.5 9V55", p.violet.shade, 4))],
    tracks: (how) => {
      const z = zest[how], shut = 860, hit = 1030;
      const open = (ms: number) => ramp(ms, 0, 250, eased.both) - ramp(ms, shut, hit, eased.in);
      return {
        all: { pivot: [32, 58], at: (ms) => jelly(z * 0.11 * knock(ms, hit, 3.3, 0.28)) },
        "1": { at: (ms) => ({ drawn: ms < 200 ? 0 : ramp(ms, 260, 800, eased.soft), seen: ms > 272 ? 1 : 0 }) },
        "2": { pivot: [12, 32], at: (ms) => ({ wide: tiny(1 - open(ms)), tall: 1 + 0.1 * Math.sin(Math.PI * clamp(open(ms))), skew: -14 * Math.sin(Math.PI * clamp(open(ms))), seen: open(ms) < 0.985 ? 1 : 0 }) },
        a: { at: (ms) => ({ seen: during(ms, 215, shut + 30) }) },
      };
    },
  },
};
