import { comet } from "../engine/comet";
import { PI, TAU, abs, block, cos, floor, go, max, min, mix, mod, part, pulse, rush, sin, smooth, spin, sqrt, stepped } from "../engine/maths";
import { type Loader, layer, tinted } from "../engine/paint";
import { dot, filled, lined, poly } from "../engine/shapes";
import { cloverPath, ngon, stops } from "../engine/tracks";
import { H3, arrow, colours, hard, oval, pair, plus, single, spokes, star } from "./parts";

/** Four colours, four leaves */
export const cloverLeaf: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.1,
  make: () => colours({ many: 4, span: 0.17, width: 0.085, path: (n, u) => cloverPath(u + n / 4) }),
};

/** Four colours, one arm apart */
export const fourOnAPlus: Loader = {
  beat: 2.8,
  beats: 1,
  still: 0.1,
  make: () => colours({ many: 4, span: 0.17, width: 0.085, path: (n, u) => plus(u + n / 4) }),
};

/** Three cells of a honeycomb share their walls */
export const threeCells: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () => colours({ many: 3, span: 0.42, width: 0.075, path: (n, u) => H3[n](u + n / 3) }),
};

/** Each colour takes one point of the star */
export const fiveColourStar: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.1,
  make: () => colours({ many: 5, span: 0.13, width: 0.085, path: (n, u) => star(u + n / 5) }),
};

/** Five lines rise, each in its own time */
export const risingLines: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.3,
  make: () =>
    colours({
      many: 5,
      span: 0.32,
      width: 0.1,
      path: (n, u) => {
        const q = part(u + [0, 0.42, 0.18, 0.66, 0.3][n]);
        return [(n - 2) * 0.38, mix(0.86, -0.86, q), smooth(0, 0.16, q) * smooth(1, 0.8, q)];
      },
    }),
};

/** Four wait in the corners and move up one */
export const fourCornerComets: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.1,
  make: () => colours({ many: 4, span: 0.12, width: 0.115, path: (n, u) => hard(stops(u, 4, 0.14) + n / 4) }),
};

/** Two run the outline of an arrow */
export const arrowRound: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.1,
  make: () => pair({ span: 0.32, width: 0.09, path: (n, u) => arrow(u + n / 2) }),
};

/** The old spinner: light leaps out along each spoke */
export const eightSpokes: Loader = {
  beat: 1.2,
  beats: 1,
  still: 0.1,
  make: () => single({ many: 8, span: 0.2, width: 0.095, taper: 0.8, path: spokes(8, 0.34, 0.84) }),
};

/** Three cross over and under as they go round */
export const threePlait: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.1,
  make: () => colours({ many: 3, span: 0.3, width: 0.09, path: (n, u) => go(0.64 + 0.2 * cos((u * 3 + n / 3) * TAU), u + n * 0.02) }),
};

/** Five small rings in a ring */
export const rosette: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.1,
  make: () =>
    colours({
      many: 5,
      span: 0.5,
      width: 0.07,
      path: (n, u) => {
        const a = go(0.52, n / 5),
          b = go(0.3, u + n / 5);
        return [a[0] + b[0], a[1] + b[1]];
      },
    }),
};

/** Four lanes set off together, the inner ones ahead */
export const fourLanes: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.3,
  make: () =>
    colours({
      many: 4,
      span: 0.4,
      width: 0.068,
      taper: 0.7,
      path: (n, u) => go(0.88 - n * 0.19, floor(u - n * 0.05) + rush(part(u - n * 0.05) / 0.96)),
    }),
};

/** Four colours keep their distance on one ring */
export const fourAfterEachOther: Loader = {
  beat: 2,
  beats: 1,
  still: 0.1,
  make: () => colours({ many: 4, span: 0.2, width: 0.115, path: (n, u) => go(0.78, u - n / 4 + 0.035 * sin((u - n / 4) * TAU)) }),
};

/** Three ovals round an empty middle */
export const atom: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.15,
  make: () => colours({ many: 3, span: 0.4, width: 0.085, path: (n, u) => oval(u + n / 3, (n * PI) / 3, 0.88, 0.3) }),
};

/** Two trace one ribbon that crosses itself */
export const weave: Loader = {
  beat: 2.8,
  beats: 1,
  still: 0.15,
  make: () =>
    pair({
      span: 0.2,
      width: 0.11,
      path: (n, u) => {
        const t = (u + n * 0.5) * TAU;
        return [0.82 * sin(t), 0.5 * cos(3 * t)];
      },
    }),
};

/** Six short ones in two colours, hurrying in turn */
export const six: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.1,
  make: () => pair({ many: 6, span: 0.13, width: 0.11, taper: 0.4, path: (n, u) => go(0.8, u + n / 6 + 0.05 * sin(u * 3 * TAU)) }),
};

/** Five bands of a ball that race in opposite directions */
export const cometBands: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    pair({
      many: 5,
      span: 0.32,
      path: (n, u) => {
        const y = -0.72 + 0.36 * n,
          a = (pulse(u - n * 0.04, 0.25) * (n % 2 ? -1 : 1) + 0.2 * n) * TAU,
          z = sin(a);
        return [sqrt(0.85 - y * y) * cos(a), y + 0.1 * z, 0.86 + 0.26 * z];
      },
    }),
};

/** They fire past each other sideways, then up and down */
export const cross: Loader = {
  beat: 1.7,
  beats: 2,
  still: 0.2,
  make: () =>
    pair({
      many: 4,
      span: 0.12,
      width: 0.14,
      hue: (n) => (n === 0 || n === 3 ? 0 : 1),
      path: (n, u) => {
        const s = mod(floor(u), 2) < 0.5 ? 0.66 : -0.66,
          q = part(u) * 2;
        return [(n % 2 ? s : -s) * (1 - 2 * rush(q * 1.04)), (n < 2 ? -s : s) * (1 - 2 * rush((q - 1) * 1.04))];
      },
    }),
};

/** Four wind out from the middle together */
export const fourArmsOut: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.55,
  make: () =>
    pair({
      many: 4,
      span: 0.36,
      width: 0.115,
      taper: 0.4,
      path: (n, u) => {
        const q = part(u),
          e = 1 - (1 - min(1, q / 0.64)) ** 1.8;
        return [...go(0.86 * e, n / 4 + e * 0.62), smooth(0, 0.1, q) * smooth(1, 0.78, q)];
      },
    }),
};

/** Two rings whip round in opposite directions */
export const doubleRing: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  make: () =>
    pair({
      many: 4,
      span: 0.2,
      width: 0.1042,
      hue: (n) => (n < 2 ? 0 : 1),
      path: (n, u) => {
        const e = pulse(u, 0.75),
          h = (n % 2) / 2;
        return n < 2 ? go(0.84, e + h) : go(0.48, h - e);
      },
    }),
};

/** Every other column shoots up while the rest shoot down */
export const comb: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.2,
  make: () =>
    pair({
      many: 5,
      span: 0.15,
      path: (n, u) => {
        const q = part(u - n * 0.03) * 2,
          e = q < 1 ? mix(-0.8, 0.8, rush(q * 1.12)) : mix(0.8, -0.8, rush((q - 1) * 1.12));
        return [-0.8 + 0.4 * n, n % 2 ? -e : e];
      },
    }),
};

/** Races into the middle and straight back out */
export const spiral: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.15,
  make: () =>
    comet({
      span: 0.14,
      width: 0.12,
      taper: 0.6,
      path: (_, u) => {
        const q = part(u) * 2,
          e = q < 1 ? smooth(0, 1, q * 1.05) : 1 - smooth(0, 1, (q - 1) * 1.05);
        return go(0.82 * (1 - e * 0.94), e * 2.25 - 0.125);
      },
    }),
};

/** A line falls out of place and lands again from above */
export const fallingLine: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.1,
  make: () =>
    pair({
      many: 10,
      span: 0.16,
      hue: (n) => (n % 5) % 2,
      path: (n, u) => [-0.8 + 0.4 * (n % 5), 2.5 * rush(part(u - abs((n % 5) - 2) * 0.06 - 0.05) * 1.12) - (n < 5 ? 0 : 2.5)],
    }),
};

/** Rows shoot across, one just after another */
export const shuttleRows: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.2,
  make: () =>
    pair({
      many: 5,
      span: 0.15,
      path: (n, u) => {
        const q = part(u - n * 0.045) * 2;
        return [q < 1 ? mix(-0.82, 0.82, rush(q * 1.08)) : mix(0.82, -0.82, rush((q - 1) * 1.08)), -0.8 + 0.4 * n];
      },
    }),
};

/** Two dash from corner to corner */
export const cornerDash: Loader = {
  beat: 2,
  beats: 1,
  still: 0.12,
  make: () =>
    pair({
      span: 0.14,
      width: 0.13,
      path: (n, u) => {
        const a = u * 4 + n * 2,
          m = floor(a);
        return spin([mix(-0.76, 0.76, rush(part(a) * 1.06)), -0.76], (m * TAU) / 4);
      },
    }),
};

/** Two orbits that cross, one flat and one upright */
export const crossed: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    pair({
      span: 0.4,
      width: 0.1042,
      path: (n, u) => {
        const a = (u + n / 4) * TAU,
          z = sin(a);
        return [...spin([0.88 * cos(a), 0.34 * z], n ? TAU / 4 : 0), 1 + 0.22 * z];
      },
    }),
};

/** Three short ones, each fading into the next colour */
export const threeFades: Loader = {
  beat: 2.1,
  beats: 1,
  still: 0.1,
  make: () => comet({ many: 3, span: 0.29, width: 0.13, taper: 0.4, path: (n, u) => go(0.8, u + n / 3 + 0.03 * sin(u * 3 * TAU)) }),
};

/** Two halves of one circle, one in each colour */
export const twins: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.1,
  make: () => pair({ span: 0.44, width: 0.2, taper: 0.08, path: (n, u) => go(0.72, u + n * 0.5) }),
};

/** Three soft corners, a little slower in each */
export const triangle: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.4,
  make: () =>
    single({
      span: 0.6,
      width: 0.1042,
      taper: 1,
      path: (_, u) => {
        const h = 0.52,
          r = 0.3,
          bend = (r * TAU) / 3,
          all = 2 * h + bend,
          at = part(u) * 3,
          n = floor(at),
          d = (at - n) * all,
          y = h / 1.7320508,
          a = (d - 2 * h) / r;
        const [X, Y] = spin(d < 2 * h ? [h - d, y + r] : [-h - r * sin(a), y + r * cos(a)], (n * TAU) / 3);
        return [X, Y + 0.14];
      },
    }),
};

/** Two tapered halves of one circle */
export const taperedTwins: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.1,
  make: () => single({ many: 2, span: 0.46, width: 0.2, taper: 0.08, path: (n, u) => go(0.72, u + n * 0.5) }),
};

/** One light runs round a square with soft corners */
export const roundedSquare: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.4,
  make: () => single({ span: 0.6, width: 0.1042, taper: 1, path: (_, u) => block(u, 0.79, 0.34) }),
};

/** The inner lanes lap the outer one, and all meet at the top */
export const threeLanes: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.55,
  make: () =>
    single({
      many: 3,
      span: 0.2,
      width: 0.0833,
      taper: 1,
      path: (n, u) => {
        const q = part(u);
        return go(0.86 - n * 0.27, (n + 1) * (floor(u) + q - (sin(q * TAU) / TAU) * 0.4));
      },
    }),
};

/** Heavy head, running out to a hair */
export const taper: Loader = {
  beat: 1.05,
  beats: 1,
  still: 0.1,
  make: () => single({ span: 0.8, width: 0.15, taper: 0.06, path: (_, u) => go(0.79, u) }),
};

/** One broad band. The tail stretches as it speeds up */
export const wide: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.4,
  make: () =>
    single({
      span: 0.62,
      width: 0.17,
      taper: 1,
      path: (_, u) => {
        const q = part(u);
        return go(0.76, floor(u) + q - (sin(q * TAU) / TAU) * 0.6);
      },
    }),
};

/** Light goes round the inside of a rim, soft towards the middle */
export const innerGlow: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) =>
    layer(g, (l) => {
      const sweep = l.createConicGradient((k - 0.25) * TAU, 0, 0);
      for (const [at, hue, a] of [[0, 2, 0.05], [0.4, 2, 0.4], [0.75, 1, 0.9], [0.97, 0, 1], [1, 2, 0.05]]) sweep.addColorStop(at, tinted(e, hue, a));
      filled(l, sweep, () => dot(l, 0, 0, 0.88));
      const rim = l.createRadialGradient(0, 0, 0.3, 0, 0, 0.88);
      rim.addColorStop(0, "transparent");
      rim.addColorStop(0.75, "rgba(0,0,0,0.45)");
      rim.addColorStop(0.86, "#000");
      l.globalCompositeOperation = "destination-in";
      l.fillStyle = rim;
      l.fillRect(-1, -1, 2, 2);
    }),
};

/** A curtain of fine lines sways, as northern lights do */
export const curtain: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) => {
    for (let i = 0; i < 34; i++) {
      const u = i / 33,
        x = mix(-0.86, 0.86, u),
        low = 0.42 + 0.12 * sin((u + k) * TAU),
        high = low - 0.68 - 0.48 * sin((u * 1.3 - k) * TAU) - 0.28 * sin((u * 2.2 + k) * TAU + 1),
        a = sin(PI * (0.06 + 0.88 * u)),
        light = g.createLinearGradient(0, high, 0, low);
      light.addColorStop(0, tinted(e, 2, 0));
      light.addColorStop(0.55, tinted(e, 1, 0.65 * a));
      light.addColorStop(1, tinted(e, 0, a));
      lined(g, light, 0.034, () => {
        g.moveTo(x, high);
        g.lineTo(x, low);
      });
    }
  },
};

/** Streaks shoot out from the middle and past you */
export const lightSpeed: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) => {
    for (let i = 0; i < 30; i++) {
      const z = part(k + part(i * 0.618)),
        v = smooth(0, 0.25, z) * smooth(1, 0.82, z),
        far = (q: number) => go(0.12 + 0.86 * max(0, q) ** 2.2, i / 30);
      if (v < 0.02) continue;
      lined(g, tinted(e, (1 - z) * 2, v), 0.018 + 0.035 * z, () => {
        // Keep a short streak when reduced motion or the caller turns blur off.
        g.moveTo(...far(z - 0.17 * max(0.35, e.blur)));
        g.lineTo(...far(z));
      });
    }
  },
};

/** A triangle turns, and smaller ones follow it into the distance */
export const triangleTunnel: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) => {
    for (let i = 12; i >= 0; i--) {
      const s = i / 13,
        size = 1 - 0.85 * s,
        turn = stepped(k - i * 0.028 * e.blur, 0.1) / 3;
      lined(g, tinted(e, s * 2, (1 - s) ** 1.3), 0.035 * size, () => poly(g, ngon(3, 0.88 * size, turn)));
    }
  },
};
