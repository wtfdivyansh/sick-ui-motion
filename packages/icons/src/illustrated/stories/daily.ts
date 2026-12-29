import { inTone, type Shape } from "../drawing";
import { box, dot, group, path } from "../parts";
import { dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { tiny, zest } from "./post";
import { behind, hearts, sparks } from "./props";

/** Out from the middle in one go, gone before it slows. */
const burst = (from: number, x: number, y: number) => ({
  pivot: [32, 32] as [number, number],
  at: (ms: number) => {
    const t = ramp(ms, from, from + 420, eased.out);
    return { x: x * t, y: y * t, wide: 1, seen: ms < from || ms > from + 420 ? 0 : 1 - ramp(ms, from + 250, from + 420, eased.even) };
  },
});

/** The ones everybody uses. */
export const daily: Record<string, Score> = {
  // The roof jumps off its walls, the door flies open on a lit room, and both come down with a bang
  home: {
    ms: 1200,
    cast: (p) => [behind(1, box(p.gold, 25, 36, 15, 20, 3)), behind(1, path("M27 38H38V55H27Z", p.gold.light))],
    tracks: (how) => {
      const z = zest[how], land = 430, shut = 640;
      const door = (ms: number) => (ms < 540 ? 1 - 0.78 * spring(ms, 130, 3, 0.4) : 0.22 + 0.78 * ramp(ms, 540, shut, eased.in) - 0.13 * dent(ms, shut, shut + 130));
      const lit = (ms: number) => (ms > 110 && ms < shut ? 1 : 0);
      return {
        all: { pivot: [32, 56], at: (ms) => jelly(z * (0.15 * dent(ms, 0, 180) + 0.22 * knock(ms, land, 3.6, 0.2))) },
        a: { at: (ms) => ({ seen: lit(ms) }) },
        b: { at: (ms) => ({ seen: lit(ms) }) },
        "1": { pivot: [25, 46], at: (ms) => ({ wide: Math.max(0.14, door(ms)), tall: 1 }) },
        "2": { pivot: [32, 24], at: (ms) => ({ y: -15 * z * hop(ms, 100, land) - 3 * z * hop(ms, land, land + 170), turn: -11 * z * dent(ms, 100, land) + 5 * z * knock(ms, land, 4, 0.2) }) },
      };
    },
  },
  // One quick loop over the page, then it has found it
  search: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], found = 470;
      return {
        "0": {
          pivot: [26, 25],
          at: (ms) => {
            const way = ramp(ms, 40, found, eased.soft), a = way * 2 * Math.PI, wide = 9.5 * z;
            return {
              x: wide * Math.sin(a),
              y: wide * (Math.cos(a) - 1) * 0.8,
              turn: z * (-14 * dent(ms, 60, found) + 12 * knock(ms, found, 3.2, 0.2)),
              wide: 1 - 0.1 * dent(ms, 0, 200) + 0.26 * z * knock(ms, found - 20, 2.9, 0.2),
            };
          },
        },
      };
    },
  },
  // Winds back against its spring, lets go, and overshoots
  settings: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 170;
      return {
        "0": {
          pivot: [32, 32],
          at: (ms) => ({ turn: -26 * z * ramp(ms, 0, go, eased.out) + (360 + 26 * z) * spring(ms, go, 1.75, 0.55), wide: 1 - 0.11 * dent(ms, 0, go + 60) + 0.13 * z * knock(ms, go, 3, 0.16) }),
        },
      };
    },
  },
  // Lid up, paper in, lid down hard enough to rattle
  trash: {
    ms: 1250,
    cast: (p) => [behind(0, group("translate(0)", path("M22 27L28 21L33 24L40 22L42 30L39 34L41 39L33 42L27 39L21 40L23 33Z", p.paper.base, p.paper.line, 2.2), path("M28 21L33 24L31 32L23 33Z", p.paper.shade), path("M31 32L39 34L33 42Z", p.paper.shade)))],
    tracks: (how) => {
      const z = zest[how], caught = 450, shut = 610;
      const open = (ms: number) => (ms < 490 ? spring(ms, 40, 3, 0.38) : 1 - ramp(ms, 490, shut, eased.in));
      return {
        all: { pivot: [32, 57], at: (ms) => jelly(z * (0.09 * dent(ms, 0, 130) + 0.13 * dent(ms, caught - 40, caught + 110) + 0.22 * knock(ms, shut, 3.8, 0.2))) },
        "2": { pivot: [54, 21], at: (ms) => ({ turn: 46 * open(ms) + 7 * z * dent(ms, shut + 20, shut + 160), y: -4 * open(ms) }) },
        a: {
          pivot: [32, 31],
          at: (ms) => {
            const t = ramp(ms, 60, caught, eased.even);
            return { x: -36 * (1 - t), y: -30 + 34 * t * t - 74 * t * (1 - t) * 0.42, turn: 300 * t, seen: ms > 60 && ms < caught + 30 ? ramp(ms, 60, 120, eased.even) : 0 };
          },
        },
      };
    },
  },
  // Hauled up, dropped, and the tray it hits gives way and throws it back
  download: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], hit = 330, again = 560;
      const up = (ms: number) => (ms < 170 ? 12 * z * ramp(ms, 0, 170, eased.out) : 12 * z * fall(ms, 170, hit)) + 6 * z * hop(ms, hit, again);
      const tray = (ms: number) => 5.5 * z * knock(ms, hit, 3.4, 0.2) + 2.4 * z * knock(ms, again, 4, 0.22);
      return {
        "0": { pivot: [32, 49], at: (ms) => ({ y: tray(ms), wide: 1 + 0.13 * z * knock(ms, hit, 3.4, 0.2), tall: 1 - 0.2 * z * knock(ms, hit, 3.4, 0.2) }) },
        "1": { pivot: [32, 43], at: (ms) => ({ y: tray(ms) - up(ms), ...jelly(z * (0.34 * dent(ms, hit - 15, hit + 120) + 0.16 * dent(ms, again - 10, again + 100) - 0.14 * dent(ms, 130, hit))) }) },
      };
    },
  },
  // Pressed together into one, then the copy springs out and its lines run in
  copy: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], press = 180;
      const together = (ms: number) => (ms < press ? ramp(ms, 0, press, eased.in) : 1 - spring(ms, press + 40, 2.8, 0.28));
      const squeeze = (ms: number) => 0.17 * z * dent(ms, press - 40, press + 130);
      return {
        "0": { pivot: [25, 27], at: (ms) => ({ x: 5 * together(ms), y: 5 * together(ms), wide: 1 - squeeze(ms) }) },
        "1.0": { pivot: [38, 38], at: (ms) => ({ x: -8 * together(ms), y: -7 * together(ms), wide: 1 - squeeze(ms), turn: 7 * z * knock(ms, press + 40, 2.8, 0.22) }) },
        "1.1": {
          pivot: [38, 38],
          at: (ms) => ({ x: -8 * together(ms), y: -7 * together(ms), wide: 1 - squeeze(ms), turn: 7 * z * knock(ms, press + 40, 2.8, 0.22), drawn: ms < 60 ? 1 : ramp(ms, press + 90, press + 430, eased.soft), seen: ms > 60 && ms < press + 90 ? 0 : 1 }),
        },
      };
    },
  },
  // Lub, dub, and the second one is hard enough to shake a few loose
  heart: {
    ms: 1100,
    cast: (p) => hearts(p.red),
    tracks: (how) => {
      const z = zest[how], dub = 290;
      const swell = (ms: number) => z * (0.15 * dent(ms, 60, 230) - 0.12 * dent(ms, 200, dub + 40) + 0.36 * knock(ms, dub, 3, 0.2));
      return {
        "0": { pivot: [32, 36], at: (ms) => ({ wide: 1 + swell(ms), tall: 1 + 0.8 * swell(ms), turn: 5 * z * knock(ms, dub, 3.4, 0.2) }) },
        a: burst(dub + 30, -9, -12),
        b: burst(dub + 60, 10, -13),
        c: burst(dub + 10, 1, -20),
      };
    },
  },
  // Leaps, twirls round once on its own axis and lands in a shower of sparks
  star: {
    ms: 1150,
    cast: (p) => sparks(p.gold, [14, 22, 4.5], [50, 22, 4.5], [32, 10, 4]),
    tracks: (how) => {
      const z = zest[how], up = 120, down = 560;
      return {
        "0": {
          pivot: [32, 34],
          at: (ms) => {
            const press = z * (0.2 * dent(ms, 0, up + 60) + 0.24 * knock(ms, down, 3.6, 0.2));
            const face = Math.cos(2 * Math.PI * ramp(ms, up, down, eased.soft));
            return { y: 21 * press - 17 * z * hop(ms, up, down), wide: (Math.abs(face) < 0.04 ? 0.04 * (face < 0 ? -1 : 1) : face) * (1 + press * 0.8), tall: 1 - press };
          },
        },
        a: burst(down, -15, -9),
        b: burst(down, 15, -9),
        c: burst(down + 30, 0, -15),
      };
    },
  },
  // The key turns, the shackle springs up, and then it is slammed shut
  lock: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], open = 190, shut = 610;
      const lift = (ms: number) => (ms < 510 ? spring(ms, open, 3.2, 0.3) : 1 - ramp(ms, 510, shut, eased.in));
      const turn = { pivot: [32, 38] as [number, number], at: (ms: number) => ({ turn: 90 * (ramp(ms, 30, open, eased.soft) - ramp(ms, shut, shut + 130, eased.out)) }) };
      return {
        all: { pivot: [32, 57], at: (ms) => ({ ...jelly(z * (-0.09 * knock(ms, open, 3.6, 0.22) + 0.24 * knock(ms, shut, 3.6, 0.2))), turn: 0 }) },
        "0": { pivot: [45, 26], at: (ms) => ({ y: -6 * lift(ms), turn: 12 * z * lift(ms) }) },
        "2": turn,
        "3": turn,
      };
    },
  },
  // Today is torn off, and the new page fills itself in
  calendar: {
    ms: 1200,
    cast: (p) => [
      group("translate(0)", inTone({ tint: 0 }, path("M9 29.4H55V51Q55 56 50 56H14Q9 56 9 51Z", p.paper.base, p.paper.line, 2.4)), ...[20, 32, 44].flatMap((x): Shape[] => [35, 46].map((y) => inTone({ tint: 1 }, dot(x, y, 3.6, x === 32 ? p.red.base : p.slate.base))))),
    ],
    tracks: (how) => {
      const z = zest[how], rip = 150;
      return {
        all: { pivot: [32, 10], at: (ms) => ({ turn: z * (3 * dent(ms, 0, rip + 40) - 8 * knock(ms, rip, 3, 0.18)), wide: 1, tall: 1 + 0.09 * dent(ms, 40, rip + 60) }) },
        ...Object.fromEntries(
          [20, 32, 44].flatMap((x, i) =>
            [35, 46].map((y, j) => {
              const from = 330 + 60 * i + 45 * j;
              return [String(3 + i * 2 + j), { pivot: [x, y] as [number, number], at: (ms: number) => ({ wide: tiny(ms < rip ? 1 : spring(ms, from, 3.4, 0.28)) }) }];
            })
          )
        ),
        a: {
          pivot: [13, 28],
          at: (ms) => {
            const off = ramp(ms, rip, rip + 420, eased.even);
            return { turn: 9 * ramp(ms, 40, rip, eased.in) + 52 * off, x: 9 * off, y: 3 * dent(ms, 40, rip + 60) + 46 * off * off, seen: ramp(ms, 0, 50) * (1 - ramp(ms, rip + 210, rip + 400, eased.even)) };
          },
        },
      };
    },
  },
};
