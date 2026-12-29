import { box, form, group, line, pearl } from "../parts";
import { dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, drop } from "./props";

/** Up and down again between two moments, 0 to 1 to 0. */
const arc = (ms: number, a: number, b: number) => { const t = ramp(ms, a, b, eased.even); return 4 * t * (1 - t); };
const boughs: Spot[] = [[20, 26], [41, 25], [15, 43], [47, 44]];
const steps = [0, 180, 360, 540, 720];

export const nature: Record<string, Score> = {
  // Squeezed, bang, and paper everywhere
  party: {
    ms: 1350,
    cast: (p) => [p.green, p.rose, p.sky, p.gold, p.violet, p.red].map((c, i) => behind(0, i % 2 ? pearl(30, 32, 2.8, c) : box(c, 27, 29.5, 6.4, 4.6, 1.2))),
    tracks: (how) => {
      const z = zest[how], bang = 260;
      const load = (ms: number) => ramp(ms, 0, bang - 40, eased.both) - ramp(ms, bang - 40, bang + 20, eased.in), kick = (ms: number) => knock(ms, bang, 3, 0.25);
      const cone = { pivot: [8, 56] as Spot, at: (ms: number) => ({ x: -4 * z * kick(ms), y: 4 * z * kick(ms), wide: 1 - 0.17 * z * load(ms) + 0.17 * z * kick(ms) }) };
      const bit = (x: number, y: number, late: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const away = ms < bang ? ramp(ms, 0, 130, eased.in) : 1 - spring(ms, bang + late, 2.5, 0.35); return { x: (24 - x) * away, y: (40 - y) * away, wide: tiny(1 - away), turn: -150 * away }; } });
      const scrap = (x: number, up: number, turn: number) => ({ pivot: [30, 32] as Spot, at: (ms: number) => { const t = ramp(ms, bang, 1080, eased.even); return { x: x * eased.out(t), y: -up * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 24 * t * t, turn: turn * t, tall: 0.35 + 0.65 * Math.abs(Math.cos(t * 9)), wide: 1, seen: during(ms, bang, 1080) * (1 - ramp(t, 0.72, 1, eased.even)) }; } });
      return { "0": cone, "1": cone, "2.0": bit(34, 18, 0), "2.1": bit(48, 30, 30), "2.2": bit(49, 14, 60), a: scrap(4, 34, 300), b: scrap(14, 38, 90), c: scrap(24, 34, -340), d: scrap(31, 26, 90), e: scrap(30, 14, 280), f: scrap(-4, 26, 90) };
    },
  },
  // The page is turned, and there is more of it
  news: {
    ms: 1150,
    cast: (p) => [behind(1, group("translate(0)", box(p.paper, 7, 10, 42, 44), line("M14 19H42M15 45H41M33 29H41M33 36H41", p.slate.line, 3), box(p.blue, 13, 25, 15, 15, 3)))],
    tracks: (how) => {
      const z = zest[how], over = 520;
      const open = (ms: number) => ramp(ms, 60, over, eased.in);
      const page = { pivot: [7, 54] as Spot, at: (ms: number) => (ms > over + 20 ? { seen: ms < 900 ? 0 : 1 } : { wide: tiny(Math.cos((open(ms) * Math.PI) / 2)), skew: -24 * Math.sin(open(ms) * Math.PI * 0.9), seen: ms > over ? 0 : 1 }) };
      const under = { pivot: [32, 54] as Spot, at: (ms: number) => ({ ...jelly(0.09 * z * knock(ms, over, 3.2, 0.27)), seen: during(ms, 10, 945) }) };
      return { "0": { pivot: [32, 54], at: (ms) => ({ x: 2.5 * z * knock(ms, over, 3.2, 0.27) }) }, "1": page, "2": page, "3": page, a: under };
    },
  },
  // Raised, held, and set down on the new king
  premium: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], down = 660;
      const up = (ms: number) => ramp(ms, 60, 330, eased.out) - ramp(ms, 460, down, eased.in);
      const press = (ms: number) => 0.09 * dent(ms, 0, 170) + 0.2 * knock(ms, down, 2.9, 0.27);
      return {
        all: { pivot: [32, 55], at: (ms) => ({ y: -11 * up(ms), ...jelly(z * press(ms)) }) },
        "0": { pivot: [32, 50], at: (ms) => ({ tall: 1 + z * (0.05 * up(ms) - 0.16 * knock(ms, down + 40, 3, 0.25)), wide: 1 + 0.05 * z * knock(ms, down + 40, 3, 0.25) }) },
        "2": { pivot: [32, 35], at: (ms) => ({ y: 1.5 * z * knock(ms, down, 3, 0.25), wide: 1 + 0.55 * z * knock(ms, down + 60, 2.6, 0.25) }) },
      };
    },
  },
  // Up on its stalk, and open one petal after another
  flower: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], shut = 200;
      const stalk = (ms: number) => 1 - 0.62 * (ramp(ms, 0, shut, eased.in) - spring(ms, 230, 2.4, 0.4));
      const petal = (i: number) => ({ pivot: [32, 25] as Spot, at: (ms: number) => ({ wide: tiny(1 - 0.75 * ramp(ms, 0, shut - 30, eased.in) + 0.75 * spring(ms, 420 + 55 * i, 2.9, 0.35)), turn: -30 * (ramp(ms, 0, shut, eased.in) - ramp(ms, 420 + 55 * i, 600 + 55 * i, eased.out)) }) });
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ tall: stalk(ms), wide: 0.55 + 0.45 * stalk(ms) }) },
        "1": { pivot: [32, 25], at: (ms) => ({ y: 20.5 * (1 - stalk(ms)), turn: 7 * z * knock(ms, 860, 2.4, 0.25) }) },
        ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`1.${i}`, petal(i)])),
        "1.8": { pivot: [32, 25], at: (ms) => ({ wide: 1 - 0.3 * ramp(ms, 0, shut, eased.in) + 0.3 * spring(ms, 400, 2.8, 0.35) }) },
      };
    },
  },
  // Rain lands on it as if it were a trampoline
  mushroom: {
    ms: 1300,
    cast: (p) => [drop(p.sky, 24, 3), drop(p.sky, 42, 3)],
    tracks: (how) => {
      const z = zest[how], hits = [220, 520];
      const sag = (ms: number) => hits.reduce((n, at) => n + knock(ms, at, 3.1, 0.24), 0), side = (ms: number) => knock(ms, hits[1], 3.1, 0.24) - knock(ms, hits[0], 3.1, 0.24);
      const rain = (hit: number, way: number) => ({ pivot: [way < 0 ? 24 : 42, 3] as Spot, at: (ms: number) => {
        if (ms < hit) { const t = ramp(ms, hit - 200, hit, eased.in); return { y: -14 + 18 * t, seen: ramp(ms, hit - 200, hit - 130, eased.even) }; }
        const t = ramp(ms, hit, hit + 520, eased.even);
        return { x: way * 27 * t, y: 4 - 62 * t + 108 * t * t, turn: way * (150 - 150 * Math.min(1, t * 1.3)), wide: 0.8, seen: 1 - ramp(t, 0.78, 1, eased.even) };
      } });
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ tall: 1 - 0.13 * z * sag(ms), wide: 1 + 0.09 * z * sag(ms) }) },
        "1": { pivot: [32, 38], at: (ms) => ({ y: 5 * z * sag(ms), tall: 1 - 0.26 * z * sag(ms), wide: 1 + 0.08 * z * sag(ms), turn: 7 * z * side(ms) }) },
        a: rain(hits[0], -1),
        b: rain(hits[1], 1),
      };
    },
  },
  // A balloon drifts by, and that is the end of the balloon
  cactus: {
    ms: 1350,
    cast: (p) => [
      behind(0, group("translate(0)", line("M52 6Q55 13 51 19", p.rose.line, 1.8), form(p.rose, "M52 -13C60 -13 62 -3 57 2Q54 5 52 6Q50 5 47 2C42 -3 44 -13 52 -13Z", "M48 -6Q48.5 -9 51 -9.6"))),
      ...[0, 1, 2, 3, 4].map((i) => pearl(52, 2, i % 2 ? 2.8 : 3.6, p.rose)),
    ],
    tracks: (how) => {
      const z = zest[how], pop = 560;
      const bit = (i: number) => { const a = ((-162 + 36 * i) * Math.PI) / 180; return { pivot: [52, 2] as Spot, at: (ms: number) => { const t = ramp(ms, pop, pop + 360, eased.out); return { x: 17 * Math.cos(a) * t, y: 15 * Math.sin(a) * t + 9 * t * t, wide: tiny(1.1 - t), seen: during(ms, pop, pop + 350) }; } }; };
      return {
        "0": { pivot: [32, 43], at: (ms) => ({ turn: z * (3 * dent(ms, 330, pop + 60) - 11 * knock(ms, pop, 3.1, 0.24)), tall: 1 - 0.09 * z * knock(ms, pop, 3.1, 0.27) }) },
        a: { pivot: [52, 6], at: (ms) => { const far = 1 - ramp(ms, 0, pop - 20, eased.both); return { x: 14 * far, y: -9 * far + 3 * (1 - far), turn: 13 * Math.sin(ms / 130) * far, wide: (0.75 + 0.25 * ramp(ms, 0, 240, eased.out)) * (1 + 0.16 * ramp(ms, pop - 60, pop, eased.in)), seen: during(ms, 0, pop) * ramp(ms, 0, 110, eased.even) }; } },
        ...Object.fromEntries(["b", "c", "d", "e", "f"].map((name, i) => [name, bit(i)])),
      };
    },
  },
  // Weighed down by snow, until it shrugs the lot off
  tree: {
    ms: 1400,
    cast: (p) => boughs.map(([x, y]) => group("translate(0)", pearl(x, y, 5, p.paper))),
    tracks: (how) => {
      const z = zest[how], off = 720, lands = [90, 200, 310, 420];
      const load = (ms: number) => lands.reduce((n, at) => n + 0.25 * spring(ms, at + 60, 3.4, 0.35), 0) - spring(ms, off, 2.8, 0.2);
      const snow = ([x, y]: Spot, i: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => {
        const way = x < 32 ? -1 : 1, down = 0.17 * z * (56 - y) * load(Math.min(ms, off)), t = ramp(ms, off + 20, off + 420, eased.even);
        return { x: way * 24 * t, y: -20 * (1 - ramp(ms, lands[i] - 90, lands[i] + 70, eased.in)) + down - 46 * t + 78 * t * t, wide: 1.25 - 0.25 * t, tall: 0.85 + 0.15 * t, seen: ramp(ms, lands[i] - 90, lands[i] - 30, eased.even) * (1 - ramp(t, 0.75, 1, eased.even)) };
      } });
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ tall: 1 - 0.08 * z * load(ms) }) },
        "1": { pivot: [32, 56], at: (ms) => ({ tall: 1 - 0.17 * z * load(ms), wide: 1 + 0.06 * z * load(ms) }) },
        ...Object.fromEntries(["a", "b", "c", "d"].map((name, i) => [name, snow(boughs[i], i)])),
      };
    },
  },
  // Four hops up the ridge, and the flag goes in
  mountain: {
    ms: 1600,
    cast: (p) => [behind(1, group("translate(0)", form(p.red, "M29 -3L41 1.5L29 6Z"), line("M29 -3V13", p.slate.line, 2.8))), pearl(6, 47, 4, p.red)],
    tracks: (how) => {
      const z = zest[how], top = 720;
      const climb = (ms: number) => steps.slice(1).reduce((n, at, i) => n + 0.25 * ramp(ms, steps[i] + 50, at, eased.even), 0), hopping = (ms: number) => steps.slice(1).reduce((n, at, i) => n + arc(ms, steps[i] + 50, at), 0);
      const thud = (ms: number) => knock(ms, top + 130, 3.2, 0.27);
      const hill = { pivot: [31, 53] as Spot, at: (ms: number) => jelly(0.07 * z * thud(ms)) };
      return {
        "0": { pivot: [46, 20], at: (ms) => ({ y: 2 * z * thud(ms) }) },
        "1": hill,
        "2": hill,
        a: { pivot: [29, 12], at: (ms) => ({ y: 18 * (1 - spring(ms, top, 2.8, 0.36) + ramp(ms, 1200, 1330, eased.in)), turn: 9 * z * thud(ms), seen: during(ms, top, 1340) }) },
        b: { pivot: [6, 47], at: (ms) => ({ x: 23 * climb(ms), y: -40 * climb(ms) - 6.5 * hopping(ms), wide: tiny(ramp(ms, 0, 60, eased.out) - ramp(ms, top + 10, top + 110, eased.in)), seen: during(ms, 5, top + 110) }) },
      };
    },
  },
  // Flutters up off the leaf, and settles with its wings open
  butterfly: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], down = 1000;
      const beat = (ms: number) => (ms < down ? 0.5 - 0.5 * Math.cos((2 * Math.PI * ms) / 200) : 0.6 * dent(ms, down, down + 260));
      const fly = (ms: number) => ramp(ms, 0, 240, eased.both) - ramp(ms, 740, down, eased.both);
      const wing = (side: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ wide: 1 - 0.68 * beat(ms), tall: 1 + 0.05 * beat(ms), turn: side * 9 * z * (0.5 - beat(ms)) * fly(ms) }) });
      return {
        all: { pivot: [32, 36], at: (ms) => ({ x: 7 * z * fly(ms) * Math.sin(ms / 128), y: fly(ms) * (-7 - 4 * z * beat(ms - 50)), turn: 13 * z * fly(ms) * Math.cos(ms / 128), wide: 1 - 0.1 * fly(ms) }) },
        "0": wing(-1),
        "1": wing(1),
      };
    },
  },
  // The dance that tells the others where the flowers are
  bee: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], end = 1350;
      const t = (ms: number) => 2 * Math.PI * ramp(ms, 60, end, eased.both), on = (ms: number) => ramp(ms, 0, 220, eased.both) - ramp(ms, end - 180, end, eased.both);
      const buzz = (ms: number) => Math.sin(ms / 11);
      const wing = (x: number, side: number) => ({ pivot: [x, 30] as Spot, at: (ms: number) => { const go = on(ms); return { tall: 1 - go * (0.28 + 0.27 * buzz(ms)), turn: side * 8 * go * buzz(ms) }; } });
      return {
        all: { pivot: [32, 34], at: (ms) => ({ x: 11 * z * Math.sin(t(ms)), y: -7 * z * Math.sin(2 * t(ms)) - 2 * on(ms), turn: z * (8 * Math.sin(ms / 34) * on(ms) - 9 * Math.cos(2 * t(ms)) * on(ms)), wide: 1 - 0.18 * on(ms) }) },
        "0.0": wing(25, -1),
        "0.1": wing(40, 1),
      };
    },
  },
};
