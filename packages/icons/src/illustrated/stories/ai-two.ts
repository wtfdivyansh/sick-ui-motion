import { cube } from "../models";
import { group, line, pearl, rect, tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32];
const drawn = (from: number, to: number, away = 120) => (ms: number) => { const t = ms < from ? 1 - ramp(ms, 0, away) : ramp(ms, from, to, eased.soft); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; };
/** Little squares scattered over a picture, one of three lots. */
const noise = (lot: number) => Array.from({ length: 48 }, (_, i) => i).filter((i) => (i * 7 + Math.floor(i / 8) * 2) % 3 === lot).map((i) => [7.6 + 5.4 * (i % 8), 13.6 + 6.9 * Math.floor(i / 8), i] as const);

export const aiTwo: Record<string, Score> = {
  // Dropped in from above, and the machine takes the weight
  localmodel: {
    ms: 1250,
    cast: (p) => [behind(2, rect(14, 12, 36, 30, 3, p.sky.shine))],
    tracks: (how) => {
      const z = zest[how], land = 440;
      const body = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(0.13 * z * dent(ms, land - 10, land + 150)) };
      return {
        "0": body,
        "1": body,
        "2": { pivot: [32, 38], at: (ms) => (ms < 170 ? { wide: tiny(1 - ramp(ms, 0, 140, eased.in)) } : { y: -31 * (1 - ramp(ms, 200, land, eased.in)) + 4 * z * dent(ms, land - 10, land + 150) - 5 * z * hop(ms, land + 110, land + 300), wide: tiny(ramp(ms, 175, 260, eased.out)) }) },
        a: { at: (ms) => ({ seen: ramp(ms, land, land + 40) * (1 - ramp(ms, land + 180, 1050)) }) },
      };
    },
  },
  // One up, another one comes; one down, and it is back
  modelpicker: {
    ms: 1500,
    cast: (p) => [behind(1, cube(p.green, 24, 32, 19))],
    tracks: (how) => {
      const z = zest[how], one = 60, two = 700;
      const gone = (t: number, way: number) => ({ y: way * 24 * t, wide: tiny(1 - t), seen: t > 0.97 ? 0 : 1 });
      const press = (at: number, way: number) => ({ at: (ms: number) => ({ y: way * 6 * z * knock(ms, at, 3, 0.3) }) });
      return {
        "0": { pivot: [24, 32], at: (ms) => (ms < two ? gone(ramp(ms, one, one + 210, eased.in), -1) : gone(1 - spring(ms, two + 130, 2.7, 0.66), -1)) },
        "1": press(one - 30, -1),
        "2": press(two - 30, 1),
        a: { pivot: [24, 32], at: (ms) => (ms < two ? gone(1 - spring(ms, one + 130, 2.7, 0.66), 1) : gone(ramp(ms, two, two + 210, eased.in), 1)) },
      };
    },
  },
  // Three dots think it over, run together, and there is the answer
  aichat: {
    ms: 1500,
    cast: (p) => [pearl(19, 29, 4.4, p.paper), pearl(32, 29, 4.4, p.paper), pearl(45, 29, 4.4, p.paper)],
    tracks: (how) => {
      const z = zest[how], join = 640, pop = 800;
      const typed = (i: number) => ({ pivot: [19 + 13 * i, 29] as Spot, at: (ms: number) => ({ x: (1 - i) * 13 * ramp(ms, join, pop, eased.in), y: -7 * z * (hop(ms, 180 + 75 * i, 370 + 75 * i) + hop(ms, 430 + 60 * i, 590 + 60 * i)), wide: tiny(spring(ms, 100 + 40 * i, 3.4, 0.45)), seen: during(ms, 105 + 40 * i, pop) }) });
      return {
        "0": { pivot: [14, 56], at: (ms) => jelly(-0.07 * z * knock(ms, pop, 2.8, 0.3)) },
        "1": { pivot: [32, 28.5], at: (ms) => (ms < 400 ? { wide: tiny(1 - ramp(ms, 0, 130, eased.in)) } : { wide: tiny(spring(ms, pop - 20, 2.7, 0.27)), turn: -90 * (1 - spring(ms, pop - 20, 2.5, 0.5)) }) },
        a: typed(0),
        b: typed(1),
        c: typed(2),
      };
    },
  },
  // A page full of lines is squeezed until only three are left
  summarise: {
    ms: 1350,
    cast: (p) => [14, 21, 28, 35, 42, 49].map((y, i) => line(`M19 ${y}H${i === 5 ? 34 : 45}`, p.slate.shade, 3.2)),
    tracks: (how) => {
      const z = zest[how], go = 420, shut = 650;
      const squeeze = (ms: number) => 0.13 * dent(ms, 0, 330) - 0.2 * z * dent(ms, go - 30, shut + 130) + 0.1 * z * knock(ms, shut + 80, 2.7, 0.3);
      const main = (i: number) => ({ pivot: [32, 19 + 13 * i] as Spot, at: (ms: number) => (ms < 300 ? { wide: tiny(1 - ramp(ms, 0, 130)), seen: ms < 125 ? 1 : 0 } : { wide: 1 + 0.12 * z * knock(ms, shut, 3, 0.3), tall: tiny(0.3 + 0.7 * spring(ms, shut - 40, 3, 0.32)), y: (1 - i) * 2.6 * dent(ms, shut - 90, shut + 130), seen: ms > shut - 35 ? 1 : 0 }) });
      const lines = Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => { const to = 19 + 13 * Math.floor(i / 2), y = 14 + 7 * i; return ["abcdef"[i], { pivot: [32, y] as Spot, at: (ms: number) => ({ y: (y - 31.5) * 0.12 * dent(ms, 0, 330) + (to - y) * ramp(ms, go, shut, eased.in), wide: tiny(ramp(ms, 70 + 25 * i, 200 + 25 * i)), tall: 1, seen: during(ms, 75 + 25 * i, shut - 20) }) }]; }));
      return { "0": { pivot: mid, at: (ms) => ({ tall: 1 + squeeze(ms), wide: 1 - 0.4 * squeeze(ms) }) }, "1": main(0), "2": main(1), "3": main(2), ...lines };
    },
  },
  // It fills and fills, and the page begins to shake when it runs into the red
  contextlimit: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], from = 160, red = 760, end = 960;
      const panic = (ms: number) => Math.sin(ms / 11) * ramp(ms, red, red + 60) * (1 - ramp(ms, end, end + 230));
      return {
        "1": { at: (ms) => { const t = ms < from ? 1 - ramp(ms, 0, 130) : ramp(ms, from, red, eased.in); return { drawn: t, seen: t > 0.02 ? 1 : 0 }; } },
        "2": { at: drawn(red - 20, end, 80) },
        "3": { pivot: mid, at: (ms) => ({ x: 1.9 * z * panic(ms), turn: 5 * z * panic(ms), wide: 1 - 0.1 * ramp(ms, from, end) + 0.1 * spring(ms, end + 90, 2.8, 0.36) }) },
      };
    },
  },
  // The glass goes over the world, and the land under it comes nearer
  websearch: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const on = (ms: number) => ramp(ms, 20, 330) - ramp(ms, 830, 1160), across = (ms: number) => ramp(ms, 380, 800);
      return {
        "1": { pivot: [27, 27], at: (ms) => ({ wide: 1 + 0.24 * z * on(ms), x: 5 * on(ms) * (1 - 2 * across(ms)), y: 2 * on(ms) }) },
        "2": { pivot: [40, 40], at: (ms) => ({ x: on(ms) * (-21 + 15 * across(ms)), y: -19 * on(ms) + 6 * z * dent(ms, 380, 800), turn: 8 * z * dent(ms, 0, 400) - 8 * z * dent(ms, 800, 1160) }) },
      };
    },
  },
  // One sweep of the baton, and each comes in when it is their turn
  orchestrator: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], cue = [330, 520, 710];
      const note = (i: number) => ({ pivot: [12 + 20 * i, 58] as Spot, at: (ms: number) => ({ y: -11 * z * hop(ms, cue[i], cue[i] + 250), ...jelly(z * (0.18 * dent(ms, cue[i] - 90, cue[i] + 30) + 0.24 * dent(ms, cue[i] + 235, cue[i] + 370))) }) });
      return { "0": { pivot: [54, 30], at: (ms) => ({ turn: z * (24 * ramp(ms, 0, 220) - 34 * ramp(ms, 240, cue[0], eased.in) + 16 * dent(ms, cue[0], cue[1]) + 16 * dent(ms, cue[1], cue[2]) + 10 * spring(ms, cue[2] + 60, 2.6, 0.4)), x: 5 * dent(ms, 240, 900) }) }, "1": note(0), "2": note(1), "3": note(2) };
    },
  },
  // The brackets open up and lines of code run out between them
  codegeneration: {
    ms: 1500,
    cast: (p) => [tube(p.violet, "M21 20H38", 6.6), tube(p.sky, "M25 32H44", 6.6), tube(p.gold, "M21 44H33", 6.6)],
    tracks: (how) => {
      const z = zest[how], back = 860;
      const apart = (ms: number) => 2.5 * z * (knock(ms, 60, 2.8, 0.35) + knock(ms, back + 60, 2.8, 0.35));
      const row = (i: number) => ({ pivot: mid, at: (ms: number) => { const at = 200 + 130 * i; return { drawn: ramp(ms, at, at + 170, eased.soft), y: -12 * (i - 1) * ramp(ms, back - 120, back, eased.in), wide: tiny(1 - ramp(ms, back - 120, back, eased.in)), seen: during(ms, at + 12, back) }; } });
      return { "0": { at: (ms) => ({ x: -apart(ms) }) }, "1": { at: (ms) => ({ x: apart(ms) }) }, "2": { pivot: mid, at: (ms) => (ms < 500 ? { wide: tiny(1 - ramp(ms, 40, 180, eased.in)), turn: 90 * ramp(ms, 0, 180, eased.in) } : { wide: tiny(spring(ms, back - 30, 2.7, 0.27)), turn: 360 - 90 * (1 - spring(ms, back - 30, 2.6, 0.5)) }) }, a: row(0), b: row(1), c: row(2) };
    },
  },
  // Out of the noise, bit by bit, comes a picture
  imagegeneration: {
    ms: 1500,
    cast: (p) => [0, 1, 2].map((lot) => behind(1, group("translate(0)", ...noise(lot).map(([x, y, i]) => rect(x, y, 5.6, 7.1, 0.8, [p.slate.base, p.violet.base, p.blue.base, p.slate.shade, p.sky.shade][(i * 3) % 5]))))),
    tracks: (how) => {
      const z = zest[how], clear = [420, 610, 800];
      const lot = (i: number) => ({ pivot: [29, 34] as Spot, at: (ms: number) => ({ x: ms > 90 && ms < clear[i] ? (Math.floor(ms / 60 + i) % 2 ? 1.1 : -1.1) : 0, seen: ramp(ms, 20 + 30 * i, 80 + 30 * i) * (1 - ramp(ms, clear[i], clear[i] + 90)) }) });
      return { "0": { pivot: [29, 57], at: (ms) => jelly(-0.06 * z * knock(ms, 860, 2.7, 0.3)) }, "1": { pivot: [51, 13], at: (ms) => ({ turn: 360 * ramp(ms, 60, 900, eased.soft), wide: 1 - 0.22 * dent(ms, 0, 860) + 0.4 * z * knock(ms, 850, 2.6, 0.27) }) }, a: lot(0), b: lot(1), c: lot(2) };
    },
  },
  // The bar passes over, and what was only a grey picture of words can be read
  readtext: {
    ms: 1400,
    cast: (p) => [behind(4, line("M17 21H47M17 32H42M17 43H33", p.paper.shade, 5.4)), tube(p.red, "M17 12V52", 6)],
    tracks: (how) => {
      const z = zest[how], from = 190, end = 830;
      // Every line is read exactly as far as the bar has come
      const at = (ms: number) => 13 + 38 * ramp(ms, from, end, eased.soft);
      const word = (x1: number) => ({ at: (ms: number) => { const t = ms < from - 40 ? 1 - ramp(ms, 0, 110) : Math.min(1, Math.max(0, (at(ms) - 17) / (x1 - 17))); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } });
      const corner = (x: number, y: number) => ({ at: (ms: number) => { const n = 3 * z * (knock(ms, 40, 3, 0.35) + knock(ms, end + 20, 3, 0.3)); return { x: x * n, y: y * n }; } });
      return { "0": corner(-1, -1), "1": corner(1, -1), "2": corner(1, 1), "3": corner(-1, 1), "4": word(47), "5": word(42), "6": word(33), a: { at: (ms) => ({ seen: during(ms, 5, end + 60) }) }, b: { pivot: [17, 32], at: (ms) => ({ x: at(ms) - 17, tall: tiny(ramp(ms, 60, from) - ramp(ms, end, end + 110, eased.in)), wide: 1, seen: during(ms, 65, end + 105) }) } };
    },
  },
};
