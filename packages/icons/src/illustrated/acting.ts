import type { Motion, Shape } from "./drawing";
import { boxOfAll, lengthOf, walk, type Box } from "./geometry";

/**
 * Reads a story and turns it into motion.
 *
 *   "0.1 ring 14 ^t @120; 2-4 appear +90"
 *
 * A story is a list of cues. Each names some parts of the drawing (3, a range
 * 1-4, a part inside a part 0.2, or `all`), what they do, and any numbers it takes.
 *   @120   starts after 120 ms        ~600   lasts 600 ms
 *   +90    each part 90 ms later      x2     twice over
 *   ^t     turns on its top edge; also b l r c, corners like bl, or a point ^32,10
 *
 * A story can bring in extras: things that are only there while it plays, like the
 * paper that goes in the bin. They are called a, b, c and so on.
 *
 * The drawn styles read the same story and act it in their own way: glossy plays it
 * straight, premium and extra premium are slower and calmer, a sticker is lifted
 * and pressed down again, a sketch moves like a flick book.
 */
export type Manner = "glossy" | "premium" | "extra" | "sticker" | "twotone" | "sketch";

export type Pose = [x?: number, y?: number, turn?: number, wide?: number, tall?: number, skew?: number];
type Act = {
  poses?: Pose[];
  at?: number[];
  opacity?: number[];
  dash?: number[];
  ms: number;
  /** Out of sight until its cue. */
  enter?: boolean;
  /** How visible a part stays while it waits. */
  rest?: number;
  linear?: boolean;
  pivot?: string;
};
type Verb = (how: Exclude<Manner, "extra" | "twotone">, a: number[], points: Pose[], along: Pose[]) => Act;

const amount: Record<Manner, number> = { glossy: 1, premium: 0.72, extra: 0.8, twotone: 0.92, sticker: 1.05, sketch: 1.2 };
export const pace: Record<Manner, number> = { glossy: 1, premium: 1.06, extra: 1.12, twotone: 0.92, sticker: 0.96, sketch: 1.03 };
const curves: Partial<Record<Manner, string>> = { premium: "cubic-bezier(.45,.05,.2,1)", extra: "cubic-bezier(.62,0,.18,1)" };
const still: Pose = [];
/** The part of a move in which a pen is down. */
const written = [0.14, 0.82];

/** One of four versions of an act, for the four manners. */
const take = <T>(how: Exclude<Manner, "extra" | "twotone">, glossy: T, premium: T, sticker: T, sketch: T) => ({ glossy, premium, sticker, sketch })[how];
const turns = (list: number[], by: number): Pose[] => list.map((n) => [0, 0, n * by]);
const sized = (...list: number[]): Pose[] => list.map((n) => [0, 0, 0, n]);

const verbs: Record<string, Verb> = {
  ring: (how, [a = 14]) => ({
    poses: turns(take(how, [0, 1, -0.8, 0.55, -0.3, 0.12, 0], [0, 1, -0.65, 0.3, 0], [0, 1.1, -0.6, 0.25, 0], [0, -0.9, 0.9, -0.7, 0.7, 0]), a * amount[how]),
    ms: 900,
    pivot: "t",
  }),
  sway: (how, [a = 6]) => ({ poses: turns(take(how, [0, 1, -0.7, 0.35, 0], [0, 1, -0.6, 0], [0, 1, -1, 0], [0, -1, 1, -0.6, 0]), a * amount[how]), ms: 1300, pivot: "b" }),
  tilt: (how, [a = 12]) => ({
    poses: turns(take(how, [0, 1, 1, 0], [0, 1, 1, 0], [0, 1.1, 0.9, 0], [0, -0.25, 1.1, 0.85, 1, 0]), a),
    ...(how !== "sketch" && { at: [0, 0.36, 0.6, 1] }),
    ms: 800,
  }),
  spin: (how, [n = 360]) => ({
    poses: take<Pose[]>(how, [still, [0, 0, -0.04 * n], [0, 0, n]], [still, [0, 0, n]], [still, [0, 0, n / 2, 1.1], [0, 0, n]], [still, [0, 0, -0.1 * n], [0, 0, 0.5 * n], [0, 0, 0.46 * n], [0, 0, n]]),
    ...(how === "glossy" && { at: [0, 0.16, 1] }),
    ms: 760,
  }),
  /** Over it goes, a pause, and over again. */
  turns: (_, [n = 360]) => ({ poses: [still, [0, 0, n / 2], [0, 0, n / 2], [0, 0, n]], at: [0, 0.34, 0.6, 1], ms: 1500 }),
  roll: (_, [n = 360]) => ({ poses: [still, [0, 0, n]], linear: true, ms: 900 }),
  /** Leaves one way and comes back from the other. */
  go: (how, [x = 0, y = 0]) => ({
    poses: take<Pose[]>(
      how,
      [still, [-0.12 * x, -0.12 * y], [x, y], [-x, -y], [0.07 * x, 0.07 * y], still],
      [still, [0.45 * x, 0.45 * y], [-0.45 * x, -0.45 * y], still],
      [still, [-0.1 * x, -0.1 * y, 0, 1.08], [x, y, 0, 1.12], [-x, -y, 0, 1.12], [0, 0, 0, 1.06], still],
      [still, [-0.25 * x, -0.25 * y, -5], [x, y, 5], [-x, -y, 5], [0.12 * x, 0.12 * y, -4], still]
    ),
    at: how === "premium" ? [0, 0.42, 0.43, 1] : [0, 0.16, 0.48, 0.49, 0.86, 1],
    opacity: how === "premium" ? [1, 0, 0, 1] : [1, 1, 0, 0, 1, 1],
    ms: 860,
  }),
  nudge: (how, [x = 0, y = 0]) => ({
    poses: take<Pose[]>(
      how,
      [still, [x, y], still, [0.5 * x, 0.5 * y], still],
      [still, [0.85 * x, 0.85 * y], still],
      [still, [x, y, 0, 1.06], still],
      [still, [-0.4 * x, -0.4 * y], [1.2 * x, 1.2 * y], [-0.15 * x, -0.15 * y], still]
    ),
    ms: 620,
  }),
  /** A route of its own: x,y,turn,wide,tall for each stop. It ends where it began. */
  path: (_, __, points) => {
    const last = points.at(-1);
    const home = last && last[2] && last[2] % 360 === 0 && !last[0] && !last[1];
    return { poses: [still, ...points, ...(home ? [] : [still])], ms: 820 };
  },
  in: (how, [x = 0, y = 0]) => ({
    poses: take<Pose[]>(how, [[x, y], [-0.06 * x, -0.06 * y], still], [[0.5 * x, 0.5 * y], still], [[x, y, 0, 1.2], [0, 0, 0, 0.96], still], [[x, y, 9], [-0.08 * x, -0.08 * y, -4], still]),
    enter: true,
    ms: 440,
  }),
  drop: (how, [h = 14]) => ({
    poses: take<Pose[]>(how, [[0, -h], [0, 0], [0, 0, 0, 1.08, 0.88], still], [[0, -0.6 * h], still], [[0, -h, -6, 1.2], [0, 0, 0, 0.94], still], [[0, -h], still, [0, -0.25 * h], still]),
    enter: true,
    ms: 480,
    pivot: "b",
  }),
  appear: (how) => ({
    poses: take<Pose[]>(how, sized(0, 1.08, 1), sized(0.8, 1), sized(1.55, 0.94, 1), [[0, 0, -20, 0.3], [0, 0, 6, 1.16], still]),
    enter: true,
    ms: 280,
  }),
  stamp: (how) => ({
    poses: take<Pose[]>(how, [[0, 0, -9, 1.75], [0, 0, 0, 0.92], still], sized(1.25, 1), [[0, 0, 14, 2], [0, 0, -2, 0.9], still], [[0, 0, 24, 0.2], [0, 0, -7, 1.2], [0, 0, 0, 0.95], still]),
    enter: true,
    ms: 330,
  }),
  type: (how) => ({ poses: how === "sketch" ? [[0, 0, 0, 0, 1], [0, 0, 0, 1.08, 1], still] : [[0, 0, 0, 0, 1], still], enter: true, ms: 360, pivot: "l" }),
  grow: (how) => ({ poses: how === "sketch" ? [[0, 0, 0, 1, 0], [0, 0, 0, 1, 1.08], still] : [[0, 0, 0, 1, 0], still], enter: true, ms: 460, pivot: "b" }),
  draw: (how) => ({ dash: how === "sketch" ? [1, 0.5, 0.46, 0] : [1, 0], enter: true, ms: 460 }),
  press: (how, [s = 0.86]) => ({ poses: take(how, sized(1, s, 1), sized(1, 1 - (1 - s) * 0.7, 1), sized(1, s, 1.05, 1), sized(1, s, 1, 1 - (1 - s) * 0.6, 1)), ms: 300 }),
  beat: (how, [s = 1.13]) => ({
    poses: take(how, sized(1, s, 1, 1 + (s - 1) * 0.65, 1), sized(1, 1 + (s - 1) * 0.6, 1), sized(1, s * 1.03, 0.97, 1), [still, [0, 0, -4, s], still, [0, 0, 4, s], still]),
    ms: 680,
  }),
  jump: (how, [h = 6]) => ({
    poses: take<Pose[]>(
      how,
      [still, [0, 0, 0, 1.06, 0.9], [0, -h, 0, 0.97, 1.04], [0, 0, 0, 1.06, 0.91], still],
      [still, [0, -0.7 * h], still],
      [still, [0, -h, 6, 1.07], still],
      [still, [0, -h, -5], [0, 0, 0, 1.06, 0.9], [0, -0.5 * h, 4], still]
    ),
    ms: 580,
    pivot: "b",
  }),
  squash: (how, [x = 1, y = 1]) => {
    const by = (n: number): Pose => [0, 0, 0, 1 + (x - 1) * n, 1 + (y - 1) * n];
    return { poses: take(how, [still, by(1), by(-0.3), still], [still, by(0.75), still], [still, by(1.05), still], [still, by(1.1), by(-0.4), by(0.25), still]), ms: 480 };
  },
  /** Down to a size, a hold, and back. */
  fold: (_, [x = 1, y = 1]) => ({ poses: [still, [0, 0, 0, x, y], [0, 0, 0, x, y], still], at: [0, 0.38, 0.58, 1], ms: 940 }),
  blink: (how) => ({ poses: Array.from({ length: how === "sketch" ? 5 : 3 }, (_, i) => [0, 0, 0, 1, i % 2 ? 0.08 : 1]), ms: how === "sketch" ? 420 : 240 }),
  shake: (how, [a = 3]) => ({
    poses: take(how, [0, -1, 1, -0.8, 0.7, -0.35, 0], [0, -0.8, 0.6, -0.3, 0], [0, -1, 1, -0.6, 0], [0, 1, -1, 1, -1, 0]).map((n): Pose => [n * a, 0, n * a * (how === "sketch" ? 1.3 : 0.6)]),
    ms: 440,
  }),
  flicker: (how) => ({ opacity: how === "premium" ? [1, 0.3, 1] : [1, 0.15, 1, 0.35, 1], ms: 480 }),
  lit: () => ({ opacity: [0.16, 1], rest: 0.16, enter: true, ms: 200 }),
  dim: () => ({ opacity: [1, 0.2, 0.2, 1], at: [0, 0.16, 0.84, 1], ms: 600 }),
  float: (how, [d = 4]) => ({ poses: [0, -1, 0, 0.5, 0].map((n): Pose => [0, n * d, how === "sketch" ? n * 4 : 0]), ms: 1500 }),
  flip: (how) => ({ poses: how === "sketch" ? [still, [0, -5, 0, -1, 1], still] : [still, [0, 0, 0, -1, 1], still], ms: 760 }),
  flap: (_, [s = 0.4]) => ({ poses: [1, s, 1, s, 1, (1 + s) / 2, 1].map((n): Pose => [0, 0, 0, n, 1]), ms: 900 }),
  flame: () => ({ poses: [still, [0, 0, -3, 0.92, 1.1], [0, 0, 4, 1.05, 0.9], [0, 0, -2, 0.95, 1.08], still], ms: 620, pivot: "b" }),
  level: (how) => ({ poses: take(how, [1, 0.35, 1.25, 0.5, 1.12, 1], [1, 0.6, 1.1, 1], [1, 1.3, 0.4, 1], [1, 0.3, 1.3, 0.3, 1.2, 1]).map((n): Pose => [0, 0, 0, 1, n]), ms: 900 }),
  ripple: (how, [a = 7]) => ({ poses: take(how, [0, -1, 1, -0.6, 0.3, 0], [0, -0.8, 0.6, 0], [0, 1, -1, 0], [0, -1, 1, -1, 0]).map((n): Pose => [0, 0, 0, 1 - Math.abs(n) * 0.06, 1, n * a]), ms: 1100, pivot: "l" }),
  /** For extras: x,y,turn,wide,tall for each stop. Faded in at the first, faded out at the last. */
  pass: (_, __, points) => ({ poses: points, opacity: points.map((_, i) => (i && i < points.length - 1 ? 1 : 0)), ms: 900 }),
  /** For extras: a line that is drawn, stays a moment, and goes. */
  ink: () => ({ dash: [1, 1, 0, 0, 0], opacity: [0, 1, 1, 1, 0], at: [0, ...written, 0.92, 1], linear: true, ms: 1400 }),
  /** The same for a line of the drawing itself. */
  write: () => ({ dash: [0, 1, 1, 0, 0], opacity: [1, 0, 1, 1, 1], at: [0, 0.07, ...written, 1], linear: true, ms: 1400 }),
  /** Keeps the point it is held at (^x,y) on a line while that is inked or written. */
  follow: (_, __, ___, along) => ({
    poses: [still, ...along, still],
    at: [0, ...along.map((_, i) => written[0] + ((written[1] - written[0]) * i) / (along.length - 1)), 1],
    linear: true,
    ms: 1400,
  }),
  /** Drifts off, thins out, and the next one follows. */
  puff: (_, [x = 0, y = 0]) => ({
    poses: [still, [x, y, 0, 1.2], [-0.6 * x, -0.6 * y, 0, 0.6], still],
    at: [0, 0.5, 0.51, 1],
    opacity: [1, 0, 0, 1],
    ms: 900,
  }),
};

type Cue = { parts: string[]; verb: string; numbers: number[]; points: Pose[]; at: number; ms?: number; pivot?: string; every?: number; times: number; along?: string };

function read(line: string): Cue {
  const [names, verb, ...words] = line.trim().split(/\s+/);
  if (!verbs[verb]) throw new Error(`No such act: ${line}`);
  const cue: Cue = { parts: [], verb, numbers: [], points: [], at: 0, times: 1 };
  for (const name of names.split(",")) {
    const [, from, to] = /^(\d+)-(\d+)$/.exec(name) ?? [];
    if (to) for (let i = +from; i <= +to; i++) cue.parts.push(String(i));
    else cue.parts.push(name);
  }
  for (const word of words) {
    const rest = word.slice(1);
    if (word[0] === "@") cue.at = +rest;
    else if (word[0] === "~") cue.ms = +rest;
    else if (word[0] === "+") cue.every = +rest;
    else if (word[0] === "^") cue.pivot = rest;
    else if (word[0] === "x") cue.times = +rest;
    else if (verb === "follow") cue.along = word;
    else if (verb === "path" || verb === "pass") cue.points.push(word.split(",").map(Number) as Pose);
    else cue.numbers.push(+word);
  }
  return cue;
}

const round = (n: number) => +n.toFixed(3);

/** Every step of a move is spelled with the same functions, so a turn stays a turn. */
export function spell(poses: Pose[]): string[] {
  const full = poses.map(([x = 0, y = 0, turn = 0, wide = 1, tall = wide, skew = 0]) => ({ x, y, turn, wide, tall, skew }));
  const moves = full.some((p) => p.x || p.y), rotates = full.some((p) => p.turn), scales = full.some((p) => p.wide !== 1 || p.tall !== 1), skews = full.some((p) => p.skew);
  return full.map((p) =>
    [
      moves && `translate(${round(p.x)}px,${round(p.y)}px)`,
      rotates && `rotate(${round(p.turn)}deg)`,
      skews && `skewY(${round(p.skew)}deg)`,
      scales && `scale(${round(p.wide)},${round(p.tall)})`,
    ]
      .filter(Boolean)
      .join(" ")
  );
}

function place(pivot: string, box: Box): string {
  if (pivot.includes(",")) return pivot.split(",").map((n) => n + "px").join(" ");
  const x = pivot.includes("l") ? box[0] : pivot.includes("r") ? box[2] : (box[0] + box[2]) / 2;
  const y = pivot.includes("t") ? box[1] : pivot.includes("b") ? box[3] : (box[1] + box[3]) / 2;
  return `${round(x)}px ${round(y)}px`;
}

const fade = 80;

function motionFor(cue: Cue, act: Act, index: number, how: Manner, box: Box): Motion {
  const start = (cue.at + index * (cue.every ?? 0)) * pace[how];
  const one = (cue.ms ?? act.ms) * pace[how];
  const count = (act.poses ?? act.opacity ?? act.dash)!.length;
  let at = act.at ?? Array.from({ length: count }, (_, i) => i / (count - 1));
  let { poses, opacity, dash } = act;
  let length = one;
  let delay = Math.round(start);
  if (act.enter) {
    // Gone at once, then it waits for its cue
    const wait = Math.max(start, fade + 20);
    length = wait + one;
    delay = 0;
    const low = act.rest ?? 0;
    const lead = [0, fade / length, (wait - 1) / length];
    at = [...lead, ...at.map((n) => (wait + n * one) / length)];
    poses = poses && [still, still, poses[0], ...poses];
    dash = dash && [0, 0, 1, ...dash];
    opacity = [1, low, low, ...(opacity ?? [low, ...Array(count - 1).fill(1)])];
    if (!act.opacity && !act.dash) {
      // It is solid well before it lands
      const seen = 3, soon = at[seen] + (at[seen + 1] - at[seen]) * 0.35;
      if (count === 2) {
        at = [...at.slice(0, seen + 1), soon, ...at.slice(seen + 1)];
        poses = poses && [...poses.slice(0, seen + 1), mix(poses[seen], poses[seen + 1], 0.55), ...poses.slice(seen + 1)];
        opacity = [1, low, low, low, 1, 1];
      }
    }
    if (act.dash) opacity = [1, 0, 0, ...Array(count).fill(1)];
  } else if (cue.times > 1) {
    const again = <T>(list: T[] | undefined) => list && Array.from({ length: cue.times }, (_, n) => (n ? list.slice(1) : list)).flat();
    at = Array.from({ length: cue.times }, (_, n) => (n ? at.slice(1) : at).map((t) => (n + t) / cue.times)).flat();
    poses = again(poses);
    opacity = again(opacity);
    dash = again(dash);
    length = one * cue.times;
  }
  const beats = at.slice(1).map((t, i) => (t - at[i]) * length);
  // Several stops are one move, not a row of small ones: it flows through them and only rests at its ends and turning points
  if (poses && poses.length > 2 && !act.enter && !act.linear && beats.every((ms) => ms > 20)) {
    const flow = flowing(at, poses, opacity, Math.max(8, Math.round(length / 34)));
    return {
      origin: place(cue.pivot ?? act.pivot ?? "c", box),
      transforms: spell(flow.poses),
      offsets: flow.at,
      ...(flow.opacity && { opacity: flow.opacity }),
      linear: true,
      duration: Math.round(length),
      delay,
    };
  }
  return {
    origin: place(cue.pivot ?? act.pivot ?? "c", box),
    transforms: poses ? spell(poses) : [],
    offsets: at.map((n) => +n.toFixed(5)),
    ...(opacity && { opacity }),
    ...(dash && { dash: dash.map((n) => round(n * 1.02)) }),
    ...(act.linear && { linear: true }),
    ...(curves[how] && !act.linear && { eases: beats.map(() => curves[how]!) }),
    duration: Math.round(length),
    delay,
  };
}

/** A curve through values that never swings past them. */
function through(at: number[], values: number[]): (t: number) => number {
  const slopes = values.slice(1).map((v, i) => (v - values[i]) / (at[i + 1] - at[i]));
  const lean = values.map((_, i) => {
    const a = slopes[i - 1], b = slopes[i];
    return a === undefined || b === undefined || a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return (t) => {
    const i = Math.min(at.length - 2, Math.max(0, at.findLastIndex((n) => n <= t))), w = at[i + 1] - at[i], u = (t - at[i]) / w, v = 1 - u;
    return values[i] * (1 + 2 * u) * v * v + lean[i] * w * u * v * v + values[i + 1] * u * u * (3 - 2 * u) - lean[i + 1] * w * u * u * v;
  };
}

function flowing(at: number[], poses: Pose[], opacity: number[] | undefined, count: number) {
  const full = poses.map(([x = 0, y = 0, turn = 0, wide = 1, tall = wide, skew = 0]) => [x, y, turn, wide, tall, skew]);
  const channels = [0, 1, 2, 3, 4, 5].map((c) => through(at, full.map((p) => p[c])));
  const seen = opacity && through(at, opacity);
  const times = Array.from({ length: count + 1 }, (_, i) => +(i / count).toFixed(5));
  return { at: times, poses: times.map((t) => channels.map((c) => c(t)) as Pose), opacity: seen && times.map((t) => round(seen(t))) };
}

function mix(a: Pose, b: Pose, t: number): Pose {
  const full = ([x = 0, y = 0, turn = 0, wide = 1, tall = wide, skew = 0]: Pose) => [x, y, turn, wide, tall, skew];
  const to = full(b);
  return full(a).map((n, i) => n + (to[i] - n) * t) as Pose;
}

/**
 * Give every open line inside a dash as long as itself, so it can be drawn. A path in several
 * strokes is taken apart, because a dash starts again with each one: they are drawn in turn.
 */
export function inked(shape: Shape): Shape {
  if (shape.children) {
    const list = shape.children, children: Shape[] = [];
    for (let i = 0; i < list.length; i++) {
      const next = list[i + 1];
      // a tube is two lines on one path, and its strokes have to stay in pairs
      if (next && open(list[i]) && open(next) && next.attrs.d === list[i].attrs.d) {
        const under = strokes(list[i]), over = strokes(next);
        children.push(...under.flatMap((stroke, k) => [stroke, over[k]]));
        i++;
      } else children.push(...(open(list[i]) ? strokes(list[i]) : [inked(list[i])]));
    }
    return { ...shape, children };
  }
  if (!open(shape)) return shape;
  const parts = strokes(shape);
  return parts.length > 1 ? { tag: "g", attrs: {}, children: parts } : parts[0];
}
const open = (shape: Shape) => !shape.children && shape.attrs.fill === "none" && !!shape.attrs.stroke;

function strokes(shape: Shape): Shape[] {
  const list = shape.tag === "path" ? String(shape.attrs.d).match(/M[^M]*/g) : null;
  if (!list || list.length < 2) return [{ ...shape, attrs: { ...shape.attrs, pathLength: 1, strokeDasharray: "1.02 3" } }];
  const lengths = list.map(lengthOf), total = lengths.reduce((sum, n) => sum + n, 0) || 1;
  let before = 0;
  return list.map((d, i) => {
    const share = lengths[i] / total, from = before;
    before += share;
    return { ...shape, attrs: { ...shape.attrs, d, pathLength: +share.toFixed(4), strokeDasharray: `${+(1.02 - from).toFixed(4)} 3` } };
  });
}

export const bare = (shape: Shape): Shape => ({ ...shape, motion: undefined, ...(shape.children && { children: shape.children.map(bare) }) });

export type Extra = Shape & {
  /** Goes behind this part of the drawing. In front of everything without it. */
  under?: number;
};

/** Motion that was written out by hand, at the speed of a style. */
export function paced(shape: Shape, how: Manner): Shape {
  const { motion, children } = shape;
  const by = (ms: number) => Math.round(ms * pace[how]);
  return { ...shape, ...(motion && { motion: { ...motion, duration: by(motion.duration), delay: by(motion.delay) } }), ...(children && { children: children.map((child) => paced(child, how)) }) };
}

/** The drawing with its story in it, and how long that takes. */
export function perform(drawing: Shape[], story: string, how: Manner, extras: Extra[] = []): { shapes: Shape[]; length: number } {
  let length = 0;
  const jobs = new Map<string, { motion: Motion; ink: boolean }[]>();
  const names = drawing.map((_, i) => String(i));
  const cast = drawing.map(bare);
  extras.forEach(({ under, ...shape }, i) => {
    const at = under === undefined ? names.length : names.indexOf(String(under));
    names.splice(at, 0, "abcdefgh"[i]);
    cast.splice(at, 0, { tag: "g", attrs: { opacity: 0 }, children: [shape], role: "extra" });
  });
  const root: Shape = { tag: "g", attrs: {}, children: cast };
  const find = (name: string) => {
    const [first, ...rest] = name.split(".");
    return rest.reduce<Shape | undefined>((shape, i) => shape?.children?.[+i], cast[names.indexOf(first)]);
  };
  const parent = (name: string) => name.split(".").slice(0, -1).join(".");
  const manner = how === "extra" ? "premium" : how === "twotone" ? "glossy" : how;

  for (const line of story.split(";")) {
    const cue = read(line);
    const track = cue.along && find(cue.along);
    const [holdX, holdY] = (cue.pivot ?? "0,0").split(",").map(Number);
    const along = track ? walk(lineIn(track), 26).map(([x, y]): Pose => [x - holdX, y - holdY]) : [];
    const act = verbs[cue.verb](manner, cue.numbers, cue.points, along);
    const parts = how === "sketch" && cue.every && act.enter && !act.dash ? [...cue.parts].reverse() : cue.parts;
    parts.forEach((name, i) => {
      const shape = name === "all" ? root : find(name);
      if (!shape) throw new Error(`No part ${name} for "${line.trim()}"`);
      // Parts that move as one turn on one point. Parts that take turns have their own.
      const family = cue.every !== undefined || name === "all" ? [shape] : cue.parts.filter((other) => parent(other) === parent(name)).map((other) => find(other)!);
      const motion = motionFor(cue, act, i, how, boxOfAll(family));
      length = Math.max(length, motion.delay + motion.duration);
      jobs.set(name, [...(jobs.get(name) ?? []), { motion, ink: !!act.dash }]);
    });
  }

  // An extra is hidden by the group round it, so that group is the one that has to move
  const wrap = (shape: Shape, name: string): Shape =>
    (jobs.get(name) ?? []).reduce<Shape>((inner, { motion, ink }, i) => {
      const drawn = ink ? inked(inner) : inner;
      return shape.role === "extra" && !i ? { ...drawn, motion } : { tag: "g", attrs: {}, motion, children: [drawn] };
    }, shape);
  const build = (shape: Shape, name: string): Shape =>
    wrap(shape.children && shape.role !== "extra" ? { ...shape, children: shape.children.map((child, i) => build(child, name ? `${name}.${i}` : names[i])) } : shape, name || "all");
  const done = build(root, "");
  return { shapes: done.motion ? [done] : done.children!, length };
}

const lineIn = (shape: Shape): string => (shape.children ? lineIn(shape.children[0]) : String(shape.attrs.d));

/** A sketch is drawn again on every page of the book, never quite in the same place. */
export function reboil(shapes: Shape[], length: number, seed: number, loop?: boolean): Shape[] {
  const pages = Math.max(3, Math.round(length / 125));
  const wobble: Pose[] = [[0.3, -0.2, 0.3], [-0.35, 0.2, -0.3], [0.1, 0.35, 0.2], [-0.2, -0.35, -0.3], [0.35, 0.1, 0.25]];
  const poses = [still, ...Array.from({ length: pages - 1 }, (_, i) => wobble[(i + seed) % wobble.length]), still];
  const motion: Motion = {
    origin: "32px 34px",
    transforms: spell(poses),
    offsets: poses.map((_, i) => round(i / (poses.length - 1))),
    eases: poses.slice(1).map(() => "steps(1,end)"),
    duration: length,
    delay: 0,
    ...(loop && { loop }),
  };
  return [{ tag: "g", attrs: {}, motion, children: shapes }];
}
