import { ball, plot } from "./cells";
import type { Material, Part, Pose, Poses, Step } from "../types";

export { ball, plot };
export type Sprite = { parts: Record<string, Part>; play: Step[] };

/** Lights a silhouette from the top left. "#" is lit by its place in the shape; digits are kept as drawn. */
export function light(mask: string): string[] {
  const rows = mask.split("/");
  const w = Math.max(...rows.map((row) => row.length));
  const h = rows.length;
  const on = (x: number, y: number) => (rows[y]?.[x] ?? ".") !== ".";
  let spark = w > 5 && h > 4;
  return rows.map((row, y) =>
    [...row]
      .map((ch, x) => {
        if (ch !== "#") return ch;
        const l = x / Math.max(1, w - 1) + y / Math.max(1, h - 1);
        const open = !on(x, y - 1) || !on(x - 1, y);
        const under = !on(x, y + 1) || !on(x + 1, y);
        if (spark && !open && !under && l < 0.8) {
          spark = false;
          return 6;
        }
        const tone = l < 0.55 ? 5 : l < 1.3 ? 4 : 3;
        if (under && l > 0.95) return tone - 1;
        return open && l < 1.1 ? 5 : tone;
      })
      .join("")
  );
}

/** A solid part with an outline. */
export const s = (m: Material, x: number, y: number, mask: string): Part => ({ m, x, y, g: light(mask) });
/** A detail drawn on top, with no outline. */
export const d = (m: Material, x: number, y: number, mask: string): Part => ({ ...s(m, x, y, mask), bare: true });

export const block = (w: number, h: number, round = 1) =>
  plot(w, h, (x, y) => (Math.min(x, w - 1 - x) + Math.min(y, h - 1 - y) < round ? "." : "#")).join("/");
export const box = (m: Material, x: number, y: number, w: number, h: number, round = Math.min(w, h) < 7 ? 0 : 1) => s(m, x, y, block(w, h, round));
export const pane = (m: Material, x: number, y: number, w: number, h: number, tone: number, round = 0): Part => ({
  m, x, y, bare: true, g: plot(w, h, (i, j) => (Math.min(i, w - 1 - i) + Math.min(j, h - 1 - j) < round ? "." : tone)),
});
export const disc = (m: Material, x: number, y: number, w: number): Part => ({ m, x, y, g: ball(w) });

export const mirror = (mask: string) => mask.split("/").map((row) => [...row].reverse().join("")).join("/");
export const upend = (mask: string) => mask.split("/").reverse().join("/");
export const swap = (mask: string) => {
  const rows = mask.split("/");
  return plot(rows.length, rows[0].length, (x, y) => rows[x][y]).join("/");
};

/** A new drawing for one step. */
export const q = (mask: string, more: Pose = {}): Pose => ({ ...more, g: light(mask) });

/** Turns a part about a point, keeping its light where it was. */
export function rot(part: Part, degrees: number[], cx = 7.5, cy = 7.5, more: Pose = {}): Pose[] {
  return degrees.map((deg) => {
    const a = (-deg * Math.PI) / 180;
    const mask = plot(24, 24, (X, Y) => {
      const dx = X - 4 - cx, dy = Y - 4 - cy;
      const x = Math.round(cx + dx * Math.cos(a) - dy * Math.sin(a)) - part.x;
      const y = Math.round(cy + dx * Math.sin(a) + dy * Math.cos(a)) - part.y;
      return part.g[y]?.[x] ?? ".";
    });
    return { x: -4, y: -4, g: mask, ...more };
  });
}

/** Draws a shape from a rule at any angle, so it stays crisp while it turns. The rule gets distances from the middle. */
export const geo = (deg: number, inside: (u: number, v: number) => boolean | number, cx = 8, cy = 8): string => {
  const a = (-deg * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  return plot(20, 20, (X, Y) => {
    const px = X - 1.5 - cx, py = Y - 1.5 - cy;
    const hit = inside(px * cos - py * sin, px * sin + py * cos);
    return hit === false ? "." : hit === true ? "#" : hit;
  }).join("/");
};
const place = { x: -2, y: -2 };
export const geoPart = (m: Material, mask: string, more: Partial<Part> = {}): Part => ({ ...s(m, -2, -2, mask), ...more });
export const geoPose = (mask: string, more: Pose = {}): Pose => q(mask, { ...place, ...more });

/** A new drawing in a new place, for one step. */
export const at = (mask: string, x: number, y: number, m?: Material): Pose => q(mask, m ? { x, y, m } : { x, y });
export const flat = (w: number, h: number, tone: number) => Array(h).fill(String(tone).repeat(w)).join("/");

/** A round arrow: from one angle to another, 0 at the top, with a head at the end it runs towards. */
export function hoop(from: number, to: number, { r = 4.6, thick = 2.1, head = 3.2, both = false, cx = 8, cy = 8 } = {}): string {
  const way = Math.sign(to - from) || 1;
  const tip = (u: number, v: number, deg: number, dir: number) => {
    const a = (deg * Math.PI) / 180;
    const along = (u * Math.cos(a) + v * Math.sin(a)) * dir, out = u * Math.sin(a) - v * Math.cos(a) - r;
    return along >= -0.6 && Math.abs(out) <= head * (1 - along / head);
  };
  return geo(0, (u, v) => {
    if (head && (tip(u, v, to, way) || (both && tip(u, v, from, -way)))) return true;
    const far = Math.hypot(u, v);
    if (Math.abs(far - r) > thick / 2) return false;
    const deg = (Math.atan2(u, -v) * 180) / Math.PI;
    const lo = Math.min(from, to), hi = Math.max(from, to);
    return ((((deg - lo) % 360) + 360) % 360) <= hi - lo;
  }, cx, cy);
}

/** Squeezes a part to a share of its width and height, held at one point: 0 is its left or top, 1 its right or bottom. */
export function squash(part: Part, sx: number, sy = 1, ax = 0.5, ay = 0.5): Pose {
  const w = part.g[0].length, h = part.g.length;
  const W = Math.max(1, Math.round(w * sx)), H = Math.max(1, Math.round(h * sy));
  return {
    x: part.x + Math.round((w - W) * ax),
    y: part.y + Math.round((h - H) * ay),
    g: plot(W, H, (x, y) => part.g[Math.floor(((y + 0.5) * h) / H)][Math.floor(((x + 0.5) * w) / W)]),
  };
}

/** A straight hand or beam from a point; 0 degrees is up. */
export function ray(deg: number, long: number, tone = 1, cx = 7, cy = 7, from = 0): Pose {
  const a = ((deg - 90) * Math.PI) / 180;
  const cells = new Set<string>();
  for (let r = from; r <= long; r += 0.25) cells.add(`${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`);
  return { x: 0, y: 0, g: plot(16, 16, (x, y) => (cells.has(`${x},${y}`) ? tone : ".")) };
}

/** Single cells, for sparks, drops and dust: pairs of x and y. */
export function bits(tone: number, ...at: number[]): Pose {
  return { x: -2, y: -2, g: plot(20, 20, (x, y) => (at.some((v, i) => i % 2 === 0 && v === x - 2 && at[i + 1] === y - 2) ? tone : ".")) };
}

/** Cuts a drawing to its first or last columns or rows. */
export const wipe = (part: Part, columns: number): Pose => ({ g: part.g.map((row) => (columns < 0 ? ".".repeat(row.length + columns) + row.slice(columns) : row.slice(0, columns))) });
export const rows = (part: Part, count: number): Pose => (count < 0 ? { y: part.y + part.g.length + count, g: part.g.slice(count) } : { g: part.g.slice(0, count) });

/** 0 rests, a number moves down by that much, a pair moves across and down, null hides, text is a new drawing. */
export type Key = null | number | [number, number] | string | Pose;

/**
 * A timeline: for each part, or several named together, what it does in every step.
 * A short track rests once it runs out. Holds are extra-long steps, by their place.
 */
export function tl(ms: number, tracks: Record<string, Key[]>, holds: Record<number, number> = {}): Step[] {
  const count = Math.max(...Object.values(tracks).map((track) => track.length));
  return Array.from({ length: count }, (_, i): Step => {
    const poses: Poses = {};
    for (const [names, track] of Object.entries(tracks)) {
      const key = track[i];
      if (key === 0 || key === undefined) continue;
      const pose: Pose =
        key === null ? { g: [] } : typeof key === "number" ? { dy: key } : typeof key === "string" ? { g: light(key) } : Array.isArray(key) ? { dx: key[0], dy: key[1] } : key;
      for (const name of names.split(" ")) poses[name] = { ...poses[name], ...pose };
    }
    return [holds[i] ?? ms, poses];
  });
}

export function sprite(parts: Record<string, Part>, play: (parts: Record<string, Part>) => Step[]): Sprite {
  return { parts, play: play(parts) };
}

/** Repeats a key, to hold a pose. */
export const x = <T,>(n: number, key: T): T[] => Array(n).fill(key);
export const cloud = (m: Material, x: number, y: number) => s(m, x, y, ".....####...../...########.../..##########../.############./##############/##############/.############.");
/** Nothing at rest, for things that only show while it plays. */
export const off = (m: Material): Part => ({ m, x: 0, y: 0, g: [], bare: true });

export const PLUS = "..5../..5../55555/..5../..5..";
export const TICK = "...../....5/5..5./.55../..5..";
export const CROSS = "5...5/.5.5./..5../.5.5./5...5";
export const RIGHT = "......#...../......##..../......###.../##########../###########./############/###########./##########../......###.../......##..../......#.....";
export const PAGE = "#######3../#######33./#######333/##########/##########/##########/##########/##########/##########/##########/##########/##########";
