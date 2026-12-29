import { form, group, path, pearl } from "../parts";
import { dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { things } from "../things";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32], jaw: Spot = [46.2, 17.8];

export const webTwo: Record<string, Score> = {
  // Drawn back, thrown down point first, and it sticks there quivering
  lightning: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], up = 200, hit = 390;
      const away = (ms: number) => (ms < up ? ramp(ms, 40, up, eased.out) : 1 - ramp(ms, 270, hit, eased.in));
      return {
        "0": {
          pivot: [26, 58],
          at: (ms) => ({
            x: 8 * away(ms),
            y: -21 * away(ms) + 3 * dent(ms, 0, 120) + 5 * z * dent(ms, hit - 10, hit + 150),
            turn: 14 * away(ms) + 17 * z * knock(ms, hit, 5.6, 0.13),
            tall: 1 - 0.1 * dent(ms, 0, 130) + 0.16 * dent(ms, 270, hit) - 0.2 * z * dent(ms, hit - 5, hit + 120),
            wide: 1 + 0.1 * z * dent(ms, hit - 5, hit + 120),
          }),
        },
      };
    },
  },
  // One line goes right round, closes on itself, and rings
  circle: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], shut = 580;
      return { "0": { pivot: mid, at: (ms) => ({ drawn: ms < 90 ? 1 : ramp(ms, 120, shut, eased.soft), seen: ms < 90 ? 1 - ramp(ms, 0, 85, eased.even) : ms > 135 ? 1 : 0, wide: 1 + 0.2 * z * knock(ms, shut - 20, 2.9, 0.26), tall: 1 - 0.13 * z * knock(ms, shut - 20, 2.9, 0.26) }) } };
    },
  },
  // The numbers come in, one bar after another
  barchart: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const bar = (x: number, from: number, low: number) => ({ pivot: [x, 54] as Spot, at: (ms: number) => {
        const up = 1 - (1 - low) * ramp(ms, 0, 150, eased.soft) + (1 - low) * spring(ms, from, 2.7, 0.42);
        return { tall: up, wide: 1 + 0.35 * z * (1 - up) * (ms > from + 60 ? 1 : 0) };
      } });
      return { "0": bar(14.5, 170, 0.3), "1": bar(32, 280, 0.16), "2": bar(49.5, 390, 0.2) };
    },
  },
  // Takes hold of a nut and tightens it, two pulls
  wrench: {
    ms: 1350,
    cast: (p) => [behind(0, group("rotate(45 46.2 17.8)", form(p.gold, "M46.2 9.6L53.2 13.7V21.9L46.2 26L39.2 21.9V13.7Z"), path("M46.2 14.6L49 16.2V19.4L46.2 21L43.4 19.4V16.2Z", p.gold.line)))],
    tracks: (how) => {
      const z = zest[how], pulls = [250, 640], off = 1000;
      const pull = (ms: number, at: number) => ramp(ms, at, at + 170, eased.soft);
      return {
        "0": { pivot: jaw, at: (ms) => ({ turn: 34 * (pull(ms, pulls[0]) - ramp(ms, 450, 600, eased.soft) + pull(ms, pulls[1]) - ramp(ms, off - 130, off + 30, eased.soft)) - 6 * z * dent(ms, 80, 280) + 4 * z * knock(ms, pulls[1] + 160, 4, 0.3), wide: 1 }) },
        a: { pivot: jaw, at: (ms) => ({ turn: 60 * (pull(ms, pulls[0]) + pull(ms, pulls[1])), wide: tiny(spring(ms, 40, 3, 0.5) * (1 - ramp(ms, off - 20, off + 110, eased.in))), seen: during(ms, 40, off + 110) }) },
      };
    },
  },
  // Two pages turned
  openbook: {
    ms: 1300,
    cast: (p) => [things.openbook.draw(p)[2], things.openbook.draw(p)[2]],
    tracks: (how) => {
      const z = zest[how];
      const page = (from: number) => ({ pivot: [32, 33] as Spot, at: (ms: number) => {
        const t = ramp(ms, from, from + 400, eased.soft), wide = Math.cos(Math.PI * t);
        return { wide: Math.abs(wide) < 0.04 ? 0.04 : wide, tall: 1 + 0.07 * Math.sin(Math.PI * t), skew: -20 * Math.sin(Math.PI * t) * (wide < 0 ? -1 : 1), y: -4 * Math.sin(Math.PI * t), seen: during(ms, from, from + 400) };
      } });
      return {
        all: { pivot: [32, 54], at: (ms) => ({ ...jelly(z * (0.05 * dent(ms, 0, 160) + 0.1 * knock(ms, 740, 3, 0.28))) }) },
        a: page(80),
        b: page(330),
      };
    },
  },
  // Up one, down one, and the two clap together
  selectarrows: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], clap = 620;
      const both = (ms: number) => 5.5 * dent(ms, clap - 90, clap + 130) - 3 * z * knock(ms, clap + 60, 2.8, 0.3);
      const flat = (ms: number) => 1 - 0.16 * z * dent(ms, clap - 30, clap + 130);
      return {
        "0": { pivot: [32, 27], at: (ms) => ({ y: -5 * hop(ms, 40, 270) + both(ms), wide: 1, tall: flat(ms) + 0.2 * z * dent(ms, 40, 230) }) },
        "1": { pivot: [32, 37], at: (ms) => ({ y: 5 * hop(ms, 260, 490) - both(ms), wide: 1, tall: flat(ms) + 0.2 * z * dent(ms, 260, 450) }) },
      };
    },
  },
  // The top one drops on the next, which knocks on the last
  morevertical: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], a = 330, b = 390, c = 450;
      const ball = (y: number, press: (ms: number) => number, at: (ms: number) => number) => ({ pivot: [32, y] as Spot, at: (ms: number) => ({ y: at(ms), ...jelly(z * press(ms)) }) });
      return {
        "0": ball(11.5, (ms) => 0.26 * dent(ms, a - 20, a + 120) - 0.1 * dent(ms, 200, a), (ms) => (ms < a ? -6 * ramp(ms, 0, 190, eased.out) + 11 * (1 - fall(ms, 190, a)) : 5 - 5 * spring(ms, a + 10, 2.6, 0.32))),
        "1": ball(32, (ms) => 0.26 * dent(ms, a - 10, b + 100), (ms) => 5 * ramp(ms, a, b, eased.even) - 5 * spring(ms, b + 10, 2.6, 0.32)),
        "2": ball(52.5, (ms) => 0.26 * dent(ms, b - 10, c + 90), (ms) => 5.5 * ramp(ms, b, c, eased.out) - 5.5 * spring(ms, c + 10, 2.6, 0.32)),
      };
    },
  },
  // Tipped up on one corner, and it falls back flat
  square: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], land = 480, last = 700;
      const lean = (ms: number) => 27 * z * ramp(ms, 0, 230, eased.out) * fall(ms, 250, land);
      const other = (ms: number) => 8 * z * hop(ms, land, last);
      // It leans on its right corner first and then, for a moment, on its left
      const about = (turn: number, x: number) => { const a = (turn * Math.PI) / 180, dx = 32 - x, dy = -26; return { x: x + dx * Math.cos(a) - dy * Math.sin(a) - 32, y: 58 + dx * Math.sin(a) + dy * Math.cos(a) - 32, turn }; };
      return { "0": { pivot: mid, at: (ms) => ({ ...(ms < land ? about(lean(ms), 58) : about(-other(ms), 6)), tall: 1 - 0.09 * z * (dent(ms, land - 10, land + 130) + 0.6 * dent(ms, last - 10, last + 130)), wide: 1 + 0.05 * z * dent(ms, land - 10, land + 130) }) } };
    },
  },
  // Pressed, and there is another one: it pops out from behind and shoves the first aside
  addcircle: {
    ms: 1300,
    cast: (p) => [behind(0, pearl(32, 32, 14, p.sky))],
    tracks: (how) => {
      const z = zest[how], out = 170, back = 760;
      const way = (ms: number) => spring(ms, out, 2.8, 0.34) - ramp(ms, back, back + 170, eased.in);
      const body = (ms: number) => ({ x: -4.5 * way(ms), y: 4.5 * way(ms), wide: 1 - 0.13 * z * dent(ms, 0, out + 70) - 0.13 * way(ms) + 0.12 * z * knock(ms, back + 150, 3, 0.3) });
      return {
        "0": { pivot: mid, at: body },
        "1": { pivot: mid, at: body },
        "2": { pivot: mid, at: body },
        a: { pivot: mid, at: (ms) => ({ x: 17 * way(ms), y: -17 * way(ms), wide: 0.6 + 0.4 * Math.min(1.1, way(ms)), seen: during(ms, out, back + 165) }) },
      };
    },
  },
  // Flat, and then the beat runs through it
  pulseline: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      return {
        "0": {
          pivot: [32, 34],
          at: (ms) => ({ wide: 1 + 0.07 * z * knock(ms, 480, 3, 0.3) }),
          bend: (x, y, ms) => [x, 34 + (y - 34) * (1 - 0.75 * ramp(ms, 0, 140, eased.soft) + 0.75 * spring(ms, 170 + 6 * (x - 14), 3.1, 0.24))],
        },
      };
    },
  },
};
