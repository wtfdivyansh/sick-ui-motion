import { type Point } from "./comet";
import { PI, TAU, abs, ceil, clamp, cos, exp, floor, hypot, max, min, mix, sin, smooth, sqrt } from "./maths";
import { type Draw, type Env, type G, keepSurface, css, tint, shine } from "./paint";

/** A drop, or with a second end a drop pulled long. h is its colour in the palette, v how strong its light is. */
export type Bit = {
  x: number;
  y: number;
  r: number;
  X?: number;
  Y?: number;
  R?: number;
  h?: number;
  H?: number;
  v?: number;
  V?: number;
  /** Pieces of one body share a number: they meet without swelling. */ of?: number;
  /** Shines a little, if its colour is a bright one. */ glow?: boolean;
};
export type Fluid = {
  bits: (k: number, e: Env) => Bit[];
  /** How far drops reach for each other. */
  pull?: number | ((k: number) => number);
  /** Air: what is taken out of the liquid. */
  air?: (k: number) => readonly (readonly [x: number, y: number, r: number])[];
  /** Any other form, as a distance, joined on. */
  form?: (k: number, e: Env) => (x: number, y: number) => number;
  /** Keeps everything inside a distance. */
  inside?: (x: number, y: number) => number;
  /** Colour by place, in place of the colours of the drops. */
  dye?: (k: number) => (x: number, y: number) => number;
  /** How much light is left in the middle; the rim keeps it all. */
  core?: number;
};
const N = 24,
  W = N + 1,
  D = new Float32Array(W * W),
  C = [0, 1, 2, 3].map(() => new Float32Array(W * W));
const plates = new Map<number, { s: G; data: ImageData }>();
const plate = (side: number) => {
  let it = plates.get(side);
  if (!it) {
    const c = document.createElement("canvas");
    c.width = c.height = side;
    const s = c.getContext("2d", { willReadFrequently: true })!;
    keepSurface(plates, side, (it = { s, data: s.createImageData(side, side) }), side);
  }
  return it;
};
/** Liquid with a sharp edge and a bright rim. The distance is worked out on a coarse grid, and exactly for each pixel near an edge. */
export const fluid =
  ({ bits, pull = 0.2, air, form, inside, dye, core = 0.86 }: Fluid): Draw =>
  (g, k, e) => {
    const all = bits(k, e)
        .filter((b) => b.r > 0.012)
        .sort((a, b) => (a.of ?? 0) - (b.of ?? 0)),
      holes = air?.(k) ?? [],
      extra = form?.(k, e),
      colour = dye?.(k),
      P = typeof pull === "number" ? pull : pull(k),
      side = g.canvas.width;
    const n = all.length,
      ax = new Float64Array(n),
      ay = new Float64Array(n),
      ar = new Float64Array(n),
      vx = new Float64Array(n),
      vy = new Float64Array(n),
      vr = new Float64Array(n),
      vv = new Float64Array(n),
      body = all.map((b) => b.of ?? 0);
    const one = all.map((b) => tint(e, b.h ?? 0)),
      two = all.map((b, i) => (b.H === undefined ? one[i] : tint(e, b.H)));
    all.forEach((b, i) => {
      ax[i] = b.x;
      ay[i] = b.y;
      ar[i] = b.r;
      vx[i] = (b.X ?? b.x) - b.x;
      vy[i] = (b.Y ?? b.y) - b.y;
      vr[i] = (b.R ?? b.r) - b.r;
      const l = vx[i] ** 2 + vy[i] ** 2;
      vv[i] = l < 1e-7 ? 0 : 1 / l;
    });
    const to = (i: number, x: number, y: number) => {
      const u = x - ax[i],
        v = y - ay[i];
      if (!vv[i]) return sqrt(u * u + v * v) - ar[i];
      let f = (u * vx[i] + v * vy[i]) * vv[i];
      f = f < 0 ? 0 : f > 1 ? 1 : f;
      const p = u - vx[i] * f,
        q = v - vy[i] * f;
      return sqrt(p * p + q * q) - ar[i] - vr[i] * f;
    };
    const join = (d: number, by: number) => {
      const h = P - abs(d - by);
      return (by < d ? by : d) - (h > 0 ? (h * h * 0.25) / P : 0);
    };
    const list = new Int32Array(n);
    let m = n;
    for (let i = 0; i < n; i++) list[i] = i;
    const dist = (x: number, y: number) => {
      let d = 9;
      for (let i = 0; i < m;) {
        const q = list[i++],
          id = body[q];
        let by = to(q, x, y);
        if (id)
          while (i < m && body[list[i]] === id) {
            const p = to(list[i++], x, y);
            if (p < by) by = p;
          }
        d = join(d, by);
      }
      if (extra) d = join(d, extra(x, y));
      for (const [a, b, r] of holes) {
        const by = r - hypot(x - a, y - b),
          h = max(0, 0.08 - abs(d - by));
        d = max(d, by) + (h * h * 0.25) / 0.08;
      }
      return inside ? max(d, inside(x, y)) : d;
    };
    for (let j = 0, o = 0; j < W; j++)
      for (let i = 0; i < W; i++, o++) {
        const x = (i / N) * 2 - 1,
          y = (j / N) * 2 - 1,
          d = (D[o] = dist(x, y));
        if (d > 0.2) {
          C[3][o] = 0;
          continue;
        }
        if (colour) {
          const c = tint(e, colour(x, y));
          C[0][o] = c[0];
          C[1][o] = c[1];
          C[2][o] = c[2];
          C[3][o] = 1;
          continue;
        }
        if (!n) {
          [C[0][o], C[1][o], C[2][o]] = tint(e, 0);
          C[3][o] = 1;
          continue;
        }
        let R = 0,
          Gr = 0,
          B = 0,
          V = 0,
          sum = 1e-9;
        for (let q = 0; q < n; q++) {
          const by = to(q, x, y);
          if (by > d + 0.42) continue;
          const w = exp(-by * 15),
            f = vv[q] ? clamp(((x - ax[q]) * vx[q] + (y - ay[q]) * vy[q]) * vv[q]) : 0,
            a = one[q],
            b = two[q],
            v0 = all[q].v ?? 1;
          R += w * (a[0] + (b[0] - a[0]) * f);
          Gr += w * (a[1] + (b[1] - a[1]) * f);
          B += w * (a[2] + (b[2] - a[2]) * f);
          V += w * (v0 + ((all[q].V ?? v0) - v0) * f);
          sum += w;
        }
        C[0][o] = R / sum;
        C[1][o] = Gr / sum;
        C[2][o] = B / sum;
        C[3][o] = V / sum;
      }
    for (const b of all)
        if (b.glow) {
          const r = b.r * 2.3,
            l = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, r),
            c = tint(e, b.h ?? 0);
          l.addColorStop(0.25, css(c, 0.22 * shine(c)));
          l.addColorStop(1, css(c, 0));
          g.fillStyle = l;
          g.beginPath();
          g.arc(b.x, b.y, r, 0, TAU);
          g.fill();
        }
    const { s, data } = plate(side),
      out = data.data,
      px = N / side,
      half = side / 2,
      reach = 1.5 / N;
    out.fill(0);
    for (let j = 0; j < N; j++) {
      const y0 = ceil(j / px - 0.5),
        y1 = ceil((j + 1) / px - 0.5);
      for (let i = 0; i < N; i++) {
        const o = j * W + i,
          p = D[o],
          q = D[o + 1],
          r = D[o + W],
          t = D[o + W + 1],
          low = min(p, q, r, t);
        if (low > reach) continue;
        const exact = max(p, q, r, t) > -0.13,
          cx = ((i + 0.5) / N) * 2 - 1,
          cy = ((j + 0.5) / N) * 2 - 1;
        if (exact) {
          const near = low + 0.06 + P + 0.12;
          m = 0;
          for (let b = 0; b < n; b++) if (to(b, cx, cy) < near) list[m++] = b;
        }
        const x0 = ceil(i / px - 0.5),
          x1 = ceil((i + 1) / px - 0.5);
        for (let y = y0; y < y1; y++) {
          const fy = (y + 0.5) * px - j;
          for (let x = x0, at = (y * side + x0) * 4; x < x1; x++, at += 4) {
            let on = 1,
              rim = 0;
            if (exact) {
              const d = dist((x + 0.5) / half - 1, (y + 0.5) / half - 1);
              on = 0.5 - d * half;
              if (on <= 0) continue;
              if (on > 1) on = 1;
              rim = smooth(-0.075, -0.02, d);
            }
            const fx = (x + 0.5) * px - i,
              a = (1 - fx) * (1 - fy),
              b = fx * (1 - fy),
              c = (1 - fx) * fy,
              f = fx * fy;
            // Corners far outside carry no colour, so they are left out.
            const [R, Gr, B, V] = C,
              wa = V[o] ? a : 0,
              wb = V[o + 1] ? b : 0,
              wc = V[o + W] ? c : 0,
              wf = V[o + W + 1] ? f : 0,
              all4 = 1 / (wa + wb + wc + wf || 1);
            const v = clamp((V[o] * wa + V[o + 1] * wb + V[o + W] * wc + V[o + W + 1] * wf) * all4);
            out[at] = (R[o] * wa + R[o + 1] * wb + R[o + W] * wc + R[o + W + 1] * wf) * all4;
            out[at + 1] = (Gr[o] * wa + Gr[o + 1] * wb + Gr[o + W] * wc + Gr[o + W + 1] * wf) * all4;
            out[at + 2] = (B[o] * wa + B[o + 1] * wb + B[o + W] * wc + B[o + W + 1] * wf) * all4;
            out[at + 3] = 255 * on * mix(core * v * sqrt(v), v, rim);
          }
        }
      }
    }
    s.putImageData(data, 0, 0);
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingEnabled = false;
    g.drawImage(s.canvas, 0, 0);
    g.restore();
  };

/** How wide a drop of radius r still is once it is pulled `long`: it never gains or loses any. */
const thin = (r: number, long: number) => (sqrt(long * long + PI * PI * r * r) - long) / PI;
/** A drop on its way: it stretches along its path with its speed. */
export const fly = (at: (k: number) => readonly number[], k: number, r: number, e: Env, h = 0, more: Partial<Bit> = {}, by = 0.05): Bit => {
  const [x, y] = at(k),
    [a, b] = at(k - by * (0.25 + 0.75 * e.blur)),
    long = min(r * 2.4, hypot(x - a, y - b)),
    far = hypot(x - a, y - b) || 1,
    w = thin(r, long),
    q = long / far;
  return { x, y, r: w * 1.04, X: x + (a - x) * q, Y: y + (b - y) * q, R: w * (1 - 0.34 * min(1, long / r / 2)), h, ...more };
};
/** A drop that wobbles: above 0 it is long along `a`, below 0 across it. */
export const jelly = (x: number, y: number, r: number, s: number, a: number, h = 0, more: Partial<Bit> = {}): Bit => {
  const long = abs(s) * r * 2,
    w = thin(r, long),
    t = a + (s < 0 ? PI / 2 : 0),
    u = (cos(t) * long) / 2,
    v = (sin(t) * long) / 2;
  return { x: x - u, y: y - v, X: x + u, Y: y + v, r: w, h, ...more };
};

export type Tail = {
  many?: number;
  span: number;
  path: (n: number, u: number) => Point;
  width?: number;
  /** Width left at the end. */ taper?: number;
  /** Colour by number, place along the tail and time. */ shade?: (n: number, s: number, k: number) => number;
  /** Beads it leaves behind, how many a beat. */ beads?: number;
  last?: number;
};
/** A comet made of liquid: a heavy head, a tail that thins out and lets go of drops. */
export const tail =
  ({ many = 1, span, path, width = 0.15, taper = 0.3, shade = (n) => n, beads = 0, last = 0.3 }: Tail) =>
  (k: number, e: Env): Bit[] => {
    const out: Bit[] = [],
      reach = span * (0.15 + 0.85 * e.blur);
    for (let n = 0; n < many; n++) {
      let rough = 0;
      for (let i = 0, was = path(n, k); i < 6; i++) {
        const now = path(n, k - (reach * (i + 1)) / 6);
        rough += min(0.7, hypot(now[0] - was[0], now[1] - was[1]));
        was = now;
      }
      const LINKS = clamp(ceil(rough / 0.17), 5, 18),
        p = Array.from({ length: LINKS + 1 }, (_, i) => path(n, k - (reach * i) / LINKS)),
        big = p[0][2] ?? 1,
        far = [0];
      if (big < 0.05) continue;
      for (let i = 1; i <= LINKS; i++) far.push(far[i - 1] + hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      const long = max(far[LINKS], width * 3),
        wide = (i: number) => width * big * mix(1, taper, (far[i] / long) ** 0.8),
        v = (i: number) => max(0.04, 1 - far[i] / long);
      for (let i = 0; i < LINKS; i++) {
        if (hypot(p[i][0] - p[i + 1][0], p[i][1] - p[i + 1][1]) > 0.7) break;
        if (i && far[i + 1] - far[i] < 1e-3) continue;
        out.push({
          x: p[i][0],
          y: p[i][1],
          r: wide(i),
          X: p[i + 1][0],
          Y: p[i + 1][1],
          R: wide(i + 1),
          h: shade(n, far[i] / long, k),
          H: shade(n, far[i + 1] / long, k),
          v: v(i),
          V: v(i + 1),
          of: n + 1,
          glow: i === 0,
        });
      }
      if (beads)
        for (let m = floor(k * beads); m > (k - last - span * 0.7) * beads; m--) {
          const born = m / beads,
            age = (k - born - reach * 0.7) / last;
          if (age <= 0 || age >= 1) continue;
          const [x, y, s = 1] = path(n, born);
          out.push({ x, y, r: width * s * 0.52 * (1 - age) ** 0.6, h: shade(n, 1, born), v: 0.62 * (1 - age * 0.5) });
        }
    }
    return out;
  };

/** A line of liquid that goes through many places. */
let bodies = 100;
export const chain = (n: number, at: (i: number) => readonly [x: number, y: number, r: number, h?: number, v?: number], loop = false): Bit[] => {
  const p = Array.from({ length: n + 1 }, (_, i) => at(loop && i === n ? 0 : i / n)),
    out: Bit[] = [],
    of = (bodies = bodies > 1e6 ? 100 : bodies + 1);
  for (let i = 0; i < n; i++)
    out.push({
      of,
      x: p[i][0],
      y: p[i][1],
      r: p[i][2],
      X: p[i + 1][0],
      Y: p[i + 1][1],
      R: p[i + 1][2],
      h: p[i][3] ?? 0,
      H: p[i + 1][3] ?? 0,
      v: p[i][4] ?? 1,
      V: p[i + 1][4] ?? 1,
    });
  return out;
};
