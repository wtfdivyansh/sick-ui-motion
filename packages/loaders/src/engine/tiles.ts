import { TAU, abs, clamp, floor, go, hypot, max, min, mix, round01, smooth, tan01, wide } from "./maths";
import { type Draw, type G, blank, blend, css, shine, units, unlit } from "./paint";
import { dot } from "./shapes";

/** One tile of a mosaic, of any outline. */
export type Cell = {
  /** Its corners, counted from its middle. None makes it a dot. */
  corners: readonly (readonly [number, number])[];
  x: number;
  y: number;
  /** The largest circle that fits in it. */
  r: number;
  /** Where it is: the angle in turns, and how far from the middle. */
  a: number;
  d: number;
  /** Its place in the pattern: the ring or row, and the number in it. */
  ring: number;
  i: number;
  path?: Path2D;
};
export type Corner = readonly [number, number];
/** Moves every side of a shape inwards. */
const inset = (p: readonly Corner[], by: number): Corner[] => {
  const n = p.length,
    turn = p.reduce((sum, [x, y], i) => sum + x * p[(i + 1) % n][1] - y * p[(i + 1) % n][0], 0) > 0 ? 1 : -1,
    side = p.map(([x, y], i) => {
      const [X, Y] = p[(i + 1) % n],
        l = hypot(X - x, Y - y) || 1;
      return { x: x - (turn * by * (Y - y)) / l, y: y + (turn * by * (X - x)) / l, u: (X - x) / l, v: (Y - y) / l };
    });
  return side.map((b, i) => {
    const a = side[(i + n - 1) % n],
      cross = a.u * b.v - a.v * b.u;
    if (abs(cross) < 1e-3) return [b.x, b.y];
    const t = ((b.x - a.x) * b.v - (b.y - a.y) * b.u) / cross;
    return [a.x + a.u * t, a.y + a.v * t];
  });
};
/** A tile from its corners, `gap` smaller all the way round. */
export const cell = (p: readonly Corner[], ring = 0, i = 0, gap = 0.022): Cell => {
  const q = gap ? inset(p, gap) : p,
    n = q.length;
  let x = 0,
    y = 0,
    all = 0;
  q.forEach(([a, b], o) => {
    const [c, d] = q[(o + 1) % n],
      w = a * d - c * b;
    x += (a + c) * w;
    y += (b + d) * w;
    all += w * 3;
  });
  x /= all;
  y /= all;
  const r = min(
    ...q.map(([a, b], o) => {
      const [c, d] = q[(o + 1) % n];
      return abs((c - a) * (b - y) - (a - x) * (d - b)) / (hypot(c - a, d - b) || 1);
    }),
  );
  return { corners: q.map(([a, b]) => [a - x, b - y] as const), x, y, r, a: round01(x, y), d: hypot(x, y), ring, i };
};

const SOFT = 0.035;
const outlineOf = (c: Cell) => {
  if (c.path) return c.path;
  const path = (c.path = new Path2D()),
    p = c.corners,
    n = p.length;
  if (!n) {
    path.arc(0, 0, c.r, 0, TAU);
    return path;
  }
  const mid = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2],
    [x, y] = mid(n - 1);
  path.moveTo(x, y);
  for (let i = 0; i < n; i++) {
    const [ax, ay] = p[(i + n - 1) % n],
      [bx, by] = p[i],
      [cx, cy] = p[(i + 1) % n],
      A = hypot(ax - bx, ay - by) || 1,
      C = hypot(cx - bx, cy - by) || 1,
      open = clamp(((ax - bx) * (cx - bx) + (ay - by) * (cy - by)) / (A * C), -0.9999, 0.9999),
      [X, Y] = mid(i);
    path.arcTo(bx, by, X, Y, min(SOFT, c.r * 0.45, min(A, C) * 0.49 * tan01(open)));
    path.lineTo(X, Y);
  }
  path.closePath();
  return path;
};
/** Puts the outline of a tile where it belongs, `size` times as large, and paints it. */
const lay = (g: G, c: Cell, size: number, turn: number, round: boolean, fill: string) => {
  g.save();
  g.translate(c.x, c.y);
  if (turn) g.rotate(turn * TAU);
  g.scale(size, size);
  g.fillStyle = fill;
  if (round && c.corners.length) {
    g.beginPath();
    dot(g, 0, 0, c.r);
    g.fill();
  } else g.fill(outlineOf(c));
  g.restore();
};
/** A mosaic that stands still with light in it: strength of the first and second colour, then size and turn. */
export const mosaic =
  (cells: readonly Cell[], lit: (c: Cell, k: number) => readonly [a: number, b: number, size?: number, turn?: number], tone = 0.13): Draw =>
  (g, k, e) => {
    for (const c of cells) {
      const [a, b, size = 1, turn = 0] = lit(c, k),
        v = clamp(max(a, b));
      if (size < 0.02) continue;
      if (v < 0.99 && !e.onlyLit) lay(g, c, size, turn, e.round, unlit(e, tone, 1 - v));
      if (v < 0.02) continue;
      const colour = blend(e.one, e.two, b > a ? 1 : 0),
        glow = (v - 0.55) * 0.34 * shine(colour);
      if (glow > 0.01) lay(g, c, size * 1.22, turn, e.round, css(colour, glow));
      lay(g, c, size, turn, e.round, css(colour, v));
    }
  };

const HAZE = 20;
let haze: G | undefined;
/** Lamps of any outline: strong ones in the first colour, those that cool in the second. `at` can also give each colour its own strength. Only what is lit shows. */
export const lattice =
  (cells: readonly Cell[], at: (k: number) => (c: Cell) => number | readonly [number, number], glow = 0.03): Draw =>
  (g, k, e) => {
    const looks = [0, 1, 2].slice(0, e.blur ? 3 : 1).map((m) => at(k - m * glow * wide(e.blur))),
      on = cells.map((c) => {
        let a = 0,
          b = 0,
          two = false;
        looks.forEach((look, m) => {
          const v = look(c),
            old = [1, 0.6, 0.3][m];
          if (typeof v === "number") a = max(a, v * old);
          else {
            two = true;
            a = max(a, v[0] * old);
            b = max(b, v[1] * old);
          }
        });
        const v = clamp(max(a, b));
        return [v, two ? smooth(-0.25, 0.25, b - a) : smooth(0.95, 0.35, v)] as const;
      });
    const paint = (l: G, size: number) =>
      cells.forEach((c, i) => {
        const [v, h] = on[i];
        if (v > 0.03) lay(l, c, size, 0, e.round, css(blend(e.one, e.two, h), v));
      });
    // The light around the lamps is the same picture, very small and blown up again.
    const s = (haze ??= blank(HAZE));
    s.setTransform(1, 0, 0, 1, 0, 0);
    s.clearRect(0, 0, HAZE, HAZE);
    units(s, HAZE);
    paint(s, 1.3);
    g.save();
    g.globalAlpha *= 0.3 * max(shine(e.one), shine(e.two));
    g.imageSmoothingEnabled = true;
    g.drawImage(s.canvas, -1, -1, 2, 2);
    g.restore();
    paint(g, 1);
  };

/** Only what lies inside a circle. */
const within = (p: readonly Corner[], R: number): Corner[] => {
  let out = [...p];
  for (let i = 0; i < 56 && out.length; i++) {
    const [u, v] = go(1, i / 56),
      keep = out,
      off = ([x, y]: Corner) => x * u + y * v - R;
    out = [];
    keep.forEach((a, o) => {
      const b = keep[(o + 1) % keep.length],
        A = off(a),
        B = off(b);
      if (A <= 0) out.push(a);
      if (A <= 0 !== B <= 0) out.push([mix(a[0], b[0], A / (A - B)), mix(a[1], b[1], A / (A - B))]);
    });
  }
  return out.filter((a, i) => hypot(a[0] - out[(i + 1) % out.length][0], a[1] - out[(i + 1) % out.length][1]) > 1e-3);
};
/** A board of squares cut to a circle. */
export const porthole = (n: number, R = 0.95, gap = 0.024): Cell[] =>
  Array.from({ length: n * n }, (_, i) => {
    const s = (2 * R) / n,
      x = (i % n) * s - R,
      y = floor(i / n) * s - R;
    return { p: within([[x + gap, y + gap], [x + s - gap, y + gap], [x + s - gap, y + s - gap], [x + gap, y + s - gap]], R), i };
  })
    .filter(({ p }) => p.length > 2)
    .map(({ p, i }) => cell(p, floor(i / n), i % n, 0))
    .filter((c) => c.r > 0.012);
/** Leaves laid along every line of a net of triangles. */
export const lace = (n: number, R = 0.94, fat = 0.2): Cell[] => {
  const s = R / n,
    out: Cell[] = [],
    far = (p: number, q: number) => max(abs(p), abs(q), abs(p + q));
  for (let q = -n; q <= n; q++)
    for (let p = -n; p <= n; p++)
      [[1, 0], [0, 1], [-1, 1]].forEach(([u, v], way) => {
        if (far(p, q) > n || far(p + u, q + v) > n) return;
        const ax = s * (p + q / 2),
          ay = s * q * 0.866,
          bx = s * (u + v / 2),
          by = s * v * 0.866,
          leaf = [0.09, 0.24, 0.5, 0.76, 0.91],
          high = [0, 0.62, 1, 0.62, 0];
        const side = (o: number, w: number): Corner => [ax + bx * leaf[o] - by * w * high[o] * fat, ay + by * leaf[o] + bx * w * high[o] * fat];
        out.push(cell([side(0, 1), side(1, 1), side(2, 1), side(3, 1), side(4, 1), side(3, -1), side(2, -1), side(1, -1)], way, out.length, 0));
      });
  return out;
};
