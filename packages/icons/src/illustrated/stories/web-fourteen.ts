import { box } from "../parts";
import { clamp, dent, eased, fall, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32];
const type = [260, 400, 540], rub = [720, 800, 880];

export const webFourteen: Record<string, Score> = {
  // From right down at the bottom, all the way up, until its head meets the top
  scrolltotop: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], go = 240, hit = 400;
      return {
        "0": { pivot: [32, 9.5], at: (ms) => ({ y: -5 * z * knock(ms, hit - 10, 2.8, 0.27) }) },
        "1": { pivot: [32, 59], at: (ms) => ({ y: 13 * ramp(ms, 0, 200) - 18.5 * ramp(ms, go, hit, eased.in) + 5.5 * ramp(ms, hit + 20, hit + 230, eased.in) - 3 * z * hop(ms, hit + 230, hit + 380), tall: 1 - 0.12 * z * dent(ms, 60, go + 60) + 0.14 * z * dent(ms, go, hit) - 0.15 * z * dent(ms, hit - 10, hit + 120), wide: 1 + 0.07 * z * dent(ms, hit - 10, hit + 120) }) },
      };
    },
  },
  // The second one charges up from under and knocks the first one off its place
  doublechevronup: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], go = 200, hit = 330;
      return {
        "0": { pivot: [32, 44], at: (ms) => ({ y: 6 * ramp(ms, 0, 170) - 12 * ramp(ms, go, hit, eased.in) + 6 * spring(ms, hit, 2.8, 0.42), ...jelly(z * (0.14 * dent(ms, 20, go + 40) + 0.12 * dent(ms, hit - 20, hit + 110))) }) },
        "1": { pivot: [32, 21], at: (ms) => ({ y: -11 * z * hop(ms, hit - 10, 690) + 2.4 * z * hop(ms, 690, 850), tall: 1 + 0.1 * z * dent(ms, hit - 10, hit + 180) - 0.12 * z * dent(ms, 670, 820), wide: 1 }) },
      };
    },
  },
  // Lies exactly on the first one, then slides off it: now there are two
  duplicate: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 300;
      const on = (ms: number) => ramp(ms, 0, 210) - spring(ms, go, 2.7, 0.38);
      return { "0": { pivot: [25, 25], at: (ms) => ({ wide: 1 - 0.07 * z * dent(ms, 160, go + 80) }) }, "1": { pivot: [38.5, 38.5], at: (ms) => ({ x: -13.2 * on(ms), y: -13.2 * on(ms), wide: 1 - 0.05 * z * dent(ms, 160, go + 80) }) }, "1.1": { pivot: [38.5, 38.5], at: (ms) => ({ wide: tiny(1 - ramp(ms, 0, 130, eased.in) * (ms < go ? 1 : 0) - (ms < go ? 0 : 1 - spring(ms, go + 100, 3, 0.36))) }) } };
    },
  },
  // Goes to the start, types three letters, and takes them back again
  textcursor: {
    ms: 1550,
    cast: (p) => [0, 1, 2].map((i) => behind(0, box(p.violet, 5 + 13 * i, 24, 10, 16, 3))),
    tracks: (how) => {
      const z = zest[how];
      const at = (ms: number) => -28 * ramp(ms, 0, 200) + type.reduce((n, t) => n + 13 * ramp(ms, t, t + 60, eased.out), 0) - rub.reduce((n, t) => n + 13 * ramp(ms, t, t + 55, eased.out), 0) + 28 * ramp(ms, 980, 1190);
      const letter = (i: number) => ({ pivot: [10 + 13 * i, 40] as Spot, at: (ms: number) => ({ wide: tiny(ms < 700 ? spring(ms, type[i], 4, 0.4) : 1 - ramp(ms, rub[2 - i], rub[2 - i] + 55)), seen: during(ms, type[i] + 5, rub[2 - i] + 55) }) });
      return { "0": { pivot: mid, at: (ms) => ({ x: at(ms), turn: 5 * z * (dent(ms, 0, 200) * -1 + dent(ms, 980, 1190)) }) }, a: letter(0), b: letter(1), c: letter(2) };
    },
  },
  // All the lines start at the edge, and two tabs push them in where they belong
  codeblock: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how];
      const row = (tabs: number[], out: number) => ({ at: (ms: number) => ({ x: -7 * ramp(ms, out, out + 160) + tabs.reduce((n, t) => n + (7 / tabs.length) * spring(ms, t, 3.4, 0.36), 0) }) });
      const push = (ms: number) => 2.4 * z * (knock(ms, 420, 3.2, 0.3) + knock(ms, 600, 3.2, 0.3));
      return { "0": { at: (ms) => ({ x: push(ms) }) }, "1": { at: (ms) => ({ x: push(ms) }) }, "2": { at: (ms) => ({ x: push(ms) }) }, "3": row([410], 0), "4": row([590], 60) };
    },
  },
  // Plays one, hops down to the next, and the next, and round to the top again
  playlist: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], one = 250, two = 560, top = 940;
      const row = (hit: number) => ({ at: (ms: number) => ({ x: 5 * z * knock(ms, hit, 2.9, 0.28) }) });
      return {
        "0": row(top),
        "1": row(one),
        "2": row(two),
        "3": { pivot: [13, 13], at: (ms) => ({ y: 19 * ramp(ms, 60, one, eased.in) + 19 * ramp(ms, 370, two, eased.in) - 38 * ramp(ms, 690, top - 20, eased.both), x: 4 * z * (knock(ms, one, 3, 0.3) + knock(ms, two, 3, 0.3) + knock(ms, top - 20, 3, 0.3)) - 3.5 * z * dent(ms, 690, top), ...jelly(0.14 * z * (dent(ms, one - 10, one + 110) + dent(ms, two - 10, two + 110))) }) },
      };
    },
  },
  // The arrow is off before its button knows, and drags it along
  arrowleftcircle: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 160, hit = 280;
      const drag = (ms: number) => 7 * z * (ramp(ms, hit, 400, eased.out) - spring(ms, 430, 2.6, 0.36));
      return { "0": { pivot: mid, at: (ms) => ({ x: -drag(ms), wide: 1 + 0.05 * z * dent(ms, hit - 20, 430), tall: 1 - 0.05 * z * dent(ms, hit - 20, 430) }) }, "1": { pivot: mid, at: (ms) => ({ x: 4 * dent(ms, 0, go + 60) - 7 * z * ramp(ms, go, hit, eased.in) + 7 * z * spring(ms, 440, 2.8, 0.38) - drag(ms) }) } };
    },
  },
  // Dropped like a ball, and the arrow sinks to the bottom of it at every bounce
  arrowdowncircle: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], one = 370, two = 640, three = 800;
      const air = (ms: number) => (ms < one ? 13 * ramp(ms, 0, 190, eased.out) * fall(ms, 200, one) : 6.5 * hop(ms, one + 40, two) + 2.4 * hop(ms, two + 20, three));
      const press = (ms: number) => 0.16 * dent(ms, one - 20, one + 100) + 0.08 * dent(ms, two - 20, two + 90);
      return { "0": { pivot: [32, 57], at: (ms) => ({ y: -z * air(ms), ...jelly(z * press(ms)) }) }, "1": { pivot: [32, 57], at: (ms) => ({ y: -z * air(ms - 25) + 4 * z * (dent(ms, one, one + 170) + 0.6 * dent(ms, two, two + 160)), ...jelly(z * press(ms)) }) } };
    },
  },
  // Once round, and everything the beam passes over jumps
  radar: {
    ms: 1550,
    tracks: (how) => {
      const z = zest[how];
      const turn = (ms: number) => 360 * ramp(ms, 40, 1130, eased.soft);
      const when = (deg: number) => { let ms = 0; while (turn(ms) < deg) ms += 5; return ms; };
      const blip = (x: number, y: number, deg: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ wide: 1 + 0.9 * z * knock(ms, when(deg), 2.4, 0.26) }) });
      return { "1": { pivot: mid, at: (ms) => ({ turn: turn(ms) }) }, "2": { pivot: mid, at: (ms) => ({ turn: turn(ms) }) }, "3": blip(46, 41, 120), "4": blip(19, 25, 300) };
    },
  },
  // The x goes in, is worked on, and is thrown out again
  function: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], inn = 310, out = 560;
      const work = (ms: number) => Math.sin((ms - inn) / 26) * during(ms, inn, out) * dent(ms, inn - 40, out + 60);
      const f = (ms: number) => ({ turn: 5 * z * work(ms) - 11 * z * knock(ms, out, 2.6, 0.27), wide: 1 + 0.09 * z * dent(ms, inn, out + 40) });
      return {
        "0": { pivot: [18, 45], at: f },
        "1": { pivot: [18, 45], at: f },
        "2": { pivot: [47.8, 44.2], at: (ms) => { const gone = clamp(ramp(ms, 90, inn, eased.in) - spring(ms, out, 2.9, 0.42)); const back = ms > out ? spring(ms, out, 2.9, 0.42) - 1 : 0; return { x: 3.5 * dent(ms, 0, 180) + (ms < out ? -25 * gone : 25 * back), y: ms < out ? -8 * gone : 8 * back - 9 * z * hop(ms, out, out + 260), wide: tiny(1 - 0.92 * gone), turn: ms < out ? 0 : 360 * ramp(ms, out, out + 380, eased.out), seen: gone > 0.97 ? 0 : 1 }; } },
      };
    },
  },
};
