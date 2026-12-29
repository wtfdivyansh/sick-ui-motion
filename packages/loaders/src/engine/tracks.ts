import { TAU, clamp, cos, floor, go, hypot, mix, part, rush } from "./maths";

export type P = readonly [number, number];
export type Track = (u: number) => [number, number];
const l = (a: P, b: P, t: number): [number, number] => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
/** Walks a list of places at one speed. A closed one never ends; an open one stops at its ends. */
const even = (p: P[], closed: boolean): Track => {
  const far = [0],
    all = closed ? [...p, p[0]] : p;
  for (let i = 1; i < all.length; i++) far.push(far[i - 1] + hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  const long = far[far.length - 1];
  return (u) => {
    const d = (closed ? part(u) : clamp(u)) * long;
    let a = 0,
      b = far.length - 1;
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (far[m] <= d) a = m;
      else b = m;
    }
    return l(all[a], all[b], far[b] > far[a] ? (d - far[a]) / (far[b] - far[a]) : 0);
  };
};
/** Straight lines from corner to corner, each corner rounded by `soft`. */
export const track = (p: readonly P[], soft = 0.16, closed = true): Track => {
  const out: P[] = [],
    n = p.length;
  for (let i = 0; i < n; i++) {
    if (!closed && (i === 0 || i === n - 1)) {
      out.push(p[i]);
      continue;
    }
    const a = p[(i + n - 1) % n],
      b = p[i],
      c = p[(i + 1) % n],
      A = hypot(a[0] - b[0], a[1] - b[1]),
      C = hypot(c[0] - b[0], c[1] - b[1]),
      s = Math.min(soft, A / 2, C / 2),
      f = l(b, a, s / A),
      t = l(b, c, s / C);
    for (let q = 0; q <= 6; q++) out.push(l(l(f, b, q / 6), l(b, t, q / 6), q / 6));
  }
  return even(out, closed);
};
export const curve = (f: (q: number) => P, closed = true, n = 140): Track =>
  even(
    Array.from({ length: closed ? n : n + 1 }, (_, i) => f(i / n)),
    closed,
  );
export const ngon = (n: number, r = 0.84, a = 0): P[] => Array.from({ length: n }, (_, i) => go(r, i / n + a));
export const SQ: P[] = [
  [-0.74, -0.74],
  [0.74, -0.74],
  [0.74, 0.74],
  [-0.74, 0.74],
];
const w = 0.27,
  L = 0.8;
export const PLUS: P[] = [
  [-w, -L],
  [w, -L],
  [w, -w],
  [L, -w],
  [L, w],
  [w, w],
  [w, L],
  [-w, L],
  [-w, w],
  [-L, w],
  [-L, -w],
  [-w, -w],
];
export const STAR: P[] = Array.from({ length: 10 }, (_, i) => go(i % 2 ? 0.42 : 0.9, i / 10));
export const ARROW: P[] = [
  [-0.78, -0.24],
  [0.08, -0.24],
  [0.08, -0.62],
  [0.8, 0],
  [0.08, 0.62],
  [0.08, 0.24],
  [-0.78, 0.24],
];
export const cloverPath = curve((q) => go(0.5 + 0.34 * cos(q * 4 * TAU), q + 0.125));
/** Hurries through each of n parts and slows at every corner. */
export const stops = (u: number, n: number, rest = 0.12) => (floor(u * n) + rush(part(u * n) / (1 - rest))) / n;
