import { PI, TAU, atan2, ceil, cos, go, max, min, sin, sqrt, wide } from "./maths";
import { type Draw, type G, css, layer } from "./paint";

/** Adds the shape of moment `k` to the path, ready to be filled. */
export type Outline = (g: G, k: number) => void;
/** What stands still is in the first colour, what is fast smears out in the second. */
export const shape =
  (path: Outline, shutter = 0.1, rule: CanvasFillRule = "nonzero", moments = 8): Draw =>
  (g, k, e) => {
    const open = shutter * wide(e.blur),
      many = ceil(moments * max(1, wide(e.blur)));
    if (open)
      layer(g, (l) => {
        l.globalCompositeOperation = "lighter";
        l.fillStyle = css(e.two);
        l.globalAlpha = 1.3 / many;
        for (let m = 1; m <= many; m++) {
          l.beginPath();
          path(l, k - (open * m) / many);
          l.fill(rule);
        }
        // Overlaps add up past the colour, so it is laid on last.
        l.globalCompositeOperation = "source-in";
        l.globalAlpha = 1;
        l.fillRect(-2, -2, 4, 4);
      });
    g.fillStyle = css(e.one);
    g.beginPath();
    path(g, k);
    g.fill(rule);
  };
export const dot = (g: G, x: number, y: number, r: number) => {
  if (r > 0) {
    g.moveTo(x + r, y);
    g.arc(x, y, r, 0, TAU);
  }
};
export const poly = (g: G, points: readonly (readonly number[])[]) => {
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
};
/** Fills what `path` draws. */
export const filled = (g: G, colour: string | CanvasGradient, path: () => void, rule: CanvasFillRule = "nonzero") => {
  g.beginPath();
  path();
  g.fillStyle = colour;
  g.fill(rule);
};
/** Draws a line of this width along what `path` draws. */
export const lined = (g: G, colour: string | CanvasGradient, width: number, path: () => void, cap: CanvasLineCap = "round") => {
  g.beginPath();
  path();
  g.lineWidth = width;
  g.lineCap = cap;
  g.lineJoin = "round";
  g.strokeStyle = colour;
  g.stroke();
};
/** A closed shape with soft corners. */
export const softly = (g: G, p: readonly (readonly number[])[], r: number) => {
  const n = p.length,
    m = (a: readonly number[], b: readonly number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const [x, y] = m(p[n - 1], p[0]);
  g.moveTo(x, y);
  for (let i = 0; i < n; i++) {
    const next = m(p[i], p[(i + 1) % n]);
    g.arcTo(p[i][0], p[i][1], next[0], next[1], r);
    g.lineTo(next[0], next[1]);
  }
  g.closePath();
};
/** A bar with round ends. */
export const bar = (g: G, ax: number, ay: number, bx: number, by: number, r: number) => {
  const a = atan2(by - ay, bx - ax);
  g.moveTo(ax + r * cos(a + PI / 2), ay + r * sin(a + PI / 2));
  g.arc(ax, ay, r, a + PI / 2, a - PI / 2);
  g.arc(bx, by, r, a - PI / 2, a + PI / 2);
  g.closePath();
};
/** Any shape that reaches `r(a)` far at angle `a`. */
export const radial = (g: G, r: (a: number) => number, turn = 0, steps = 96) => {
  for (let i = 0; i < steps; i++) {
    const [x, y] = go(r(i / steps), i / steps + turn);
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.closePath();
};
export const box = (g: G, x: number, y: number, w: number, h: number, r: number) => g.roundRect(x - w, y - h, w * 2, h * 2, min(r, w, h));
export const turned = (g: G, a: number, x: number, y: number, draw: () => void) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  draw();
  g.restore();
};
/** Part of a ring with round ends. Its middle is at `mid` and it is `span` long, both in turns. */
export const arch = (g: G, r: number, mid: number, span: number, w: number) => {
  const a = (mid - span / 2 - 0.25) * TAU,
    b = (mid + span / 2 - 0.25) * TAU;
  g.moveTo((r + w) * cos(a), (r + w) * sin(a));
  g.arc(0, 0, r + w, a, b);
  g.arc(r * cos(b), r * sin(b), w, b, b + PI);
  g.arc(0, 0, r - w, b, a, true);
  g.arc(r * cos(a), r * sin(a), w, a + PI, a + TAU);
  g.closePath();
};
/** A disc with a bite of radius r taken out of it at x, y. */
export const bite = (g: G, R: number, x: number, y: number, r: number) => {
  const d = Math.hypot(x, y),
    a = atan2(y, x);
  if (d >= R + r) {
    dot(g, 0, 0, R);
    return;
  }
  if (d + r <= R) {
    dot(g, 0, 0, R);
    g.moveTo(x + r, y);
    g.arc(x, y, r, 0, TAU, true);
    return;
  }
  if (d + R <= r) return;
  const near = (R * R + d * d - r * r) / (2 * d),
    p = Math.acos(near / R),
    q = atan2(sqrt(R * R - near * near), near - d);
  g.moveTo(R * cos(a + p), R * sin(a + p));
  g.arc(0, 0, R, a + p, a - p + TAU);
  g.arc(x, y, r, a - q, a + q, true);
  g.closePath();
};
