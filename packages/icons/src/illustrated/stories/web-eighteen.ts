import { box, group, line } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32];

export const webEighteen: Record<string, Score> = {
  // Every electron runs round its own path, and the middle hums
  atom: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how];
      const run = (turn: number, from: number) => {
        const r = (turn * Math.PI) / 180, spot = (deg: number) => { const t = (deg * Math.PI) / 180, u = 26 * Math.cos(t), v = 10 * Math.sin(t); return [32 + u * Math.cos(r) - v * Math.sin(r), 32 + u * Math.sin(r) + v * Math.cos(r)]; };
        const [x0, y0] = spot(from);
        return { at: (ms: number) => { const deg = 720 * ramp(ms, 20, 1370, (t) => 1 - (1 - t) ** 2.2), [x, y] = spot(from + deg); return { x: x - x0, y: y - y0, wide: 1 + 0.3 * Math.sin(((from + deg) * Math.PI) / 180) }; } };
      };
      return { "3": { pivot: mid, at: (ms) => ({ wide: 1 + 0.16 * z * Math.sin(ms / 40) * (1 - ramp(ms, 300, 1300)) * ramp(ms, 0, 60) }) }, "4": run(0, 180), "5": run(60, 0), "6": run(120, 180) };
    },
  },
  // Knocks on the shield twice: who is there?
  securityquestion: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], hits = [200, 440];
      const pull = (ms: number) => ramp(ms, 0, 120) - ramp(ms, 130, hits[0], eased.in) + 0.8 * ramp(ms, hits[0] + 30, 320) - 0.8 * ramp(ms, 350, hits[1], eased.in);
      return {
        "0": { pivot: [32, 34], at: (ms) => ({ wide: 1 - 0.1 * z * hits.reduce((n, at) => n + knock(ms, at, 3.2, 0.3), 0), y: 2.6 * z * hits.reduce((n, at) => n + knock(ms, at, 3.2, 0.3), 0) }) },
        "1": { pivot: [32, 33], at: (ms) => ({ wide: 1 + 0.36 * z * pull(ms) - 0.13 * z * hits.reduce((n, at) => n + knock(ms, at, 3.2, 0.3), 0), y: -3.5 * pull(ms) }) },
      };
    },
  },
  // The fork holds it down, and the knife cuts
  restaurant: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], stab = 250;
      const cut = (ms: number) => ramp(ms, 300, 360) * (1 - ramp(ms, 830, 960));
      return {
        "0": { pivot: [20, 5], at: (ms) => ({ y: -6 * z * dent(ms, 0, stab + 20) + 4 * ramp(ms, 150, stab, eased.in) - 4 * ramp(ms, 880, 1060), tall: 1 - 0.05 * z * dent(ms, stab - 15, stab + 100), turn: 1.5 * z * Math.sin((ms - 330) / 44) * cut(ms) }) },
        "1": { pivot: [45, 32], at: (ms) => ({ y: 6.5 * z * Math.sin((ms - 330) / 44) * cut(ms), x: -2.5 * cut(ms), turn: -7 * z * cut(ms) }) },
      };
    },
  },
  // Flicks through them: up comes the one behind, and then the one in front
  folders: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      return {
        "0": { pivot: [37, 43], at: (ms) => ({ y: -8 * z * hop(ms, 60, 400) + 1.5 * z * dent(ms, 390, 520) + 2 * z * dent(ms, 750, 880), turn: 7 * z * dent(ms, 60, 400) }) },
        "1": { pivot: [27, 57], at: (ms) => ({ y: 2.6 * z * dent(ms, 40, 360) - 9 * z * hop(ms, 420, 760), turn: -8 * z * dent(ms, 420, 760), ...jelly(0.13 * z * dent(ms, 745, 890)) }) },
      };
    },
  },
  // Next slide, please
  slidesfile: {
    ms: 1300,
    cast: (p) => [group("translate(0)", box(p.violet, 16, 27, 31, 22, 4), line("M22 34.5H40M22 41.5H33", p.violet.line, 3.4))],
    tracks: (how) => {
      const z = zest[how], one = 80, two = 640;
      // Out to the left edge of the page, or in from the right one
      const out = (ms: number, at: number) => ({ x: -15.5 * ramp(ms, at, at + 230), wide: tiny(1 - ramp(ms, at, at + 230)), tall: 1, seen: ms < at + 225 ? 1 : 0 });
      const into = (ms: number, at: number) => { const t = ramp(ms, at, at + 230); return { x: 15.5 * (1 - t) - 2 * z * knock(ms, at + 215, 3, 0.32), wide: tiny(t), tall: 1, seen: ms > at + 5 ? 1 : 0 }; };
      return { "2": { pivot: [31.5, 38], at: (ms) => (ms < two ? out(ms, one) : into(ms, two)) }, a: { pivot: [31.5, 38], at: (ms) => (ms < two ? into(ms, one) : out(ms, two)) } };
    },
  },
  // Takes off by its arrow, hangs there, and drops
  folderupload: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], go = 190, let_ = 640, land = 790;
      const up = (ms: number) => 11 * z * (spring(ms, go, 2.2, 0.6) - ramp(ms, let_, land, eased.in));
      const folder = (ms: number) => ({ y: -up(ms - 45), ...jelly(z * (0.13 * dent(ms, 0, go + 60) - 0.09 * dent(ms, go, go + 200) + 0.17 * dent(ms, land + 25, land + 180))) });
      return { "0": { pivot: [32, 56], at: folder }, "1": { pivot: [32, 56], at: (ms) => ({ y: 3 * dent(ms, 0, go + 60) - up(ms) - 4 * z * dent(ms, go, let_) + 3 * z * dent(ms, land - 10, land + 170) }) } };
    },
  },
  // Pushed together, and it opens up round whatever has to fit
  frame: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const shut = (ms: number, go: number) => ramp(ms, go - 260, go - 60) - spring(ms, go, 2.7, 0.32);
      const bar = (x: number, y: number, go: number) => ({ at: (ms: number) => ({ x: 8 * z * x * shut(ms, go), y: 8 * z * y * shut(ms, go) }) });
      return { "0": bar(1, 0, 270), "1": bar(-1, 0, 270), "2": bar(0, 1, 400), "3": bar(0, -1, 400) };
    },
  },
  // One picture on, and another, and back to the first
  carousel: {
    ms: 1500,
    tracks: (how) => {
      const turn = (ms: number) => spring(ms, 40, 2.9, 0.66) + spring(ms, 370, 2.9, 0.66) + spring(ms, 700, 2.7, 0.6 / zest[how]);
      // Places in the ring: 0 in the middle, 1 on the left, 2 on the right
      const card = (home: number, x0: number, big: number) => ({ pivot: [x0, 32] as Spot, at: (ms: number) => {
        const a = ((home + turn(ms)) * 2 * Math.PI) / 3, near = clamp((Math.cos(a) + 0.5) / 1.5), size = 0.6 + 0.4 * near;
        return { x: 32 - (Math.sin(a) / 0.866) * 20 - x0, wide: size / big };
      } });
      return { "0": card(1, 12, 0.6), "1": card(2, 52, 0.6), "2": card(0, 32, 1) };
    },
  },
  // Lined up over its slot, one end pushed in, then the other
  ram: {
    ms: 1350,
    cast: (p) => [behind(0, box(p.slate, 6, 50, 52, 9, 3))],
    tracks: (how) => {
      const z = zest[how], one = 390, two = 600;
      return {
        "0": { pivot: [32, 48], at: (ms) => { const up = ramp(ms, 0, 200) - 0.5 * ramp(ms, 270, one, eased.in) - 0.5 * ramp(ms, 480, two, eased.in); return { y: -10 * z * up + 2 * z * dent(ms, two - 15, two + 120), turn: -9 * z * (ramp(ms, 270, one, eased.in) - ramp(ms, 480, two, eased.in)) }; } },
        a: { pivot: [32, 59], at: (ms) => ({ y: 8 * (1 - ramp(ms, 30, 190, eased.out)) + 8 * ramp(ms, 860, 1010, eased.in) + 1.5 * z * (dent(ms, one - 10, one + 90) + dent(ms, two - 10, two + 110)), wide: tiny(ramp(ms, 30, 170, eased.out) - ramp(ms, 880, 1010, eased.in)), seen: ms > 40 && ms < 1005 ? 1 : 0 }) },
      };
    },
  },
  // Signed, then sealed
  certificate: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], sign = 210, end = 610, press = 830;
      const lift = (ms: number) => ramp(ms, 0, 160) - ramp(ms, press - 150, press, eased.in);
      return {
        "0": { pivot: [32, 48], at: (ms) => ({ y: 1.8 * z * dent(ms, press - 10, press + 130) }) },
        "1": { at: (ms) => { const t = ms < sign ? 1 - ramp(ms, 0, 120) : ramp(ms, sign, end, eased.even); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } },
        "2": { pivot: [46, 38], at: (ms) => ({ y: -7 * z * lift(ms), wide: 1 + 0.22 * z * lift(ms) - 0.1 * z * knock(ms, press, 3.2, 0.28), turn: 26 * z * lift(ms) * ramp(ms, 0, press - 150) }) },
      };
    },
  },
};
