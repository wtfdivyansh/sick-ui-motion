import { shots } from "./fx";
import type { Material, Part, Pose, Poses, Step } from "./types";

/** Scores count in steps this long. */
export const STEP = 40;
/** Each drawing is held for two of them, the twelve a second that game sprites are drawn at. */
const HELD = 2;

type Values = { x: number; y: number; r: number; w: number; h: number; k: number; a: number; b: number; l: number; s: number; d: number; j: number; g: number };
type Ease = "in" | "out" | "io" | "lin" | "cut" | "hold";
type Cue = { at: number; to: Values; ease: Ease; art?: string; m?: Material; smear: boolean; white: boolean };
type Grid = { x: number; y: number; g: string[] };
type Drawing = Grid & { m?: Material };
type Point = [number, number];

/** A part's own rule, for moves no score can describe. It gets the step and the part at rest. */
export type Rule = (step: number, part: Part) => Pose | 0 | null;

/**
 * A score is a line of cues divided by "|". A cue starts with its step, then what the part does by then:
 * x and y cells, r degrees, w and h size, k cells the far end leans, a columns shown and b rows shown (0 to 1, minus
 * counts from the far end), l tones brighter, s0 hidden, d how much is left as it fades (0 to 1), j cells
 * it shakes, g the diagonal a glint is on, ! white, as when hit, #name another drawing, a material's name, ~ smears a fast move.
 * What a cue leaves out is back at rest. The way there: in, out, io (usual), lin, cut, hold.
 * It may start with its pivot: @c middle, @b foot, @t top, @l left, @r right, or @x,y. The foot is usual.
 */
export type Score = string | Rule;
export type Act = {
  /** Scores by part name, or several names together. "all" moves everything. Later scores add to earlier ones; a "+" gives a part one more. */
  tracks: Record<string, Score>;
  /** Parts only there while it plays, from their first cue to their last. A name starting with "_" lies behind.
   * The name of a resting part makes a copy of it, for the ghosts a fast move leaves. */
  extra?: Record<string, Part | string>;
  /** Effects from fx.ts, like "hit 8 12,10 | dust 14 8,15". */
  fx?: string;
  /** Other drawings for #name cues. */
  art?: Record<string, Drawing>;
  /** A whole new drawing, in place of the old one. */
  draw?: Record<string, Part>;
  /** Single parts drawn again or added; an empty one goes. */
  parts?: Record<string, Part>;
};

const REST: Values = { x: 0, y: 0, r: 0, w: 1, h: 1, k: 0, a: 1, b: 1, l: 0, s: 1, d: 1, j: 0, g: -1 };
const MATERIALS = "ruby gold copper clay bone steel paper gem sapphire amethyst leaf pink coal land trim".split(" ");

const eases: Record<Ease, (u: number) => number> = {
  in: (u) => u * u * u,
  out: (u) => 1 - (1 - u) ** 3,
  io: (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2),
  lin: (u) => u,
  cut: () => 1,
  hold: (u) => (u >= 1 ? 1 : 0),
};

function read(score: string): { pivot: string; cues: Cue[] } {
  const [, pivot = "b", line] = /^(?:@(\S+)\s+)?([\s\S]*)$/.exec(score.trim())!;
  const cues = line.split("|").map((text): Cue => {
    const [at, ...words] = text.trim().split(/\s+/);
    const cue: Cue = { at: Number(at), to: { ...REST }, ease: "io", smear: false, white: false };
    if (Number.isNaN(cue.at)) throw new Error(`No step in "${text}"`);
    for (const word of words) {
      if (word === "~") cue.smear = true;
      else if (word === "!") cue.white = true;
      else if (word[0] === "#") cue.art = word.slice(1);
      else if (word in eases) cue.ease = word as Ease;
      else if (MATERIALS.includes(word)) cue.m = word as Material;
      else if (word[0] in REST && !Number.isNaN(Number(word.slice(1)))) cue.to[word[0] as keyof Values] = Number(word.slice(1));
      else throw new Error(`Unknown word "${word}" in "${score}"`);
    }
    return cue;
  });
  return { pivot, cues };
}

function valuesAt(cues: Cue[], step: number): { v: Values; cue?: Cue; smear: boolean } {
  let from = REST, start = 0, held: Cue | undefined;
  for (const cue of cues) {
    if (step >= cue.at) {
      from = cue.to; start = cue.at; held = cue;
      continue;
    }
    const u = eases[cue.ease]((step - start) / (cue.at - start || 1));
    const v = { ...REST };
    for (const name of Object.keys(REST) as (keyof Values)[]) v[name] = from[name] + (cue.to[name] - from[name]) * u;
    v.s = from.s;
    if (from.g < 0 || cue.to.g < 0) v.g = -1;
    return { v, cue: held, smear: cue.smear };
  }
  return { v: from, cue: held, smear: false };
}

const cell = (grid: Grid, x: number, y: number) => grid.g[y - grid.y]?.[x - grid.x] ?? ".";
const MIN = -8, SIDE = 32;
const whole = (at: (x: number, y: number) => string): Grid => trim({ x: MIN, y: MIN, g: Array.from({ length: SIDE }, (_, y) => Array.from({ length: SIDE }, (_, x) => at(x + MIN, y + MIN)).join("")) });

/** Drops the empty rows and columns round a drawing. */
function trim({ x, y, g }: Grid): Grid {
  const rows = g.map((row, i) => (/[^.]/.test(row) ? i : -1)).filter((i) => i >= 0);
  if (!rows.length) return { x, y, g: [] };
  const kept = g.slice(rows[0], rows.at(-1)! + 1);
  const left = Math.min(...kept.map((row) => (/[^.]/.exec(row) ? row.search(/[^.]/) : Infinity)));
  return { x: x + left, y: y + rows[0], g: kept.map((row) => row.slice(left).replace(/\.+$/, "")) };
}

const box = (grids: Grid[]) => {
  const full = grids.filter(({ g }) => g.length);
  const x0 = Math.min(...full.map(({ x }) => x)), y0 = Math.min(...full.map(({ y }) => y));
  const x1 = Math.max(...full.map(({ x, g }) => x + Math.max(...g.map((row) => row.length)))), y1 = Math.max(...full.map(({ y, g }) => y + g.length));
  return { x0, y0, x1, y1 };
};

function pivotOf(name: string, grids: Grid[]): Point {
  if (name.includes(",")) return name.split(",").map(Number) as Point;
  const { x0, y0, x1, y1 } = box(grids);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return ({ c: [cx, cy], b: [cx, y1], t: [cx, y0], l: [x0, cy], r: [x1, cy] } as Record<string, Point>)[name];
}

/** Moves a drawing on the grid. Turns take the tone that fills most of each cell, so edges stay clean. */
function moved(grid: Grid, v: Values, [px, py]: Point, tall: number): Grid {
  let out = grid;
  const turned = Math.abs(v.r % 360) > 1;
  if (turned || Math.abs(v.w - 1) > 0.02 || Math.abs(v.h - 1) > 0.02 || Math.abs(v.k) > 0.4) {
    const a = (-v.r * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
    const w = Math.abs(v.w) < 0.02 ? 0.02 : v.w, h = Math.abs(v.h) < 0.02 ? 0.02 : v.h;
    const from = (X: number, Y: number) => {
      const lean = Math.round((v.k * (py - Y)) / tall);
      const dx = X - px - lean, dy = Y - py;
      return cell(grid, Math.floor((dx * cos - dy * sin) / w + px + 1e-6), Math.floor((dx * sin + dy * cos) / h + py + 1e-6));
    };
    const spots = turned ? [0.17, 0.5, 0.83] : [0.5];
    out = whole((x, y) => {
      const count = new Map<string, number>();
      for (const j of spots) for (const i of spots) {
        const tone = from(x + i, y + j);
        count.set(tone, (count.get(tone) ?? 0) + 1);
      }
      const bare = count.get(".") ?? 0, all = spots.length ** 2;
      if (all - bare < all * 0.45) return ".";
      count.delete(".");
      return [...count].sort((p, q) => q[1] - p[1])[0][0];
    });
  }
  return { ...out, x: out.x + Math.round(v.x), y: out.y + Math.round(v.y) };
}

function shown({ x, y, g }: Grid, a: number, b: number): Grid {
  const w = Math.max(0, ...g.map((row) => row.length)), h = g.length;
  const keep = (i: number, size: number, share: number) => (share >= 0 ? i < Math.round(size * share) : i >= size - Math.round(size * -share));
  return { x, y, g: g.map((row, j) => [...row].map((c, i) => (keep(i, w, a) && keep(j, h, b) ? c : ".")).join("")) };
}

const brighter = ({ x, y, g }: Grid, by: number): Grid => ({ x, y, g: g.map((row) => row.replace(/[1-6]/g, (c) => String(Math.max(1, Math.min(6, Number(c) + Math.round(by)))))) });

/** Fills the way between two places, so a fast move reads as one stroke. */
function smeared(now: Grid, dx: number, dy: number): Grid {
  const far = Math.max(Math.abs(dx), Math.abs(dy));
  if (far < 2) return now;
  const reach = Math.min(far - 1, 5);
  return whole((x, y) => {
    for (let i = 0; i <= reach; i++) {
      const c = cell(now, x + Math.round((dx * i) / far), y + Math.round((dy * i) / far));
      if (c !== ".") return i ? String(Math.max(2, Number(c) - 1)) : c;
    }
    return ".";
  });
}

export type Staged = { parts: Record<string, Part>; play: Step[] };

/** Plays an act on an icon's parts and writes down each step. */
export function stage(rest: Record<string, Part>, { tracks, extra: own = {}, fx, art = {}, draw, parts: redrawn = {} }: Act): Staged {
  const effects = fx ? shots(fx) : [];
  const mine = Object.entries(own).map(([name, part]) => [name, typeof part === "string" ? (redrawn[part] ?? (draw ?? rest)[part]) : part]);
  const extra: Record<string, Part> = { ...Object.fromEntries(mine), ...Object.fromEntries(effects.map(({ name, part }) => [name, part])) };
  const names = Object.keys(extra);
  const real: Record<string, Part> = {};
  const hidden = (list: string[]) => list.forEach((name) => (real[name] = { ...extra[name], g: [] }));
  hidden(names.filter((name) => name[0] === "_"));
  Object.assign(real, draw ?? rest, redrawn);
  for (const [name, part] of Object.entries(redrawn)) if (!part.g.length) delete real[name];
  hidden(names.filter((name) => name[0] !== "_"));
  const full = (name: string): Part => extra[name] ?? real[name];

  const read_ = Object.entries(tracks).map(([key, score]) => {
    const all = key === "all", list = all ? Object.keys(real).filter((name) => !effects.some((shot) => shot.name === name)) : key.replaceAll("+", "").split(" ");
    for (const name of list) if (!real[name]) throw new Error(`No part "${name}"; there are ${Object.keys(real).join(", ")}`);
    if (typeof score !== "string") return { list, rule: score, end: 0 };
    const { pivot, cues } = read(score);
    const solid = list.map(full).filter((p, i) => !all || !extra[list[i]]);
    const { y0, y1 } = box(solid);
    return { list, cues, pivot: pivotOf(pivot, solid), tall: y1 - y0, end: cues.at(-1)!.at, whole: all };
  });
  const last = Math.max(...read_.map(({ end }) => end), ...effects.map(({ at, frames }) => at + frames.length * HELD));

  const poseAt = (step: number): Poses => {
    const poses: Poses = {};
    for (const { name, at, part, frames } of effects) {
      const g = frames[Math.floor((step - at) / HELD)];
      if (step >= at && g) poses[name] = { x: part.x, y: part.y, g };
    }
    for (const name of Object.keys(real)) {
      const base = full(name);
      let grid: Grid = { x: base.x, y: base.y, g: base.g }, m = base.m, seen = !extra[name], white = false, fade = 1, shine = -1;
      if (effects.some((shot) => shot.name === name)) continue;
      for (const track of read_) {
        if (!track.list.includes(name)) continue;
        if (track.rule) {
          const pose = track.rule(step, { ...base, ...grid, m });
          if (pose === null) { seen = false; continue; }
          if (extra[name]) seen = pose !== 0;
          if (pose) {
            grid = { x: (pose.x ?? grid.x) + (pose.dx ?? 0), y: (pose.y ?? grid.y) + (pose.dy ?? 0), g: pose.g ?? grid.g };
            m = pose.m ?? m;
          }
          continue;
        }
        const { cues, pivot, tall } = track as { cues: Cue[]; pivot: Point; tall: number };
        // a cue on the second half of a drawing is still the one that shows
        const now = cues.some(({ at }) => at === step + 1) && step + 1 < track.end ? step + 1 : step;
        const { v, cue, smear } = valuesAt(cues, now);
        if (extra[name] && !track.whole) seen = step >= cues[0].at && step < track.end;
        if (v.s < 0.5) seen = false;
        if (cue?.art) {
          const other = art[cue.art];
          if (!other) throw new Error(`No drawing "${cue.art}"`);
          grid = { x: other.x, y: other.y, g: other.g };
          m = other.m ?? m;
        }
        if (cue?.m) m = cue.m;
        if (cue?.white) white = true;
        fade = Math.min(fade, v.d);
        if (v.g >= 0) shine = Math.round(v.g);
        if (v.j) v.x += step % (HELD * 2) ? v.j : -v.j;
        if (v.a !== 1 || v.b !== 1) grid = shown(grid, v.a, v.b);
        if (Math.round(v.l)) grid = brighter(grid, v.l);
        grid = moved(grid, v, pivot, tall);
        if (smear) {
          const { v: past } = valuesAt(cues, now - HELD);
          grid = smeared(grid, Math.round(past.x) - Math.round(v.x), Math.round(past.y) - Math.round(v.y));
        }
      }
      const g = seen ? grid.g : [];
      const at = real[name];
      if (g === at.g && grid.x === at.x && grid.y === at.y && m === at.m && !white && fade >= 1 && shine < 0) continue;
      if (!g.length && !at.g.length) continue;
      poses[name] = { x: grid.x, y: grid.y, g, ...(m === at.m ? {} : { m }), ...(white ? { white } : {}), ...(fade < 1 ? { fade: Math.round(fade * 16) / 16 } : {}), ...(shine >= 0 ? { shine } : {}) };
    }
    return poses;
  };

  const play: Step[] = [];
  let before = "";
  for (let step = 0; step < last; step += HELD) {
    const poses = poseAt(step), now = JSON.stringify(poses);
    // a pose held for several steps is one longer step
    if (now === before) play.at(-1)![0] += STEP * HELD;
    else play.push([STEP * HELD, poses]);
    before = now;
  }
  return { parts: real, play };
}
