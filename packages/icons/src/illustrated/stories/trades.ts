import { marks } from "../brand-paths";
import type { Shape } from "../drawing";
import { dot, group, line, path, rect } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score, type Track } from "../score";
import { during } from "./mascots";
import { type Spot } from "./media";
import { behind } from "./props";
import { tiny, zest } from "./post";

const white = "#ffffff", mid: Spot = [32, 32], cyan = "#61dafb", teal = "#20b8cd";
/** Too small, or too much inside a tile, to be outlined. */
const filled = (shape: Shape): Shape => ({ ...shape, solid: true });
const both = (...shapes: Shape[]) => group("translate(0)", ...shapes);
const pointer = path("M0 0V19.4L5.1 14.9L8.4 22.8L12.4 21.1L9.1 13.4H15.8Z", white, "#000000", 2.8);
const TILE = "M17 4H47A13 13 0 0 1 60 17V47A13 13 0 0 1 47 60H17A13 13 0 0 1 4 47V17A13 13 0 0 1 17 4Z";

/** The squares a picture is made of before it is one. Each set goes at its own moment. */
const squares = (set: number) => {
  const sky = ["#9fd8ff", "#c4b5fd", "#ffc9de", "#7cc4f8"], sea = ["#2f7fd6", "#4fa3ea", "#1f62b8", "#63c1ee"];
  return both(...Array.from({ length: 16 }, (_, i) => i).filter((i) => (i * 7 + (i >> 2)) % 3 === set).map((i) => {
    const x = 4 + 14 * (i % 4), y = 4 + 14 * (i >> 2), colour = (i > 11 || (i > 7 && i % 3) ? sea : sky)[(i + (i >> 2) * 3) % 4];
    const corner = { 0: "M4 18V17A13 13 0 0 1 17 4H18V18Z", 3: "M46 4H47A13 13 0 0 1 60 17V18H46Z", 12: "M4 46H18V60H17A13 13 0 0 1 4 47Z", 15: "M46 46H60V47A13 13 0 0 1 47 60H46Z" }[i];
    return filled(path(corner ?? `M${x} ${y}h14.2v14.2h-14.2Z`, colour));
  }));
};

/** More logos that do what the thing is for, in one quick act. */
export const trades: Record<string, Score> = {
  // It is put between brackets, as a component is written, and is rendered
  reactlogo: {
    ms: 1450,
    cast: () => [line("M12 22L4 32L12 42", cyan, 4), both(line("M47.5 20.5L42 43.5", cyan, 4), line("M52 22L60 32L52 42", cyan, 4))],
    tracks: (how) => {
      const z = zest[how], render = 800;
      const small = (ms: number) => ramp(ms, 40, 230) - spring(ms, render, 2.8, 0.4);
      const place = (ms: number) => ({ x: -4.5 * small(ms), wide: 1 - 0.57 * small(ms) });
      const orbit = (deg: number, late: number): Track => ({ pivot: mid, at: (ms) => {
        const { x, wide } = place(ms), a = (-deg * Math.PI) / 180;
        return { x: x * Math.cos(a), y: x * Math.sin(a), wide, tall: wide * Math.cos(2 * Math.PI * ramp(ms, render - 40 + late, render + 430 + late, eased.soft)), turn: 180 * ramp(ms, 200, render, eased.soft) };
      } });
      const bracket = (side: number, from: number, pivot: Spot): Track => ({ pivot, at: (ms) => ({ x: side * (9 * (1 - spring(ms, from, 3.4, 0.42)) - 3 * z * dent(ms, 640, render) + 13 * ramp(ms, render - 20, render + 110, eased.out)), wide: tiny(spring(ms, from, 3.4, 0.42)), seen: ms > from ? 1 - ramp(ms, render, render + 100) : 0 }) });
      return {
        "0.0": orbit(0, 0), "1.0": orbit(60, 50), "2.0": orbit(120, 100),
        "3": { pivot: mid, at: (ms) => { const { x, wide } = place(ms); return { x, wide: wide * (1 + 0.45 * z * dent(ms, render, render + 240)) }; } },
        a: bracket(-1, 170, [8, 32]), b: bracket(1, 300, [51, 32]),
      };
    },
  },
  // The ball springs back over the bars and bounces home along them, one after the other
  motionlogo: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], hits = [340, 520, 700, 890], tops: Spot[] = [[-27.2, -7.6], [-17.2, -7.6], [-7.4, -7.6], [0, 0]];
      const legs = [[0, 0], ...tops] as Spot[], times = [90, ...hits], high = [10, 8, 8, 7];
      const ball = (ms: number) => {
        const i = times.findIndex((t, n) => ms >= t && ms < (times[n + 1] ?? 0));
        if (i < 0) return { x: 0, y: 0 };
        const t = (ms - times[i]) / (times[i + 1] - times[i]), [a, b] = [legs[i], legs[i + 1]];
        return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t - high[i] * hop(t, 0, 1) };
      };
      const bar = (x: number, hit: number, lean: number): Track => ({ pivot: [x, 39.45], at: (ms) => { const p = 0.42 * z * dent(ms, hit - 25, hit + 95) - 0.24 * z * knock(ms, hit + 60, 4.4, 0.22); return { tall: 1 - p, wide: 1 + 0.16 * p, skew: lean * z * knock(ms, hit + 20, 4, 0.25) }; } });
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.03 * z * (dent(ms, 0, 160) + dent(ms, hits[3], hits[3] + 150)) }) },
        "1": bar(15, hits[0], -9), "2": bar(24, hits[1], -9), "3": bar(33, hits[2], -9),
        "4": { pivot: [49.2, 32], at: (ms) => ({ x: ball(ms).x, y: ball(ms).y - 4.5 * z * hop(ms, hits[3] + 60, hits[3] + 240), ...jelly(z * (0.3 * dent(ms, 0, 130) - 0.18 * dent(ms, 90, 240) + [...hits, hits[3] + 235].reduce((n, at, i) => n + (i > 3 ? 0.18 : 0.32) * dent(ms, at - 30, at + 70), 0))) }) },
      };
    },
  },
  // Paid with: a tap on the reader, and it goes through
  litecoinlogo: {
    ms: 1450,
    cast: () => [
      behind(0, both(rect(31, 22, 27, 39, 5.5, "#e9ecf3"), filled(rect(35.4, 26.4, 18.2, 13, 2.4, "#1d2433")), ...[0, 1, 2, 3, 4, 5].map((i) => filled(dot(38.5 + 6 * (i % 3), 46.4 + 7 * (i > 2 ? 1 : 0), 2, "#98a2b6"))))),
      behind(0, both(filled(rect(35.4, 26.4, 18.2, 13, 2.4, "#22c55e")), filled(line("M40.2 33.2L43.4 36.2L49 29.8", white, 2.8)))),
      line("M39 17.6Q44.5 12.6 50 17.6", "#22c55e", 3), line("M34.6 12.6Q44.5 3.4 54.4 12.6", "#22c55e", 3),
    ],
    tracks: (how) => {
      const z = zest[how], tap = 470, back = 930;
      const small = (ms: number) => ramp(ms, 40, 230) - spring(ms, back, 2.9, 0.44);
      const near = (ms: number) => ramp(ms, tap - 130, tap, eased.in) - ramp(ms, tap + 50, tap + 230, eased.out);
      const coin: Track = { pivot: mid, at: (ms) => { const n = 1 - 0.5 * small(ms) - 0.06 * z * dent(ms, 0, 100), p = 0.22 * z * dent(ms, tap - 20, tap + 90); return { x: -14 * small(ms) + 14 * near(ms), y: -4 * small(ms) + 4 * near(ms), turn: z * (-16 * dent(ms, 220, tap) + 14 * dent(ms, tap, tap + 330)), wide: n * (1 - p), tall: n * (1 + p) }; } };
      const reader = (ms: number): ReturnType<Track["at"]> => { const n = spring(ms, 110, 3, 0.62) - ramp(ms, back - 90, back + 50, eased.in); return { y: 14 * (1 - n), x: 1.8 * z * dent(ms, tap - 10, tap + 120), turn: z * 5 * knock(ms, tap, 4, 0.25), wide: tiny(n), seen: ms > 110 && ms < back + 50 ? 1 : 0 }; };
      const beep = (from: number): Track => ({ pivot: [44.5, 20], at: (ms) => ({ wide: 0.6 + 0.4 * ramp(ms, from, from + 120, eased.out), seen: during(ms, from, from + 170, 60) }) });
      return { "0": coin, "1": coin, a: { pivot: [44.5, 58], at: reader }, b: { pivot: [44.5, 58], at: (ms) => ({ ...reader(ms), seen: ms > tap + 30 && ms < back + 50 ? 1 : 0 }) }, c: beep(tap + 60), d: beep(tap + 140) };
    },
  },
  // The slash is an axis: the ring is flicked, and turns once round it like a coin
  groklogo: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], half = Math.SQRT1_2;
      const spin: Track = {
        pivot: mid,
        at: (ms) => { const p = z * (0.07 * dent(ms, 0, 200) - 0.07 * dent(ms, 160, 700)); return { wide: 1 - p, tall: 1 - p }; },
        bend: (x, y, ms) => {
          const face = Math.cos(2 * Math.PI * ramp(ms, 80, 1480, (t) => 1 - (1 - t * t * (3 - 2 * t)) ** 1.7)), across = Math.abs(face) < 0.2 ? (face < 0 ? -0.2 : 0.2) : face;
          const along = (x - y) * half, off = (x + y - 64) * half * across;
          return [32 + (along + off) * half, 32 + (off - along) * half];
        },
      };
      return { "1": spin, "2": spin };
    },
  },
  // Shut, it is the cursor of a search box. A question is typed, and the answer opens out of it
  perplexitylogo: {
    ms: 1500,
    cast: () => [path("M14 20H50A9 9 0 0 1 59 29V35A9 9 0 0 1 50 44H14A9 9 0 0 1 5 35V29A9 9 0 0 1 14 20Z", "none", teal, 3), line("M14 32H25", teal, 3.6), line("M31 32H43", teal, 3.6)],
    tracks: (how) => {
      const z = zest[how], open = 880;
      const shut = (ms: number) => ramp(ms, 40, 200, eased.in) - ramp(ms, open, open + 170, eased.out);
      const small = (ms: number) => ramp(ms, 120, 250) - spring(ms, open, 2.9, 0.44);
      const typed = (ms: number) => ramp(ms, 340, 480, eased.even) * 0.45 + ramp(ms, 540, 690, eased.even) * 0.55;
      const field = (ms: number) => spring(ms, 150, 3.2, 0.46) - ramp(ms, open - 130, open, eased.in);
      const word = (from: number, to: number): Track => ({ pivot: mid, at: (ms) => ({ drawn: Math.max(0.01, ramp(ms, from, to, eased.even)), seen: ms > from ? 1 - ramp(ms, open - 150, open - 80) : 0 }) });
      return {
        "0": {
          pivot: mid,
          at: (ms) => ({ x: -19 * (ramp(ms, 190, 320) - ramp(ms, open - 140, open - 10)) + 32 * typed(ms) * (1 - ramp(ms, open - 140, open - 10)), tall: 1 - 0.76 * small(ms), wide: 1 + 0.05 * z * dent(ms, open + 120, open + 330) }),
          bend: (x, y, ms) => { const out = Math.abs(x - 32) - 1.35; return out <= 0 ? [x, y] : [32 + Math.sign(x - 32) * (1.35 + out * (1 - shut(ms))), y]; },
        },
        a: { pivot: mid, at: (ms) => ({ wide: tiny(field(ms)), tall: tiny((0.4 + 0.6 * field(ms)) * (1 - 0.1 * z * dent(ms, 690, 800))), seen: ms > 150 && ms < open ? 1 : 0 }) },
        b: word(340, 480), c: word(540, 690),
      };
    },
  },
  // A few squares of colour, and out of them comes the picture: a boat at sea. Then the drawing again
  midjourneylogo: {
    ms: 1600,
    cast: () => [
      behind(1, both(filled(path(TILE, "#a9dcff")), filled(dot(48.5, 15.5, 5, "#fff3b8")), filled(path("M4 45Q9 42 14 45T24 45T34 45T44 45T54 45T60 44.6V47A13 13 0 0 1 47 60H17A13 13 0 0 1 4 47Z", "#3d92e0")))),
      behind(1, both(filled(path("M16.5 14Q36 23 37.9 40.3Q26 36.4 16.5 41.2Q24 27 16.5 14Z", "#ff8fb4")), filled(path("M30 18.8Q42.6 27 46.8 40L41.6 39.4Q38.6 26 30 18.8Z", white)))),
      squares(0), squares(1), squares(2),
    ],
    tracks: (how) => {
      const z = zest[how], back = 1130;
      const sail = (ms: number) => Math.sin((ms - 560) / 88) * during(ms, 560, back - 20, 130);
      const boat = (ms: number) => ({ turn: 9 * z * sail(ms), y: -2.4 * z * Math.abs(sail(ms)), ...jelly(z * (0.09 * dent(ms, 0, 160) + 0.08 * dent(ms, back + 40, back + 210))) });
      const ride: Track = { pivot: [32, 50], at: boat };
      const colour = (ms: number) => (ms > 290 ? 1 - ramp(ms, back - 40, back + 130) : 0);
      const set = (on: number, off: number): Track => ({ pivot: mid, at: (ms) => ({ seen: (ms > on && ms < on + 75) || (ms > on + 115 && ms < off) ? 1 : 0 }) });
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + z * (-0.05 * dent(ms, 0, 170) + 0.06 * dent(ms, 480, 680)) }) },
        "1": ride, "2": ride, "3": ride,
        a: { pivot: mid, at: (ms) => ({ seen: colour(ms), wide: 1 + 0.06 * z * dent(ms, 480, 680) }) }, b: { pivot: [32, 50], at: (ms) => ({ ...boat(ms), seen: colour(ms) }) },
        c: set(50, 400), d: set(90, 490), e: set(130, 580),
      };
    },
  },
  // Its eyes and its nose follow the cursor, which gives the nose a boop
  metamasklogo: {
    ms: 1500,
    cast: () => [both(line("M18.8 40.4Q22.6 35.6 26.4 40.4", "#661800", 2.6), line("M37.6 40.4Q41.4 35.6 45.2 40.4", "#661800", 2.6)), pointer],
    tracks: (how) => {
      const z = zest[how], boop = 660, off = 1010;
      const across = (ms: number) => -ramp(ms, 40, 220) + 2 * ramp(ms, 240, 470) - ramp(ms, 480, boop), down = (ms: number) => -0.9 * during(ms, 60, 400, 140) + 1.3 * dent(ms, 450, boop + 40) - 0.9 * dent(ms, boop, boop + 200);
      const glad = (ms: number) => ms > boop && ms < off;
      const near = (x: number, y: number) => 1 - Math.hypot(x - 32, (y - 46) * 0.85) / 30;
      const squash = (ms: number) => z * (0.15 * dent(ms, boop - 10, boop + 150) - 0.07 * dent(ms, boop + 120, boop + 280) + 0.05 * dent(ms, boop + 250, boop + 390));
      const body = (ms: number) => ({ ...jelly(squash(ms)), turn: 3.5 * z * Math.sin((ms - boop) / 48) * during(ms, boop + 60, off - 80, 80) });
      const head: Track = { pivot: [32, 58], at: body, bend: (x, y, ms) => { const n = near(x, y); return [x + z * 7 * n * across(ms), y + z * 4.4 * n * down(ms)]; } };
      const eye = (x: number): Track => ({ pivot: [x, 39.5], at: (ms) => ({ x: z * 5 * across(ms), y: z * 3 * down(ms), wide: 1 + 0.16 * during(ms, 60, 560), seen: glad(ms) ? 0 : 1 }) });
      return {
        "0": head, "1": head, "2": head, "3": head, "4": head, "5": head, "6": head, "7": eye(22.7), "8": eye(41.3),
        a: { pivot: [32, 58], at: (ms) => ({ ...body(ms), seen: glad(ms) ? 1 : 0 }) },
        b: { pivot: [0, 0], at: (ms) => { const go = ramp(ms, boop + 130, boop + 330, eased.in); return { x: 32 - 27 * during(ms, -400, 240, 230) + 22 * dent(ms, 240, boop) + 32 * go, y: 57 - 54 * (1 - ramp(ms, 430, boop, eased.in)) + 6 * dent(ms, 60, 420) + 18 * go, wide: 0.82 - 0.12 * dent(ms, boop - 40, boop + 70), seen: ramp(ms, 0, 90) * (1 - ramp(ms, boop + 220, boop + 330)) }; } },
      };
    },
  },
  // A letter lands on Freddie's cap. He tosses it on its way, with a wink
  mailchimplogo: {
    ms: 1450,
    cast: () => [both(path("M-11 -7.5H11V7.5H-11Z", white, "#241c15", 2.4), line("M-10.4 -6.6L0 1.6L10.4 -6.6", "#241c15", 2.4)), line("M36 31.6Q38.9 27.6 41.8 31.6", "#241c15", 2.2)],
    tracks: (how) => {
      const z = zest[how], land = 260, toss = 560;
      const nod = (ms: number) => z * (6 * dent(ms, land - 20, land + 170) - 9 * dent(ms, land + 130, toss + 40) + 11 * dent(ms, toss - 30, toss + 420));
      const drop = (ms: number) => z * (2.6 * dent(ms, land - 15, land + 140) + 3.4 * dent(ms, land + 150, toss + 10) - 4.4 * dent(ms, toss - 30, toss + 190));
      const head = (ms: number) => ({ turn: nod(ms), y: drop(ms), ...jelly(z * (0.08 * dent(ms, land - 10, land + 130) + 0.07 * dent(ms, land + 170, toss) - 0.08 * dent(ms, toss - 20, toss + 180))) });
      const wink = (ms: number) => ms > toss + 20 && ms < 1010;
      const open = (ms: number) => (wink(ms) ? 0 : 1);
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.03 * z * dent(ms, toss, toss + 200) }) },
        "1": { pivot: [32, 54], at: head },
        "1.6": { pivot: [38.5, 31], at: (ms) => ({ y: -1.6 * during(ms, 40, toss - 30), seen: open(ms) }) }, "1.7": { at: (ms) => ({ seen: open(ms) }) },
        a: { pivot: [0, 0], at: (ms) => {
          const fly = clamp((ms - toss) / 330), a = (nod(ms) * Math.PI) / 180, held = ms < toss;
          return { x: 27 + 47 * Math.sin(a) * (held ? 1 : 0) + 46 * fly, y: (held ? 4 + drop(ms) - 26 * (1 - ramp(ms, 30, land, eased.in)) - 3 * hop(ms, land + 20, land + 120) : 4 - 30 * fly + 8 * fly * fly), turn: held ? -12 + nod(ms) + 26 * (1 - ramp(ms, 30, land)) : -12 + 200 * fly, wide: held ? 1 : 1 - 0.35 * fly, seen: held ? ramp(ms, 20, 90) : 1 - ramp(ms, toss + 230, toss + 330) };
        } },
        b: { pivot: [32, 54], at: (ms) => ({ ...head(ms), seen: 1 - open(ms) }) },
      };
    },
  },
  // Delivered: the parcel lands with its smile on, opens, and out jumps what was ordered
  amazonlogo: {
    ms: 1500,
    cast: () => [
      behind(2, both(path("M8 18H56V54A4 4 0 0 1 52 58H12A4 4 0 0 1 8 54Z", "#d8a468"), filled(path("M27.5 18H36.5V30L34.2 28L32 30L29.8 28L27.5 30Z", "#f2d3a4")))),
      behind(2, line("M9.8 18H30.6", "#b98245", 4.2)), behind(2, line("M54.2 18H33.4", "#b98245", 4.2)),
      // the far side of the opening
      behind(1, path("M9 18L13.5 10.5H50.5L55 18Z", "#8a5c2c", "#8a5c2c", 2)),
      // a white edge, or the black letter is lost on a dark page
      behind(1, filled(path(marks.amazon[0], white, white, 4.4))),
    ],
    tracks: (how) => {
      const z = zest[how], swap = 120, land = 330, open = 440, back = 880, home = 960;
      const boxed = (ms: number) => ms > swap && ms < back;
      const fall = (ms: number) => -17 * (1 - ramp(ms, swap, land, eased.in));
      const box = (ms: number) => ({ y: ms > swap ? fall(ms) : 0, ...jelly(z * (0.2 * dent(ms, land - 15, land + 130) + 0.1 * dent(ms, open - 60, open + 60) - 0.09 * dent(ms, open + 20, open + 200)) + 0.5 * ramp(ms, back - 110, back, eased.in) + 0.35 * (1 - ramp(ms, swap, swap + 90))), seen: boxed(ms) ? 1 : 0 });
      const lid = (side: number): Track => {
        const x = side < 0 ? 9.8 : 54.2, floor = 58;
        return { pivot: [x, 18], at: (ms) => { const b = box(ms); return { y: b.y + (floor - 18) * (1 - (b.tall ?? 1)), x: (x - 32) * ((b.wide ?? 1) - 1), turn: side * 125 * spring(ms, open, 3.4, 0.34), seen: b.seen }; } };
      };
      const grin = (ms: number) => (boxed(ms) ? { ...box(ms), seen: 1 } : jelly(z * (0.12 * dent(ms, 0, swap) + 0.12 * dent(ms, home, home + 160))));
      const leap = (ms: number) => {
        const t = clamp((ms - open - 20) / (home - open - 20)), up = ms > open + 20;
        return { y: up ? 12 * (1 - t) - 37 * z * 4 * t * (1 - t) * 0.8 : 6 * ramp(ms, 0, swap), turn: up ? z * 14 * Math.sin(t * Math.PI * 2) : 0, wide: up ? 0.7 + 0.3 * ramp(ms, open + 20, open + 200) : 1 - 0.3 * ramp(ms, 0, swap), ...(ms > home - 20 && jelly(0.2 * z * dent(ms, home - 20, home + 130) - 0.08 * z * dent(ms, home + 100, home + 260))), seen: ms > swap && !up ? 0 : 1 };
      };
      return {
        "0": { pivot: [32, 58], at: (ms) => ({ ...jelly(0.14 * dent(ms, 0, 2 * swap) + (ms > swap ? 0.3 * (1 - spring(ms, back - 20, 3.2, 0.45)) : 0) + 0.06 * z * dent(ms, home, home + 160)), seen: boxed(ms) ? 0 : 1 }) },
        "1": { pivot: [32, 43], at: leap },
        d: { pivot: [32, 58], at: (ms) => ({ ...box(ms), seen: boxed(ms) && ms > open + 40 ? 1 : 0 }) },
        e: { pivot: [32, 43], at: (ms) => ({ ...leap(ms), seen: ms > open + 20 && ms < home ? 1 : 0 }) },
        "2": { pivot: [32, 58], at: grin }, "3": { pivot: [32, 58], at: grin },
        a: { pivot: [32, 58], at: box }, b: lid(-1), c: lid(1),
      };
    },
  },
  // Two things are dropped into the bag, which has to make room, and is off home
  shopifylogo: {
    ms: 1450,
    cast: () => [
      behind(0, both(path("M-5 -10L-13 -5.4L-10.2 .8L-7 -.6V10H7V-.6L10.2 .8L13 -5.4L5 -10Q0 -5.6 -5 -10Z", "#4f8df7", "#2c62c4", 1.6))),
      behind(0, both(path("M-9 -8H9V9H-9Z", "#ff7aa8", "#d94f80", 1.6), filled(path("M-2 -8H2V9H-2Z", white)), line("M0 -8Q-7 -15 -6.6 -9.4Q-4 -7.6 0 -8Q7 -15 6.6 -9.4Q4 -7.6 0 -8", "#d94f80", 2.4))),
    ],
    tracks: (how) => {
      const z = zest[how], one = 300, two = 600, away = 800, down = 1040;
      const gulp = (ms: number) => [one, two].reduce((n, at) => n + 0.16 * dent(ms, at - 20, at + 130) - 0.09 * dent(ms, at + 100, at + 240), 0);
      const thing = (from: number, to: number, turn: number): Track => ({ pivot: [0, 0], at: (ms) => { const t = ramp(ms, from, to + 40, (u) => u * u * 0.8 + u * 0.2); return { x: 27, y: -20 + 58 * t, turn: turn * (1 - t), seen: ms > from && ms < to + 60 ? 1 : 0 }; } });
      return {
        all: { pivot: [30, 59], at: (ms) => ({ y: -7 * z * hop(ms, away, down), turn: z * (3 * knock(ms, one, 4, 0.3) - 3 * knock(ms, two, 4, 0.3) - 7 * dent(ms, away, down)), ...jelly(z * (gulp(ms) + 0.1 * dent(ms, away - 90, away + 40) + 0.14 * dent(ms, down - 15, down + 130) - 0.05 * dent(ms, down + 100, down + 240))) }) },
        a: thing(40, one, -40), b: thing(330, two, 46),
      };
    },
  },
};
