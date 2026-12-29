import { bare, inked, pace, spell, type Extra, type Manner, type Pose } from "./acting";
import { stretches } from "./curves";
import type { Motion, Shape } from "./drawing";
import { boxOfAll, outlineToBend, tracer, type Box } from "./geometry";

/**
 * A score moves every part of a drawing on one clock. Each part has a function that
 * says where it is at a given millisecond, so two parts that belong together (a pen
 * and its line, an arrow and its tail) are worked out from the same number and can
 * never drift apart.
 */
export type Frame = {
  x?: number;
  y?: number;
  turn?: number;
  wide?: number;
  tall?: number;
  skew?: number;
  /** How visible it is. */
  seen?: number;
  /** How much of its line has been drawn, 0 to 1. */
  drawn?: number;
};
export type Track = { pivot?: [x: number, y: number]; at: (ms: number) => Frame;
  /** Moves every point of its outlines, for cloth. At the start and the end it has to leave them alone. */
  bend?: (x: number, y: number, ms: number) => [x: number, y: number];
};
export type Score = {
  ms: number;
  /** Goes round for ever. It has to end where it began, and may stand still in any pose, not only as drawn. */
  loop?: boolean;
  cast?: (p: import("./ink").Inks) => Extra[];
  tracks: (how: Manner) => Record<string, Track>;
};

export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const eased = {
  both: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  soft: (t: number) => t * t * (3 - 2 * t),
  out: (t: number) => 1 - (1 - t) ** 3,
  in: (t: number) => t ** 3,
  /** A little too far, and back. */
  over: (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2,
  even: (t: number) => t,
};
/** 0 before `from`, 1 after `to`, and a curve in between. */
export const ramp = (ms: number, from: number, to: number, ease: (t: number) => number = eased.both) => ease(clamp((ms - from) / (to - from)));
/** Up from the ground and down again, as a thrown thing moves. */
export const hop = (ms: number, from: number, to: number) => {
  const t = clamp((ms - from) / (to - from));
  return 4 * t * (1 - t);
};
/** Pressed flat for a moment and back, 0 to 1 to 0. */
export const dent = (ms: number, from: number, to: number) => Math.sin(Math.PI * clamp((ms - from) / (to - from))) ** 2;

/** Lets go of something on a spring: 0 to 1, past it, and back. `slack` is how soon it calms, 0 to 1. */
export const spring = (ms: number, from: number, hz = 2.8, slack = 0.3) => {
  const t = (ms - from) / 1000;
  if (t <= 0) return 0;
  const w = 2 * Math.PI * hz, damp = Math.sqrt(1 - slack * slack);
  return 1 - Math.exp(-slack * w * t) * (Math.cos(w * damp * t) + (slack / damp) * Math.sin(w * damp * t));
};
/** A knock: straight away from 0, over to the other side, and dying down. */
export const knock = (ms: number, from: number, hz = 4, slack = 0.2) => {
  const t = (ms - from) / 1000;
  return t <= 0 ? 0 : Math.exp(-slack * 2 * Math.PI * hz * t) * Math.sin(2 * Math.PI * hz * t);
};
/** Falls from 1 to 0, faster and faster. */
export const fall = (ms: number, from: number, to: number) => 1 - clamp((ms - from) / (to - from)) ** 2;
/** Soft body: what it loses in height it gains in width. */
export const jelly = (press: number): Frame => ({ wide: 1 + press * 0.8, tall: 1 - press });
/** The same score, played faster. */
export const quick = (by: number, { ms, cast, tracks }: Score): Score => ({
  ms: Math.round(ms / by),
  cast,
  tracks: (how) => Object.fromEntries(Object.entries(tracks(how)).map(([name, { pivot, at }]) => [name, { pivot, at: (t: number) => at(t * by) }])),
});

/** Rides a line: where the end of it is, and how far it is turned from the way it ends up. */
export function rider(d: string, reach = 0.05) {
  const at = tracer(d);
  const heading = (share: number) => {
    const [a, b] = at(share - reach), [c, e] = at(share);
    return (Math.atan2(e - b, c - a) * 180) / Math.PI;
  };
  const [endX, endY] = at(1), end = heading(1);
  return (share: number) => {
    const [x, y] = at(share);
    return { x: x - endX, y: y - endY, turn: heading(Math.max(share, reach)) - end };
  };
}

const keys = ["x", "y", "turn", "wide", "tall", "skew", "seen", "drawn"] as const;
/** How far off a part may be at any moment. On the 64 by 64 grid that is a tenth of a unit. */
const slack = { x: 0.1, y: 0.1, turn: 0.3, wide: 0.004, tall: 0.004, skew: 0.3, seen: 0.02, drawn: 0.003 };
/** How long a part takes to leave the place it rests in, when its score starts it somewhere else. */
const AWAY = 110;
const rest = { x: 0, y: 0, turn: 0, wide: 1, tall: 1, skew: 0, seen: 1, drawn: 1 };
const round = (n: number) => +n.toFixed(3);

/** Where a loop stands when it is not running, written into the drawing. */
function posed({ pivot: [x, y] = [32, 32], at }: Track): Shape["attrs"] {
  const now = at(0), { x: dx, y: dy, turn, wide, seen } = { ...rest, ...now }, high = now.tall ?? wide, moved = dx || dy || turn || wide !== 1 || high !== 1;
  return { ...(moved && { transform: `translate(${round(x + dx)} ${round(y + dy)}) rotate(${round(turn)}) scale(${round(wide)} ${round(high)}) translate(${round(-x)} ${round(-y)})` }), ...(seen < 1 && { opacity: round(seen) }) };
}

function motionOf({ pivot, at }: Track, ms: number, how: Manner, shape: Shape, loop?: boolean): Motion & { inked: boolean } {
  const count = Math.round(ms / 10);
  const start = at(0), first = { ...rest, ...start, tall: start.tall ?? start.wide ?? 1 };
  const leaves = !loop && shape.role !== "extra" && keys.some((key) => Math.abs(first[key] - rest[key]) > (key === "turn" ? 1 : 0.05));
  const all = Array.from({ length: count + 1 }, (_, i) => {
    const frame = at((ms * i) / count), full = { ...rest, ...frame, tall: frame.tall ?? frame.wide ?? 1 };
    // Whatever is still trembling comes to rest in the last stretch
    const calm = loop || shape.role === "extra" ? 0 : eased.soft(clamp((i / count - 0.84) / 0.16));
    // and a thing that has turned right round is already home
    const home = { ...rest, turn: Math.round(full.turn / 360) * 360 };
    // What starts out gone, or somewhere else, gets there quickly from where it was. Half a turn looks the same as none.
    const go = i * (ms / count) < AWAY ? eased.soft((i * ms) / count / AWAY) : 1;
    const from = (key: (typeof keys)[number]) => (key === "turn" && Math.abs(first.turn) % 180 < 0.01 ? full.turn : rest[key]);
    const value = (key: (typeof keys)[number]) => (leaves ? from(key) + (full[key] - from(key)) * go : full[key]);
    return { ...(Object.fromEntries(keys.map((key) => [key, value(key) + (home[key] - value(key)) * calm])) as Required<Frame>), t: i / count };
  });
  // a spring is a few swings, each with its own curve, and not a heap of short straight steps
  const { keep, curves } = stretches(all.map((frame) => keys.map((key) => frame[key] / slack[key])), true);
  const frames = keep.map((i) => all[i]), uses = (key: (typeof keys)[number]) => all.some((f) => Math.abs(f[key] - rest[key]) > 1e-4);
  const box = pivot ? undefined : boxOfAll([shape]);
  const [px, py] = pivot ?? [(box![0] + box![2]) / 2, (box![1] + box![3]) / 2];
  const moves = uses("x") || uses("y") || uses("turn") || uses("wide") || uses("tall") || uses("skew");
  return {
    origin: `${round(px)}px ${round(py)}px`,
    transforms: moves ? spell(frames.map((f): Pose => [f.x, f.y, f.turn, f.wide, f.tall, f.skew])) : [],
    offsets: frames.map((f) => +f.t.toFixed(5)),
    ...((uses("seen") || shape.role === "extra") && { opacity: frames.map((f) => round(f.seen)) }),
    ...(uses("drawn") && { dash: frames.map((f) => round((1 - f.drawn) * 1.02)) }),
    linear: true,
    curves,
    duration: Math.round(ms * pace[how]),
    delay: 0,
    ...(loop && { loop }),
    inked: uses("drawn"),
  };
}

/** Tiles and discs as outlines, so that they can be bent too. */
function outlined(shape: Shape): Shape {
  const { x = 0, y = 0, width = 0, height = 0, rx = 0, ry = rx, cx, cy, ...attrs } = shape.attrs as Record<string, number>;
  const disc = shape.tag === "ellipse";
  if (!disc && shape.tag !== "rect") return shape;
  const [left, top, w, h] = disc ? [cx - rx, cy - ry, 2 * rx, 2 * ry] : [x, y, width, height];
  const a = Math.min(rx, w / 2), b = Math.min(ry, h / 2), k = 0.4477, right = left + w, low = top + h;
  const n = (...all: number[]) => all.map((v) => +v.toFixed(2)).join(" ");
  const d =
    `M${n(left + a, top)}L${n(right - a, top)}C${n(right - a * k, top, right, top + b * k, right, top + b)}L${n(right, low - b)}C${n(right, low - b * k, right - a * k, low, right - a, low)}` +
    `L${n(left + a, low)}C${n(left + a * k, low, left, low - b * k, left, low - b)}L${n(left, top + b)}C${n(left, top + b * k, left + a * k, top, left + a, top)}Z`;
  return { ...shape, tag: "path", attrs: { ...attrs, d } };
}

/** How far off a point of a bending outline may be at any moment. */
const LOOSE = 0.25;

/** Every outline in a part, bent frame by frame. */
function bent(given: Shape, bend: NonNullable<Track["bend"]>, ms: number, how: Manner): Shape {
  const shape = outlined(given);
  if (shape.children) return { ...shape, children: shape.children.map((child) => bent(child, bend, ms, how)) };
  if (shape.tag !== "path") return shape;
  // One path can hold several strokes, and they must not be joined up
  const strokes = String(shape.attrs.d).split(/(?=M)/).filter((d) => d.trim()).map((d) => ({ points: outlineToBend(d), close: /z\s*$/i.test(d) ? "Z" : "" }));
  // it sets off from the shape it rests in, and settles back into it
  const leaves = strokes.some(({ points }) => points.some(([x, y]) => { const to = bend(x, y, 0); return Math.hypot(to[0] - x, to[1] - y) > 0.15; }));
  const held = (share: number) => (leaves ? eased.soft(clamp((share * ms) / AWAY)) : 1) * (1 - eased.soft(clamp((share - 0.84) / 0.16)));
  const count = Math.round(ms / 15), all = Array.from({ length: count + 1 }, (_, i) => i / count);
  const spots = all.map((share) => { const by = held(share); return strokes.flatMap(({ points }) => points.flatMap(([x, y]) => { const to = bend(x, y, share * ms); return [x + (to[0] - x) * by, y + (to[1] - y) * by]; })); });
  // where it goes fast, half a frame of a screen sooner or later is further than that, and nobody can see it
  const near = 8 / (ms / count) / 2, room = spots.map((frame, i) => Math.min(2.4, Math.max(1, (near * (spots[i + 1] ?? frame).reduce((most, n, j) => Math.max(most, Math.abs(n - (spots[i - 1] ?? frame)[j])), 0)) / LOOSE)));
  const { keep, curves } = stretches(spots.map((frame) => frame.map((n) => n / LOOSE)), false, room);
  const shares = keep.map((i) => ({ at: +all[i].toFixed(5), spots: spots[i].map((n) => +n.toFixed(1)) }));
  const bends = shares.map(({ spots }) => { let i = 0; return strokes.map(({ points, close }) => `M${points.map(() => `${spots[i++]} ${spots[i++]}`).join("L")}${close}`).join(""); });
  return { ...shape, motion: { origin: "0px 0px", transforms: [], offsets: shares.map(({ at }) => at), bends, curves, linear: true, duration: Math.round(ms * pace[how]), delay: 0 } };
}

/** The sheet a part is drawn on: its first shape, and not what lies on that. */
const loosened = (shape: Shape): Shape => {
  if (!shape.children) return { ...shape, loose: true };
  const [first] = shape.children, a = boxOfAll([first]), b = boxOfAll(shape.children);
  const holds = a[0] < b[0] + 2 && a[1] < b[1] + 2 && a[2] > b[2] - 2 && a[3] > b[3] - 2;
  return holds ? { ...shape, children: [loosened(first), ...shape.children.slice(1)] } : shape;
};
/** Marks a part that goes out past the rest of the drawing, like a sheet that comes out of a folder. */
const free = (shape: Shape, { at }: Track, ms: number, whole: Box) => {
  const [left, top, right, low] = boxOfAll([shape]);
  for (let t = 0; t <= ms; t += 25) {
    const { x = 0, y = 0 } = at(t);
    if (left + x < whole[0] - 3 || top + y < whole[1] - 3 || right + x > whole[2] + 3 || low + y > whole[3] + 3) return loosened(shape);
  }
  return shape;
};

/** The same drawing before it moves. It is put together in exactly the same way, so nothing changes when it starts. */
export function atRest(drawing: Shape[], { ms, loop, tracks }: Score, how: Manner): Shape[] {
  const parts = tracks(how), names = Object.keys(parts), whole = boxOfAll(drawing);
  const deeper = (name: string) => names.some((other) => other.startsWith(`${name}.`));
  const draws = (track: Track) => {
    for (let t = 0; t <= ms; t += 25) if ((track.at(t).drawn ?? 1) < 0.9999) return true;
    return false;
  };
  const build = (given: Shape, name: string): Shape => {
    const shape = parts[name] && name !== "all" ? free(given, parts[name], ms, whole) : given;
    const inner = shape.children && (name === "all" || deeper(name)) ? { ...shape, children: shape.children.map((child, i) => build(child, name === "all" ? String(i) : `${name}.${i}`)) } : shape;
    const track = parts[name];
    return track ? { tag: "g", attrs: loop ? posed(track) : {}, children: [draws(track) ? inked(inner) : track.bend ? asPaths(inner) : inner] } : inner;
  };
  const done = build({ tag: "g", attrs: {}, children: drawing.map(bare) }, "all");
  return parts.all ? [done] : done.children!;
}
const asPaths = (shape: Shape): Shape => (shape.children ? { ...shape, children: shape.children.map(asPaths) } : outlined(shape));

/** The drawing with its score in it, and how long that takes. */
export function direct(drawing: Shape[], { ms, loop, tracks }: Score, how: Manner, extras: Extra[] = []): { shapes: Shape[]; length: number } {
  const names = drawing.map((_, i) => String(i));
  const cast = drawing.map(bare);
  extras.forEach(({ under, ...shape }, i) => {
    const at = under === undefined ? names.length : names.indexOf(String(under));
    names.splice(at, 0, "abcdefgh"[i]);
    cast.splice(at, 0, { tag: "g", attrs: { opacity: 0 }, children: [shape], role: "extra" });
  });
  const parts = tracks(how), used = new Set<string>(), whole = boxOfAll(drawing);
  const build = (given: Shape, name: string): Shape => {
    const shape = parts[name] && name !== "all" && given.role !== "extra" ? free(given, parts[name], ms, whole) : given;
    const inner = shape.children && shape.role !== "extra" ? { ...shape, children: shape.children.map((child, i) => build(child, name === "all" ? names[i] : `${name}.${i}`)) } : shape;
    const track = parts[name];
    if (!track) return inner;
    used.add(name);
    const { inked: line, ...motion } = motionOf(track, ms, how, shape, loop);
    const drawn = line ? inked(inner) : track.bend ? bent(inner, track.bend, ms, how) : inner;
    return shape.role === "extra" ? { ...drawn, motion } : { tag: "g", attrs: loop ? posed(track) : {}, motion, children: [drawn] };
  };
  const done = build({ tag: "g", attrs: {}, children: cast }, "all");
  const lost = Object.keys(parts).filter((name) => !used.has(name));
  if (lost.length) throw new Error(`No part ${lost.join(", ")}`);
  return { shapes: done.motion ? [done] : done.children!, length: Math.round(ms * pace[how]) };
}
