import { TAU, abs, clamp, floor, go, hypot, max, smooth, wide } from "./maths";
import { type Draw, type G, blend, css, tint, unlit, shine } from "./paint";
import { dot, poly, softly } from "./shapes";

const tile = (g: G, x: number, y: number, r: number, soft: boolean) => {
  if (soft) dot(g, x, y, r * 1.1);
  else g.roundRect(x - r, y - r, r * 2, r * 2, r * 0.2);
};
/** A still grid with light in it. `lit` gives both colours' strength and the size. */
export const lights =
  (n: number, lit: (x: number, y: number, k: number) => readonly [number, number, number?], rest = 0.13): Draw =>
  (g, k, e) => {
    const step = 2 / (n - 0.3),
      mid = (n - 1) / 2,
      r = step * 0.335;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const [a, b, size = 1] = lit(i - mid, j - mid, k),
          v = clamp(max(a, b)),
          x = (i - mid) * step,
          y = (j - mid) * step;
        if (v < 0.99 && rest) {
          g.beginPath();
          tile(g, x, y, r * size, e.round);
          g.fillStyle = unlit(e, rest, 1 - v);
          g.fill();
        }
        if (v > 0.02) {
          const c = blend(e.one, e.two, b > a ? 1 : 0);
          if (v > 0.55) {
            g.beginPath();
            tile(g, x, y, r * size * 1.42, e.round);
            g.fillStyle = css(c, (v - 0.55) * 0.34 * shine(c));
            g.fill();
          }
          g.beginPath();
          tile(g, x, y, r * size, e.round);
          g.fillStyle = css(c, v);
          g.fill();
        }
      }
  };
/** Squares that shoot over a still grid. Places count from the corner. */
export const movers =
  (
    n: number,
    many: number,
    put: (i: number, k: number) => readonly [x: number, y: number, hue: number, alpha?: number],
    shutter = 0.08,
    rest: (i: number, j: number) => boolean = () => true,
  ): Draw =>
  (g, k, e) => {
    const step = 2 / (n - 0.3),
      mid = (n - 1) / 2,
      r = step * 0.335;
    g.beginPath();
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (rest(i, j)) tile(g, (i - mid) * step, (j - mid) * step, r, e.round);
    g.fillStyle = unlit(e, 0.13);
    g.fill();
    for (let i = 0; i < many; i++) {
      const [x, y, h, a = 1] = put(i, k),
        old = put(i, k - shutter * wide(e.blur)),
        c = blend(e.one, e.two, h);
      if (a < 0.02) continue;
      const X = (x - mid) * step,
        Y = (y - mid) * step,
        far = hypot(x - old[0], y - old[1]);
      if (far > 0.04 && far < n * 0.8) {
        const A = (old[0] - mid) * step,
          B = (old[1] - mid) * step,
          l = g.createLinearGradient(X, Y, A, B);
        l.addColorStop(0, css(c, 0.8 * a));
        l.addColorStop(1, css(c, 0));
        g.strokeStyle = l;
        g.lineWidth = r * 2;
        g.lineCap = "butt";
        g.beginPath();
        g.moveTo(X, Y);
        g.lineTo(A, B);
        g.stroke();
      }
      g.beginPath();
      tile(g, X, Y, r, e.round);
      g.fillStyle = css(c, a);
      g.fill();
    }
  };

export type Spot = readonly [x: number, y: number, turn?: number];
type Lit = readonly [a: number, b: number, size?: number, turn?: number];
type Form = "tile" | "hex" | "up" | "tall" | "wide";
/** A still board of any layout with light in it: strength of the first and second colour, then size. */
export const plot =
  (
    spots: readonly Spot[],
    r: number,
    lit: (i: number, k: number, x: number, y: number) => Lit,
    form: Form | ((i: number) => Form) = "tile",
    rest = 0.13,
  ): Draw =>
  (g, k, e) => {
    spots.forEach(([x, y, turn = 0], i) => {
      const [a, b, size = 1, more = 0] = lit(i, k, x, y),
        v = clamp(max(a, b)),
        f = typeof form === "string" ? form : form(i),
        R = r * size;
      const path = (r: number) => {
        g.beginPath();
        if (f === "hex")
          poly(
            g,
            Array.from({ length: 6 }, (_, q) => go(r * 1.12, q / 6)),
          );
        else if (f === "up") softly(g, [go(r * 1.4, 0), go(r * 1.4, 1 / 3), go(r * 1.4, 2 / 3)], r * 0.18);
        else if (f === "tall") g.roundRect(-r * 0.5, -r * 1.6, r, r * 3.2, r * (e.round ? 0.5 : 0.18));
        else if (f === "wide") g.roundRect(-r * 1.3, -r * 0.62, r * 2.6, r * 1.24, r * (e.round ? 0.6 : 0.18));
        else if (e.round) dot(g, 0, 0, r * 1.1);
        else g.roundRect(-r, -r, r * 2, r * 2, r * 0.2);
      };
      if (R < 0.004) return;
      g.save();
      g.translate(x, y);
      if (turn || more) g.rotate((turn + more) * TAU);
      if (v < 0.99 && rest) {
        path(R);
        g.fillStyle = unlit(e, rest, 1 - v);
        g.fill();
      }
      if (v > 0.02) {
        const c = blend(e.one, e.two, b > a ? 1 : 0);
        if (v > 0.55) {
          path(R * 1.4);
          g.fillStyle = css(c, (v - 0.55) * 0.34 * shine(c));
          g.fill();
        }
        path(R);
        g.fillStyle = css(c, v);
        g.fill();
      }
      g.restore();
    });
  };
/** The places of an n by n board, and half a tile of it. */
export const square = (n: number): Spot[] =>
  Array.from({ length: n * n }, (_, i) => [((i % n) - (n - 1) / 2) * (2 / (n - 0.3)), (floor(i / n) - (n - 1) / 2) * (2 / (n - 0.3))]);
export const tileSize = (n: number) => (2 / (n - 0.3)) * 0.335;
/** Squares that glide over a board. */
export const glide =
  (
    spots: readonly Spot[],
    r: number,
    many: number,
    at: (i: number, k: number) => readonly [x: number, y: number, hue: number, alpha?: number],
    shutter = 0.05,
  ): Draw =>
  (g, k, e) => {
    for (const [x, y] of spots) {
      g.beginPath();
      if (e.round) dot(g, x, y, r * 1.1);
      else g.roundRect(x - r, y - r, r * 2, r * 2, r * 0.2);
      g.fillStyle = unlit(e, 0.13);
      g.fill();
    }
    for (let i = 0; i < many; i++)
      for (let m = 4; m >= 0; m--) {
        const [x, y, h, a = 1] = at(i, k - (m / 4) * shutter * wide(e.blur));
        if (m) {
          const now = at(i, k);
          if (hypot(now[0] - x, now[1] - y) < 0.02 || hypot(now[0] - x, now[1] - y) > 0.9) continue;
        }
        g.beginPath();
        if (e.round) dot(g, x, y, r * 1.1);
        else g.roundRect(x - r, y - r, r * 2, r * 2, r * 0.2);
        g.fillStyle = css(tint(e, h), a * (m ? 0.42 - m * 0.08 : 1));
        g.fill();
      }
  };

/** A small dot matrix: every lamp stands still and the light goes through it. `lit` gives the strength of both colours. */
export const matrix =
  (lit: (x: number, y: number, k: number) => readonly [number, number], { step = 0.405, size = 0.113, glow = 0.42 } = {}): Draw =>
  (g, k, e) => {
    for (const top of [false, true])
      for (let y = -2; y <= 2; y++)
        for (let x = -2; x <= 2; x++) {
          const [p, q] = lit(x, y, k),
            v = clamp(max(p, q)),
            c = blend(e.two, e.one, v ? smooth(-0.2, 0.2, p - q) : 0.5),
            X = x * step,
            Y = y * step;
          if (!top) {
            if (!glow || v < 0.06) continue;
            const light = g.createRadialGradient(X, Y, size * 0.8, X, Y, size * 2.6);
            light.addColorStop(0, css(c, v * glow * 0.8 * shine(c)));
            light.addColorStop(0.4, css(c, v * glow * 0.26 * shine(c)));
            light.addColorStop(1, css(c, 0));
            g.fillStyle = light;
            g.fillRect(X - size * 2.6, Y - size * 2.6, size * 5.2, size * 5.2);
            continue;
          }
          g.beginPath();
          if (e.round) dot(g, X, Y, size * 1.1);
          else g.roundRect(X - size, Y - size, size * 2, size * 2, size * 0.2);
          g.fillStyle = unlit(e, 0.14, 1 - v);
          g.fill();
          g.fillStyle = css(c, v);
          g.fill();
        }
  };
/** Where a lamp is on the square ring `h` from the middle, 0 to 1 clockwise from the top left corner, or -1. */
export const onRing = (x: number, y: number, h: number) => {
  if (abs(max(abs(x), abs(y)) - h) > 0.1) return -1;
  const s = 2 * h;
  return (
    (y < -h + 0.1 && x < h - 0.1 ? x + h : x > h - 0.1 && y < h - 0.1 ? s + y + h : y > h - 0.1 && x > -h + 0.1 ? 2 * s + h - x : 3 * s + h - y) /
    (4 * s)
  );
};
