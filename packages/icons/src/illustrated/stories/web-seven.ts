import { group, line, tube } from "../parts";
import { clamp, dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, rays } from "./props";

const mid: Spot = [32, 32];

export const webSeven: Record<string, Score> = {
  // They change places, and change back
  shuffle: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], back = 560;
      const turn = (ms: number) => { const t = 1 - 2 * spring(ms, 40, 2.6, 0.5) + 2 * spring(ms, back, 2.5, 0.46); return Math.abs(t) < 0.12 ? 0.12 * (Math.sign(t) || 1) : t; };
      const lane = { pivot: mid, at: (ms: number) => ({ tall: turn(ms), wide: 1 + 0.07 * z * (dent(ms, 40, 330) + dent(ms, back, back + 300)) }) };
      return { "0": lane, "1": { pivot: mid, at: (ms) => ({ ...lane.at(ms - 40 > 0 ? ms - 40 : 0) }) } };
    },
  },
  // Press plus, and the picture puts itself together: hill, hill, sun
  addimage: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], on = 200;
      const gone = (ms: number) => 1 - ramp(ms, 90, on, eased.in);
      const hill = (from: number, x: number) => ({ pivot: [x, 47.8] as Spot, at: (ms: number) => { const t = ms < on ? gone(ms) : spring(ms, from, 2.9, 0.32); return { tall: tiny(t), wide: 0.7 + 0.3 * clamp(t), seen: t > 0.02 ? 1 : 0 }; } });
      return {
        "0": { pivot: [30, 51], at: (ms) => jelly(z * (0.05 * dent(ms, 60, 260) + 0.06 * knock(ms, 420, 3, 0.3))) },
        "1": { pivot: [39.5, 21], at: (ms) => { const t = ms < on ? gone(ms) : spring(ms, 480, 2.8, 0.36); return { y: 19 * (1 - t), wide: tiny(clamp(t)), seen: t > 0.03 ? 1 : 0 }; } },
        "2": hill(250, 23),
        "3": hill(350, 39),
        "4": { pivot: [48.5, 47.5], at: (ms) => ({ wide: 1 - 0.24 * dent(ms, 0, 210) + 0.16 * z * knock(ms, 150, 3.2, 0.28), turn: 90 * z * dent(ms, 60, 420) }) },
      };
    },
  },
  // Along one line, along the next, and there it is
  findinfile: {
    ms: 1500,
    cast: (p) => [behind(3, line("M18.5 31.5H44", p.gold.base, 8))],
    tracks: (how) => {
      const z = zest[how], stop = 720;
      const way = (ms: number): [number, number] => {
        const a = ramp(ms, 0, 200, eased.both), b = ramp(ms, 200, 430, eased.both), c = ramp(ms, 430, stop, eased.both), d = ramp(ms, 980, 1220, eased.both);
        return [-15 * a + 13 * b - 1 * c + 3 * d, -18 * a + 7.5 * c + 10.5 * d];
      };
      return {
        "3": { pivot: [39, 42], at: (ms) => { const [x, y] = way(ms); return { x, y, wide: 1 + 0.17 * z * knock(ms, stop, 3, 0.28), turn: -6 * dent(ms, 0, 430) }; } },
        a: { at: (ms) => ({ drawn: ramp(ms, stop - 30, stop + 170, eased.soft), seen: during(ms, stop - 10, 1420) * (1 - ramp(ms, 1270, 1400, eased.even)) }) },
      };
    },
  },
  // Sent, arrived, and then both go blue: it has been read
  doublecheck: {
    ms: 1350,
    cast: (p) => [tube(p.slate, "M5 34L17 46L40 18", 9), tube(p.slate, "M25 39L32 46L58 18", 9)],
    tracks: (how) => {
      const z = zest[how], read = 700;
      const blue = (late: number, x: number) => ({ pivot: [x, 46] as Spot, at: (ms: number) => ({ drawn: ms < 60 ? 1 : ramp(ms, read + late, read + late + 190, eased.soft), seen: ms < 60 ? 1 : ms > read + late + 12 ? 1 : 0, wide: 1 + 0.12 * z * knock(ms, read + late + 130, 3, 0.3) }) });
      const grey = (from: number, x: number) => ({ pivot: [x, 46] as Spot, at: (ms: number) => ({ drawn: ramp(ms, from, from + 180, eased.soft), seen: ms > from + 12 ? 1 - ramp(ms, read + 230, read + 260, eased.even) : 0, wide: 1 + 0.1 * z * knock(ms, from + 160, 3, 0.3) }) });
      return { "0": blue(0, 17), "1": blue(60, 32), a: grey(70, 17), b: grey(330, 32) };
    },
  },
  // The cog rolls off across the page, and rolls home
  configfile: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], out = 480, home = 960;
      const x = (ms: number) => 11 * (ramp(ms, 0, out, eased.both) * 1 - ramp(ms, out, home, eased.both) * 2 + spring(ms, home, 2.6, 0.42));
      return {
        "3": { pivot: [32, 40.5], at: (ms) => ({ x: x(ms), turn: (x(ms) / 13) * (180 / Math.PI) * 2.2 }) },
        "2": { pivot: [18, 23], at: (ms) => ({ wide: 1 - 0.45 * dent(ms, 100, 560) + 0.7 * dent(ms, 560, 1080), tall: 1 }) },
        "0": { pivot: [32, 58], at: (ms) => ({ x: 0.13 * z * x(ms) }) },
        "1": { pivot: [32, 58], at: (ms) => ({ x: 0.13 * z * x(ms) }) },
      };
    },
  },
  // A kick goes round it, from one dash to the next
  dashedcircle: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries(Array.from({ length: 8 }, (_, i) => {
        const a = (45 * i * Math.PI) / 180, x = Math.sin(a), y = -Math.cos(a), at = 40 + 70 * i;
        return [String(i), { pivot: [32 + 22 * x, 32 + 22 * y] as Spot, at: (ms: number) => { const out = 7.5 * z * (dent(ms, at, at + 230) - 0.35 * dent(ms, at + 170, at + 400)); return { x: x * out, y: y * out, wide: 1 + 0.22 * dent(ms, at, at + 230) }; } }];
      }));
    },
  },
  // Halt! The hand comes right at you, and the sign goes back
  stopsign: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], halt = 210;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.05 * z * dent(ms, 0, halt + 40) - 0.17 * z * dent(ms, halt, halt + 260) + 0.1 * z * knock(ms, halt + 230, 3, 0.3) }) },
        "1": { pivot: [32, 40], at: (ms) => ({ y: 3 * dent(ms, 0, halt + 40), wide: 1 - 0.22 * dent(ms, 0, halt + 60) + 0.42 * z * dent(ms, halt, halt + 380) - 0.1 * z * knock(ms, halt + 330, 3, 0.3) }) },
      };
    },
  },
  // In, and yanked straight back out
  unplug: {
    ms: 1250,
    cast: (p) => [rays(p.gold, 36, 29, 7, 14, 6, 15)],
    tracks: (how) => {
      const z = zest[how], hit = 260, pull = 520;
      const near = (ms: number) => ramp(ms, 60, hit, eased.in) - spring(ms, pull, 2.6, 0.32);
      const half = (dir: number) => ({ pivot: mid, at: (ms: number) => { const go = 4.6 * near(ms) - 1.5 * dent(ms, 0, 120) + 0.9 * Math.sin(ms / 13) * during(ms, hit + 60, pull); return { x: dir * go, y: -dir * go, wide: 1 - 0.05 * z * dent(ms, hit - 10, hit + 120) }; } });
      return {
        "0": half(1),
        "1": half(-1),
        a: { pivot: [36, 29], at: (ms) => ({ wide: 0.5 + 0.75 * ramp(ms, pull, pull + 260, eased.out), seen: during(ms, pull, pull + 260) * (1 - ramp(ms, pull + 130, pull + 260, eased.even)) }) },
      };
    },
  },
  // Only outlines at first, and then every one of them is filled in
  template: {
    ms: 1350,
    cast: (p) => [behind(0, group("translate(0)", ...["M12 9H52Q56 9 56 13V16Q56 20 52 20H12Q8 20 8 16V13Q8 9 12 9Z", "M12 28H30Q34 28 34 32V51Q34 55 30 55H12Q8 55 8 51V32Q8 28 12 28Z", "M46 28H52Q56 28 56 32V34Q56 37.5 52 37.5H46Q42 37.5 42 34V32Q42 28 46 28Z", "M46 45.5H52Q56 45.5 56 49.5V51Q56 55 52 55H46Q42 55 42 51V49.5Q42 45.5 46 45.5Z"].map((d) => line(d, p.slate.shade, 2.6))))],
    tracks: (how) => {
      const z = zest[how];
      const tile = (x: number, y: number, from: number, off: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => { const t = 1 - ramp(ms, off, off + 130, eased.in) + spring(ms, from, 3.1, 0.34); return { wide: tiny(t), seen: t > 0.03 ? 1 : 0, turn: 7 * z * (1 - clamp(t)) }; } });
      return { "0": tile(32, 14.5, 330, 90), "1": tile(21, 41.5, 440, 60), "2": tile(49, 32.7, 550, 30), "3": tile(49, 50.2, 660, 0), a: { at: (ms) => ({ seen: during(ms, 20, 900) }) } };
    },
  },
  // That one. That one there
  pointinghand: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], jabs = [200, 520];
      const x = (ms: number) => -7 * z * dent(ms, 0, jabs[0] + 60) + 7 * z * dent(ms, jabs[0] - 50, jabs[0] + 190) - 5 * z * dent(ms, 370, jabs[1] + 50) + 8 * z * dent(ms, jabs[1] - 50, jabs[1] + 220);
      const reach = (ms: number) => 0.07 * z * (dent(ms, jabs[0] - 60, jabs[0] + 110) + dent(ms, jabs[1] - 60, jabs[1] + 110));
      const part = { pivot: [12, 38] as Spot, at: (ms: number) => ({ x: x(ms), turn: 3 * z * knock(ms, jabs[1], 3, 0.3), wide: 1 + reach(ms), tall: 1 - 0.6 * reach(ms) }) };
      return { "0": part, "1": part, "2": { ...part, at: (ms) => ({ ...part.at(ms), y: 1.5 * z * dent(ms, jabs[1], jabs[1] + 240) }) }, "3": part };
    },
  },
};
