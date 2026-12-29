import { form, group, line, pearl, box } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";


export const webSeventeen: Record<string, Score> = {
  // Pulled out from its first corner, over everything that is wanted
  selection: {
    ms: 1200,
    tracks: (how) => {
      const go = 280;
      const small = (ms: number) => ramp(ms, 0, 200) - spring(ms, go, 2.3, 0.42 / zest[how]);
      const size = (ms: number) => 1 - 0.68 * small(ms), shift = (ms: number) => -30 * small(ms);
      return {
        "0": { pivot: [10, 10], at: (ms) => ({ wide: size(ms), tall: 1 }) },
        "1": { pivot: [54, 10], at: (ms) => ({ x: shift(ms), tall: size(ms), wide: 1 }) },
        "2": { pivot: [10, 54], at: (ms) => ({ y: shift(ms), wide: size(ms), tall: 1 }) },
        "3": { pivot: [10, 10], at: (ms) => ({ tall: size(ms), wide: 1 }) },
        "5": { at: (ms) => ({ x: shift(ms) }) },
        "6": { pivot: [54, 54], at: (ms) => ({ x: shift(ms), y: shift(ms), wide: 1 + 0.28 * dent(ms, 90, 640) }) },
        "7": { at: (ms) => ({ y: shift(ms) }) },
      };
    },
  },
  // One leaps into the other's place and kicks it out, and the next is ready
  replace: {
    ms: 1300,
    cast: (p) => [box(p.violet, 33, 33, 26, 26, 7)],
    tracks: (how) => {
      const z = zest[how], go = 130, hit = 400, next = 470, calm = 960;
      return {
        "0": { pivot: [18, 18], at: (ms) => (ms < calm ? { x: -9 * ramp(ms, hit - 20, 560, eased.out), y: -9 * ramp(ms, hit - 20, 560, eased.out), wide: tiny(1 - ramp(ms, hit - 20, 560)), seen: ms < 555 ? 1 : 0 } : {}) },
        "1": { pivot: [46, 59], at: (ms) => (ms < hit ? { x: -28 * ramp(ms, go, hit, eased.even), y: -28 * ramp(ms, go, hit, eased.even) - 9 * z * hop(ms, go, hit), ...jelly(0.16 * z * dent(ms, 0, go + 70)) } : ms > calm ? {} : { x: -28 + -3 * z * knock(ms, hit, 3, 0.3), y: -28 - 3 * z * knock(ms, hit, 3, 0.3) }) },
        "2": { pivot: [40, 18], at: (ms) => ({ turn: -16 * z * dent(ms, go, hit + 60) + 6 * z * knock(ms, hit + 40, 3, 0.3) }) },
        a: { pivot: [46, 46], at: (ms) => ({ wide: tiny(spring(ms, next, 3, 0.36)), seen: during(ms, next + 5, calm) }) },
      };
    },
  },
  // Turned round to be looked at from behind, and turned back
  questionmark: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], one = 330, two = 780;
      const face = (ms: number) => { const c = Math.cos(Math.PI * (ramp(ms, 50, one) + ramp(ms, 500, two))); return Math.sign(c || 1) * Math.max(0.14, Math.abs(c)); };
      const kick = (ms: number) => knock(ms, one - 20, 3, 0.3) + knock(ms, two - 20, 3, 0.3);
      return { "0": { pivot: [32, 46], at: (ms) => ({ wide: face(ms), tall: 1 + 0.05 * z * (1 - Math.abs(face(ms))), turn: 7 * z * kick(ms) }) }, "1": { pivot: [32, 60], at: (ms) => ({ y: -5 * z * (hop(ms, one - 70, one + 130) + hop(ms, two - 70, two + 130)), ...jelly(0.24 * z * (dent(ms, one + 110, one + 230) + dent(ms, two + 110, two + 230))) }) } };
    },
  },
  // Screwed up into a ball, tossed, and smoothed out again
  deletefile: {
    ms: 1550,
    cast: (p) => [behind(1, group("translate(0)", form(p.paper, "M24 20L33 18.5L41 22L46 30L44.5 39L39 46L30 48L21 44.5L16.5 37L18 27Z"), line("M22 28L30 31L27 39M33 23L36 31L43 32M30 31L36 31L34 42", p.paper.line, 2)))],
    tracks: (how) => {
      const z = zest[how], shut = 230, land = 640, open = 900;
      return {
        "0": { pivot: [31, 34], at: (ms) => (ms < shut ? { wide: 1 - 0.56 * ramp(ms, 20, shut, eased.in), tall: 1 - 0.6 * ramp(ms, 20, shut, eased.in), turn: 22 * ramp(ms, 20, shut, eased.in) } : { wide: tiny(1 - 0.62 * (1 - spring(ms, open, 2.7, 0.42))), turn: -18 * (1 - spring(ms, open, 2.4, 0.4)), seen: ms > open ? 1 : 0 }) },
        "1": { pivot: [45, 46], at: (ms) => ({ wide: 1 + 0.14 * z * knock(ms, shut - 60, 3, 0.3) + 0.12 * z * knock(ms, open + 90, 3, 0.3) }) },
        a: { pivot: [31, 34], at: (ms) => ({ x: -4 * z * hop(ms, shut, land), y: 8 * (ramp(ms, shut, land) - ramp(ms, land + 130, open)) - 23 * z * hop(ms, shut + 10, land) - 5 * z * hop(ms, land, land + 170), turn: -200 * ramp(ms, shut, land, eased.even), wide: (1.12 - 0.12 * ramp(ms, shut, shut + 90)) * (1 + 0.14 * z * dent(ms, land - 10, land + 100)), tall: 1 - 0.18 * z * dent(ms, land - 10, land + 100), seen: during(ms, shut, open) }) },
      };
    },
  },
  // Three go in one after the other, and each makes it more
  sum: {
    ms: 1350,
    cast: (p) => [pearl(55, 32, 5.5, p.gold), pearl(55, 32, 5.5, p.blue), pearl(55, 32, 5.5, p.green)],
    tracks: (how) => {
      const z = zest[how], eats = [250, 440, 630];
      const ball = (i: number) => ({ pivot: [55, 32] as Spot, at: (ms: number) => { const at = eats[i], t = ramp(ms, at - 130, at, eased.in); return { x: -21 * t, wide: tiny(spring(ms, 20 + 60 * i, 3.4, 0.45) * (1 - 0.75 * ramp(ms, at - 40, at))), y: (i - 1) * 12 * (1 - t), seen: during(ms, 25 + 60 * i, at) }; } });
      const more = (ms: number) => eats.reduce((n, at) => n + 0.055 * spring(ms, at, 3.4, 0.34), 0) - 0.165 * spring(ms, 900, 2.6, 0.5);
      return { "0": { pivot: [26, 32], at: (ms) => ({ wide: 1 + z * more(ms) }) }, a: ball(0), b: ball(1), c: ball(2) };
    },
  },
  // The machine sends its work up the line, and the cloud swells as it takes it in
  cloudserver: {
    ms: 1350,
    cast: (p) => [behind(1, pearl(32, 40, 5, p.gold)), behind(1, pearl(32, 40, 5, p.gold))],
    tracks: (how) => {
      const z = zest[how], sent = [130, 430];
      const ball = (at: number) => ({ pivot: [32, 40] as Spot, at: (ms: number) => ({ y: 8 - 24 * ramp(ms, at, at + 210, eased.in), seen: during(ms, at, at + 215) }) });
      const got = (ms: number, lag: number) => sent.reduce((n, at) => n + knock(ms, at + lag, 2.8, 0.28), 0);
      return {
        "1": { pivot: [32, 33], at: (ms) => ({ wide: 1 + 0.15 * z * got(ms, 180), y: -3 * z * got(ms, 180) }) },
        "2": { pivot: [32, 58], at: (ms) => jelly(z * sent.reduce((n, at) => n + 0.24 * dent(ms, at - 130, at + 40) - 0.12 * dent(ms, at + 10, at + 170), 0)) },
        a: ball(sent[0]),
        b: ball(sent[1]),
      };
    },
  },
  // Two bits of iron jump up to it and hang on, until it is shaken
  magnet: {
    ms: 1550,
    cast: (p) => [box(p.slate, 9, 49, 13, 8, 2.5), box(p.slate, 42, 49, 13, 8, 2.5)],
    tracks: (how) => {
      const z = zest[how], one = 360, two = 460, off = 930;
      const shake = (ms: number) => 3 * z * Math.sin((ms - 760) / 21) * dent(ms, 750, off + 60);
      const iron = (x: number, hit: number, way: number) => ({ pivot: [x, 53] as Spot, at: (ms: number) => ({ x: way * 5 * (1 - ramp(ms, 40, hit, eased.in)) + shake(ms), y: ms < off ? 14 * (1 - ramp(ms, hit - 190, hit, eased.in)) - 2.6 * z * knock(ms, hit, 3.6, 0.3) : 20 * ramp(ms, off, off + 190, eased.in), turn: way * 34 * (1 - ramp(ms, hit - 190, hit, eased.in)) + way * 40 * ramp(ms, off, off + 190, eased.in), wide: tiny(ramp(ms, 40, 170, eased.out) - ramp(ms, off + 90, off + 190)), seen: during(ms, 45, off + 190) }) });
      return { "0": { pivot: [32, 12], at: (ms) => ({ y: 3 * z * dent(ms, 60, one) - 3 * z * (knock(ms, one, 3.4, 0.3) + knock(ms, two, 3.4, 0.3)), x: shake(ms) }) }, a: iron(15.5, one, -1), b: iron(48.5, two, 1) };
    },
  },
  // Swings open, thinks about it, and slams
  door: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], slam = 760;
      const open = (ms: number) => ramp(ms, 30, 380, eased.both) - ramp(ms, 560, slam, eased.in) + 0.1 * z * hop(ms, slam, slam + 170);
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ x: 2 * z * knock(ms, slam, 4, 0.24) }) },
        "1": { pivot: [15, 32], at: (ms) => ({ wide: 1 - 0.68 * open(ms), tall: 1 + 0.05 * open(ms), skew: 11 * open(ms), x: 2 * z * knock(ms, slam, 4, 0.24) }) },
      };
    },
  },
  // The crown is tossed up, turns over, and drops onto the right head
  admin: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 120, land = 600;
      const nod = (ms: number) => 2.6 * z * dent(ms, 0, go + 50) + 4 * z * dent(ms, land - 15, land + 140);
      return {
        "0": { pivot: [32, 59], at: (ms) => jelly(0.12 * z * dent(ms, land, land + 170)) },
        "1": { pivot: [32, 40], at: (ms) => ({ y: nod(ms) }) },
        "2": { pivot: [32, 13], at: (ms) => ({ y: nod(ms) - 13 * z * hop(ms, go, land), turn: 360 * ramp(ms, go, land, eased.even) + 5 * z * knock(ms, land, 3.4, 0.28), wide: 1 - 0.12 * dent(ms, go, land) }) },
      };
    },
  },
  // Rubbed out, and drawn in again from the shoulders up
  editprofile: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], from = 240, end = 760;
      const done = (ms: number) => (ms < from ? 1 - ramp(ms, 20, 200, eased.in) : ramp(ms, from, end, eased.soft));
      const at = (ms: number) => clamp(ramp(ms, 0, 200) - ramp(ms, end, end + 230));
      return {
        "0": { pivot: [25, 57], at: (ms) => ({ tall: tiny(done(ms) + 0.07 * z * knock(ms, end, 3, 0.3)), wide: 0.7 + 0.3 * ramp(done(ms), 0, 0.4, eased.even), seen: done(ms) > 0.03 ? 1 : 0 }) },
        "1": { pivot: [25, 35], at: (ms) => ({ y: 15 * (ramp(ms, 20, 200, eased.in) - spring(ms, end - 100, 2.7, 0.36)), wide: 1 }) },
        "2": { pivot: [39.5, 50.3], at: (ms) => ({ x: at(ms) * (-15 + 13 * Math.cos((ms - from) / 41)), y: at(ms) * (6 - 18 * ramp(ms, from, end, eased.soft)), turn: 7 * z * at(ms) * Math.sin((ms - from) / 41) }) },
      };
    },
  },
};
