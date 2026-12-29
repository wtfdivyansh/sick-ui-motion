import { box, form, group, line, oval, pearl } from "../parts";
import { dent, eased, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, puff } from "./props";

const fuse = rider("M36 23Q41 8 48 14");
/** The jagged edge of a bang. */
const spiky = (out: number, inside: number) => `M${Array.from({ length: 20 }, (_, i) => { const a = (i * Math.PI) / 10, r = i % 2 ? inside : out * (i % 4 ? 0.84 : 1); return `${(30 + r * Math.sin(a)).toFixed(1)} ${(34 - r * Math.cos(a)).toFixed(1)}`; }).join("L")}Z`;
const edges = [0, 1, 2, 3, 4, 5];
const clouds: Spot[] = [[14, 22], [46, 20], [12, 46], [48, 48], [30, 34]];

export const quest: Record<string, Score> = {
  // Wound right in to the core, and flung out again
  galaxy: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how];
      const inward = (ms: number) => ramp(ms, 0, 420, eased.both) - spring(ms, 440, 1.9, 0.4);
      const arm = (turns: number, deep: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ turn: 360 * turns * ramp(ms, 0, 1350, eased.both), wide: tiny(1 - deep * inward(ms)) }) });
      return { "0": arm(1, 0.5), "1": arm(1, 0.5), "2": arm(1, 0.44), "3": arm(1, 0.44), "4": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.12 * z * inward(ms) }) } };
    },
  },
  // Down on its engine, and the legs take the weight
  lander: {
    ms: 1500,
    cast: (p) => [behind(0, form(p.red, "M25 52H39Q38 60 32 70Q26 60 25 52Z")), behind(0, form(p.gold, "M28 52H36Q35.5 57 32 63Q28.5 57 28 52Z")), puff(p.paper, 18, 58, 4), puff(p.paper, 46, 58, 4)],
    tracks: (how) => {
      const z = zest[how], up = 260, down = 900;
      const high = (ms: number) => ramp(ms, 0, up, eased.both) - ramp(ms, up + 60, down, eased.both);
      const thud = (ms: number) => knock(ms, down - 30, 2.8, 0.27);
      const sway = (ms: number) => 4 * z * Math.sin(ms / 120) * dent(ms, 60, down);
      const hull = { pivot: [32, 44] as Spot, at: (ms: number) => ({ y: -15 * high(ms) + 6 * z * thud(ms), turn: sway(ms) }) };
      const fire = (long: number) => ({ pivot: [32, 50] as Spot, at: (ms: number) => { const on = ramp(ms, 20, 120, eased.out) - ramp(ms, down - 110, down - 10, eased.in); return { y: -15 * high(ms) - 1, turn: sway(ms), wide: tiny(on), tall: tiny(on * (long + 0.22 * Math.sin(ms / 19))), seen: during(ms, 20, down - 10) }; } });
      const dust = (way: number) => ({ pivot: [32 + 14 * way, 58] as Spot, at: (ms: number) => { const t = ramp(ms, down - 60, down + 330, eased.out); return { x: 13 * way * t, y: -3 * t, wide: 0.3 + 1.1 * t, seen: during(ms, down - 60, down + 330) * (1 - ramp(t, 0.45, 1, eased.even)) }; } });
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ y: -15 * high(ms), turn: sway(ms), tall: 1 - 0.3 * z * thud(ms), wide: 1 + 0.07 * z * thud(ms) }) },
        ...Object.fromEntries([1, 2, 3, 4, 5].map((i) => [String(i), hull])),
        a: fire(1),
        b: fire(1),
        c: dust(-1),
        d: dust(1),
      };
    },
  },
  // Trundles over a rock, one wheel at a time
  rover: {
    ms: 1750,
    cast: (p) => [behind(0, form(p.red, "M58 56Q59 49 64 49.5Q70 49 71 56Z"))],
    tracks: (how) => {
      const z = zest[how], end = 1300;
      const rock = (ms: number) => 78 * ramp(ms, 60, end, eased.even);
      // how high the rock lifts whatever stands at x
      const lift = (x: number, ms: number) => 6.5 * Math.exp(-(((64.5 - rock(ms) - x) / 6) ** 2)) * during(ms, 60, end);
      const wheel = (x: number) => ({ pivot: [x, 48] as Spot, at: (ms: number) => ({ y: -lift(x, ms), turn: 540 * ramp(ms, 0, end + 60, eased.both) }) });
      const bed = (ms: number) => ({ y: -0.45 * (lift(15, ms) + lift(32, ms) + lift(49, ms)), turn: 0.9 * (lift(15, ms) - lift(49, ms)) });
      return {
        "0": { pivot: [27, 34], at: (ms) => ({ ...bed(ms), turn: z * (2.4 * (lift(15, ms - 60) - lift(49, ms - 60)) - 6 * dent(ms, 0, 260) + 6 * knock(ms, end, 2.6, 0.25)) }) },
        "1": { pivot: [32, 38], at: bed },
        "2": wheel(15),
        "3": wheel(32),
        "4": wheel(49),
        a: { pivot: [64.5, 56], at: (ms) => ({ x: -rock(ms), wide: tiny(ramp(ms, 60, 160, eased.out) - ramp(ms, end - 120, end, eased.in)), seen: during(ms, 60, end) }) },
      };
    },
  },
  // Hard left, hard right, fire
  joystick: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], fire = 500;
      const push = (ms: number) => -30 * ramp(ms, 0, 130, eased.over) + 62 * ramp(ms, 210, 350, eased.over) - 32 * spring(ms, 520, 3, 0.25);
      const press = (ms: number) => dent(ms, fire, fire + 130) + dent(ms, fire + 160, fire + 290);
      return {
        all: { pivot: [32, 55], at: (ms) => ({ turn: 0.09 * z * push(ms), y: 0.8 * press(ms) }) },
        "1": { pivot: [29, 40], at: (ms) => ({ turn: z * push(ms) }) },
        "2": { pivot: [45, 38], at: (ms) => ({ y: 5 * press(ms), tall: 1 - 0.3 * press(ms), wide: 1 }) },
      };
    },
  },
  // Drawn back, and one clean cut
  sword: {
    ms: 1150,
    cast: (p) => [behind(0, line("M12 5Q48 4 59 44", p.sky.base, 6)), behind(0, line("M24 11Q46 15 52 41", p.sky.light, 3.4))],
    tracks: (how) => {
      const z = zest[how], cut = 300, done = 430;
      const swing = (ms: number) => -58 * ramp(ms, 0, 240, eased.both) + 112 * ramp(ms, cut, done, eased.both) + 10 * z * dent(ms, done, done + 160) - 54 * ramp(ms, 620, 860, eased.over);
      const trail = (late: number) => ({ at: (ms: number) => ({ drawn: tiny(ramp(ms, cut + 30, done + 10, eased.both)), seen: ms < cut + 40 ? 0 : 1 - ramp(ms, done + late, done + late + 200, eased.even) }) });
      return { "0": { pivot: [18, 46], at: (ms) => ({ turn: swing(ms), x: 3 * dent(ms, cut, 760), wide: 1 + 0.07 * z * dent(ms, cut, done + 60) }) }, a: trail(80), b: trail(20) };
    },
  },
  // Fizzes up until the cork cannot hold it
  potion: {
    ms: 1450,
    cast: (p) => [[26, 46, 3], [38, 48, 2.4], [32, 50, 3.4]].map(([x, y, r]) => pearl(x, y, r, p.rose)),
    tracks: (how) => {
      const z = zest[how], pop = 600, back = 940;
      const press = (ms: number) => ramp(ms, 60, pop - 20, eased.in) * (ms < pop ? 1 : 0);
      const up = (ms: number) => { const t = ramp(ms, pop, back, eased.even); return 4 * t * (1 - t); };
      const fizz = (from: number, x: number, y: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 400, eased.in); return { x: (32 - x) * t * 0.8 + 1.6 * Math.sin(ms / 40), y: -(y - 25) * t, wide: tiny(Math.min(1, t * 6 + 0.1, (1 - t) * 4)), seen: during(ms, from, from + 400) }; } });
      return {
        "0": { pivot: [32, 16], at: (ms) => ({ y: -17 * up(ms) - 1.6 * press(ms) + 1.5 * z * knock(ms, back, 3.2, 0.27), turn: 360 * ramp(ms, pop, back, eased.even) }) },
        "1": { pivot: [32, 57], at: (ms) => ({ wide: 1 + 0.1 * z * press(ms) - 0.12 * z * knock(ms, pop, 3, 0.25) + 0.06 * z * knock(ms, back, 3.2, 0.27), tall: 1 - 0.04 * press(ms) + 0.1 * z * knock(ms, pop, 3, 0.25) - 0.08 * z * knock(ms, back, 3.2, 0.27), x: 0.7 * press(ms) * Math.sin(ms / 12) }) },
        "2": { pivot: [36, 40], at: (ms) => ({ y: -2 * z * dent(ms, 60, pop), wide: 1 }) },
        a: fizz(60, 26, 46),
        b: fizz(180, 38, 48),
        c: fizz(290, 32, 50),
      };
    },
  },
  // Creaks open, the gold jumps, and it bangs shut
  chest: {
    ms: 1450,
    cast: (p) => [behind(0, box(p.slate, 10, 15, 44, 22, 4)), ...([[21, 5.4], [43, 5.4], [32, 6.4]] as Spot[]).map(([x, r]) => behind(0, group("translate(0)", pearl(x, 28, r, p.gold), line(`M${x} 26V30`, p.gold.line, 2))))],
    tracks: (how) => {
      const z = zest[how], shut = 960;
      const open = (ms: number) => spring(ms, 90, 2.7, 0.33) - ramp(ms, 790, shut, eased.in);
      const thud = (ms: number) => knock(ms, shut, 3.2, 0.27);
      const trunk = { pivot: [32, 54] as Spot, at: (ms: number) => jelly(z * (0.07 * dent(ms, 0, 190) + 0.12 * thud(ms))) };
      const coin = (x: number, late: number, up: number) => ({ pivot: [x, 28] as Spot, at: (ms: number) => { const t = ramp(ms, 170 + late, 760 + late, eased.even); return { y: -up * 4 * t * (1 - t), wide: Math.max(0.4, Math.abs(Math.cos(t * Math.PI * 2))), tall: 1, seen: during(ms, 110, 850) }; } });
      return {
        "0": trunk,
        "1": { pivot: [32, 14], at: (ms) => ({ y: -15 * open(ms) + 2 * z * thud(ms), tall: 1 - 0.3 * open(ms), wide: 1 + 0.05 * open(ms) }) },
        "2": { pivot: [32, 32], at: (ms) => ({ y: 2.4 * z * thud(ms), wide: 1 + 0.1 * z * dent(ms, 0, 170) }) },
        "3": { pivot: [32, 32], at: (ms) => ({ y: 2.4 * z * thud(ms), wide: 1 + 0.4 * z * dent(ms, 0, 170) }) },
        a: { pivot: [32, 37], at: (ms) => ({ tall: tiny(1.15 * open(ms)), wide: 1, seen: during(ms, 95, shut - 10) }) },
        b: coin(21, 30, 11),
        c: coin(43, 80, 11),
        d: coin(32, 0, 15),
      };
    },
  },
  // Held up and turned, facet after facet catching the light
  diamond: {
    ms: 1700,
    cast: (p) => [behind(2, line("M8 24H56", p.sky.line, 2)), ...edges.map(() => behind(2, line("M32 11V53", p.sky.line, 2)))],
    tracks: (how) => {
      const z = zest[how], stop = 1180;
      const angle = (i: number, ms: number) => ((-90 + 60 * i + 480 * ramp(ms, 40, stop, eased.both)) * Math.PI) / 180;
      const held = (ms: number) => ramp(ms, 0, 260, eased.out) - ramp(ms, 980, stop, eased.in);
      // half as wide at the table as at the girdle, and nothing at the tip
      const reach = (y: number) => (y < 24 ? 14.4 + ((y - 11) / 13) * 11.6 : 26 * ((53 - y) / 29));
      const edge = (i: number) => ({ at: (ms: number) => ({ seen: during(ms, 20, 1300) && Math.cos(angle(i, ms)) > 0.02 ? 1 : 0 }), bend: (_: number, y: number, ms: number): Spot => [32 + Math.sin(angle(i, ms)) * reach(y), y] });
      return {
        all: { pivot: [32, 55], at: (ms) => ({ y: -5 * held(ms), ...jelly(z * (0.07 * dent(ms, 0, 170) + 0.12 * knock(ms, stop, 3.1, 0.27))) }) },
        "1": { at: (ms) => ({ seen: during(ms, 20, 1300) ? 0 : 1 }) },
        "2": { pivot: [44, 17], at: (ms) => (ms < stop ? { wide: tiny(1 - ramp(ms, 0, 160, eased.in)), turn: 60 * ramp(ms, 0, 160), seen: ms < 160 ? 1 : 0 } : { wide: tiny(spring(ms, stop, 2.7, 0.36)), turn: -70 * (1 - ramp(ms, stop, stop + 200, eased.out)), seen: 1 }) },
        a: { at: (ms) => ({ seen: during(ms, 20, 1300) }) },
        ...Object.fromEntries(["b", "c", "d", "e", "f", "g"].map((name, i) => [name, edge(i)])),
      };
    },
  },
  // Fades, creeps down, and boo
  ghost: {
    ms: 1450,
    cast: (p) => [oval(32, 41, 4.6, 6, p.slate.line)],
    tracks: (how) => {
      const z = zest[how], boo = 470;
      const hide = (ms: number) => ramp(ms, 0, 280, eased.both) - spring(ms, boo, 2.6, 0.25);
      const big = (ms: number) => ramp(ms, boo, boo + 110, eased.over) - ramp(ms, 930, 1100, eased.both);
      const eye = (x: number) => ({ pivot: [x, 30] as Spot, at: (ms: number) => ({ y: -3 * big(ms), wide: 1 + 0.5 * big(ms) - 0.25 * Math.max(0, hide(ms)), tall: 1 + 0.35 * big(ms) - 0.6 * Math.max(0, hide(ms)) }) });
      return {
        all: { pivot: [32, 56], at: (ms) => ({ y: -3 * z * big(ms) - 1.5 * Math.sin(ms / 90) * big(ms), wide: 1 - 0.12 * hide(ms) + 0.05 * z * big(ms), tall: 1 - 0.4 * hide(ms) + 0.03 * z * big(ms), turn: 4 * z * Math.sin(ms / 38) * dent(ms, boo, 900), seen: 1 - 0.6 * (ramp(ms, 0, 280, eased.both) - ramp(ms, boo, boo + 80, eased.out)) }) },
        "0.1": eye(24),
        "0.2": eye(40),
        a: { pivot: [32, 38], at: (ms) => ({ y: 1, wide: tiny(big(ms)), seen: during(ms, boo, 1100) }) },
      };
    },
  },
  // The fuse burns down, and there is no more bomb
  bomb: {
    ms: 1700,
    cast: (p) => [behind(0, form(p.gold, spiky(30, 19))), behind(0, form(p.red, spiky(19, 12))), ...clouds.map(([x, y]) => puff(p.paper, x, y, 6.5))],
    tracks: (how) => {
      const z = zest[how], bang = 620, again = 1080;
      const burn = (ms: number) => ramp(ms, 20, bang - 40, eased.even), gone = (ms: number) => ms >= bang && ms < again;
      const grown = (ms: number) => spring(ms, again, 2.8, 0.36);
      const flash = (big: number, turn: number) => ({ pivot: [30, 34] as Spot, at: (ms: number) => ({ wide: tiny(big * (ramp(ms, bang - 20, bang + 90, eased.out) - ramp(ms, bang + 130, bang + 330, eased.in))), turn: turn * ramp(ms, bang, bang + 330, eased.out), seen: during(ms, bang - 20, bang + 330) }) });
      const smoke = (x: number, y: number, i: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const t = ramp(ms, bang + 150, again + 120, eased.out); return { x: (x - 30) * (0.7 * t - 0.5), y: (y - 34) * (0.7 * t - 0.5) - 9 * t, wide: 0.4 + 0.9 * t + 0.1 * i * t, seen: during(ms, bang + 150, again + 120) * (1 - ramp(t, 0.55, 1, eased.even)) }; } });
      return {
        "0": { pivot: [36, 24], at: (ms) => (ms < again ? { drawn: tiny(1 - burn(ms)), seen: ms < bang - 50 ? 1 : 0 } : { wide: 1, drawn: tiny(ramp(ms, again + 60, again + 200, eased.out)), seen: ms > again + 70 ? 1 : 0 }) },
        "1": { pivot: [30, 38], at: (ms) => ({ wide: tiny(ms < bang ? 1 + 0.05 * z * Math.sin(ms / 42) * burn(ms) + 0.2 * ramp(ms, bang - 130, bang, eased.in) : grown(ms)), seen: gone(ms) ? 0 : 1 }) },
        "2": { pivot: [48, 14], at: (ms) => { if (ms < again) { const { x, y } = fuse(tiny(1 - burn(ms))); return { x, y, wide: 1 + 0.25 * Math.sin(ms / 22), turn: 45 * Math.sin(ms / 60), seen: ms < bang ? 1 : 0 }; } return { wide: tiny(spring(ms, again + 180, 2.9, 0.38)), seen: ms > again + 180 ? 1 : 0 }; } },
        a: flash(1, 40),
        b: flash(1, -30),
        ...Object.fromEntries(["c", "d", "e", "f", "g"].map((name, i) => [name, smoke(...clouds[i], i)])),
      };
    },
  },
};
