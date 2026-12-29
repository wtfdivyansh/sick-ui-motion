export const { abs, atan2, ceil, cos, exp, floor, hypot, max, min, round, sin, sqrt, PI } = Math;
export const TAU = PI * 2;
export const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const part = (v: number) => v - floor(v);
export const mod = (v: number, n: number) => ((v % n) + n) % n;
export const smooth = (a: number, b: number, v: number) => {
  const q = clamp((v - a) / (b - a));
  return q * q * (3 - 2 * q);
};
/** Slow, very fast, slow. */
export const rush = (q: number) => ((q = clamp(q)), q < 0.5 ? 8 * q ** 4 : 1 - 8 * (1 - q) ** 4);
export const ease = (q: number) => smooth(0, 1, q);
/** There and back in one beat. */
export const there = (q: number) => (q <= 0 || q >= 1 ? 0 : q < 0.5 ? rush(q * 2) : rush(2 - q * 2));
export const go = (r: number, a: number): [number, number] => [r * sin(a * TAU), -r * cos(a * TAU)];
export const spin = ([x, y]: readonly number[], a: number): [number, number] => {
  const c = cos(a),
    s = sin(a);
  return [x * c - y * s, x * s + y * c];
};
export const round01 = (x: number, y: number) => part(atan2(x, -y) / TAU);
/** Always the same number between 0 and 1 for the same n. */
export const chance = (n: number) => part(sin(n * 127.1 + 311.7) * 43758.5453);
/** Keeps going at one speed, with some of `rush` in every beat. */
export const pulse = (k: number, much: number) => floor(k) + mix(part(k), rush(part(k)), much);
/** How long the shutter is open for some blur. Past the usual it opens faster, so that a lot looks like a lot. */
export const wide = (blur: number) => (blur > 1 ? 3 * blur - 2 : blur);
/** Up and down again, once a beat. */
export const wave = (q: number) => 0.5 + 0.5 * cos(q * TAU);
let glowing = 1;
/** How long light stays where it has been, next to how it was drawn. It is set to the blur before anything is drawn. */
export const linger = (blur: number) => (glowing = blur > 1 ? 2 * blur - 1 : 0.35 + 0.65 * blur);
/** How fast light cools: more than 1 with little blur, less with a lot. */
export const cools = () => 1 / glowing;
/** Light that has just gone by: bright at 0, gone after `long`. */
export const trail = (q: number, long: number) => {
  q = part(q);
  long = min(0.97, long * glowing);
  return max(q < long ? (1 - q / long) ** 1.6 : 0, smooth(0.93, 1, q));
};
export const smin = (a: number, b: number, k: number) => {
  const h = max(k - abs(a - b), 0) / k;
  return min(a, b) - h * h * k * 0.25;
};
/** Round a square with round corners, from the top left. */
export const block = (u: number, h: number, r: number): [number, number] => {
  const long = 2 * (h - r),
    bend = (r * TAU) / 4,
    all = long + bend,
    at = part(u) * 4,
    m = floor(at),
    d = (at - m) * all,
    a = (d - long) / r;
  return spin(d < long ? [-h + r + d, -h] : [h - r + r * sin(a), -h + r - r * cos(a)], (m * TAU) / 4);
};
/** The same as `rush`, a little gentler. */
export const rush3 = (q: number) => ((q = clamp(q)), q < 0.5 ? 4 * q ** 3 : 1 - 4 * (1 - q) ** 3);
/** The tangent of half an angle, from the cosine of the whole. */
export const tan01 = (c: number) => sqrt((1 - c) / (1 + c));
/** Whole steps, with a rest at the end of each. */
export const stepped = (k: number, rest: number) => floor(k) + rush(part(k) / (1 - rest));
