import { box, bust, dot, form, group, heart, line, pearl } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, ring } from "./props";

const lines = [0, 1, 2, 3];
/** Where a line that is set to the right or the middle would start from if it were set to the left. */
const rights = [-1, -15, 0, -21];

export const saying: Record<string, Score> = {
  // One speaks up, another answers
  groupchat: {
    ms: 1550,
    tracks: (how) => {
      const z = zest[how], says = [220, 600];
      const bubble = (at: number, pivot: Spot) => ({ pivot, at: (ms: number) => (ms < at ? { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 130 ? 1 : 0 } : { wide: tiny(spring(ms, at, 2.6, 0.32)), turn: 7 * z * knock(ms, at + 40, 2.6, 0.3) }) });
      const talks = (at: number, x: number, lean: number) => ({ pivot: [x, 60] as Spot, at: (ms: number) => ({ y: -3 * z * (hop(ms, at - 40, at + 130) + 0.7 * hop(ms, at + 130, at + 270)), turn: lean * z * dent(ms, at - 40, at + 340) }) });
      return {
        "0": bubble(says[0], [13, 31]),
        "1": bubble(says[1], [50, 33]),
        "2": talks(says[0], 13, 6),
        "3": talks(says[1], 51, -6),
        "4": { pivot: [32, 60], at: (ms) => ({ turn: 5 * z * (dent(ms, 700, 1150) - dent(ms, 240, 620)) }) },
      };
    },
  },
  // Twists round on its clip to show its back, and swings until it hangs straight
  contactcard: {
    ms: 1500,
    cast: (p) => [behind(1, group("translate(0 0)", box(p.paper, 6, 12, 52, 40), line("M16 38h32", p.slate.shade, 3.2), line("M22 45h20", p.slate.shade, 3.2)))],
    tracks: (how) => {
      const z = zest[how], off = 170, round = 640;
      const angle = (ms: number) => -26 * z * ramp(ms, 0, off, eased.soft) + (360 + 26 * z) * ramp(ms, off, round, (t) => t * (1.75 - 0.75 * t)) + 62 * z * knock(ms, round, 2.1, 0.2);
      const cos = (ms: number) => Math.cos((angle(ms) * Math.PI) / 180);
      const side = (back: boolean) => ({ pivot: [32, 14] as Spot, at: (ms: number) => ({ wide: Math.max(0.05, Math.abs(cos(ms))), tall: 1, skew: 9 * Math.sin((angle(ms) * Math.PI) / 180) * (cos(ms) < 0 ? -1 : 1), seen: back === cos(ms) < 0 ? 1 : 0 }) });
      const face = side(false);
      return { "0": { ...face, at: (ms) => ({ ...face.at(ms), seen: 1 }) }, "2": face, "3": face, "4": face, "5": face, a: side(true) };
    },
  },
  // Grey, and then the light comes on
  online: {
    ms: 1400,
    cast: (p) => [behind(1, bust(p.slate, 27, 31, 1)), behind(1, ring(p.green, 48, 46, 13, 13, 3)), pearl(48, 46, 11, p.slate)],
    tracks: (how) => {
      const z = zest[how], on = 520;
      const dull = (ms: number) => ramp(ms, 0, 180, eased.even) * (1 - ramp(ms, on, on + 120, eased.even));
      const person = { pivot: [27, 54] as Spot, at: (ms: number) => ({ ...jelly(z * (0.07 * ramp(ms, 0, 240, eased.soft) * (1 - ramp(ms, on, on + 60, eased.even)) - 0.13 * knock(ms, on + 40, 2.8, 0.27))) }) };
      const light = (ms: number) => ({ wide: 1 - 0.16 * z * dent(ms, on - 160, on + 40) + 0.22 * z * knock(ms, on, 2.8, 0.27) });
      return {
        "0": person,
        "1": { pivot: [48, 46], at: light },
        a: { ...person, at: (ms) => ({ ...person.at(ms), seen: dull(ms) }) },
        b: { pivot: [48, 46], at: (ms) => ({ wide: 0.8 + 1 * ramp(ms, on, on + 480, eased.out), seen: during(ms, on, on + 480) * (1 - ramp(ms, on + 120, on + 470, eased.even)) }) },
        c: { pivot: [48, 46], at: (ms) => ({ ...light(ms), seen: dull(ms) }) },
      };
    },
  },
  // The moon comes up, and the colour goes out of them
  offline: {
    ms: 1600,
    cast: (p) => [behind(1, bust(p.blue, 26, 31, 1))],
    tracks: (how) => {
      const z = zest[how], up = 820;
      const nod = { pivot: [26, 54] as Spot, at: (ms: number) => { const low = ramp(ms, 0, 200, eased.both) - spring(ms, up - 60, 1.8, 0.5); return { tall: 1 + 0.06 * z * low, wide: 1 - 0.03 * z * low, turn: -3 * z * dent(ms, up - 60, up + 420) }; } };
      return {
        "0": nod,
        "1": { pivot: [26, 58], at: (ms) => {
          if (ms < 210) return { seen: 1 - ramp(ms, 0, 170, eased.even), y: 5 * ramp(ms, 0, 190, eased.in) };
          const t = ramp(ms, 220, up, eased.out);
          return { turn: 62 * (1 - t) - 5 * z * knock(ms, up - 40, 2.2, 0.3), seen: ramp(ms, 240, 420, eased.even) };
        } },
        a: { ...nod, at: (ms) => ({ ...nod.at(ms), seen: ramp(ms, 0, 190, eased.even) * (1 - ramp(ms, 560, up + 60, eased.even)) }) },
      };
    },
  },
  // Tapped twice, and a heart jumps out of it
  reactions: {
    ms: 1400,
    cast: (p) => [[42, 34, 0.17], [51, 30, 0.22], [35, 28, 0.15]].map(([x, y, s]) => group(`translate(${x} ${y}) scale(${s}) translate(-32 -34)`, heart(p.red))),
    tracks: (how) => {
      const z = zest[how], taps = [170, 370], out = 470;
      const bubble = (ms: number) => ({ wide: 1 - 0.09 * z * taps.reduce((n, at) => n + dent(ms, at - 70, at + 90), 0) + 0.05 * z * knock(ms, out, 3, 0.27) });
      const loose = (i: number) => ({ pivot: [[42, 34], [51, 30], [35, 28]][i] as Spot, at: (ms: number) => { const t = ramp(ms, out + 60 + 70 * i, out + 640 + 70 * i, eased.out); return { x: [-1, 7, -7][i] * t, y: 8 - 30 * t, wide: tiny(Math.min(1, 4 * t)), turn: [-12, 16, -18][i] * t, seen: during(ms, out + 60 + 70 * i, out + 640 + 70 * i) * (1 - ramp(t, 0.72, 1, eased.even)) }; } });
      return {
        "0": { pivot: [31, 28], at: bubble },
        "1": { pivot: [31, 28], at: bubble },
        "2": { pivot: [47, 47], at: (ms) => (ms < out ? { wide: tiny(1 - ramp(ms, 0, 110, eased.in)), seen: ms < 110 ? 1 : 0 } : { wide: tiny(spring(ms, out, 2.8, 0.28)), y: -7 * z * hop(ms, out, out + 260) }) },
        a: loose(0), b: loose(1), c: loose(2),
      };
    },
  },
  // The same thing said one way, and another, and another
  language: {
    ms: 1750,
    cast: (p) => ([[p.green, 0], [p.violet, 1]] as const).map(([c, i]) => group("translate(0)", form(c, "M37 5H54Q61 5 61 12V21Q61 28 54 28H46L37.5 35V28Q30 28 30 21V12Q30 5 37 5Z", "M35 10H43"), ...(i ? [38, 45.5, 53].map((x) => dot(x, 17.5, 2.6, c.line)) : [line("M37 19.5Q40 12 43 17T49 17T54 14", c.line, 3.4)]))),
    tracks: (how) => {
      const z = zest[how], turns = [260, 640, 1020];
      const at: Spot = [45.5, 28];
      const said = (i: number) => (ms: number) => {
        const start = turns[i], end = turns[i + 1] ?? 9999;
        const lift = ramp(ms, start, start + 110, eased.out) * (1 - ramp(ms, end - 100, end, eased.in));
        return { wide: tiny(lift) + 0.1 * z * knock(ms, start + 100, 3, 0.27), tall: 1 + 0.12 * z * dent(ms, start - 60, start + 130), seen: ms >= start && ms < end ? 1 : 0 };
      };
      return {
        "0": { pivot: [26, 38], at: (ms) => jelly(0.05 * z * turns.reduce((n, t) => n + knock(ms, t, 3, 0.3), 0)) },
        "1": { pivot: at, at: (ms) => (ms < turns[0] ? { wide: tiny(1 - ramp(ms, turns[0] - 110, turns[0], eased.in)), tall: 1 } : said(2)(ms)) },
        a: { pivot: at, at: said(0) },
        b: { pivot: at, at: said(1) },
      };
    },
  },
  // Swings from side to side until it hangs in the middle
  aligncenter: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries(lines.map((i) => [String(i), { at: (ms: number) => { const go = 200 + 45 * i, far = [9, 16, 8, 19][i] * (i % 2 ? -1 : 1); return { x: far * (ramp(ms, 0, 190, eased.both) - ramp(ms, go, go + 1, eased.even)) + (ms > go ? far * Math.exp(-(ms - go) / (210 + 40 * z)) * Math.cos((ms - go) / 78) : 0) }; } }]));
    },
  },
  // Shoved over, and each one bumps into the edge
  alignright: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries(lines.map((i) => [String(i), { pivot: [55, 12 + 13 * i] as Spot, at: (ms: number) => { const hit = 470 + 85 * i, there = ramp(ms, 0, 220, eased.both) - ramp(ms, hit - 190, hit, eased.in); return { x: (rights[i] - 7) * there, wide: 1 - 0.17 * z * dent(ms, hit - 10, hit + 150) + 0.05 * z * knock(ms, hit + 130, 3, 0.3), tall: 1 + 0.18 * z * dent(ms, hit - 10, hit + 150) }; } }]));
    },
  },
  // Every line pulled out until it reaches both sides
  justify: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries(lines.slice(0, 3).map((i) => [String(i), { pivot: [9, 12 + 13 * i] as Spot, at: (ms: number) => { const pull = 330 + 95 * i, short = [0.32, 0.52, 0.2][i] * (ramp(ms, 0, 200, eased.both) - spring(ms, pull, 2.6, 0.34)); return { wide: 1 - short, tall: 1 - 0.22 * z * dent(ms, pull, pull + 190) }; } }]));
    },
  },
  // A dot rolls up, and knocks its line out of the other side
  bullets: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      return Object.fromEntries([0, 1, 2].flatMap((i) => {
        const hit = 400 + 170 * i, y = [12, 31, 50][i];
        return [
          [String(2 * i), { pivot: [24, y] as Spot, at: (ms: number) => (ms < hit ? { seen: 1 - ramp(ms, 20, 130, eased.even), wide: 1 } : { wide: tiny(spring(ms, hit, 2.7, 0.36)), tall: 1 - 0.16 * z * dent(ms, hit, hit + 180) }) }],
          [String(2 * i + 1), { pivot: [13, y] as Spot, at: (ms: number) => (ms < hit - 200 ? { seen: 1 - ramp(ms, 20, 130, eased.even) } : { x: -20 * (1 - ramp(ms, hit - 190, hit, eased.in)) - 3.5 * z * knock(ms, hit, 2.8, 0.27), seen: ramp(ms, hit - 190, hit - 110, eased.even), wide: 1 - 0.18 * z * dent(ms, hit - 20, hit + 110), tall: 1 + 0.1 * z * dent(ms, hit - 20, hit + 110) }) }],
        ];
      }));
    },
  },
};
