import { marks } from "../brand-paths";
import type { Shape } from "../drawing";
import { dot, group, line, oval, path } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score, type Track } from "../score";
import { during } from "./mascots";
import { type Spot } from "./media";
import { behind } from "./props";
import { tiny, zest } from "./post";

const white = "#ffffff", mid: Spot = [32, 32];
const HEART = "M0 7.6C-11.5 .5 -9.8 -8.4 -4.6 -8.4C-2 -8.4 -.5 -6.6 0 -5.2C.5 -6.6 2 -8.4 4.6 -8.4C9.8 -8.4 11.5 .5 0 7.6Z";
const both = (...shapes: Shape[]) => group("translate(0)", ...shapes);
/** Too small to be outlined. */
const filled = (shape: Shape): Shape => ({ ...shape, solid: true });
/** Gone at once, and back with a spring. */
const swap = (ms: number, out: number, back: number) => 1 - ramp(ms, out, out + 120, eased.in) + spring(ms, back, 3, 0.4);

/** Logos without a face. Each one shows, in one quick act, what the thing is used for. */
export const products: Record<string, Score> = {
  // The eyes are the dots of somebody typing. The big one says something, and the small one answers
  wechatlogo: {
    ms: 1450,
    cast: () => [dot(24, 20.33, 2.83, white), dot(43.68, 34.7, 2.36, white)],
    tracks: (how) => {
      const z = zest[how], first = 50, second = 640;
      const says = (ms: number, from: number) => during(ms, from, from + 440, 70);
      const bubble = (pivot: Spot, from: number): Track => ({ pivot, at: (ms) => ({ turn: 2.5 * z * dent(ms, from + 440, from + 640), ...jelly(z * (-0.07 * says(ms, from) + 0.13 * dent(ms, from + 440, from + 580) - 0.06 * dent(ms, from + 560, from + 720))) }) });
      const typed = (ms: number, from: number, i: number) => -3.6 * z * [0, 210].reduce((n, late) => n + hop(ms, from + 50 + late + i * 60, from + 210 + late + i * 60), 0);
      const eye = (x: number, y: number, from: number, i: number, other: number): Track => ({ pivot: [x, y], at: (ms) => ({ y: typed(ms, from, i), tall: 1 - 0.85 * dent(ms, other + 480, other + 640) }) });
      const middle = (big: Track, x: number, y: number, from: number): Track => ({ pivot: [x, y], at: (ms) => ({ y: typed(ms, from, 1) + (big.pivot![1] - y) * (1 - (big.at(ms).tall ?? 1)), wide: tiny(says(ms, from)), seen: says(ms, from) > 0.02 ? 1 : 0 }) });
      const big = bubble([12, 45], first), small = bubble([54, 55], second);
      return {
        "0": big, "0.1": eye(16.98, 20.33, first, 0, second), "0.2": eye(31.03, 20.33, first, 2, second), a: middle(big, 24, 20.33, first),
        "1": small, "1.1": eye(37.82, 34.7, second, 0, first), "1.2": eye(49.53, 34.7, second, 2, first), b: middle(small, 43.68, 34.7, second),
      };
    },
  },
  // Play: the sign swells and fades, as it does over a video, and the bar runs to the end
  youtubelogo: {
    ms: 1350,
    cast: () => [line("M12 44H52", "#ff9d9d", 3.2), line("M12 44H52", white, 3.2), dot(0, 0, 3.6, white)],
    tracks: (how) => {
      const z = zest[how], from = 210, to = 860;
      const run = (ms: number) => ramp(ms, from + 40, to, (t) => 0.25 * t + 0.75 * eased.soft(t)), shown = (ms: number) => during(ms, from - 30, to + 20, 70);
      return {
        "0": { pivot: mid, at: (ms) => jelly(z * (0.1 * dent(ms, 0, 200) + 0.12 * dent(ms, to + 50, to + 220) - 0.05 * dent(ms, to + 190, to + 340))) },
        "1": { pivot: [32, 32], at: (ms) => (ms < to ? { wide: 1 - 0.25 * dent(ms, 0, 170) + 0.9 * ramp(ms, 110, 270, eased.out), seen: 1 - ramp(ms, 130, 260) } : { wide: tiny(spring(ms, to + 10, 3.2, 0.42)), seen: ms > to + 10 ? 1 : 0 }) },
        a: { at: (ms) => ({ seen: shown(ms) }) }, b: { at: (ms) => ({ seen: ms > from + 40 ? shown(ms) : 0, drawn: Math.max(0.01, run(ms)) }) },
        c: { pivot: [0, 0], at: (ms) => ({ x: 12 + 40 * run(ms), y: 44, wide: tiny(shown(ms) * (1 + 0.3 * dent(ms, to - 60, to + 60))), seen: shown(ms) > 0.02 ? 1 : 0 }) },
      };
    },
  },
  // A message: sent, delivered, and read
  whatsapplogo: {
    ms: 1450,
    cast: () => [path(marks.whatsapp[1], white), line("M17.5 33L25 40.5L39 23.5", "#8696a0", 4.4), line("M31.5 39.3L32.7 40.5L46.7 23.5", "#8696a0", 4.4), both(line("M17.5 33L25 40.5L39 23.5", "#34b7f1", 4.4), line("M31.5 39.3L32.7 40.5L46.7 23.5", "#34b7f1", 4.4))],
    tracks: (how) => {
      const z = zest[how], read = 620, back = 940;
      const page = (ms: number) => ramp(ms, 90, 240, eased.out) - ramp(ms, back, back + 130, eased.in);
      const ticks = (ms: number) => tiny(1 + 0.24 * z * dent(ms, read - 30, read + 190) - ramp(ms, back - 60, back + 60, eased.in));
      const body: Track = { pivot: [32, 58], at: (ms) => jelly(z * (0.09 * dent(ms, 0, 180) + 0.05 * dent(ms, read, read + 170) + 0.1 * dent(ms, back + 70, back + 230))) };
      const tick = (from: number): Track => ({ pivot: [32, 32], at: (ms) => ({ drawn: Math.max(0.01, ramp(ms, from, from + 130)), wide: ticks(ms), seen: ms > from && ms < read + 10 ? 1 : 0 }) });
      return {
        "0": body,
        "1": { pivot: [32, 32], at: (ms) => ({ turn: -50 * ramp(ms, 40, 160) + 50 * spring(ms, back + 80, 3, 0.4), wide: tiny(swap(ms, 30, back + 80)) }) },
        a: { pivot: [32.1, 31.75], at: (ms) => ({ wide: tiny(1.03 * page(ms)), seen: page(ms) > 0.02 ? 1 : 0 }) },
        b: tick(240), c: tick(390),
        d: { pivot: [32, 32], at: (ms) => ({ wide: ticks(ms), seen: ms > read && ms < back + 60 ? 1 : 0 }) },
      };
    },
  },
  // Its face is a page: three lines are typed on it, and it is a letter again
  notionlogo: {
    ms: 1400,
    cast: () => [line("M23 27.6L48 26.1", "#000000", 3.6), line("M23 36L44 34.8", "#000000", 3.6), line("M23 44.4L36 43.6", "#000000", 3.6), line("M0 -3.8V3.8", "#2383e2", 2.6)],
    tracks: (how) => {
      const z = zest[how], rows: [from: number, to: number, x: number, y: number, long: number][] = [[180, 350, 23, 27.6, 25], [370, 520, 23, 36, 21], [540, 640, 23, 44.4, 13]], back = 860;
      const cube: Track = { pivot: [32, 58], at: (ms) => jelly(z * (0.07 * dent(ms, 0, 170) + 0.02 * rows.reduce((n, [, to]) => n + dent(ms, to - 30, to + 60), 0) + 0.11 * dent(ms, back + 10, back + 170) - 0.05 * dent(ms, back + 140, back + 290))) };
      const row = ([from, to]: number[]): Track => ({ at: (ms) => ({ drawn: Math.max(0.01, ramp(ms, from, to, eased.even)), seen: ms > from ? 1 - ramp(ms, back - 70, back - 10) : 0 }) });
      return {
        "0": cube, "1": { pivot: [36, 49], at: (ms) => { const n = tiny(swap(ms, 40, back)); return { wide: n, tall: n * (1 - 0.3 * dent(ms, 0, 140)) }; } },
        a: row(rows[0]), b: row(rows[1]), c: row(rows[2]),
        d: { pivot: [0, 0], at: (ms) => { const [from, to, x, y, long] = rows.find(([, end]) => ms < end + 20) ?? rows[2], t = ramp(ms, from, to, eased.even); return { x: x + 3.4 + long * t, y: y - 0.06 * long * t, seen: ms > 170 && ms < back - 60 && !(ms > 690 && ms < 750) ? 1 : 0 }; } },
      };
    },
  },
  // It is the picture beside a post, and the post is liked
  xlogo: {
    ms: 1450,
    cast: () => [line("M27.5 18H44", white, 3.8), line("M13.5 31H50.5", "#8b98a5", 3.4), line("M13.5 39.5H40", "#8b98a5", 3.4), group("translate(18.5 50.3) scale(.56)", path(HEART, "#f91880")), group("translate(18.5 50.3)", ...[0, 60, 120, 180, 240, 300].map((deg) => { const a = (deg * Math.PI) / 180; return line(`M${(7.4 * Math.cos(a)).toFixed(1)} ${(7.4 * Math.sin(a)).toFixed(1)}L${(9.2 * Math.cos(a)).toFixed(1)} ${(9.2 * Math.sin(a)).toFixed(1)}`, "#f91880", 1.9); }))],
    tracks: (how) => {
      const z = zest[how], like = 520, back = 930;
      const small = (ms: number) => ramp(ms, 50, 240) - spring(ms, back, 2.9, 0.46);
      const mark: Track = { pivot: mid, at: (ms) => ({ x: -13.8 * small(ms), y: -14 * small(ms), wide: 1 - 0.68 * small(ms) + 0.05 * dent(ms, 0, 100) }) };
      const row = (from: number): Track => ({ at: (ms) => ({ drawn: Math.max(0.01, ramp(ms, from, from + 170, eased.out) - ramp(ms, back - 110, back + 10, eased.in)), seen: ms > from && ms < back ? 1 : 0 }) });
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.03 * z * (dent(ms, like, like + 160) + dent(ms, back + 60, back + 240)) }) },
        "1": mark, "2": mark, "3": mark, a: row(190), b: row(260), c: row(330),
        d: { pivot: [18.5, 50.3], at: (ms) => ({ wide: tiny(spring(ms, like, 4, 0.28) - ramp(ms, back - 90, back, eased.in)), turn: -18 * (1 - spring(ms, like, 4, 0.3)), seen: ms > like && ms < back ? 1 : 0 }) },
        e: { pivot: [18.5, 50.3], at: (ms) => { const t = ramp(ms, like + 40, like + 280, eased.out); return { wide: 0.5 + 0.6 * t, seen: t > 0 ? 1 - ramp(ms, like + 180, like + 290) : 0 }; } },
      };
    },
  },
  // The letter ducks, and up comes the thumb
  facebooklogo: {
    ms: 1350,
    cast: () => [path("M17.4 30.4H22.2A1.6 1.6 0 0 1 23.8 32V46.4A1.6 1.6 0 0 1 22.2 48H17.4A1.6 1.6 0 0 1 15.8 46.4V32A1.6 1.6 0 0 1 17.4 30.4ZM26.2 31.6L32.6 17.2C33.3 15.4 38.6 15.9 38.6 21C38.6 23.7 37.6 26.4 36.9 28.6H46.6C49.9 28.6 51.2 31.5 50 33.8C51.2 35.4 50.8 37.8 49.1 38.8C49.8 40.7 48.9 42.6 47.2 43.3C47.4 45.6 46 47.4 43.6 47.4H32.8C30 47.4 28.4 46.6 26.2 45.4Z", white)],
    tracks: (how) => {
      const z = zest[how], up = 170, back = 830;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + z * (-0.05 * dent(ms, 20, 200) + 0.05 * dent(ms, up + 60, up + 260) + 0.03 * dent(ms, back + 60, back + 240)) }) },
        "1": { pivot: [32, 58.8], at: (ms) => ({ tall: tiny(1 - ramp(ms, 30, 180, eased.in) + spring(ms, back + 20, 2.9, 0.5)), wide: 1 + 0.12 * dent(ms, 0, 180), seen: ms > 185 && ms < back + 20 ? 0 : 1 }) },
        a: { pivot: [21, 47], at: (ms) => ({ y: 26 * (1 - spring(ms, up, 2.9, 0.44)) * (ms < 500 ? 1 : 0) + 7 * ramp(ms, back - 110, back + 10, eased.in), turn: z * (28 * (1 - spring(ms, up, 2.7, 0.3)) - 13 * dent(ms, 560, 760)), wide: tiny((0.3 + 0.7 * ramp(ms, up, up + 130, eased.out)) * (1 + 0.1 * z * dent(ms, 560, 760)) * (1 - ramp(ms, back - 110, back + 10, eased.in))), seen: ms > up && ms < back + 25 ? 1 : 0 }) },
      };
    },
  },
  // Something is underlined in red. A shiver, it is put right, and both letters are relieved
  typescriptlogo: {
    ms: 1400,
    cast: () => [line("M12.5 53.6Q15.2 49.6 17.9 53.6T23.3 53.6T28.7 53.6T34.1 53.6T39.5 53.6T44.9 53.6T50.3 53.6", "#ff7b7b", 3.4)],
    tracks: (how) => {
      const z = zest[how], wrong = 110, right = 690;
      const lift = (ms: number) => -7.6 * (ramp(ms, 40, 190) - ramp(ms, right + 60, right + 200));
      const letter = (x: number, late: number): Track => ({ pivot: [x, 55], at: (ms) => {
        const up = right + 110 + late;
        return { x: 1.5 * z * Math.sin(ms / 13 + late) * during(ms, 340, 560, 50), y: lift(ms) - 9 * z * hop(ms, up, up + 250), turn: 5 * z * (late ? 1 : -1) * dent(ms, up, up + 250), ...jelly(z * (0.08 * during(ms, 330, right - 70) + 0.18 * dent(ms, up + 235, up + 370) - 0.07 * dent(ms, up + 340, up + 470))) };
      } });
      return {
        "1": letter(23, 0), "2": letter(46, 90),
        a: { pivot: [32, 53], at: (ms) => ({ drawn: Math.max(0.01, ramp(ms, wrong, wrong + 220, eased.even) - ramp(ms, right - 120, right + 40)), y: 0.8 * Math.sin(ms / 15) * during(ms, 340, 540, 50), seen: ms > wrong && ms < right + 30 ? 1 : 0 }) },
      };
    },
  },
  // On click: it does something
  javascriptlogo: {
    ms: 1350,
    cast: () => [group("translate(0)", ...[-160, -115, -70, -25].map((deg) => { const a = (deg * Math.PI) / 180, at = (r: number) => `${(15 + r * Math.cos(a)).toFixed(1)} ${(14 + r * Math.sin(a)).toFixed(1)}`; return line(`M${at(4.6)}L${at(8.2)}`, "#000000", 2.6); })), path("M0 0V19.4L5.1 14.9L8.4 22.8L12.4 21.1L9.1 13.4H15.8Z", white, "#000000", 2.8)],
    tracks: (how) => {
      const z = zest[how], clicks = [290, 640];
      const pressed = (ms: number) => clicks.reduce((n, at) => n + dent(ms, at - 50, at + 80), 0);
      const letter = (x: number, late: number): Track => ({ pivot: [x, 55], at: (ms) => clicks.reduce((all, click, i) => {
        const up = click + 20 + late, way = (i ? -1 : 1) * (late ? 1 : -1);
        return { y: all.y - (i ? 11 : 8) * z * hop(ms, up, up + 260), turn: all.turn + 9 * way * z * dent(ms, up, up + 260), wide: all.wide + 0.14 * z * dent(ms, up + 245, up + 370), tall: all.tall - 0.19 * z * dent(ms, up + 245, up + 370) + 0.07 * dent(ms, up, up + 150) };
      }, { y: 0, turn: 0, wide: 1, tall: 1 }) });
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.055 * z * pressed(ms) }) },
        "1": letter(27, 0), "2": letter(46, 55),
        a: { pivot: [15, 14], at: (ms) => { const t = Math.max(...clicks.map((at) => { const n = clamp((ms - at) / 200); return n < 1 ? n : 0; })); return { wide: 0.6 + 0.55 * eased.out(t), seen: t > 0 ? 1 - eased.in(t) : 0 }; } },
        b: { pivot: [0, 0], at: (ms) => { const come = ramp(ms, 30, 250, eased.out), go = ramp(ms, 830, 1010, eased.in); return { x: 15 + 34 * (1 - come) + 34 * go, y: 14 - 16 * (1 - come) - 14 * go, wide: 0.86 - 0.17 * pressed(ms), seen: Math.min(1, come * 3) * (1 - go) }; } },
      };
    },
  },
  // Mined: two good swings of the pick, and gold flies off
  bitcoinlogo: {
    ms: 1350,
    cast: () => [both(line("M0 1V-27", "#8a5a33", 5), path("M-15.5 -19.5Q-10.5 -31 0 -31.6Q10.5 -31 15.5 -19.5Q8 -26 0 -26Q-8 -26 -15.5 -19.5Z", "#aeb9c4", "#aeb9c4", 1.8)), ...[3.2, 2.5, 2.9, 2.2].map((r) => dot(0, 0, r, "#ffc24d"))],
    tracks: (how) => {
      const z = zest[how], hits = [300, 620], from: Spot = [43, 27];
      const swing = (ms: number) => 34 - 72 * hits.reduce((n, at) => n + ramp(ms, at - 100, at, eased.in) - ramp(ms, at + 40, at + 200), 0) + 14 * hits.reduce((n, at) => n + dent(ms, at - 240, at - 60), 0);
      const chip = (x: number, high: number, late: number): Track => ({ pivot: [0, 0], at: (ms) => { const hit = ms < hits[1] ? hits[0] : hits[1], t = clamp((ms - hit - late) / 290); return { x: from[0] + x * t, y: from[1] - high * 4 * t * (1 - t) + 9 * t * t, wide: tiny(1 - 0.6 * t), seen: t > 0 && t < 1 ? 1 : 0 }; } });
      return {
        "0": { pivot: [32, 60], at: (ms) => ({ x: -z * hits.reduce((n, at) => n + 2.6 * dent(ms, at - 8, at + 130), 0), turn: z * hits.reduce((n, at) => n - 7 * knock(ms, at, 3.6, 0.26), 0), ...jelly(z * (hits.reduce((n, at) => n + 0.09 * dent(ms, at - 8, at + 120), 0))) }) },
        a: { pivot: [0, 0], at: (ms) => { const come = ramp(ms, 0, 130, eased.out), go = ramp(ms, 830, 990, eased.in); return { x: 66 + 8 * (1 - come) + 12 * go, y: 43 + 6 * go, turn: swing(ms), wide: tiny(0.5 + 0.5 * come - 0.5 * go), seen: come * (1 - go) }; } },
        b: chip(-21, 9, 0), c: chip(-9, 14, 10), d: chip(12, 12, 0), e: chip(4, 17, 20),
      };
    },
  },
  // Turns over, and there is the dog. A wink, and it is money again
  dogecoinlogo: {
    ms: 1450,
    cast: () => [
      both(
        dot(32, 32, 28, "#c2a633"),
        path("M13.6 27.5L15.4 9.8Q16 7.6 18 9L28.6 18.6ZM50.4 27.5L48.6 9.8Q48 7.6 46 9L35.4 18.6Z", "#c98a3c"),
        oval(32, 34, 20, 18.2, "#e8b265"),
        path("M12.6 38C16 30.8 25.5 31.8 32 38.6C38.5 31.8 48 30.8 51.4 38C50.2 47.4 41.6 52.6 32 52.6S13.8 47.4 12.6 38Z", "#fff4e0"),
        filled(dot(24.3, 24.6, 2.3, "#fff4e0")), filled(dot(39.7, 24.6, 2.3, "#fff4e0")),
        filled(path("M28 37.4Q32 35.4 36 37.4Q35.4 41.8 32 42.2Q28.6 41.8 28 37.4Z", "#3b2a20")),
        line("M26.2 45.4Q29.4 48.2 32 44.6Q34.6 48.2 37.8 45.4", "#3b2a20", 2)
      ),
      filled(dot(23.6, 31.6, 3.1, "#3b2a20")), filled(dot(40.4, 31.6, 3.1, "#3b2a20")),
    ],
    tracks: (how) => {
      const z = zest[how], there = 250, home = 960, round = 130;
      const turned = (ms: number) => (ms < 600 ? ramp(ms, there - round, there + round) : 1 + ramp(ms, home - round, home + round));
      const side = (ms: number) => Math.cos(Math.PI * turned(ms)), dog = (ms: number) => ms >= there && ms < home;
      const coin = (ms: number) => ({ y: -7 * z * (hop(ms, there - 170, there + 170) + hop(ms, home - 170, home + 170)), turn: 7 * z * dent(ms, 500, 860), ...((press) => ({ wide: tiny(Math.abs(side(ms))) * (1 + 0.8 * press), tall: 1 - press }))(z * (0.1 * dent(ms, 0, 130) + 0.11 * dent(ms, there + 155, there + 290) + 0.11 * dent(ms, home + 155, home + 290))) });
      const face: Track = { pivot: [32, 60], at: (ms) => ({ ...coin(ms), seen: dog(ms) ? 1 : 0 }) };
      const eye = (wink: number): Track => ({ pivot: [32, 60], at: face.at, bend: (px, py, ms) => [px, 31.6 + (py - 31.6) * (1 - 0.82 * wink * during(ms, 560, 740, 50))] });
      return { "0": { pivot: [32, 60], at: (ms) => ({ ...coin(ms), seen: dog(ms) ? 0 : 1 }) }, a: face, b: eye(0.15), c: eye(1) };
    },
  },
  // Named after a wind. It leans, holds on by its feet, and swings back
  mistrallogo: {
    ms: 1400,
    cast: () => [behind(0, line("M-34 0H4Q11 0 11 -5T5 -9.6", "#9fb4c7", 3)), behind(0, line("M-26 0H8Q14 0 14 4.6T9 9", "#9fb4c7", 3)), behind(0, line("M-20 0H10", "#9fb4c7", 3))],
    tracks: (how) => {
      const z = zest[how], on = 120, off = 780;
      const wind = (ms: number) => ramp(ms, on, on + 190, eased.out) - spring(ms, off, 2.3, 0.26);
      const row = (i: number): Track => { const far = [1, 0.66, 0.36, 0.14, 0][i], late = (4 - i) * 14; return { pivot: [32, 16 + 8 * i], at: (ms) => ({ x: z * far * (13 * wind(ms - late) + 2.6 * Math.sin((ms - 90 * far) / 27) * during(ms, on + 60, off - 40)), y: z * far * (2.2 * wind(ms - late)), turn: z * far * 9 * wind(ms - late) }) }; };
      const gust = (y: number, from: number): Track => ({ pivot: [0, 0], at: (ms) => { const t = ramp(ms, from, from + 420, eased.even); return { x: -4 + 74 * t, y, drawn: 0.1 + 0.9 * Math.min(1, t * 2.2), seen: t > 0 && t < 1 ? Math.min(1, t * 6) * (1 - ramp(ms, from + 290, from + 420)) : 0 }; } });
      return { "0": row(0), "1": row(1), "2": row(2), "3": row(3), "4": { pivot: [32, 52], at: (ms) => jelly(0.05 * z * (dent(ms, on, on + 260) + dent(ms, off + 60, off + 260))) }, a: gust(9, 60), b: gust(27, 220), c: gust(40, 380) };
    },
  },
};
