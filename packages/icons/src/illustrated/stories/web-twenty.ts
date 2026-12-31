import { line, star, tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, rider, spring, type Score, type Track } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const curl = "M9 57.5C16 48 24 50 20 55C16 60 26 61 32 56C38 51 42 58 50 56", nib = rider(curl);

export const webTwenty: Record<string, Score> = {
  // Rattles, one end of it gives way, and it lies there
  serverdown: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], drop = 380, hit = 520, up = 930;
      const rattle = (ms: number) => 1.5 * z * Math.sin(ms / 13) * dent(ms, 0, drop + 40);
      const thud = (ms: number) => dent(ms, hit - 10, hit + 110) + 0.8 * dent(ms, up + 130, up + 250);
      return {
        "0": { pivot: [29, 52], at: (ms) => ({ x: rattle(ms), ...jelly(0.12 * z * thud(ms)) }) },
        "1": { pivot: [7, 29], at: (ms) => ({ x: -rattle(ms), y: -5.5 * (ramp(ms, drop - 90, drop) - ramp(ms, up, up + 140, eased.in)), turn: 10 * (ramp(ms, drop, hit, eased.in) - ramp(ms, up, up + 140, eased.in)) - 2.5 * z * hop(ms, hit, hit + 150) }) },
        "2": { pivot: [49, 47], at: (ms) => ({ y: 5 * z * knock(ms, hit, 2.8, 0.28), wide: 1 + 0.14 * z * knock(ms, hit, 2.8, 0.28) }) },
      };
    },
  },
  // Dips its tip, and writes a flourish
  feather: {
    ms: 1550,
    cast: (p) => [behind(0, line(curl, p.slate.shade, 3))],
    tracks: (how) => {
      const z = zest[how], go = 170, end = 800;
      const at = (ms: number) => ramp(ms, go, end, eased.even);
      const start = nib(0);
      return {
        "0": { pivot: [9, 57.5], at: (ms) => { const p = nib(at(ms)), home = 1 - ramp(ms, end + 30, end + 330); return { x: (p.x - start.x) * home, y: (p.y - start.y) * home + 1.5 * dent(ms, 60, go + 40) - 8 * z * dent(ms, end, end + 340), turn: z * (5 * Math.sin((ms - go) / 62) * dent(ms, go - 40, end + 40) - 6 * dent(ms, 0, go)) }; } },
        a: { at: (ms) => ({ drawn: at(ms), seen: ms > go + 15 ? 1 - ramp(ms, 1220, 1400) : 0 }) },
      };
    },
  },
  // Winds the tube down, a little too far, and back until it is sharp
  microscope: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how];
      const wind = (ms: number) => -5 * ramp(ms, 0, 230) + 8.4 * ramp(ms, 290, 560) - 4.8 * ramp(ms, 640, 800) + 1.4 * ramp(ms, 860, 980);
      return {
        "2": { pivot: [25, 45], at: (ms) => ({ x: 4 * z * (dent(ms, 180, 420) - dent(ms, 560, 780)), y: 1.4 * z * dent(ms, 500, 640) }) },
        "3": { pivot: [25, 38], at: (ms) => ({ y: wind(ms) }) },
        "4": { pivot: [42, 26], at: (ms) => ({ y: 0.5 * wind(ms), wide: 1 + 0.16 * z * (dent(ms, 0, 250) + dent(ms, 290, 580) + dent(ms, 640, 820)) }) },
      };
    },
  },
  // Tips over on a corner onto its next side, and back
  hexagon: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], one = 330, two = 780;
      const roll = (ms: number) => ramp(ms, 40, one, eased.in) - ramp(ms, 500, two, eased.in);
      return { "0": { pivot: [32, 32], at: (ms) => { const t = roll(ms), over = Math.sin(Math.PI * t); return { turn: 60 * t - 6 * z * (hop(ms, one, one + 130) - hop(ms, two, two + 130)), x: 9 * t, y: -3.4 * over, wide: 1 - 0.05 * z * (dent(ms, one - 10, one + 100) + dent(ms, two - 10, two + 100)) }; } } };
    },
  },
  // All four flaps fold shut over it. Something is jumping about in there, they burst open, and out it comes
  openpackage: {
    ms: 1500,
    cast: (p) => [behind(3, star(32, 27, 11.5, p.gold))],
    tracks: (how) => {
      const z = zest[how], burst = 560, home = 1080;
      const shut = (ms: number, late: number) => ramp(ms, 20 + late, 210 + late) - spring(ms, burst, 3.1, 0.42), bump = (ms: number) => dent(ms, 290, 390) + dent(ms, 400, 500);
      const body: Track = { pivot: [32, 59], at: (ms) => ({ y: -2.8 * z * bump(ms), turn: 2.4 * z * (dent(ms, 290, 390) - dent(ms, 400, 500)), ...jelly(z * (0.09 * dent(ms, burst - 50, burst + 90) - 0.05 * dent(ms, burst + 60, burst + 230) + 0.08 * dent(ms, home - 20, home + 130))) }) };
      // A flap swings round its fold: out and down, straight up, and over the opening. (a, b) is the end of the fold, (u, v) goes along it
      const flap = ([a, b]: Spot, [u, v]: Spot, [ox, oy]: Spot, [ix, iy]: Spot, late: number): Track => ({ ...body, bend: (x, y, ms) => {
        const det = u * oy - v * ox, along = ((x - a) * oy - (y - b) * ox) / det, out = (u * (y - b) - v * (x - a)) / det;
        const k = shut(ms, late), n = 1 - k, up = -15;
        return [a + u * along + out * (n * n * ox + 2 * k * n * ((ox + ix) / 2) + k * k * ix), b + v * along + out * (n * n * oy + 2 * k * n * up + k * k * iy)];
      } });
      return {
        "0": body, "3": body, "4": body,
        "1": flap([10, 27], [22, -10], [-6.5, -8.5], [11.4, 5.2], 0), "2": flap([54, 27], [-22, -10], [6.5, -8.5], [-11.4, 5.2], 0),
        "5": flap([10, 27], [22, 10], [-6.5, 8.5], [11.4, -5.2], 60), "6": flap([54, 27], [-22, 10], [6.5, 8.5], [-11.4, -5.2], 60),
        a: { pivot: [32, 27], at: (ms) => ({ y: 17 - 47 * z * hop(ms, burst + 10, home), turn: 72 * ramp(ms, burst, home, eased.even), wide: 0.75 + 0.25 * dent(ms, burst - 60, home + 60), seen: during(ms, burst + 10, home) }) },
      };
    },
  },
  // Taped down first, and then it is signed off
  packagecheck: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], tape = 200, end = 420, hit = 700;
      return {
        "0": { pivot: [28, 55], at: (ms) => jelly(z * (0.05 * dent(ms, end - 20, end + 100) + 0.09 * dent(ms, hit - 10, hit + 140))) },
        "1": { pivot: [28, 12.5], at: (ms) => { const t = ms < tape ? 1 - ramp(ms, 0, 130) : ramp(ms, tape, end, eased.soft); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } },
        "2": { pivot: [47, 46], at: (ms) => { const off = ms < tape + 120 ? ramp(ms, 0, 160, eased.in) : 1 - ramp(ms, hit - 170, hit, eased.in); return { wide: tiny((1 - ramp(off, 0.98, 1)) * (1 + (ms < 300 ? -1 : 0.7) * off) - 0.14 * z * knock(ms, hit, 3.2, 0.28)), y: ms < 300 ? 0 : -6 * off, seen: off > 0.97 ? 0 : 1 }; } },
      };
    },
  },
  // What is under the glass looks bigger, first here and then there
  searchcode: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how];
      const left = (ms: number) => ramp(ms, 20, 250) - ramp(ms, 470, 760), right = (ms: number) => ramp(ms, 470, 760) - ramp(ms, 960, 1190);
      return {
        "0": { pivot: [12, 27], at: (ms) => ({ wide: 1 + 0.32 * z * left(ms) }) },
        "1": { pivot: [52, 27], at: (ms) => ({ wide: 1 + 0.32 * z * right(ms) }) },
        "2": { pivot: [31, 32], at: (ms) => ({ x: -17 * left(ms) + 20 * right(ms), y: -4 * (left(ms) + right(ms)) + 5 * z * dent(ms, 470, 760), turn: -6 * z * left(ms) + 6 * z * right(ms) }) },
      };
    },
  },
  // Loud, less loud, and just enough
  speakerlow: {
    ms: 1300,
    cast: (p) => [tube(p.violet, "M50.5 17Q60 32 50.5 47", 7), tube(p.violet, "M55.5 10.5Q69 32 55.5 53.5", 7)],
    tracks: (how) => {
      const z = zest[how], beats = [40, 250, 460, 670];
      const loud = [1, 0.8, 0.5, 0.3];
      const beat = (ms: number) => beats.reduce((n, at, i) => n + loud[i] * dent(ms, at, at + 190), 0);
      const wave = (x: number, i: number, end: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => ({ x: -13 * (1 - spring(ms, beats[0] + 30 + 40 * i, 3.2, 0.5)) - 9 * ramp(ms, end, end + 150, eased.in), wide: tiny(ramp(ms, beats[0] + 30 + 40 * i, 170 + 40 * i) - 0.5 * ramp(ms, end, end + 150, eased.in)), tall: tiny(ramp(ms, beats[0] + 30 + 40 * i, 170 + 40 * i) - 0.5 * ramp(ms, end, end + 150, eased.in)) * (0.72 + 0.1 * beat(ms)), seen: during(ms, 75 + 40 * i, end + 145) }) });
      return {
        "0": { at: (ms) => ({ x: -1.4 * z * beat(ms) }) },
        "1": { pivot: [18, 32], at: (ms) => ({ wide: 1 + 0.17 * z * beat(ms), tall: 1 + 0.07 * z * beat(ms) }) },
        "2": { pivot: [44, 32], at: (ms) => ({ x: 2.4 * z * beat(ms), wide: 1 + 0.12 * z * beat(ms) }) },
        a: wave(52, 0, 560),
        b: wave(58, 1, 330),
      };
    },
  },
  // One is slid over the other, and the colour they share grows
  blend: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      // How far each is moved in: the lens has to follow exactly
      const shift = (ms: number) => -3.5 * z * dent(ms, 0, 250) + 7.6 * (ramp(ms, 150, 480) - spring(ms, 660, 2.5, 0.42));
      const lens = (ms: number) => { const half = 9.5 - shift(ms); return { wide: tiny((18 - half) / 8.5), tall: Math.sqrt(Math.max(0.01, 324 - half * half)) / 15.3 }; };
      return { "0": { at: (ms) => ({ x: shift(ms) }) }, "1": { at: (ms) => ({ x: -shift(ms) }) }, "2": { pivot: [32, 32], at: lens } };
    },
  },
  // Thrown like a dart: the point sticks, and the shaft goes on trembling
  arrowdownleft: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], go = 210, hit = 340;
      const back = (ms: number) => 9 * z * (ramp(ms, 0, 180) - ramp(ms, go, hit, eased.in));
      return { "0": { pivot: [11, 53], at: (ms) => ({ x: back(ms) - 1.5 * z * dent(ms, hit - 5, hit + 90), y: -back(ms) + 1.5 * z * dent(ms, hit - 5, hit + 90), turn: 15 * z * knock(ms, hit, 5.4, 0.12) }) } };
    },
  },
};
