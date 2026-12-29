import { box, burst, dot, group, line, pearl } from "../parts";
import { dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, puff } from "./props";

export const minds: Record<string, Score> = {
  // Follow the trail, and X marks the spot
  map: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], mark = 600;
      const step = (i: number, x: number, y: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const at = 170 + 95 * i; return ms < at ? { wide: tiny(1 - ramp(ms, 0, 110, eased.in)), seen: ms < 110 ? 1 : 0 } : { wide: tiny(spring(ms, at, 3.2, 0.36)), seen: 1 }; } });
      const paper = { pivot: [32, 56] as Spot, at: (ms: number) => jelly(0.1 * z * knock(ms, mark, 3.2, 0.27)) };
      return {
        "0": paper,
        "1": paper,
        "2.0": step(0, 14, 46),
        "2.1": step(1, 17.5, 37),
        "2.2": step(2, 25, 32),
        "2.3": step(3, 32, 37),
        "3": { pivot: [44, 28], at: (ms) => (ms < 480 ? { wide: tiny(1 - ramp(ms, 0, 110, eased.in)), seen: ms < 110 ? 1 : 0 } : { wide: 1 + 1.1 * (1 - ramp(ms, 480, mark, eased.in)) + 0.18 * z * knock(ms, mark, 3.2, 0.27), turn: -20 * (1 - ramp(ms, 480, mark, eased.in)), seen: ramp(ms, 480, 530, eased.even) }) },
      };
    },
  },
  // Drawn, loosed, and the string hums
  bow: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], loose = 280, nock = 800;
      const pull = (ms: number) => 0.26 * dent(ms, 0, 2 * (loose - 10)) * (ms < loose ? 1 : 0);
      const slack = (ms: number) => (ms < loose ? -pull(ms) : ms < nock ? ramp(ms, loose, loose + 35, eased.in) + 0.3 * z * Math.sin((ms - loose - 35) / 13) * (1 - ramp(ms, loose + 35, loose + 330, eased.out)) * (ms > loose + 35 ? 1 : 0) : 1 - ramp(ms, nock, nock + 220, eased.over));
      const arrow = (ms: number) => { const back = 5 * (pull(ms) / 0.26); return ms < nock - 120
        ? { x: -back + 62 * ramp(ms, loose, loose + 170, eased.in), y: back - 62 * ramp(ms, loose, loose + 170, eased.in), seen: 1 - ramp(ms, loose + 90, loose + 170, eased.even) }
        : { x: 20 * (1 - ramp(ms, nock - 100, nock + 220, eased.over)), y: -20 * (1 - ramp(ms, nock - 100, nock + 220, eased.over)), seen: ramp(ms, nock - 100, nock + 30, eased.even) }; };
      return {
        "0": { pivot: [38, 24], at: (ms) => ({ x: z * (-2.5 * (pull(ms) / 0.26) + 4 * knock(ms, loose, 3, 0.25)), y: z * (2.5 * (pull(ms) / 0.26) - 4 * knock(ms, loose, 3, 0.25)) }) },
        "1": { at: () => ({}), bend: (x, y, ms) => { const d = ((x - y + 2) / 2) * slack(ms); return [x - d, y + d]; } },
        "2": { pivot: [32, 32], at: arrow },
      };
    },
  },
  // A few beats of the wing and it is off the ground
  boot: {
    ms: 1350,
    cast: (p) => [behind(0, puff(p.paper, 14, 57, 4)), behind(0, puff(p.paper, 54, 57, 4))],
    tracks: (how) => {
      const z = zest[how], land = 880;
      const up = (ms: number) => ramp(ms, 90, 330, eased.out) - ramp(ms, 700, land, eased.in);
      const beat = (ms: number) => Math.sin(((ms - 40) / 100) * Math.PI) * dent(ms, 0, land + 80) ** 0.4;
      const thud = (ms: number) => knock(ms, land, 3.2, 0.27);
      const dust = (way: number) => ({ pivot: [34 + 20 * way, 57] as Spot, at: (ms: number) => { const t = ramp(ms, land - 10, land + 330, eased.out); return { x: 9 * way * t, y: -3 * t, wide: 0.3 + 0.9 * t, seen: during(ms, land - 10, land + 330) * (1 - ramp(t, 0.4, 1, eased.even)) }; } });
      const shoe = { pivot: [34, 55] as Spot, at: (ms: number) => ({ y: -13 * up(ms) + 1.6 * z * beat(ms) * up(ms), turn: -9 * z * up(ms), ...jelly(z * (0.09 * dent(ms, 0, 160) + 0.17 * thud(ms))) }) };
      return {
        "0": shoe,
        "1": shoe,
        "2": shoe,
        "3": { pivot: [28, 33], at: (ms) => ({ y: -13 * up(ms) + 1.6 * z * beat(ms) * up(ms), turn: 30 * z * beat(ms) - 9 * z * up(ms), tall: 1 - 0.16 * Math.abs(beat(ms)), wide: 1 }) },
        a: dust(-1),
        b: dust(1),
      };
    },
  },
  // Gathers to a point, and out it all comes
  generate: {
    ms: 1300,
    cast: (p) => [p.rose, p.sky, p.gold, p.green].map((c, i) => behind(0, i % 2 ? pearl(28, 35, 3.4, c) : burst(28, 35, 6.5, c))),
    tracks: () => {
      const out = 300;
      const gather = (ms: number) => ramp(ms, 0, out - 30, eased.in) - spring(ms, out, 2.5, 0.27);
      const fly = (angle: number, far: number, late: number) => ({ pivot: [28, 35] as Spot, at: (ms: number) => { const t = ramp(ms, out + late, out + late + 520, eased.out), a = (angle * Math.PI) / 180; return { x: far * Math.cos(a) * t, y: far * Math.sin(a) * t, turn: 140 * t, wide: tiny(Math.min(1, t * 3) * (1 - ramp(t, 0.72, 1, eased.in))), seen: during(ms, out + late, out + late + 520) }; } });
      return {
        "0": { pivot: [28, 35], at: (ms) => ({ wide: tiny(1 - 0.74 * gather(ms)), turn: 90 * ramp(ms, 40, out + 260, eased.both) - (ms > 1000 ? 90 : 0) }) },
        "1": { pivot: [49, 14], at: (ms) => { const t = ms < out ? 1 - ramp(ms, 40, out - 40, eased.in) : spring(ms, out + 30, 2.6, 0.33); return { x: -21 * (1 - t), y: 21 * (1 - t), wide: tiny(t) }; } },
        a: fly(-165, 32, 0),
        b: fly(-110, 32, 40),
        c: fly(125, 31, 20),
        d: fly(30, 32, 60),
      };
    },
  },
  // Thought after thought floats up into it
  thinking: {
    ms: 1600,
    cast: (p) => [0, 1, 2].map(() => behind(0, dot(13, 57, 4.4, p.blue.base))),
    tracks: (how) => {
      const z = zest[how], from = [40, 260, 480], long = 380;
      const fed = (ms: number) => from.reduce((n, at) => n + knock(ms, at + long - 60, 2.8, 0.34), 0);
      const thought = (at: number) => ({ pivot: [13, 57] as Spot, at: (ms: number) => { const t = ramp(ms, at, at + long, eased.both); return { x: 17 * t + 3 * Math.sin(t * 5), y: -20 * t, wide: tiny(Math.min(1, t * 5) * (0.75 + 0.9 * t)), seen: during(ms, at, at + long) }; } });
      const bead = (i: number) => ({ pivot: [20 + 12 * i, 32] as Spot, at: (ms: number) => ({ y: -5.5 * z * from.reduce((n, at) => n + dent(ms, at + long - 40 + 75 * i, at + long + 170 + 75 * i), 0) }) });
      return {
        "0": { pivot: [32, 30], at: (ms) => ({ wide: 1 + 0.13 * z * fed(ms), y: -1 * z * fed(ms) }) },
        "1": bead(0),
        "2": bead(1),
        "3": bead(2),
        "4": { pivot: [22, 52], at: (ms) => ({ y: -1.5 * z * Math.sin(ms / 110) * dent(ms, 0, 1200), wide: 1 }) },
        "5": { pivot: [13, 57], at: (ms) => ({ y: -1.5 * z * Math.sin((ms - 120) / 110) * dent(ms, 0, 1200), wide: 1 }) },
        a: thought(from[0]),
        b: thought(from[1]),
        c: thought(from[2]),
      };
    },
  },
  // Taken apart to see the core, and clicked back together
  model: {
    ms: 1350,
    cast: (p) => [behind(0, pearl(32, 33, 11, p.gold))],
    tracks: (how) => {
      const z = zest[how], shut = 740;
      const apart = (ms: number) => spring(ms, 40, 2.4, 0.4) - ramp(ms, 560, shut, eased.in) - 0.12 * z * knock(ms, shut, 3.2, 0.27);
      const side = (x: number, y: number, pivot: Spot) => ({ pivot, at: (ms: number) => ({ x: x * apart(ms), y: y * apart(ms) }) });
      const core = (ms: number) => ramp(ms, 60, 240, eased.over) - ramp(ms, 600, shut, eased.in);
      return {
        "0": side(-8, 5, [20, 38]),
        "1": side(8, 5, [44, 38]),
        "2": side(0, -9, [32, 19]),
        "3": side(-8, 5, [20, 38]),
        a: { pivot: [32, 33], at: (ms) => ({ y: -1.5 * Math.sin(ms / 80) * core(ms), wide: tiny(core(ms) * (1 + 0.07 * Math.sin(ms / 60))), seen: during(ms, 60, shut) }) },
      };
    },
  },
  // Taken in through the pins, and kept
  memory: {
    ms: 1450,
    cast: (p) => [p.gold, p.sky, p.rose, p.green].map((c, i) => pearl(([19, 45, 45, 19] as const)[i], ([-1, -1, 65, 65] as const)[i], 3.6, c)),
    tracks: (how) => {
      const z = zest[how], from = [20, 170, 320, 470], long = 330;
      const kept = (ms: number) => from.reduce((n, at) => n + knock(ms, at + long - 20, 3.2, 0.32), 0);
      const starts: Spot[] = [[19, -1], [45, -1], [45, 65], [19, 65]];
      const bit = (i: number) => ({ pivot: starts[i], at: (ms: number) => {
        const [x, y] = starts[i], down = ramp(ms, from[i], from[i] + long * 0.6, eased.even), over = ramp(ms, from[i] + long * 0.6, from[i] + long, eased.out);
        return { x: (32 - x) * over, y: (32 - y) * (0.55 * down + 0.45 * over), wide: tiny(Math.min(1, down * 4) * (1 - 0.7 * over)), seen: during(ms, from[i], from[i] + long) };
      } });
      const core = { pivot: [32, 32] as Spot, at: (ms: number) => ({ wide: 1 + 0.22 * z * kept(ms) }) };
      return {
        "4": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.05 * z * kept(ms) }) },
        "5": core,
        "6": { pivot: [32, 32], at: (ms) => ({ ...core.at(ms), turn: 360 * ramp(ms, from[0] + long - 40, 1080, eased.both) }) },
        ...Object.fromEntries(["a", "b", "c", "d"].map((name, i) => [name, bit(i)])),
      };
    },
  },
  // Typed, sent, and ready for the next one
  prompt: {
    ms: 1500,
    cast: (p) => [0, 1, 2].map((i) => line(`M${32.5 + 6 * i} 29.5v7.5`, p.slate.line, 4)),
    tracks: (how) => {
      const z = zest[how], keys = [90, 210, 330], send = 640;
      const typed = (ms: number) => keys.reduce((n, at) => n + ramp(ms, at, at + 45, eased.out), 0) - 3 * ramp(ms, send + 60, send + 230, eased.both);
      const tap = (ms: number) => keys.reduce((n, at) => n + dent(ms, at, at + 95), 0);
      const key = (i: number) => ({ pivot: [32.5 + 6 * i, 37] as Spot, at: (ms: number) => ({ y: -13 * ramp(ms, send, send + 170, eased.in), tall: tiny(spring(ms, keys[i], 3.4, 0.36)), wide: 1, seen: during(ms, keys[i], send + 170) * (1 - ramp(ms, send + 70, send + 170, eased.even)) }) });
      const set = { pivot: [32, 52] as Spot, at: (ms: number) => jelly(z * (0.025 * tap(ms) + 0.09 * knock(ms, send, 3.2, 0.27))) };
      return {
        "0": set,
        "1": set,
        "2": set,
        "3": { pivot: [22, 31], at: (ms) => ({ x: 5 * z * knock(ms, send, 3, 0.27) }) },
        "4": { pivot: [36, 38], at: (ms) => ({ x: 4 * typed(ms), wide: 1 - 0.42 * Math.min(1, Math.max(0, typed(ms))), tall: 1, seen: ms > 900 && ms < 1010 ? 0 : 1 }) },
        a: key(0),
        b: key(1),
        c: key(2),
      };
    },
  },
  // The wrench takes two bites, the hammer has the last word
  tools: {
    ms: 1400,
    cast: (p) => [behind(0, burst(9, 24, 6, p.gold))],
    tracks: (how) => {
      const z = zest[how], hit = 850;
      const grip = (ms: number) => -30 * ramp(ms, 0, 130, eased.both) + 38 * ramp(ms, 150, 270, eased.over) - 38 * ramp(ms, 290, 400, eased.both) + 30 * ramp(ms, 420, 540, eased.over);
      const swing = (ms: number) => 36 * ramp(ms, 520, 740, eased.out) - 47 * ramp(ms, 750, hit, eased.in) + 11 * spring(ms, hit + 40, 2.8, 0.3);
      return {
        "0": { pivot: [50, 50], at: (ms) => ({ turn: z * swing(ms) }) },
        "1": { pivot: [46, 18], at: (ms) => ({ turn: z * grip(ms), y: 1.5 * z * knock(ms, hit, 3.2, 0.27) }) },
        a: { pivot: [9, 24], at: (ms) => ({ x: -4, y: 6, wide: tiny(1.4 * dent(ms, hit - 20, hit + 240)), turn: 45 * ramp(ms, hit, hit + 240), seen: during(ms, hit - 20, hit + 240) }) },
      };
    },
  },
  // The cover opens, something bright gets out, and it shuts
  knowledge: {
    ms: 1500,
    cast: (p) => [behind(0, group("translate(0)", box(p.paper, 13, 9, 40, 46, 4), line("M27 19H46M27 27H46M27 35H40", p.paper.line, 3))), burst(35, 30, 9, p.gold)],
    tracks: (how) => {
      const z = zest[how], shut = 950;
      const open = (ms: number) => ramp(ms, 0, 270, eased.over) - ramp(ms, 780, shut, eased.in);
      const thud = (ms: number) => knock(ms, shut, 3.2, 0.27);
      const cover = { pivot: [10, 57] as Spot, at: (ms: number) => ({ wide: 1 - 0.66 * open(ms) + 0.06 * z * thud(ms), tall: 1 - 0.06 * z * thud(ms), skew: -15 * open(ms) }) };
      return {
        "0": cover,
        "1": cover,
        "2": cover,
        "3": { pivot: [10, 57], at: (ms) => ({ ...cover.at(ms), y: 3 * z * thud(ms) }) },
        a: { pivot: [10, 57], at: (ms) => ({ wide: 1, seen: during(ms, 5, shut + 10) }) },
        b: { pivot: [35, 30], at: (ms) => { const t = ramp(ms, 170, 760, eased.out); return { x: 7 * t + 2.5 * Math.sin(t * 7), y: -27 * t + 6, turn: 180 * t, wide: tiny(Math.min(1, t * 3) * (1 - ramp(ms, 640, 760, eased.in))), seen: during(ms, 170, 760) }; } },
      };
    },
  },
};
