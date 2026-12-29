import { type Spot } from "./grid";
import { TAU, clamp, floor, max, min, mix } from "./maths";
import { type Draw, type Env, type Rgb, blend, css, tint, unlit } from "./paint";
import { poly } from "./shapes";

/** What one tile does. */
export type Tile = {
  /** How lit it is, and in which colour of the palette. */ v?: number;
  h?: number;
  s?: number;
  /** Its own width and height. */ w?: number;
  l?: number;
  x?: number;
  y?: number;
  /** Turned, in turns. */ t?: number;
  /** From square, 0, to round, 1. */ o?: number;
  /** How far it stands out of the page. */ z?: number;
  /** Its shadow falls this way. */ cast?: readonly [number, number];
  /** 1 is all there. */ a?: number;
};
const PAGE = { dark: [32, 32, 32] as Rgb, light: [243, 243, 243] as Rgb };
const BLACK: Rgb = [10, 8, 20];
/** A solid colour for a tile, as it would look on the page. With only the lit ones it keeps its own colour, and `presence` fades it. */
const solid = (e: Env, h: number, v: number) => {
  if (e.onlyLit) return tint(e, h);
  const page = e.dark ? PAGE.dark : PAGE.light,
    off = e.rest ?? blend(page, e.ink, 0.13);
  return v < 0.01 ? off : blend(off, tint(e, h), clamp(v));
};
const presence = (e: Env, v: number) => (e.onlyLit ? clamp(v) : 1);
/** A board of tiles that can grow, turn, slide, and stand up off the page. */
export const board =
  (spots: readonly Spot[], r: number, at: (i: number, k: number, x: number, y: number) => Tile, rest = false): Draw =>
  (g, k, e) => {
    const all = spots.map(([x, y, turn = 0], i) => {
      const t = at(i, k, x, y);
      return { ...t, X: x + (t.x ?? 0), Y: y + (t.y ?? 0), T: turn + (t.t ?? 0), i };
    });
    const path = (x: number, y: number, w: number, h: number, t: number, o: number) => {
      g.save();
      g.translate(x, y);
      if (t) g.rotate(t * TAU);
      g.beginPath();
      g.roundRect(-w, -h, w * 2, h * 2, min(w, h) * mix(0.2, 1, max(o, e.round ? 1 : 0)));
      g.restore();
    };
    if (rest)
      for (const [x, y] of spots) {
        path(x, y, r, r, 0, 0);
        g.fillStyle = unlit(e, 0.1);
        g.fill();
      }
    for (const c of all)
      if (c.cast) {
        const s = r * (c.s ?? 1);
        path(c.X + c.cast[0], c.Y + c.cast[1], s * (c.w ?? 1), s * (c.l ?? 1), c.T, c.o ?? 0);
        g.fillStyle = css(e.dark ? [0, 0, 0] : [60, 50, 40], (e.dark ? 0.42 : 0.16) * (c.a ?? 1) * presence(e, c.v ?? 0));
        g.fill();
      }
    all.sort((a, b) => a.Y - b.Y);
    for (const c of all) {
      const s = r * (c.s ?? 1),
        w = s * (c.w ?? 1),
        h = s * (c.l ?? 1),
        z = c.z ?? 0,
        v = c.v ?? 0,
        a = (c.a ?? 1) * presence(e, v),
        colour = solid(e, c.h ?? 0, v);
      if (min(w, h) < 0.004 || a < 0.01) continue;
      g.globalAlpha = a;
      if (z > 0.004) {
        path(c.X, c.Y - z / 2, w, h + z / 2, c.T, c.o ?? 0);
        g.fillStyle = css(blend(colour, BLACK, 0.43));
        g.fill();
      }
      path(c.X, c.Y - z, w, h, c.T, c.o ?? 0);
      g.fillStyle = css(colour);
      g.fill();
      g.globalAlpha = 1;
    }
  };
export const grid = (n: number, m = n, wide = 0.96): Spot[] => {
  const s = (2 * wide) / (max(n, m) - 0.32);
  return Array.from({ length: n * m }, (_, i) => [((i % n) - (n - 1) / 2) * s, (floor(i / n) - (m - 1) / 2) * s]);
};
export const half = (n: number, wide = 0.96) => ((2 * wide) / (n - 0.32)) * 0.34;
/** Column and row of tile i. */
export const xy = (i: number, n: number): [number, number] => [i % n, floor(i / n)];
/** Blocks on a floor seen from a corner, back to front. `at` gives height, colour and light; below 0 there is none. */
export const blocks =
  (
    n: number,
    at: (x: number, y: number, k: number) => readonly [high: number, hue: number, v?: number, lift?: number],
    size = 0.92,
    down = 0.22,
  ): Draw =>
  (g, k, e) => {
    const s = size / n,
      gap = 0.94;
    for (let sum = 0; sum < n * 2 - 1; sum++)
      for (let x = max(0, sum - n + 1); x <= min(n - 1, sum); x++) {
        const y = sum - x,
          [high, hue, v = 1, lift = 0] = at(x, y, k);
        if (high < 0) continue;
        const cx = (x - y) * s,
          cy = (sum - (n - 1)) * s * 0.56 + down - lift,
          w = s * gap,
          q = s * 0.56 * gap,
          top = cy - high,
          // a block is solid, lit or not
          c = solid({ ...e, onlyLit: false }, hue, v);
        const face = (p: [number, number][], shade: number) => {
          g.beginPath();
          poly(g, p);
          g.fillStyle = css(blend(c, BLACK, shade));
          g.fill();
        };
        if (high > 0.003) {
          face(
            [
              [cx - w, top],
              [cx, top + q],
              [cx, cy + q],
              [cx - w, cy],
            ],
            0.26,
          );
          face(
            [
              [cx + w, top],
              [cx, top + q],
              [cx, cy + q],
              [cx + w, cy],
            ],
            0.48,
          );
        }
        face(
          [
            [cx, top - q],
            [cx + w, top],
            [cx, top + q],
            [cx - w, top],
          ],
          0,
        );
      }
  };
