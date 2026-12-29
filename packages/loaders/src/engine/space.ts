import { atan2, cos, go, hypot, mix, sin, smooth } from "./maths";
import { type Env, type G, css } from "./paint";
import { dot } from "./shapes";

type Solid = readonly [x: number, y: number, z: number];
/** Tips a point of a flat ring over an axis that lies in it. */
export const tip = ([x, y]: readonly number[], axis: number, by: number): Solid => {
  const c = cos(axis),
    s = sin(axis),
    along = x * c + y * s,
    off = y * c - x * s;
  return [c * along - s * off * cos(by), s * along + c * off * cos(by), off * sin(by)];
};
/** A bead in space: larger in front, small and dim behind. */
export const bead = (g: G, e: Env, [x, y, z]: Solid, r: number, light = 1) => {
  const big = 1 / (1 - z * 0.42);
  g.beginPath();
  dot(g, x * big, y * big, r * big);
  g.fillStyle = css(e.one, mix(1, 0.4, smooth(0.05, -0.7, z)) * light);
  g.fill();
};
/** A whole ring in space as one band, wider in front than behind. */
export const hoop = (g: G, e: Env, r: number, axis: number, by: number, w: number) => {
  const N = 32,
    p = Array.from({ length: N }, (_, i) => {
      const [x, y, z] = tip(go(r, i / N), axis, by),
        d = 1 - z * 0.3;
      return [x / d, y / d, w * (1 + z * 0.35)];
    });
  g.beginPath();
  for (let i = 0; i < N; i++) {
    const [ax, ay, aw] = p[i],
      [bx, by2, bw] = p[(i + 1) % N],
      a = atan2(by2 - ay, bx - ax),
      c = cos(a),
      s = sin(a);
    g.moveTo(ax + s * aw, ay - c * aw);
    g.lineTo(bx + s * bw, by2 - c * bw);
    g.lineTo(bx - s * bw, by2 + c * bw);
    g.lineTo(ax - s * aw, ay + c * aw);
    g.closePath();
    dot(g, ax, ay, aw);
  }
  // Depth runs straight across the picture, so one gradient does for all of it.
  const nx = -sin(axis) * cos(by),
    ny = cos(axis) * cos(by),
    z = r * sin(by),
    far = hypot(nx, ny) * r;
  if (Math.abs(z) < 0.02 || far < w) g.fillStyle = css(e.one);
  else {
    const light = g.createLinearGradient(-nx * r, -ny * r, nx * r, ny * r);
    for (let i = 0; i <= 8; i++) light.addColorStop(i / 8, css(e.one, mix(1, 0.38, smooth(0.1, -0.7, mix(-z, z, i / 8)))));
    g.fillStyle = light;
  }
  g.fill("nonzero");
};
/** A point of the ring at `a`, tipped. */
export const onHoop = (r: number, a: number, axis: number, by: number) => tip(go(r, a), axis, by);
