import { PI, TAU, abs, clamp, cos, floor, go, hypot, max, mix, round, round01, sin, smooth } from "./maths";
import { type Draw, type Env, type G, tinted, unlit } from "./paint";
import { filled, lined, poly } from "./shapes";

/** One place on a cloth. */
export type Stitch = {
  x: number;
  y: number;
  /** The angle in turns, and how far from the middle. */
  a: number;
  d: number;
  /** Its column and its row. */
  i: number;
  j: number;
};
/** Draws a small sign round the middle, `r` in half its size. `v` is how much light is on it. */
export type Sign = (g: G, r: number, colour: string, at: Stitch, k: number, v: number) => void;
/** How much light falls on a place, and in which tone. Without a tone, what cools down moves on to the next colours. */
export type Glow = (at: Stitch, k: number, e: Env) => number | readonly [v: number, hue: number];
type Weave = {
  /** Every other row is moved half a place. */
  odd?: boolean;
  /** How far apart the rows are, against the columns. */
  tall?: number;
  /** A square cloth in place of a round one. */
  whole?: boolean;
  /** How large a sign is where hardly any light falls. */
  low?: number;
  size?: number;
  /** How far from the middle the last signs may stand. */
  reach?: number;
};
/** Small signs side by side, `n` across. Every one grows and lights with what passes under it. */
export const cloth = (n: number, sign: Sign, glow: Glow, { odd = false, tall = 1, whole = false, low = 0.5, size = 1.84, reach }: Weave = {}): Draw => {
  const s = size / n,
    rows = round(n / tall),
    far = reach ?? size / 2 - s * 0.12,
    stitches: Stitch[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < n + (odd ? 1 : 0); i++) {
      const x = (i - (n - 1) / 2 - (odd && j % 2 ? 0.5 : 0)) * s,
        y = (j - (rows - 1) / 2) * s * tall,
        d = hypot(x, y);
      if (whole || d < far) stitches.push({ x, y, a: round01(x, y), d, i, j });
    }
  return (g, k, e) => {
    for (const at of stitches) {
      const light = glow(at, k, e),
        v = clamp(typeof light === "number" ? light : light[0]);
      if (v < 0.04 && !e.grid) continue;
      if (e.grid && v < 0.99) {
        g.save();
        g.translate(at.x, at.y);
        sign(g, s * 0.5 * mix(low, 1, v), unlit(e, 0.2, 1 - v), at, k, v);
        g.restore();
        if (v < 0.04) continue;
      }
      g.save();
      g.translate(at.x, at.y);
      sign(g, s * 0.5 * mix(low, 1, v), tinted(e, typeof light === "number" ? (1 - v) * 1.7 : light[1], mix(0.2, 1, v)), at, k, v);
      g.restore();
    }
  };
};
/** One sign on its own, anywhere. */
export const signAt = (g: G, e: Env, sign: Sign, x: number, y: number, r: number, turn: number, hue: number) => {
  if (r < 0.006) return;
  g.save();
  g.translate(x, y);
  g.rotate(turn);
  sign(g, r, tinted(e, hue), { x, y, a: 0, d: 0, i: 0, j: 0 }, 0, 1);
  g.restore();
};
/** A comet, or several, as light for a cloth. */
export const passing = (path: (u: number) => readonly number[], { span = 0.45, wide = 0.26, many = 1 } = {}): Glow => {
  let at = NaN,
    tail: { x: number; y: number; s: number; n: number }[] = [];
  return (p, k) => {
    if (k !== at) {
      at = k;
      tail = Array.from({ length: many * 22 }, (_, i) => {
        const n = floor(i / 22),
          s = (i % 22) / 22,
          [x, y] = path(k + n / many - s * span);
        return { x, y, s, n };
      });
    }
    let v = 0,
      hue = 0;
    for (const { x, y, s, n } of tail) {
      const b = smooth(wide, wide * 0.35, hypot(p.x - x, p.y - y)) * (1 - s) ** 0.9;
      if (b > v) {
        v = b;
        hue = many > 1 ? n + s * 0.8 : s * 2;
      }
    }
    return [v, hue];
  };
};
/** A place, seen from a cloth that has turned by `t` turns. */
export const seenFrom = ({ x, y }: Stitch, t: number): [number, number] => {
  const c = cos(t * TAU),
    s = sin(t * TAU);
  return [x * c + y * s, y * c - x * s];
};

/* Signs. */
type Corners = readonly (readonly number[])[];
const drawnWith =
  (width: number, path: (g: G, r: number) => void, cap: CanvasLineCap = "butt"): Sign =>
  (g, r, colour) =>
    lined(g, colour, r * width, () => path(g, r), cap);
const cutOut =
  (path: (g: G, r: number) => void): Sign =>
  (g, r, colour) =>
    filled(g, colour, () => path(g, r), "evenodd");
const larger = (p: Corners, r: number) => p.map(([x, y]) => [x * r, y * r]);
const openLine = (g: G, p: Corners) => p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
const evenSides = (n: number, r: number) => Array.from({ length: n }, (_, i) => go(r, i / n));
/** An even shape with the same shape cut out of it. */
const hollow = (n: number, size: number, hole: number) =>
  cutOut((g, r) => {
    poly(g, evenSides(n, r * size));
    poly(g, evenSides(n, r * size * hole));
  });
/** Bars through the middle, their angles in half turns. */
const barsAt = (angles: number[], width: number) =>
  drawnWith(
    width,
    (g, r) =>
      angles.forEach((angle) => {
        const x = cos(angle * PI) * r * 0.74,
          y = sin(angle * PI) * r * 0.74;
        g.moveTo(-x, -y);
        g.lineTo(x, y);
      }),
    "round",
  );
export const turnedBy =
  (sign: Sign, turn: (at: Stitch, k: number, v: number) => number): Sign =>
  (g, r, colour, at, k, v) => {
    g.rotate(turn(at, k, v) * TAU);
    sign(g, r, colour, at, k, v);
  };

export const frameSign = cutOut((g, r) => {
  g.rect(-r * 0.86, -r * 0.86, r * 1.72, r * 1.72);
  g.rect(-r * 0.42, -r * 0.42, r * 0.84, r * 0.84);
});
export const diamondSign = hollow(4, 1.08, 0.48);
export const triangleSign = hollow(3, 1.12, 0.4);
export const hexagonSign = hollow(6, 1, 0.55);
export const barSign = barsAt([0], 0.5);
export const plusSign = barsAt([0, 0.5], 0.5);
export const timesSign = barsAt([0.25, 0.75], 0.4);
export const asteriskSign = barsAt([0, 1 / 3, 2 / 3], 0.34);
export const crossSign = drawnWith(
  0.42,
  (g, r) => {
    const q = r * 0.55;
    g.moveTo(-q, -q);
    g.lineTo(q, q);
    g.moveTo(q, -q);
    g.lineTo(-q, q);
  },
  "round",
);
/** The four corners of a frame. */
export const cornersSign = drawnWith(0.3, (g, r) => {
  const q = r * 0.72;
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      openLine(g, [
        [x * q, y * r * 0.2],
        [x * q, y * q],
        [x * r * 0.2, y * q],
      ]);
});
/** A frame with one side open. */
export const slotSign = drawnWith(0.38, (g, r) => {
  const q = r * 0.66;
  openLine(g, [
    [q, -q],
    [-q, -q],
    [-q, q],
    [q, q],
  ]);
});
export const crossedBoxSign = drawnWith(0.24, (g, r) => {
  const q = r * 0.76;
  g.rect(-q, -q, q * 2, q * 2);
  g.moveTo(-q, -q);
  g.lineTo(q, q);
  g.moveTo(q, -q);
  g.lineTo(-q, q);
});
const CURL = [
  [-0.05, 0.12],
  [-0.05, -0.28],
  [0.36, -0.28],
  [0.36, 0.5],
  [-0.46, 0.5],
  [-0.46, -0.72],
  [0.8, -0.72],
  [0.8, 0.9],
];
export const curlSign = drawnWith(0.26, (g, r) => openLine(g, larger(CURL, r)));
export const equalsSign = cutOut((g, r) => {
  g.rect(-r * 0.85, -r * 0.72, r * 1.7, r * 0.5);
  g.rect(-r * 0.85, r * 0.22, r * 1.7, r * 0.5);
});
export const pinwheelSign: Sign = (g, r, colour) => {
  for (let i = 0; i < 4; i++) filled(g, colour, () => poly(g, [[0, 0], go(r * 1.25, i / 4 + 0.125), go(r * 0.88, i / 4 + 0.25)]));
};
/** Four small rings. */
export const cloverSign: Sign = (g, r, colour) => {
  for (let i = 0; i < 4; i++) {
    const [x, y] = go(r * 0.52, i / 4 + 0.125);
    filled(g, colour, () => {
      g.arc(x, y, r * 0.44, 0, TAU);
      g.moveTo(x + r * 0.17, y);
      g.arc(x, y, r * 0.17, 0, TAU, true);
    });
  }
};
export const crescentSign = cutOut((g, r) => {
  g.arc(0, 0, r * 0.92, PI * 0.3, PI * 1.7);
  g.arc(r * 0.42, 0, r * 0.76, PI * 1.62, PI * 0.38, true);
  g.closePath();
});
export const eyeSign = cutOut((g, r) => {
  g.moveTo(-r * 1.05, 0);
  g.quadraticCurveTo(0, -r * 1.3, r * 1.05, 0);
  g.quadraticCurveTo(0, r * 1.3, -r * 1.05, 0);
  g.moveTo(r * 0.3, 0);
  g.arc(0, 0, r * 0.3, 0, TAU);
});
export const cogSign = cutOut((g, r) => {
  poly(
    g,
    Array.from({ length: 24 }, (_, i) => go(r * (i % 4 < 2 ? 1.02 : 0.7), (i - 0.5) / 24)),
  );
  g.moveTo(r * 0.32, 0);
  g.arc(0, 0, r * 0.32, 0, TAU);
});
export const sparkleSign = cutOut((g, r) => {
  g.moveTo(0, -r * 1.15);
  for (let i = 1; i <= 4; i++) g.quadraticCurveTo(0, 0, ...go(r * 1.15, i / 4));
});
export const dropSign = cutOut((g, r) => {
  g.moveTo(0, -r);
  g.quadraticCurveTo(r * 0.95, r * 0.2, 0, r * 0.85);
  g.quadraticCurveTo(-r * 0.95, r * 0.2, 0, -r);
});
/** One short wave. */
export const waveSign = drawnWith(
  0.4,
  (g, r) => {
    g.moveTo(-r * 0.85, r * 0.2);
    g.quadraticCurveTo(-r * 0.42, -r * 0.9, 0, r * 0.05);
    g.quadraticCurveTo(r * 0.42, r * 0.9, r * 0.85, -r * 0.2);
  },
  "round",
);
/** Half a disc that hangs down, as on a fish. */
export const scaleSign = cutOut((g, r) => {
  g.arc(0, -r * 0.3, r * 0.98, 0, PI);
  g.closePath();
});
/** How far out a place is on a square. */
export const squarely = (x: number, y: number) => max(abs(x), abs(y));
