import { type Comet } from "./comet";
import { TAU, abs, ceil, clamp, exp, hypot, max, min, mix, smooth, sqrt, wide } from "./maths";
import { type Draw, type G, keepSurface, blank, blend, css, shine } from "./paint";

/** Distances and colours are worked out on a coarse grid. Pixels are then filled in between, and only those near an edge cost anything. */
const FIELD = 26,
  W = FIELD + 1,
  F = new Float32Array(W * W),
  TINT = [0, 1, 2, 3].map(() => new Float32Array(W * W));
const plates = new Map<number, { g: G; data: ImageData; sum: Float32Array }>();
const plate = (side: number) => {
  let it = plates.get(side);
  if (!it) {
    const g = blank(side);
    keepSurface(plates, side, (it = { g, data: g.createImageData(side, side), sum: new Float32Array(side * side) }), side);
  }
  return it;
};
/** Adds what lies inside to `sum`. */
function press(sum: Float32Array, side: number, weight: number, solid = false) {
  const px = FIELD / side,
    sharp = side / 2;
  for (let j = 0; j < FIELD; j++) {
    const y0 = ceil(j / px - 0.5),
      y1 = ceil((j + 1) / px - 0.5);
    for (let i = 0; i < FIELD; i++) {
      const o = j * W + i,
        a = F[o],
        b = F[o + 1],
        c = F[o + W],
        d = F[o + W + 1];
      if (a > 0.02 && b > 0.02 && c > 0.02 && d > 0.02) continue;
      const x0 = ceil(i / px - 0.5),
        x1 = ceil((i + 1) / px - 0.5),
        full = a < -0.03 && b < -0.03 && c < -0.03 && d < -0.03;
      for (let y = y0; y < y1; y++) {
        const v = (y + 0.5) * px - j,
          l = a + (c - a) * v,
          r = b + (d - b) * v;
        for (let x = x0, at = y * side + x0; x < x1; x++, at++) {
          let on = 1;
          if (!full) {
            on = 0.5 - (l + (r - l) * ((x + 0.5) * px - i)) * sharp;
            if (on <= 0) continue;
            if (on > 1) on = 1;
          }
          if (solid) {
            if (on > sum[at]) sum[at] = on;
          } else sum[at] += on * weight;
        }
      }
    }
  }
}
/** Gives every pixel its colour and lays the picture down. */
function finish(g: G, sum: Float32Array, side: number, shaded: boolean) {
  const { g: s, data } = plate(side),
    v = data.data,
    px = FIELD / side,
    [R, Gr, B, A] = TINT;
  for (let y = 0, at = 0; y < side; y++) {
    const fy = (y + 0.5) * px,
      j = fy | 0,
      q = fy - j;
    for (let x = 0; x < side; x++, at++) {
      const on = sum[at],
        o = at * 4;
      if (on <= 0.004) {
        v[o + 3] = 0;
        continue;
      }
      const fx = (x + 0.5) * px,
        i = fx | 0,
        t = fx - i,
        c = j * W + i,
        k0 = (1 - t) * (1 - q),
        k1 = t * (1 - q),
        k2 = (1 - t) * q,
        k3 = t * q;
      v[o] = R[c] * k0 + R[c + 1] * k1 + R[c + W] * k2 + R[c + W + 1] * k3;
      v[o + 1] = Gr[c] * k0 + Gr[c + 1] * k1 + Gr[c + W] * k2 + Gr[c + W + 1] * k3;
      v[o + 2] = B[c] * k0 + B[c + 1] * k1 + B[c + W] * k2 + B[c + W + 1] * k3;
      v[o + 3] = 255 * min(1, on) * (shaded ? A[c] * k0 + A[c + 1] * k1 + A[c + W] * k2 + A[c + W + 1] * k3 : 1);
    }
  }
  s.putImageData(data, 0, 0);
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(s.canvas, 0, 0);
  g.restore();
}

export type Drops = {
  many: number;
  /** Place and radius. */ drop: (n: number, k: number) => readonly [number, number, number];
  /** How far drops reach for each other. */ pull?: number | ((k: number) => number);
  shutter?: number;
  hue?: (n: number, k: number) => number;
  /** Changes the distance once all drops are in. */ also?: (x: number, y: number, d: number, k: number) => number;
};
/** Drops that run into each other, and their colours with them. */
export const liquid =
  ({ many, drop, pull: reach = 0.22, shutter = 0.07, hue = (n) => n % 2, also }: Drops): Draw =>
  (g, k, e) => {
    const lay = (at: number) => {
      const pull = typeof reach === "number" ? reach : reach(at);
      const all = Array.from({ length: many }, (_, n) => drop(n, at)).filter((d) => d[2] > 0);
      for (let j = 0, o = 0; j < W; j++)
        for (let i = 0; i < W; i++, o++) {
          const x = (i / FIELD) * 2 - 1,
            y = (j / FIELD) * 2 - 1;
          let d = 9;
          for (let n = 0; n < all.length; n++) {
            const c = all[n],
              u = x - c[0],
              v = y - c[1],
              by = sqrt(u * u + v * v) - c[2];
            if (by < d + pull) {
              const h = pull - abs(d - by);
              d = (by < d ? by : d) - (h > 0 ? (h * h * 0.25) / pull : 0);
            }
          }
          F[o] = also ? also(x, y, d, at) : d;
        }
    };
    let moved = 0;
    const open = shutter * wide(e.blur),
      side = g.canvas.width,
      { sum } = plate(side);
    if (open)
      for (let n = 0; n < many; n++) {
        const a = drop(n, k),
          b = drop(n, k - open);
        moved = max(moved, hypot(a[0] - b[0], a[1] - b[1]) + abs(a[2] - b[2]));
      }
    const moments = moved < 0.05 ? 0 : min(9, 2 + ceil(moved * 12));
    sum.fill(0);
    for (let m = moments; m > 0; m--) {
      lay(k - (open * m) / moments);
      press(sum, side, 1.25 / (moments + 1));
    }
    lay(k);
    press(sum, side, 1, true);
    const now = Array.from({ length: many }, (_, n) => [...drop(n, k), hue(n, k)]);
    for (let j = 0, o = 0; j < W; j++)
      for (let i = 0; i < W; i++, o++) {
        const x = (i / FIELD) * 2 - 1,
          y = (j / FIELD) * 2 - 1;
        let h = 0,
          all = 1e-9;
        for (const [a, b, r, c] of now) {
          if (r <= 0) continue;
          const u = x - a,
            v = y - b,
            w = exp(-(sqrt(u * u + v * v) - r) * 11);
          h += w * c;
          all += w;
        }
        h /= all;
        for (let c = 0; c < 3; c++) TINT[c][o] = e.one[c] + (e.two[c] - e.one[c]) * h;
      }
    finish(g, sum, side, false);
  };

/** Comets that run into each other: the same light, inside one shared outline. */
export const stream =
  ({ many = 2, span, path, width = 0.16, taper = 0.28, hue = (n) => n % 2, pull = 0.22 }: Comet & { pull?: number }): Draw =>
  (g, k, e) => {
    const reach = span * (0.12 + 0.88 * e.blur),
      LINKS = 9,
      side = g.canvas.width,
      { sum } = plate(side);
    type Tail = { x: number[]; y: number[]; far: number[]; long: number; big: number; h: number; box: number[] };
    const tails: Tail[] = [];
    for (let n = 0; n < many; n++) {
      const head = path(n, k),
        big = head[2] ?? 1;
      if (big < 0.03) continue;
      const x = [head[0]],
        y = [head[1]],
        far = [0];
      for (let i = 1; i <= LINKS; i++) {
        const [a, b] = path(n, k - (reach * i) / LINKS),
          by = hypot(a - x[x.length - 1], b - y[y.length - 1]);
        if (by > 0.6) break;
        if (by < 1e-3) continue;
        x.push(a);
        y.push(b);
        far.push(far[far.length - 1] + by);
      }
      const m = width * big + pull;
      tails.push({
        x,
        y,
        far,
        long: max(far[far.length - 1], width * 5),
        big,
        h: hue(n),
        box: [min(...x) - m, max(...x) + m, min(...y) - m, max(...y) + m],
      });
    }
    for (let j = 0, o = 0; j < W; j++)
      for (let i = 0; i < W; i++, o++) {
        const px = (i / FIELD) * 2 - 1,
          py = (j / FIELD) * 2 - 1;
        let d = 9,
          level = 0,
          h = 0,
          all = 1e-9;
        for (const t of tails) {
          if (px < t.box[0] || px > t.box[1] || py < t.box[2] || py > t.box[3]) continue;
          let best = 9,
            at = 0;
          const last = t.x.length - 1;
          for (let q = 0; q < max(1, last); q++) {
            const ax = t.x[q],
              ay = t.y[q],
              vx = last ? t.x[q + 1] - ax : 0,
              vy = last ? t.y[q + 1] - ay : 0,
              vv = vx * vx + vy * vy;
            const f = vv < 1e-8 ? 0 : clamp(((px - ax) * vx + (py - ay) * vy) / vv),
              along = t.far[q] + sqrt(vv) * f,
              wide = width * t.big * mix(1, taper, along / t.long),
              u = px - ax - vx * f,
              v = py - ay - vy * f,
              by = sqrt(u * u + v * v) - wide;
            if (by < best) {
              best = by;
              at = along;
            }
          }
          const left = 1 - clamp(at / t.long),
            wide = width * t.big * mix(1, taper, 1 - left),
            x = clamp(1 + best / wide);
          const a = max(0.82 * left ** 1.35, smooth(0.42, 0.86, x) * left ** 1.05),
            w = exp(-(best + wide) * 13 + left * 5);
          const c = pull - abs(d - best);
          d = min(d, best) - (c > 0 ? (c * c * 0.25) / pull : 0);
          level += a * w;
          h += t.h * w;
          all += w;
        }
        F[o] = d;
        level /= all;
        h /= all;
        for (let c = 0; c < 3; c++) TINT[c][o] = e.one[c] + (e.two[c] - e.one[c]) * h;
        TINT[3][o] = level;
      }
    for (const t of tails) {
        const r = width * t.big * 2.2,
          glow = g.createRadialGradient(t.x[0], t.y[0], 0, t.x[0], t.y[0], r),
          c = blend(e.one, e.two, t.h);
        glow.addColorStop(0.25, css(c, 0.2 * shine(c)));
        glow.addColorStop(1, css(c, 0));
        g.fillStyle = glow;
        g.beginPath();
        g.arc(t.x[0], t.y[0], r, 0, TAU);
        g.fill();
      }
    sum.fill(0);
    press(sum, side, 1, true);
    finish(g, sum, side, true);
  };
