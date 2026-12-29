import { grid, half } from "../engine/board";
import { type Comet, comet } from "../engine/comet";
import { cooling, on, picture } from "../engine/finish";
import { type Bit, fluid, tail } from "../engine/fluid";
import { type Spot, square } from "../engine/grid";
import {
  TAU,
  abs,
  atan2,
  clamp,
  cos,
  ease,
  floor,
  go,
  hypot,
  max,
  min,
  mix,
  mod,
  part,
  round,
  rush,
  rush3,
  sin,
  smooth,
  spin,
  sqrt,
} from "../engine/maths";
import { type Draw, type Finish, css, layer, unlit } from "../engine/paint";
import { type Outline, dot } from "../engine/shapes";
import { ARROW, type P, PLUS, SQ, STAR, type Track, ngon, track } from "../engine/tracks";

/** Pieces that more than one loader is made of. */
/** One comet, or several, all in the first colour. */
export const single = (it: Comet) => comet({ width: 0.105, ...it, look: "each", hue: () => 0 });
/** Two comets, one in each colour. */
export const pair = (it: Comet) => comet({ many: 2, width: 0.1, look: "each", ...it });
/** Every comet in the next colour. */
export const colours = (it: Comet) => comet({ width: 0.09, look: "each", shade: (n) => n, ...it });
/** One comet that follows a track. */
export const along = (t: Track, more: Partial<Comet> = {}, h = 0): Draw =>
  comet({ span: 0.36, width: 0.095, look: "each", hue: () => h, path: (_, u) => t(u), ...more });
/** One comet round a circle. */
export const lap = (more: Partial<Comet> = {}, r = 0.86, h = 0): Draw =>
  comet({ span: 0.42, width: 0.095, look: "each", hue: () => h, path: (_, u) => go(r, u), ...more });
export const oval = (u: number, tilt: number, w = 0.86, h = 0.32): [number, number] => spin([w * sin(u * TAU), -h * cos(u * TAU)], tilt);
/** Each comet leaps outwards along its own line. */
export const spokes =
  (n: number, a = 0.18, b = 0.86) =>
  (i: number, u: number): [number, number, number] => {
    const q = part(u - i / n),
      e = ease(q / 0.55);
    return [...go(mix(a, b, e), i / n), smooth(0, 0.08, q) * smooth(0.6, 0.36, q)];
  };
export const arrow = track(ARROW, 0.1);
export const hard = track(SQ, 0.03);
export const star = track(STAR, 0.08);
export const plus = track(PLUS, 0.1);
/** Three cells of a honeycomb that share their walls. */
export const H3 = [0, 1, 2].map((i) =>
  track(
    ngon(6, 0.42).map(([x, y]): P => {
      const c = go(0.44, i / 3);
      return [x + c[0], y + c[1]];
    }),
    0.06,
  ),
);
/** Comets made of liquid, with drops of their own beside them. */
export const wet = (it: Parameters<typeof tail>[0], more: Partial<Parameters<typeof fluid>[0]> & { with?: (k: number) => Bit[] } = {}) => {
  const run = tail(it);
  return fluid({ pull: 0.16, core: 0.8, ...more, bits: (k, e) => [...run(k, e), ...(more.with?.(k) ?? [])] });
};

/* Boards. */
export const HEX: Spot[] = (() => {
  const out: Spot[] = [],
    s = 0.37;
  for (let r = -2; r <= 2; r++) for (let q = -2; q <= 2; q++) if (abs(q + r) <= 2) out.push([s * (q + r / 2), s * r * 0.866]);
  return out;
})();
export const DIAMOND: Spot[] = (() => {
  const out: Spot[] = [],
    s = 0.29;
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (abs(x) + abs(y) <= 3) out.push([x * s, y * s]);
  return out;
})();
export const DIAL: Spot[] = [
  ...Array.from({ length: 12 }, (_, i): Spot => [...go(0.8, i / 12), i / 12]),
  ...Array.from({ length: 6 }, (_, i): Spot => [...go(0.42, i / 6), i / 6]),
];
export const TRIANGLES: Spot[] = (() => {
  const out: Spot[] = [],
    s = 0.47;
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < row * 2 + 1; i++) {
      const up = i % 2 === 0;
      out.push([((i - row) * s) / 2, (row - 1.5) * s * 0.866 + (up ? 0.14 : 0.01) + 0.0, up ? 0 : 0.5]);
    }
  return out;
})();
export const BRICK: Spot[] = (() => {
  const out: Spot[] = [];
  for (let y = 0; y < 5; y++) for (let x = 0; x < (y % 2 ? 3 : 4); x++) out.push([(x - (y % 2 ? 1 : 1.5)) * 0.5, (y - 2) * 0.36]);
  return out;
})();
export const DISC = square(7).filter(([x, y]) => hypot(x, y) < 1.02);
export const PLUS_BOARD = square(5).filter((_, i) => {
  const x = abs((i % 5) - 2),
    y = abs(floor(i / 5) - 2);
  return x === 0 || y === 0 || (x < 2 && y < 2);
});
/** Turns a walk over the board into the turn of every tile. */
export const order = (list: number[]) => {
  const at: number[] = [];
  list.forEach((c, i) => (at[c] = i));
  return at;
};
const KNIGHT = [0, 5, 6, 1, 8, 3, 2, 7];
export const JUMPS = order(KNIGHT);
/** Bounces between 0 and n. */
export const wall = (v: number, n: number) => {
  const q = mod(v, 2 * n);
  return q > n ? 2 * n - q : q;
};
export const G4 = grid(4);
export const G5 = grid(5);
export const G6 = grid(6);
export const G7 = grid(7);
export const R3 = half(3);
export const R4 = half(4);
export const R5 = half(5);
export const R6 = half(6);
export const R7 = half(7);
export const RINGS: Spot[] = [
  [0, 0],
  ...[1, 2, 3].flatMap((r) => Array.from({ length: r * 6 }, (_, i): Spot => [...go(r * 0.285, i / (r * 6)), i / (r * 6)])),
];
export const SEEDS: Spot[] = Array.from({ length: 48 }, (_, i): Spot => {
  const [x, y] = go(0.9 * sqrt((i + 0.5) / 48), i * 0.381966);
  return [x, y];
});
export const PYRAMID: Spot[] = Array.from({ length: 5 }, (_, r) =>
  Array.from({ length: r + 1 }, (_, i): Spot => [(i - r / 2) * 0.38, (r - 2) * 0.36]),
).flat();
/** The turn of every tile on the way in, along a spiral. */
export const WIND = (() => {
  const out: number[] = [],
    seen = new Set<number>();
  let x = 0,
    y = 0,
    dx = 1,
    dy = 0;
  for (let i = 0; i < 36; i++) {
    out[y * 6 + x] = i;
    seen.add(y * 6 + x);
    const X = x + dx,
      Y = y + dy;
    if (X < 0 || X > 5 || Y < 0 || Y > 5 || seen.has(Y * 6 + X)) [dx, dy] = [-dy, dx];
    x += dx;
    y += dy;
  }
  return out;
})();
export const PIPS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
export const inRing = (r: number) => smooth(1.0, 0.86, r);
/** Loose grains, some of them hot. */
export const grains =
  (n: number, at: (i: number, k: number) => readonly [x: number, y: number, r: number, hot: number, a?: number]): Draw =>
  (g, k, e) => {
    for (const hot of [0, 1]) {
      g.fillStyle = hot ? css(e.one) : unlit(e, 0.8);
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const [x, y, r, b] = at(i, k);
        if (b > 0.5 === !!hot) dot(g, x, y, r);
      }
      g.fill();
    }
  };
/** Keeps only what lies inside the outline, or outside it. */
export const through =
  (path: Outline, draw: Draw, outside = false): Draw =>
  (g, k, e) =>
    layer(g, (l) => {
      l.save();
      draw(l, k, e);
      l.restore();
      l.globalAlpha = 1;
      l.globalCompositeOperation = outside ? "destination-out" : "destination-in";
      l.fillStyle = "#000";
      l.beginPath();
      path(l, k);
      l.fill();
    });

/* Pictures worked out lamp by lamp. */
/** One small piece of pattern, mirrored eight times. */
export const kaleidoscope = (finish: Finish, glow = 0) =>
  on(
    finish,
    23,
    picture(
      23,
      (k) => (x, y) => {
        const p = abs(x) * 11.5,
          q = abs(y) * 11.5,
          a = max(p, q),
          b = min(p, q),
          w = k * TAU;
        if (hypot(p, q) > 11.4) return 0;
        const v = sin(a * 0.72 - w * 2) + sin(b * 1.15 + w) + sin((a + b) * 0.52 + w * 2);
        return v > 1.35 ? 1 : v > 0.6 ? 0.72 : v > -0.1 ? 0.36 : 0;
      },
      finish === "lamps",
    ),
    finish === "lamps" ? glow || 0.05 : 0,
  );
/** A lit ball that goes from a rough guess to sharp, and back. */
export const focusing = (finish: Finish, glow = 0) =>
  on(
    finish,
    24,
    picture(
      24,
      (k) => {
        const s = [8, 4, 2, 1, 1, 1, 2, 4][floor(part(k) * 8)],
          [a, b] = [cos(k * TAU), sin(k * TAU)],
          to = (v: number) => (floor(((v + 1) * 12) / s) * s + s / 2 - 12) / 12;
        return (x, y) => {
          if (hypot(x, y) > 11.8 / 12) return 0;
          const X = to(x),
            Y = to(y),
            v = (X * a + Y * b) * 0.8 + sqrt(max(0, 1 - X * X - Y * Y)) * 0.55;
          return v > 0.72 ? 1 : v > 0.42 ? 0.7 : v > 0.12 ? 0.4 : v > -0.2 ? 0.18 : 0;
        };
      },
      finish === "lamps",
    ),
    finish === "lamps" ? glow || 0.06 : 0,
  );
/** A ball cut into five bands that race in opposite directions. */
export const bandedBall = (finish: Finish, glow = 0) =>
  on(
    finish,
    24,
    picture(
      24,
      (k) => (x, y) => {
        x *= 12 / 11.9;
        y *= 12 / 11.9;
        const flat = x * x + y * y;
        if (flat > 1) return 0;
        const z = sqrt(1 - flat),
          X = 0.95534 * x + 0.29552 * y,
          T = -0.29552 * x + 0.95534 * y,
          Y = 0.93937 * T - 0.3429 * z,
          Z = 0.3429 * T + 0.93937 * z;
        const high = ((Math.asin(clamp(Y, -1, 1)) / TAU) * 2 + 0.5) * 5;
        if (abs(high - round(high)) < 0.13 && high > 0.5 && high < 4.5) return 0;
        const b = min(4, floor(high)),
          p = k - b * 0.04,
          by = floor(p) + 0.2 * part(p) + 0.8 * rush3(part(p));
        return (
          (part((atan2(X, Z) / TAU) * 3 + (b % 2 ? -2 : 2) * by + b * 0.5) < 0.45 ? 1 : 0.22) *
          min(1, 0.3 + 0.85 * max(0, z * 0.555 - x * 0.48 - y * 0.68))
        );
      },
      finish === "lamps",
    ),
    finish === "lamps" ? glow || 0.12 : 0,
  );
/** Three dots spin into a ring and settle again. */
export const whirling = (shutter: number) =>
  cooling(
    (g, k) => {
      for (let n = 0; n < 3; n++) {
        const [x, y] = go(7.6 / 11, ((floor(k) + rush3(part(k) * 1.08)) * 4 + n) / 3);
        dot(g, x, y, 0.262);
      }
    },
    shutter,
    26,
  );
/** Straight from corner to corner of an n-sided shape, slowing at each. */
export const cornering = (u: number, n: number, r: number): [number, number] => {
  const at = part(u) * n,
    m = floor(at),
    e = rush((at - m) * 1.04),
    a = go(r, m / n),
    b = go(r, (m + 1) / n);
  return [mix(a[0], b[0], e), mix(a[1], b[1], e)];
};
