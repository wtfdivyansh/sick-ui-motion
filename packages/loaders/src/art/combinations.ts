import { blocks } from "../engine/board";
import { comet } from "../engine/comet";
import { duet, lamps, on, picture } from "../engine/finish";
import { liquid, stream } from "../engine/flow";
import { fluid, fly, jelly } from "../engine/fluid";
import { plot } from "../engine/grid";
import { PI, TAU, abs, clamp, cools, cos, exp, floor, go, hypot, max, min, mix, mod, part, round, rush, sin, smooth, spin, there, trail } from "../engine/maths";
import { type Draw, type Env, type Loader, blend, both, css, fit, tinted, unlit } from "../engine/paint";
import { type Outline, dot, filled, poly, shape, softly, turned } from "../engine/shapes";
import { along, cornering, lap, through } from "./parts";

/** It passes in front of the stack, then behind it */
export const roundTheTower: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    (() => {
      const ring: Draw = along((u) => [0.86 * sin(u * TAU), 0.12 - 0.36 * cos(u * TAU)], {
          span: 0.42,
          width: 0.09,
          path: (_, u) => [0.86 * sin(u * TAU), 0.12 - 0.36 * cos(u * TAU), 0.82 - 0.22 * cos(u * TAU)],
        }),
        up: Outline = (g) => g.rect(-1, -1, 2, 1.12),
        stack = fit(
          0.62,
          blocks(2, (x, y, k) => [0.75 + 0.16 * sin((k - (x + y) * 0.25) * TAU), 1, 0.9], 0.9, 0.7),
        );
      return both(through(up, ring), stack, through(up, ring, true));
    })(),
};

/** A drop moves house, cell by cell */
export const honeycombHop: Loader = {
  beat: 2.7,
  beats: 1,
  still: 0.05,
  make: () =>
    (() => {
      const P: [number, number][] = [[0, 0], ...Array.from({ length: 6 }, (_, i): [number, number] => go(0.58, i / 6))];
      return both(
        plot(
          P,
          0.235,
          (i, k) => {
            const at = floor(mod(k, 1) * 6) + 1;
            return [0, i === at ? 0.0 : 0];
          },
          "hex",
        ),
        fluid({
          pull: 0.1,
          bits: (k) => [
            fly(
              (u) => {
                const q = mod(u, 1) * 6,
                  m = floor(q),
                  e = rush((q - m) / 0.8),
                  A = P[1 + m],
                  B = P[1 + ((m + 1) % 6)];
                return [mix(A[0], B[0], e), mix(A[1], B[1], e)];
              },
              k,
              0.18,
              { blur: 1 } as Env,
              0,
              {},
              0.014,
            ),
            { x: 0, y: 0, r: 0.12 + 0.03 * sin(k * 6 * TAU), h: 1 },
          ],
        }),
      );
    })(),
};

/** The ticks light as it goes by, and cool */
export const dialAndComet: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    both(
      plot(
        Array.from({ length: 16 }, (_, i): [number, number, number] => [...go(0.84, i / 16), i / 16]),
        0.085,
        (i, k) => [0, trail(k - i / 16, 0.45)],
        "tall",
      ),
      lap({ span: 0.4, width: 0.105 }, 0.5),
    ),
};

/** A drop lands, and the tiles pass the blow along */
export const dropOnTheBoard: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.45,
  make: () =>
    both(
      plot(
        Array.from({ length: 15 }, (_, i): [number, number] => [((i % 5) - 2) * 0.42, 0.06 + floor(i / 5) * 0.38]),
        0.145,
        (_, k, x, y) => {
          const q = part(k) - 0.4,
            d = hypot(x, y - 0.06),
            v = smooth(0.32, 0, abs(q * 2.6 - d)) * (q > 0 ? 1 : 0) * smooth(0.6, 0.25, q);
          return [v, 0, 1 + 0.16 * v];
        },
      ),
      fluid({
        pull: 0.1,
        bits: (k) => {
          const q = part(k),
            y = mix(-0.8, -0.16, clamp(q / 0.4) ** 2),
            hit = q > 0.4 ? smooth(0.72, 0.4, q) : 0;
          return q < 0.4
            ? [jelly(0, y, 0.17 * smooth(0, 0.14, q), 0.5 * (q / 0.4) ** 2, PI / 2, 1)]
            : hit > 0.02
              ? [-1, 1].map((s) => ({ x: s * 0.5 * (1 - hit), y: -0.18 - 0.5 * sin((1 - hit) * PI) * 0.6, r: 0.11 * hit, h: 1 }))
              : [];
        },
      }),
    ),
};

/** Four tiles melt into one and come apart again */
export const meltingTiles: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.5,
  make: () =>
    (() => {
      const box = (x: number, y: number, h: number, r: number) => {
        const a = abs(x) - h + r,
          b = abs(y) - h + r;
        return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r;
      };
      return liquid({
        many: 4,
        pull: 0.2,
        shutter: 0,
        hue: (n) => (n === 0 || n === 3 ? 0 : 1),
        drop: (n, k) => {
          const e = there(part(k) * 1.02),
            [x, y] = spin([(n % 2 ? 1 : -1) * mix(0.44, 0.27, e), (n < 2 ? -1 : 1) * mix(0.44, 0.27, e)], 0);
          return [x, y, 0.3];
        },
        also: (x, y, _, k) => {
          const e = there(part(k) * 1.02),
            o = mix(0.44, 0.27, e),
            p = 0.02 + 0.26 * e;
          let d = 9;
          for (let i = 0; i < 4; i++) {
            const b = box(x - (i % 2 ? 1 : -1) * o, y - (i < 2 ? -1 : 1) * o, 0.32, mix(0.07, 0.22, e)),
              q = max(p - abs(d - b), 0) / p;
            d = min(d, b) - q * q * p * 0.25;
          }
          return d;
        },
      });
    })(),
};

/** A solid head with a tail of printed dots */
export const printedTail: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  make: () =>
    both(
      on("halftone", 22, comet({ span: 0.62, width: 0.2, taper: 0.9, path: (_, u) => go(0.74, u - 0.03) })),
      comet({ span: 0.05, width: 0.16, look: "each", hue: () => 0, path: (_, u) => go(0.74, u) }),
    ),
};

/** A comet goes round two drops that part and join */
export const ringAndDrops: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.3,
  make: () =>
    both(
      comet({ span: 0.5, width: 0.08, look: "each", hue: () => 0, path: (_, u) => go(0.88, u) }),
      liquid({
        many: 2,
        pull: 0.2,
        shutter: 0.06,
        hue: () => 1,
        drop: (n, k) => {
          const e = 0.5 + 0.5 * cos(k * TAU);
          return [...go(0.12 + 0.24 * e, n / 2 - k), 0.19];
        },
      }),
    ),
};

/** The same light on five lamps across, then eight, then more */
export const comingIntoFocus: Loader = {
  beat: 3.2,
  beats: 1,
  still: 0.1,
  make: () =>
    (() => {
      const it = comet({ span: 0.2, width: 0.17, taper: 0.7, path: (_, u) => go(0.74, u * 3) }),
        all = [5, 8, 13, 21].map((n) => on("lamps", n, it));
      return (g, k, e) => {
        const q = part(k) * 6;
        all[[0, 1, 2, 3, 2, 1][floor(q)]](g, k, e);
      };
    })(),
};

/** Tiles go round and square again on the slant */
export const roundingOff: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) => {
    for (let i = 0; i < 9; i++) {
      const x = (i % 3) - 1,
        y = floor(i / 3) - 1,
        v = 0.5 + 0.5 * cos((k - (x + y + 2) * 0.13) * TAU),
        r = mix(0.12, 0.27, v);
      g.beginPath();
      g.roundRect(x * 0.66 - r, y * 0.66 - r, r * 2, r * 2, mix(r, 0.05, v));
      g.fillStyle = css(blend(e.two, e.one, v));
      g.fill();
    }
  },
};

/** Four tiles turn and go from square to round, one after another */
export const fourMoods: Loader = {
  beat: 1.3,
  beats: 2,
  still: 0.4,
  make: () => (g, k, e) => {
    for (let i = 0; i < 4; i++) {
      const q = rush(part(k) * 1.5 - i * 0.14),
        odd = mod(floor(k) + (i === 0 || i === 3 ? 0 : 1), 2),
        v = odd ? 1 - q : q,
        x = (i % 2 ? 1 : -1) * 0.42,
        y = (i < 2 ? -1 : 1) * 0.42,
        r = 0.35;
      g.save();
      g.translate(x, y);
      g.rotate((q * TAU) / 4);
      g.beginPath();
      g.roundRect(-r, -r, r * 2, r * 2, mix(0.06, r, v));
      g.fillStyle = css(blend(e.one, e.two, v));
      g.fill();
      g.restore();
    }
  },
};

/** A drop walks from tile to tile and swallows each one */
export const wanderingDrop: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.1,
  make: () =>
    liquid({
      many: 10,
      pull: 0.17,
      shutter: 0.03,
      hue: (n) => (n === 9 ? 1 : 0),
      drop: (n, k) => {
        if (n < 9) return [((n % 3) - 1) * 0.68, (floor(n / 3) - 1) * 0.68, 0.13];
        const at = k * 4,
          m = floor(at),
          e = rush((at - m) * 1.05),
          way = [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ],
          A = way[mod(m, 4)],
          B = way[mod(m + 1, 4)];
        return [mix(A[0], B[0], e) * 0.68, mix(A[1], B[1], e) * 0.68, 0.23];
      },
    }),
};

/** Beads swell as a comet goes round outside them */
export const stringOfBeads: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    both(
      (g, k, e) => {
        for (let i = 0; i < 10; i++) {
          const q = part(k - i / 10),
            v = exp(-q * 5) * smooth(0, 0.04, q),
            [x, y] = go(0.52, i / 10);
          g.beginPath();
          dot(g, x, y, 0.05 + 0.05 * v);
          g.fillStyle = v > 0.12 ? css(e.two) : unlit(e, 0.24);
          g.fill();
        }
      },
      comet({ span: 0.4, width: 0.085, look: "each", hue: () => 0, path: (_, u) => go(0.86, u) }),
    ),
};

/** Four discs in a grid pull in to a square and push out to a clover */
export const clover: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.5,
  make: () =>
    on(
      "squares",
      9,
      shape((g, k) => {
        const e = there(part(k) * 1.02),
          a = (rush(part(k)) * TAU) / 4,
          r = mix(0.3, 0.4, e),
          o = mix(0.32, 0.38, e),
          h = mix(0.6, 0.36, e);
        for (let i = 0; i < 4; i++) {
          const [x, y] = spin(go(o * 1.18, i / 4 + 0.125), a);
          dot(g, x, y, r);
        }
        softly(
          g,
          [
            [-h, -h],
            [h, -h],
            [h, h],
            [-h, h],
          ].map((p) => spin(p, a)),
          mix(0.24, 0.05, e),
        );
      }, 0.1),
      0.11,
    ),
};

/** Two meet head on, seen through a board of tiles */
export const headOn: Loader = {
  beat: 2,
  beats: 1,
  still: 0.12,
  make: () => on("squares", 7, stream({ span: 0.34, width: 0.25, taper: 0.6, pull: 0.26, path: (n, u) => go(0.72, n ? -u : u) })),
};

/** Three lights rise up the columns of a board */
export const rise: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.5,
  make: () =>
    on(
      "squares",
      7,
      comet({
        many: 3,
        span: 0.4,
        width: 0.18,
        taper: 0.9,
        look: "each",
        path: (n, u) => {
          const q = part(u - n * 0.16);
          return [(n - 1) * 0.571, mix(1.1, -1.1, q), smooth(0, 0.1, q) * smooth(1, 0.9, q)];
        },
      }),
    ),
};

/** A light goes round the six corners, seen through a board of tiles */
export const hexagon: Loader = {
  beat: 2.7,
  beats: 1,
  still: 0.09,
  make: () => on("squares", 7, comet({ span: 0.2, width: 0.25, taper: 0.7, path: (_, u) => cornering(u, 6, 0.8) })),
};

/** Two waves cross on glowing lamps */
export const tubeWaves: Loader = {
  beat: 2,
  beats: 1,
  still: 0.4,
  make: () =>
    lamps(
      11,
      duet(11, (k) => (x, y) => {
        const d = (x + y + 1.82) / 3.64,
          lit = (q: number, long: number) => max(0, 1 - part(q) / long) ** 1.6;
        return hypot(x, y) > 0.985 ? [0, 0] : [lit(k - d * 0.8, 0.5), lit(k - (1 - d) * 0.6, 0.4)];
      }),
    ),
};

/** A disc wanes to a ring, printed in dots */
export const printedEclipse: Loader = {
  beat: 2,
  beats: 1,
  still: 0.5,
  make: () =>
    on(
      "halftone",
      19,
      picture(19, (k) => {
        let t = part(k) * 2 - 1;
        t = 1.6 * t * mix(0.42, 1, abs(t)) * Math.SQRT1_2;
        return (x, y) => clamp(0.5 - (hypot(x, y) - 0.86) * 9.5) * smooth(0.42, 0.78, hypot(x - t, y + t));
      }),
    ),
};

/** Three loops drawn in dithered pixels */
export const pixelLoops: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.4,
  make: () =>
    on(
      "dither",
      24,
      stream({
        many: 3,
        span: 0.42,
        width: 0.19,
        taper: 0.45,
        pull: 0.2,
        hue: (n) => n / 2,
        path: (n, u) => {
          const a = go(0.4, n / 3),
            b = go(0.4, n / 3 + u);
          return [a[0] - b[0], a[1] - b[1] + 0.05];
        },
      }),
    ),
};

/** Two drops join and part behind a board of tiles */
export const gridDrops: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.1,
  make: () =>
    on("squares", 7, liquid({ many: 2, pull: 0.3, shutter: 0.06, drop: (n, k) => [...go(0.5 + 0.16 * cos(k * 2 * TAU), k + n / 2), 0.36] })),
};

/** Two comets run behind a board of tiles */
export const underTheGrid: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () => on("squares", 7, comet({ many: 2, span: 0.42, width: 0.24, taper: 0.7, look: "each", path: (n, u) => go(0.74, u + n * 0.5) })),
};

/** A paper plane flies a circle and leaves a dotted line */
export const paperPlane: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) => {
    // A longer tail has more dots, not wider gaps.
    const dots = round(16 / cools());
    for (let i = 0; i < min(dots, 20); i++) filled(g, tinted(e, 1 + i / dots, 1 - i / dots), () => dot(g, ...go(0.62, k - 0.09 - i * 0.045), 0.034));
    turned(g, k * TAU, ...go(0.62, k), () => {
      for (const [side, a] of [[-1, 1], [1, 0.6]]) filled(g, tinted(e, 0, a), () => poly(g, [[0.32, 0], [-0.24, side * 0.26], [-0.12, 0]]));
    });
  },
};
