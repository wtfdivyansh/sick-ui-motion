import { cos, floor, TAU } from "./maths";

/** A curve as CSS writes it: cubic-bezier(x1, y1, x2, y2). */
export type Curve = readonly [x1: number, y1: number, x2: number, y2: number];
const bezier = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
/** How far a curve has come after `q` of its time. */
const curveAt = ([x1, y1, x2, y2]: Curve, q: number) => {
  let lo = 0,
    hi = 1;
  for (let i = 0; i < 18; i++) {
    const t = (lo + hi) / 2;
    if (bezier(x1, x2, t) < q) lo = t;
    else hi = t;
  }
  return bezier(y1, y2, (lo + hi) / 2);
};
/** The same moment of a beat, eased. With `bounce`, 0 to 1, it shoots past its end and swings back. */
export const timed = (k: number, curve?: Curve, bounce = 0) => {
  const q = k - floor(k),
    p = curve ? curveAt(curve, q) : q;
  return floor(k) + (bounce && p > 0 && p < 1 ? 1 - (1 - p) ** (1 + bounce) * cos(TAU * 1.25 * bounce * p) : p);
};
