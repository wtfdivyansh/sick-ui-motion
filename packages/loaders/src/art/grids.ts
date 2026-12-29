import { blocks, board, grid, xy } from "../engine/board";
import { type Spot, glide, lights, matrix, movers, onRing, plot, square, tileSize } from "../engine/grid";
import {
  PI,
  TAU,
  abs,
  ceil,
  clamp,
  cools,
  cos,
  exp,
  floor,
  go,
  hypot,
  max,
  min,
  mix,
  mod,
  part,
  round,
  round01,
  rush,
  sin,
  smooth,
  spin,
  sqrt,
  stepped,
  there,
  trail,
  wave,
} from "../engine/maths";
import { type Draw, type Env, type G, type Loader, blend, css, fit, tint, tinted, unlit } from "../engine/paint";
import { box, dot, filled, radial, turned } from "../engine/shapes";
import { lace, mosaic, porthole } from "../engine/tiles";
import {
  BRICK,
  DIAL,
  DIAMOND,
  DISC,
  G4,
  G5,
  G6,
  G7,
  HEX,
  JUMPS,
  PIPS,
  PLUS_BOARD,
  PYRAMID,
  R3,
  R4,
  R5,
  R6,
  R7,
  RINGS,
  SEEDS,
  TRIANGLES,
  WIND,
  wall,
} from "./parts";

/** A board on its point, its rows passing light down */
export const diamonds: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    board(
      G5.map(([x, y]): Spot => {
        const [a, b] = spin([x * 0.76, y * 0.76], PI / 4);
        return [a, b, 0.125];
      }),
      R5 * 0.78,
      (_, k, x, y) => {
        const v = wave(k - y * 0.55) ** 1.5;
        return { v: 0.1 + 0.9 * v, h: x > 0 ? 0 : 1, s: 0.72 + 0.42 * v };
      },
    ),
};

/** Five rows light from the top and drop away */
export const pyramid: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.4,
  make: () =>
    board(PYRAMID, 0.135, (i, k, x, y) => {
      const r = round(y / 0.36) + 2,
        v = trail(k - r * 0.12, 0.68);
      return { v, h: r % 2, s: 0.86 + 0.24 * v };
    }),
};

/** Seeds swell out from the middle in a spiral */
export const sunflower: Loader = {
  beat: 2.2,
  beats: 1,
  still: 0.1,
  make: () =>
    fit(
      0.96,
      board(SEEDS, 0.066, (i, k) => {
        const v = wave(k - sqrt(i / 48) * 0.9);
        return { o: 1, s: mix(0.4, 1.45, v), v: 1, h: v > 0.5 ? 0 : 1 };
      }),
    ),
};

/** Three rings turn at different speeds */
export const threeRingsOfTiles: Loader = {
  beat: 3,
  beats: 1,
  still: 0.1,
  make: () =>
    board(RINGS, 0.082, (i, k) => {
      if (!i) return { v: 1, h: 1, s: 1 + 0.35 * wave(k * 3) };
      const r = i < 7 ? 1 : i < 19 ? 2 : 3,
        n = i - (r === 1 ? 1 : r === 2 ? 7 : 19),
        a = n / (r * 6);
      return { v: trail((r === 2 ? -1 : 1) * k * (4 - r) - (r === 2 ? -a : a), 0.6), h: r % 2 ? 0 : 1 };
    }),
};

/** Tiles jump over each other in pairs */
export const swapPlaces: Loader = {
  beat: 1.2,
  beats: 2,
  still: 0.1,
  make: () =>
    fit(
      0.86,
      board(G4, R4, (i, k) => {
        const [x, y] = xy(i, 4),
          m = floor(k) % 2,
          q = rush(part(k) * 1.25 - y * 0.06),
          s = 1.92 / 3.68,
          pair = x % 2 ? -1 : 1,
          up = sin(q * PI) * (x % 2 ? 1 : -1);
        return { x: pair * s * q, y: up * 0.13, v: 1, h: (((x + m) % 2) + y) % 2, s: 1 - 0.18 * abs(up) * (x % 2 ? 1 : -1) };
      }),
    ),
};

/** Drops of light run down the columns */
export const lightRain: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  make: () =>
    board(G6, R6, (i, k) => {
      const [x, y] = xy(i, 6),
        v = trail(k * [1, 2, 1, 1, 2, 1][x] + [0, 0.35, 0.6, 0.2, 0.8, 0.45][x] - y / 7, 0.55);
      return { v, h: x % 2 };
    }),
};

/** Two quarters light, then the other two */
export const quartersSwap: Loader = {
  beat: 1.2,
  beats: 2,
  still: 0.3,
  make: () =>
    board(G6, R6, (i, k) => {
      const [x, y] = xy(i, 6),
        odd = (x < 3 ? 0 : 1) ^ (y < 3 ? 0 : 1),
        d = hypot((x % 3) - 1, (y % 3) - 1),
        q = rush((part(k) - d * 0.07) / 0.8),
        m = floor(k) % 2,
        v = m === odd ? 1 - q : q;
      return { v, h: odd, s: 0.7 + 0.35 * v };
    }),
};

/** Rows fall like bricks and clear when they are full */
export const fallingRows: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.5,
  make: () =>
    fit(
      0.94,
      board(
        G4,
        R4,
        (i, k) => {
          const [x, y] = xy(i, 4),
            q = part(k),
            n = 3 - y,
            t = clamp((q - n * 0.17 - x * 0.015) / 0.2),
            clear = clamp((q - 0.8 - x * 0.025) / 0.1);
          return { y: t < 1 ? -(1 - t * t) * 0.6 : 0, a: smooth(0, 0.35, t) * (1 - clear), v: 1, h: clear > 0 ? 2 : n % 2, s: 1 - 0.7 * clear };
        },
        true,
      ),
    ),
};

/** Two lights wind to the middle from opposite corners */
export const twoArmsIn: Loader = {
  beat: 2.2,
  beats: 1,
  still: 0.3,
  make: () =>
    board(G6, R6, (i, k) => {
      const a = WIND[i],
        b = WIND[35 - i],
        q = part(k) * 27,
        f = (n: number) => {
          const d = q - n * 0.5;
          return n < 18 * 2 && d > 0 && d < 8 ? (1 - d / 8) ** 1.2 : 0;
        };
      const u = a <= 35 ? f(a) : 0,
        v = b <= 35 ? f(b) : 0;
      return u > v ? { v: u, h: 0 } : { v, h: 1 };
    }),
};

/** One slant of light goes down as another comes up */
export const twoWaySweep: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.2,
  make: () =>
    board(G6, R6, (_, k, x, y) => {
      const a = trail(k - (x + y + 2) * 0.22, 0.4),
        b = trail(k + 0.5 + (x - y - 2) * 0.22, 0.4);
      return a > b ? { v: a, h: 0 } : { v: b, h: 1 };
    }),
};

/** A gust leans the tiles over, one column after another */
export const sweptAside: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.3,
  make: () =>
    fit(
      0.9,
      board(G5, R5, (_, k, x) => {
        const q = part(k - (x + 1) * 0.2),
          v = exp(-q * 4) * sin(q * 13);
        return { t: v * 0.13, x: v * 0.1, w: 1 - 0.3 * abs(v), v: 0.25 + 0.75 * exp(-q * 3) * smooth(0, 0.05, q), h: 0 };
      }),
    ),
};

/** Thin bars and square tiles trade places */
export const tallWave: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    board(G5, R5, (_, k, x, y) => {
      const v = wave(k - x * 0.34 - y * 0.16);
      return { w: mix(0.36, 1.12, v), l: mix(1.2, 0.5, v), v: 1, h: v > 0.5 ? 1 : 0 };
    }),
};

/** Tiles open into plus signs and shut */
export const plusAndDot: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) => {
    G4.forEach(([x, y], i) => {
      const [a, b] = xy(i, 4),
        v = wave(k - (a + b) * 0.1),
        w = mix(R4 * 0.92, R4 * 0.32, v),
        l = mix(R4 * 0.92, R4 * 1.18, v);
      g.beginPath();
      g.roundRect(x - l, y - w, l * 2, w * 2, R4 * 0.16);
      g.roundRect(x - w, y - l, w * 2, l * 2, R4 * 0.16);
      g.fillStyle = css(tint(e, v));
      g.fill();
    });
  },
};

/** Tiles thin out to one side, and the slope turns */
export const denseAndThin: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.1,
  make: () =>
    fit(
      0.92,
      board(G7, R7, (_, k, x, y) => {
        const [a, b] = go(1, k),
          v = clamp(0.5 + (x * a + y * b) * 0.58);
        return { s: mix(0.16, 1.32, v), v: 1, h: v > 0.5 ? 0 : 1 };
      }),
    ),
};

/** Four tiles split into sixteen, and close up again */
export const oneMakesFour: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.45,
  make: () =>
    board(G4, R4, (i, k) => {
      const v = there(part(k) * 1.02),
        [a, b] = xy(i, 4),
        X = (a % 2 ? -1 : 1) * 0.115 * (1 - v),
        Y = (b % 2 ? -1 : 1) * 0.115 * (1 - v);
      return { x: X, y: Y, s: mix(1.06, 0.95, v), v: 1, h: ((a >> 1) + (b >> 1)) % 2 ? 1 : 0 };
    }),
};

/** Tiles stretch until every row is one bar */
export const joiningHands: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.45,
  make: () =>
    fit(
      0.93,
      board(G4, R4, (i, k) => {
        const [, y] = xy(i, 4),
          v = there(clamp(part(k - y * 0.07) * 1.05));
        return { w: 1 + 0.5 * v, v: 1, h: y % 2, l: 1 - 0.24 * v };
      }),
    ),
};

/** A wave of quarter turns, corner to corner */
export const quarterTurns: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.3,
  make: () =>
    fit(
      0.94,
      board(G5, R5, (i, k) => {
        const [x, y] = xy(i, 5),
          q = rush(part(k) * 1.7 - (x + y) * 0.09);
        return { t: q / 4, s: 1 - 0.3 * sin(q * PI), v: 1, h: sin(q * PI) };
      }),
    ),
};

/** Tiles go round and square again on the slant */
export const tilesToDots: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    board(G5, R5 * 1.12, (_, k, x, y) => {
      const v = wave(k - (x - y) * 0.3);
      return { o: v, v: 1, h: v, s: mix(1.1, 0.72, v) };
    }),
};

/** A swell goes out from the middle, large to small */
export const fromTheMiddle: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    fit(
      0.93,
      board(G7, R7, (_, k, x, y) => {
        const v = wave(k - hypot(x, y) * 0.62);
        return { s: mix(0.25, 1.28, v), v: 1, h: v > 0.5 ? 0 : 1 };
      }),
    ),
};

/** Every other tile breathes in as the rest breathe out */
export const smallAndLarge: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0,
  make: () =>
    fit(
      0.93,
      board(G5, R5, (i, k) => {
        const [x, y] = xy(i, 5),
          odd = (x + y) % 2,
          v = wave(k + odd * 0.5);
        return { s: mix(0.28, 1.3, v), v: 1, h: odd };
      }),
    ),
};

/** A small far board and a large near one slide past each other */
export const twoFloors: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.1,
  make: () =>
    fit(
      0.88,
      (() => {
        const far = board(G6, R6 * 0.55, (_, k) => ({ x: 0.1 * sin(k * TAU), y: 0.1 * cos(k * TAU), v: 0.5, h: 1 })),
          near = board(grid(3), R3 * 0.62, (_, k) => ({ x: -0.13 * sin(k * TAU), y: -0.13 * cos(k * TAU), v: 1, h: 0, cast: [0.05, 0.08] }));
        return ((g, k, e) => {
          far(g, k, e);
          near(g, k, e);
        }) as Draw;
      })(),
    ),
};

/** Cards turn over in a wave, light on one side only */
export const turningCards: Loader = {
  beat: 1.6,
  beats: 2,
  still: 0.4,
  make: () =>
    fit(
      0.95,
      board(G4, R4 * 1.05, (i, k) => {
        const [x, y] = xy(i, 4),
          q = rush(part(k) * 1.55 - (x + y) * 0.09),
          odd = floor(k) % 2,
          two = q > 0.5 !== odd > 0,
          c = abs(cos(q * PI));
        return { l: max(0.06, c), s: 1 + 0.16 * sin(q * PI), h: two ? 1 : 0, v: 0.62 + 0.38 * c };
      }),
    ),
};

/** The whole board comes closer, middle first */
export const nearAndFar: Loader = {
  beat: 2,
  beats: 1,
  still: 0.3,
  make: () =>
    fit(
      0.84,
      board(G5, R5, (_, k, x, y) => {
        const d = hypot(x, y),
          v = wave(k - d * 0.22),
          z = 0.72 + 0.5 * v;
        return { x: x * (z - 1) * 0.7, y: y * (z - 1) * 0.7, s: 0.45 + 0.75 * v, v: 0.15 + 0.85 * v, h: v > 0.5 ? 0 : 1 };
      }),
    ),
};

/** The middle block shoots up and the rest follow */
export const middleFirst: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.3,
  make: () =>
    blocks(5, (x, y, k) => {
      const d = hypot(x - 2, y - 2),
        q = part(k - d * 0.09),
        v = q < 0.5 ? sin(q * TAU) : 0;
      return [0.04 + 0.52 * v * (1 - d * 0.16), d < 0.5 ? 1 : 0, 0.3 + 0.7 * v];
    }),
};

/** Blocks rise and fall in a wave, seen from the corner */
export const city: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.1,
  make: () =>
    blocks(5, (x, y, k) => {
      const v = wave(k - (x + y) * 0.11);
      return [0.05 + 0.42 * v, v > 0.5 ? 0 : 1, 0.55 + 0.45 * abs(2 * v - 1)];
    }),
};

/** Keys go down one after another and spring back */
export const piano: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.2,
  make: () =>
    board(G4, R4 * 1.08, (i, k) => {
      const [x, y] = xy(i, 4),
        q = part(k - (x + y * 0.5) * 0.13),
        d = q < 0.1 ? q / 0.1 : q < 0.45 ? 1 - rush((q - 0.1) / 0.35) : 0;
      return { z: 0.13 * (1 - d), v: 0.3 + 0.7 * d, h: d > 0.35 ? 1 : 0, y: 0.06 };
    }),
};

/** Tiles stand up off the page as a wave goes under them */
export const raisedWave: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    fit(
      0.95,
      board(G5, R5, (_, k, x, y) => {
        const v = wave(k - (x + y) * 0.32) ** 1.6;
        return { v, h: 0, z: 0.17 * v, y: 0.05 };
      }),
    ),
};

/** Rows slide past each other and line up */
export const shiftingRows: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.1,
  make: () =>
    (() => {
      const s = 2 / 4.7,
        r = tileSize(5);
      return (g: G, k: number, e: Env) => {
        g.save();
        g.beginPath();
        g.rect(-1, -1, 2, 2);
        g.clip();
        for (let y = 0; y < 5; y++)
          for (let x = -1; x < 7; x++) {
            const e2 = rush(part(k) * 1.3 - y * 0.07) * 2,
              at = y % 2 ? x - e2 : x + e2,
              X = (mod(at + 1, 6) - 1 - 2) * s,
              h = mod(x, 2);
            if (x < 0 || x > 5) continue;
            g.beginPath();
            if (e.round) dot(g, X, (y - 2) * s, r * 1.1);
            else g.roundRect(X - r, (y - 2) * s - r, r * 2, r * 2, r * 0.2);
            g.fillStyle = css(tint(e, h));
            g.fill();
          }
        g.restore();
      };
    })(),
};

/** Four blocks, each spinning against the next */
export const fourLittleSpinners: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(square(6), tileSize(6), (i, k) => {
      const x = i % 6,
        y = floor(i / 6),
        q = (x < 3 ? 0 : 1) + (y < 3 ? 0 : 2),
        u = (x % 3) - 1,
        v = (y % 3) - 1,
        way = q === 0 || q === 3 ? 1 : -1;
      if (!u && !v) return [0, 0];
      const t = trail(
        way * (k + (way < 0 ? 0 : 0)) * 1 - way * 0 + (way > 0 ? -round01(u, v) : -part(-0) + round01(u, v)) * (way > 0 ? 1 : -1) * -1 * -1,
        0.62,
      );
      return way > 0 ? [t, 0] : [0, trail(k + round01(u, v), 0.62)];
    }),
};

/** One light bounces off the walls, its trail behind it */
export const pinball: Loader = {
  beat: 3.6,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(square(6), tileSize(6), (i, k) => {
      const x = i % 6,
        y = floor(i / 6);
      let a = 0,
        b = 0;
      for (let m = 0; m < 14; m++) {
        const t = k * 30 - (m * 0.5) / cools(),
          X = wall(t, 5),
          Y = wall(t * (2 / 3) + 1, 5),
          v = max(0, 1 - abs(X - x) * 1.05) * max(0, 1 - abs(Y - y) * 1.05);
        if (m < 3) a = max(a, v * (1 - m * 0.12));
        else b = max(b, v * (1 - m / 14) * 0.9);
      }
      return [a, b];
    }),
};

/** Two beams go corner to corner and cross */
export const crossingBeams: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.3,
  make: () =>
    plot(square(6), tileSize(6), (_, k, x, y) => {
      const q = mix(-1.75, 2.6, part(k)),
        f = (d: number) => (d > 0 ? smooth(1.1 / cools(), 0, d) ** 1.5 : smooth(-0.25, 0, d));
      return [f(q - (x + y) * 0.72), f(q - (x - y) * -0.72) * 0.98];
    }),
};

/** Five slats turn over one after another */
export const blinds: Loader = {
  beat: 1.5,
  beats: 2,
  still: 0.4,
  make: () => (g, k, e) => {
    for (let i = 0; i < 5; i++) {
      const q = rush(part(k) * 1.6 - i * 0.14),
        odd = floor(k) % 2 > 0,
        c = tint(e, q > 0.5 !== odd ? 1 : 0),
        w = 0.13 * max(0.1, abs(1 - 2 * q)),
        x = (i - 2) * 0.39;
      g.beginPath();
      g.roundRect(x - w, -0.82, w * 2, 1.64, e.round ? min(w, 0.13) : 0.035);
      g.fillStyle = css(c);
      g.fill();
    }
  },
};

/** Chevrons climb, one colour after the other */
export const arrowheads: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(square(5), tileSize(5), (i, k) => {
      const x = abs((i % 5) - 2),
        y = floor(i / 5),
        f = (o: number) => {
          const d = part(k + (y - x) / 8 + o);
          return smooth(0.3, 0.02, d);
        };
      return [f(0), f(0.5)];
    }),
};

/** The outer frame turns one way, the inner one back */
export const twoFrames: Loader = {
  beat: 2,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(square(6), tileSize(6), (_, k, x, y) => {
      const r = round(max(abs(x), abs(y)) / (2 / 5.7) - 0.5),
        a = round01(x, y);
      return r === 2
        ? [max(trail(k - a, 0.4), trail(k - a + 0.5, 0.4)), 0]
        : r === 1
          ? [0, max(trail(-k + a, 0.4), trail(-k + a + 0.5, 0.4))]
          : [0, 0];
    }),
};

/** Tiles swell in a slanting wave */
export const bigAndSmall: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(
      square(5),
      tileSize(5),
      (_, k, x, y) => {
        const v = 0.5 + 0.5 * cos((k - (x + y) * 0.32) * TAU);
        return v > 0.5 ? [1, 0, mix(0.3, 1.2, v)] : [0, 1, mix(0.3, 1.2, v)];
      },
      "tile",
      0,
    ),
};

/** One gap goes round, and the tiles follow it */
export const slidingPuzzle: Loader = {
  beat: 3.2,
  beats: 1,
  still: 0.05,
  make: () =>
    (() => {
      const R = [0, 1, 2, 5, 8, 7, 6, 3],
        s = 2 / 2.7,
        at = (c: number): [number, number] => [((c % 3) - 1) * s, (floor(c / 3) - 1) * s];
      return glide(
        square(3),
        tileSize(3),
        8,
        (i, k) => {
          if (i === 7) return [0, 0, 1];
          // The gap goes back one place a step, so every tile gets its turn again seven steps later.
          const step = floor(k * 8),
            turns = ceil((step - i) / 7),
            q = mod(step - i, 7) ? 0 : clamp((k * 8 - step) / 0.9),
            A = at(R[mod(i + 1 - turns, 8)]),
            B = at(R[mod(i - turns, 8)]);
          return [mix(A[0], B[0], rush(q)), mix(A[1], B[1], rush(q)), sin(q * PI)];
        },
        0.012,
      );
    })(),
};

/** Light beats out along four arms */
export const pulsePlus: Loader = {
  beat: 1.3,
  beats: 1,
  still: 0.3,
  make: () =>
    plot(PLUS_BOARD, tileSize(5), (_, k, x, y) => {
      const r = max(abs(x), abs(y)) / 0.4255,
        v = trail(k - r * 0.13, 0.62),
        w = trail(k + 0.5 - r * 0.13, 0.62);
      return abs(x) > 0.1 && abs(y) > 0.1 ? [0, w] : [v, r < 0.5 ? w * 0.9 : 0];
    }),
};

/** The board swaps its two colours, tile by tile */
export const tradeSquares: Loader = {
  beat: 1.4,
  beats: 2,
  still: 0.4,
  make: () =>
    plot(square(4), tileSize(4), (i, k, x, y) => {
      const q = rush(part(k) * 1.5 - hypot(x, y) * 0.32),
        odd = (i + floor(i / 4) + floor(k)) % 2 > 0,
        was = odd ? 0 : 1,
        now = 1 - was,
        c = q < 0.5 ? was : now;
      return [c ? 0 : 1, c ? 1 : 0, max(0.05, abs(1 - 2 * q)), 0];
    }),
};

/** Two knights hop round the board */
export const knightsMove: Loader = {
  beat: 3.2,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(square(3), tileSize(3), (i, k) => {
      if (i === 4) return [0, 0];
      const s = JUMPS[i > 4 ? i : i] ?? 0,
        f = (o: number) => {
          const q = mod(k * 8 - s + o, 8);
          return q < 2.4 ? (q < 1 ? smooth(0, 0.14, q) : (1 - (q - 1) / 1.4) ** 1.5) : 0;
        };
      return [f(0), f(4)];
    }),
};

/** Five columns rise and fall like sound */
export const levels: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(square(5), tileSize(5), (i, k) => {
      const x = i % 5,
        y = 4 - floor(i / 5),
        h = 2.6 + 1.5 * sin((k + x * 0.23) * TAU) + 0.8 * sin((k * 2 + x * 0.41) * TAU),
        v = clamp(h - y);
      return y >= 3 ? [0, v] : [v * 0.95, 0];
    }),
};

/** A bar of light turns like a propeller */
export const roundBoard: Loader = {
  beat: 1.6,
  beats: 2,
  still: 0.1,
  make: () =>
    plot(DISC, tileSize(7), (_, k, x, y) => {
      const [u, v] = spin([x, y], -k * PI),
        r = hypot(x, y);
      return r < 0.05
        ? [1, 0]
        : u > 0
          ? [smooth(0.3, 0.04, abs(v)) + 0.45 * smooth(0.6, 0, abs(v)) * (v > 0 ? 0 : 1), 0]
          : [0, smooth(0.3, 0.04, abs(v)) + 0.45 * smooth(0.6, 0, abs(v)) * (v > 0 ? 1 : 0)];
    }),
};

/** Light slides along each course, the other way each time */
export const brickWall: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.2,
  make: () =>
    plot(
      BRICK,
      0.165,
      (i, k, x, y) => {
        const row = round(y / 0.36) + 2,
          v = trail(k * 1 - (row % 2 ? -x : x) * 0.42 - row * 0.12, 0.6);
        return row % 2 ? [0, v] : [v, 0];
      },
      "wide",
    ),
};

/** A big triangle lights up row by row */
export const triangles: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.4,
  make: () =>
    plot(
      TRIANGLES,
      0.135,
      (i, k) => {
        const row = floor(sqrt(i)),
          v = trail(k - row * 0.13 - (i - row * row) * 0.02, 0.72);
        return (i - row * row) % 2 ? [0, v] : [v, 0];
      },
      "up",
    ),
};

/** Twelve tiles one way, six the other */
export const dial: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(
      DIAL,
      0.115,
      (i, k) => (i < 12 ? [trail(k - i / 12, 0.6), 0] : [0, trail(-k + (i - 12) / 6 + 0.001, 0.7)]),
      (i) => (i < 12 ? "tall" : "tile"),
    ),
};

/** Rings of light step out of the middle */
export const diamondBoard: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.3,
  make: () =>
    plot(DIAMOND, 0.105, (_, k, x, y) => {
      const r = round((abs(x) + abs(y)) / 0.29),
        v = trail(k - r * 0.16, 0.7);
      return r % 2 ? [0, v] : [v, 0];
    }),
};

/** Light goes round the comb, the middle answers */
export const honeycomb: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    plot(
      HEX,
      0.158,
      (_, k, x, y) => {
        const r = hypot(x, y);
        return r < 0.1
          ? [0, 0.35 + 0.6 * (0.5 + 0.5 * cos(k * 2 * TAU)) ** 2]
          : r < 0.5
            ? [0, trail(k * -1 + round01(x, y), 0.6)]
            : [trail(k - round01(x, y), 0.62), 0];
      },
      "hex",
    ),
};

/** Four small wheels that turn against their neighbours */
export const mirrors: Loader = {
  beat: 1,
  beats: 4,
  still: 0,
  make: () =>
    movers(
      4,
      8,
      (i, k) => {
        const q = i % 4,
          x = q % 2,
          y = floor(q / 2),
          way = x === y ? 1 : -1,
          a = k + (i > 3 ? 2 : 0),
          m = mod(floor(a), 4),
          e = rush(part(a) * 1.05),
          at = [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
          ],
          A = at[mod(way * m, 4)],
          B = at[mod(way * (m + 1), 4)];
        return [x * 2 + mix(A[0], B[0], e), y * 2 + mix(A[1], B[1], e), i > 3 ? 1 : 0];
      },
      0.1,
    ),
};

/** Three frames light up from the outside in */
export const closingIn: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.1,
  make: () =>
    lights(6, (x, y, k) => {
      const r = max(abs(x), abs(y)) - 0.5,
        v = trail(k - (2 - r) * 0.2, 0.85);
      return r === 1 ? [0, v] : [v, 0];
    }),
};

/** Counts itself up, one to six */
export const dice: Loader = {
  beat: 0.8,
  beats: 6,
  still: 4,
  make: () =>
    lights(3, (x, y, k) => {
      const n = floor(mod(k, 6)),
        e = smooth(0, 0.25, part(k)),
        id = (y + 1) * 3 + x + 1,
        now = PIPS[n].includes(id) ? 1 : 0,
        was = PIPS[mod(n - 1, 6)].includes(id) ? 1 : 0,
        a = now * e,
        b = was * (1 - e);
      return n % 2 ? [b, a] : [a, b];
    }),
};

/** Two pairs hurry round the edge */
export const pairs: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.1,
  make: () =>
    movers(
      4,
      4,
      (i, k) => {
        const pair = floor(i / 2),
          a = k * 4 + pair * 2,
          m = floor(a),
          e = rush((a - m) * 1.1 - (i % 2) * 0.1) * 3,
          at = (s: number, d: number): [number, number] => {
            s = mod(s, 4);
            return s === 0 ? [d, 0] : s === 1 ? [3, d] : s === 2 ? [3 - d, 3] : [0, 3 - d];
          };
        const d = e - (i % 2 ? 1 : 0);
        const p = d >= 0 ? at(m, d) : at(m - 1, 3 + d);
        return [...p, pair];
      },
      0.045,
      (i, j) => i % 3 === 0 || j % 3 === 0,
    ),
};

/** Rows drop into place, then the whole pile falls out */
export const stackUp: Loader = {
  beat: 2.8,
  beats: 1,
  still: 0.6,
  make: () =>
    movers(
      4,
      16,
      (i, k) => {
        const row = floor(i / 4),
          q = part(k),
          land = 3 - row,
          t = (q - row * 0.13 - (i % 4) * 0.012) / 0.24,
          out = rush((q - 0.74 - (i % 4) * 0.012) / 0.22);
        return [
          i % 4,
          mix(-1.2, land, rush(t)) + out * 5,
          row % 2,
          t > 0 && out < 0.97 ? smooth(-1.1, -0.4, mix(-1.2, land, rush(t))) * smooth(3.9, 3.2, mix(-1.2, land, rush(t)) + out * 5) : 0,
        ];
      },
      0.03,
    ),
};

/** Tiles flip to their other colour, corner to corner */
export const turnOver: Loader = {
  beat: 1.5,
  beats: 2,
  still: 0.4,
  make: () =>
    lights(4, (x, y, k) => {
      const q = rush(part(k) * 1.6 - (x + y + 3) * 0.1),
        odd = mod(floor(k), 2) > 0,
        two = q > 0.5 !== odd;
      return [two ? 0 : 1, two ? 1 : 0, max(0.04, abs(1 - 2 * q))];
    }),
};

/** Light opens from each corner in turn */
export const fourCorners: Loader = {
  beat: 3.2,
  beats: 1,
  still: 0.08,
  make: () =>
    lights(5, (x, y, k) => {
      let a = 0,
        b = 0;
      for (let i = 0; i < 4; i++) {
        const [cx, cy] = [
            [-2, -2],
            [2, -2],
            [2, 2],
            [-2, 2],
          ][i],
          q = part(k - i / 4),
          v = smooth(1.1, 0.1, abs(max(abs(x - cx), abs(y - cy)) - q * 13)) * smooth(0.42, 0.12, q);
        if (i % 2) b = max(b, v);
        else a = max(a, v);
      }
      return [a, b];
    }),
};

/** Two run the same winding path, always half a lap apart */
export const snake: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.1,
  make: () =>
    (() => {
      const way = [0, 1, 2, 3, 15, 6, 5, 4, 14, 7, 8, 9, 13, 12, 11, 10];
      return lights(4, (x, y, k) => {
        const n = way[(y + 1.5) * 4 + x + 1.5] / 16;
        return [trail(k - n, 0.42), trail(k - n + 0.5, 0.42)];
      });
    })(),
};

/** A sliding puzzle: whoever is next to the gap moves into it */
export const slot: Loader = {
  beat: 2.8,
  beats: 7,
  still: 0,
  make: () =>
    (() => {
      const way = [
        [0, 0],
        [1, 0],
        [2, 0],
        [2, 1],
        [2, 2],
        [1, 2],
        [0, 2],
        [0, 1],
      ];
      return movers(
        3,
        7,
        (n, k) => {
          const t = k * 8 + 7 - n,
            m = floor(t / 7),
            f = t - m * 7,
            at = mod(n + m + rush(min(1, f)) - 1, 8),
            s = floor(at),
            a = way[s],
            b = way[(s + 1) % 8];
          return [mix(a[0], b[0], at - s), mix(a[1], b[1], at - s), f < 1 ? sin(rush(f) * PI) : 0];
        },
        0.05,
      );
    })(),
};

/** The outside dashes one way, the inside the other */
export const twoLanes: Loader = {
  beat: 2.2,
  beats: 1,
  still: 0.12,
  make: () =>
    movers(
      5,
      4,
      (n, k) => {
        const h = n < 2 ? 2 : 1,
          a = k * 4 + (n % 2) * 2,
          m = floor(a),
          [x, y] = spin([mix(-h, h, rush((a - m) * 1.08)), -h], (m * TAU) / 4);
        return [(n > 1 ? -x : x) + 2, y + 2, n < 2 ? 0 : 1];
      },
      0.075,
      (i, j) => i !== 2 || j !== 2,
    ),
};

/** Four shoot through the middle, then the corners do */
export const crossfire: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.12,
  make: () =>
    movers(
      5,
      8,
      (n, k) => {
        const q = part(k) * 2,
          a = rush(q * 1.06) * 4,
          b = rush((q - 1) * 1.06) * 4,
          [x, y] = [
            [2, a],
            [2, 4 - a],
            [a, 2],
            [4 - a, 2],
            [b, b],
            [4 - b, 4 - b],
            [4 - b, b],
            [b, 4 - b],
          ][n];
        return [x, y, n < 4 ? 0 : 1];
      },
      0.09,
    ),
};

/** Rows slide past each other, then the columns do */
export const slidingRows: Loader = {
  beat: 1.8,
  beats: 2,
  still: 0,
  make: () =>
    (() => {
      // More tiles than fit, so that what goes out on one side comes in on the other.
      const all = movers(
        4,
        32,
        (n, k) => {
          const j = floor(n / 4) - 2,
            i = mod(j, 2) + (n % 4) * 2 - 2,
            way = mod(j, 2) ? -1 : 1,
            back = mod(floor(k), 2),
            q = part(k) * 2,
            x = rush(min(1, q * 1.12)),
            y = q < 1 ? 0 : rush(min(1, (q - 1) * 1.12));
          return [i + way * (back ? 1 - x : x), j - way * (back ? 1 - y : y), mod(j, 2)];
        },
        0.1,
      );
      return (g, k, e) => {
        g.beginPath();
        g.rect(-1, -1, 2, 2);
        g.clip();
        all(g, k, e);
      };
    })(),
};

/** Rows in one colour and columns in the other pass through each other */
export const plaid: Loader = {
  beat: 2,
  beats: 1,
  still: 0.3,
  make: () => lights(6, (x, y, k) => [trail(k - (x + 2.5) / 6, 0.55), trail(k + 0.25 - (y + 2.5) / 6, 0.55)]),
};

/** Drops land here and there and their rings cross */
export const raindrops: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.3,
  make: () =>
    lights(7, (x, y, k) => {
      const out = [0, 0];
      [
        [-2, -2],
        [2, 0],
        [-1, 2],
      ].forEach(([a, b], i) => {
        const q = part(k - i / 3);
        out[i % 2] = max(out[i % 2], smooth(1.15, 0.2, abs(hypot(x - a, y - b) - q * 6.5)) * smooth(0.85, 0.1, q));
      });
      return [out[0], out[1]];
    }),
};

/** Four lights wind out from the middle together */
export const fourArms: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.4,
  make: () =>
    lights(7, (x, y, k) => {
      const r = max(abs(x), abs(y));
      if (!r) return [trail(k, 0.4), 0];
      const a = round01(x + 1e-4, y + 1e-4) * 4 - 0.5,
        v = trail(k - r * 0.17 - part(a) * 0.17, 0.4);
      return mod(floor(a), 2) ? [0, v] : [v, 0];
    }),
};

/** Two waves start in opposite corners and pass through each other */
export const meetingWaves: Loader = {
  beat: 2,
  beats: 1,
  still: 0.4,
  make: () =>
    lights(5, (x, y, k) => {
      const d = (x + y + 4) / 8;
      return [trail(k - d * 0.72, 0.4), trail(k - (1 - d) * 0.72, 0.4)];
    }),
};

/** Two sets of squares trade places. One shrinks as the other grows */
export const trade: Loader = {
  beat: 1.05,
  beats: 2,
  still: 0,
  make: () =>
    lights(5, (x, y, k) => {
      const q = rush(part(k) * 1.35 - hypot(x, y) * 0.09),
        one = !mod(x + y, 2),
        v = mod(x + y + floor(k), 2) ? q : 1 - q,
        a = mix(0.22, 1, v);
      return [one ? a : 0, one ? 0 : a, mix(0.4, 1.06, v)];
    }),
};

/** Four corners light up in turn, two by two */
export const corners: Loader = {
  beat: 2,
  beats: 1,
  still: 0.05,
  make: () =>
    matrix((x, y, k) => {
      if (!x || !y) return [0, 0];
      const n = y < 0 ? (x < 0 ? 0 : 1) : x > 0 ? 2 : 3,
        v = trail(k - n / 4 - (abs(x) + abs(y) - 2) * 0.03, 0.55);
      return n % 2 ? [0, v] : [v, 0];
    }),
};

/** Two waves cross and part again */
export const doubleWave: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    matrix((x, y, k) => {
      let v = 0,
        w = 0;
      for (let i = 0; i < 6; i++) {
        const s = i / 6,
          at = 1.9 * sin((k - s * 0.1 + x * 0.13) * TAU);
        v = max(v, (1 - s) * smooth(1, 0.15, abs(y - at)));
        w = max(w, (1 - s) * smooth(1, 0.15, abs(y + at)));
      }
      return [v, w];
    }),
};

/** One laps the edge at twice the speed of the other */
export const overtake: Loader = {
  beat: 2.8,
  beats: 1,
  still: 0.4,
  make: () =>
    matrix((x, y, k) => {
      const a = onRing(x, y, 2);
      return a < 0 ? [0, 0] : [trail(k - a, 0.22), trail(2 * k - a + 0.5, 0.5)];
    }),
};

/** One line of light, crossing itself in the middle */
export const eight: Loader = {
  beat: 2,
  beats: 1,
  still: 0.2,
  make: () =>
    (() => {
      // Up and round the top in one colour, down and round the bottom in the other.
      const way = [
          [0, 0],
          [1, 1],
          [1, 2],
          [0, 2],
          [-1, 2],
          [-1, 1],
        ],
        at = (x: number, y: number) => way.findIndex(([a, b]) => a === x && b === y);
      return matrix((x, y, k) => {
        const n = at(x, -y),
          m = at(x, y);
        return [n < 0 ? 0 : trail(k - n / 12, 0.55), m < 0 ? 0 : trail(k - (m + 6) / 12, 0.55)];
      });
    })(),
};

/** Opens from the middle, closes from the edge */
export const breath: Loader = {
  beat: 2.2,
  beats: 1,
  still: 0.15,
  make: () =>
    matrix((x, y, k) => {
      const d = hypot(x, y) / 2.83;
      return [trail(k - d * 0.26, 0.4), trail(k - 0.5 - (1 - d) * 0.26, 0.4)];
    }),
};

/** A wave from one corner, then one from the other */
export const twoTides: Loader = {
  beat: 2.2,
  beats: 1,
  still: 0.2,
  make: () =>
    matrix((x, y, k) => {
      const d = (x + y + 4) / 8;
      return [trail(k - d * 0.34, 0.36), trail(k - 0.5 - (1 - d) * 0.34, 0.36)];
    }),
};

/** Winds into the middle in one colour, back out in the other */
export const inAndBack: Loader = {
  beat: 2.8,
  beats: 1,
  still: 0.3,
  make: () =>
    matrix((x, y, k) => {
      const r = max(abs(x), abs(y)),
        n = (r > 1.5 ? onRing(x, y, 2) * 16 : r > 0.5 ? 16 + onRing(x, y, 1) * 8 : 24) / 52;
      return [trail(k - n, 0.3), trail(k - (1 - n) + 0.02, 0.3)];
    }),
};

/** One runs half the edge and hands over to the other */
export const relay: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.3,
  make: () =>
    matrix((x, y, k) => {
      const a = onRing(x, y, 2),
        v = a < 0 ? 0 : trail(k - a, 0.6);
      return a < 0.499 ? [v, 0] : [0, v];
    }),
};

/** Two beams, half a turn apart */
export const twoHands: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.1,
  make: () =>
    matrix((x, y, k) => {
      if (!x && !y) return [0, 0];
      const u = k + 0.05 * sin(k * 2 * TAU) - round01(x, y);
      return [trail(u, 0.42), trail(u + 0.5, 0.42)];
    }),
};

/** Two beams go round, and the tiles swell and lean as they pass */
export const swellingHands: Loader = {
  beat: 2.3,
  beats: 1,
  still: 0.1,
  make: () => (g, k, e) => {
    const q = part(k * 4),
      u = (floor(k * 4) + mix(q, q * q * q * (q * (q * 6 - 15) + 10), 0.55)) / 4,
      lit = (q: number) => max(max(0, 1 - q / 0.46) ** 1.7, smooth(0.9, 1, q));
    for (let i = 0; i < 36; i++) {
      const x = (i % 6) - 2.5,
        y = floor(i / 6) - 2.5,
        a = round01(x, y),
        p = lit(part(u - a)),
        w = lit(part(u - a + 0.5)),
        m = max(p, w),
        d = hypot(x, y),
        h = mix(0.05, 0.108, m);
      turned(g, m * 0.3, x * 0.245 - (y / d) * m * 0.05, y * 0.245 + (x / d) * m * 0.05, () => {
        g.beginPath();
        if (e.round) dot(g, 0, 0, h * 1.1);
        else g.roundRect(-h, -h, h * 2, h * 2, h * 0.2);
        g.fillStyle = css(blend(e.one, e.two, smooth(-0.12, 0.12, w - p)), mix(0.2, 1, m));
        g.fill();
      });
    }
  },
};

/** Fills along a spiral to the centre, then unwinds */
export const windIn: Loader = {
  beat: 2.9,
  beats: 1,
  still: 0.3,
  make: () =>
    (() => {
      const way = [0, 1, 2, 3, 4, 15, 16, 17, 18, 5, 14, 23, 24, 19, 6, 13, 22, 21, 20, 7, 12, 11, 10, 9, 8];
      return matrix(
        (x, y, k) => {
          const n = way[(y + 2) * 5 + x + 2],
            t = floor(k * 58 + 0.001),
            since = t - n,
            gone = since - 28;
          return [since < 0 ? 0 : gone < 0 ? (since < 3 ? 1 : 0.72) : ([0.5, 0.3, 0.14][gone] ?? 0), 0];
        },
        { step: 0.439, size: 0.122, glow: 0 },
      );
    })(),
};

/** Dots fall in and pile up until it's full, then drop out */
export const stack: Loader = {
  beat: 4,
  beats: 1,
  still: 0.5,
  make: () =>
    matrix(
      (x, y, k) => {
        const X = x + 2,
          Y = y + 2,
          t = floor(k * 64 + 0.001);
        if (t >= 54) {
          const gone = t - 54;
          return [Y < gone - 2 ? 0 : Y < gone - 1 ? 0.18 : Y < gone ? 0.45 : 1, 0];
        }
        let v = 0;
        for (let n = X; n < 25; n += 5) {
          const land = 4 - floor(n / 5),
            at = t - n * 2;
          if (at < 0) continue;
          if (at >= land) {
            if (Y === land) v = 1;
          } else v = max(v, Y === at ? 1 : Y === at - 1 ? 0.4 : Y === at - 2 ? 0.15 : 0);
        }
        return [v, 0];
      },
      { step: 0.439, size: 0.122, glow: 0 },
    ),
};

const WINDOW = porthole(6);
/** Light and shade lean round a board cut to a circle */
export const roundWindow: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    mosaic(WINDOW, ({ x, y }, k) => {
      const [a, b] = go(1, k),
        v = x * a + y * b;
      return [smooth(0.12, 0.7, v), smooth(0.12, 0.7, -v)];
    }),
};

const LACE = lace(2);
/** Leaves light in three directions by turns, and a star turns in the net */
export const laceStar: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    mosaic(LACE, ({ ring, d }, k) => {
      const v = trail(k - ring / 3 - d * 0.32, 0.7),
        s = 0.86 + 0.16 * v;
      return abs(cos(d * 5)) > 0.62 ? [v, 0, s] : [0, v, s];
    }),
};

const LENS_DOTS = Array.from({ length: 81 }, (_, i) => [((i % 9) - 4) * 0.225, (floor(i / 9) - 4) * 0.225]).filter(([x, y]) => hypot(x, y) < 0.95);
/** A magnifying glass goes round over a field of dots */
export const lens: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.1,
  make: () =>
    fit(0.92, (g, k, e) => {
      const [X, Y] = go(0.44, k);
      for (const [x, y] of LENS_DOTS) {
        const d = hypot(x - X, y - Y),
          v = smooth(0.62, 0, d),
          // Halfway in, the dots are pushed out the most.
          out = (0.336 * v * (1 - v)) / (d + 0.01);
        filled(g, tinted(e, 1 - v, 0.3 + 0.7 * smooth(0, 0.4, v)), () => dot(g, x + (x - X) * out, y + (y - Y) * out, 0.04 + 0.11 * v));
      }
    }),
};

/** How far the edge of a shape is at an angle: a square, the same on its point, and a circle. */
const FLAT = (a: number) => 0.9 / max(abs(sin(a * TAU)), abs(cos(a * TAU))),
  POINTED = (a: number) => 1.1 / (abs(sin(a * TAU)) + abs(cos(a * TAU))),
  ROUND = () => 1;
const morphed = (g: G, colour: string, x: number, y: number, r: number, to: (a: number) => number, v: number) => {
  if (r < 0.004) return;
  g.save();
  g.translate(x, y);
  filled(g, colour, () => radial(g, (a) => r * mix(FLAT(a), to(a), v), 0, 48));
  g.restore();
};
/** Two colours of tiles slide past each other, and change shape on the way */
export const checkersCross: Loader = {
  beat: 1.3,
  beats: 2,
  still: 0.1,
  make: () => (g, k, e) => {
    const gone = stepped(k, 0.25) * 0.46,
      v = there(clamp(part(k) * 1.04));
    for (let i = 0; i < 8; i++) {
      const row = floor(i / 2),
        x = ((i % 2) * 2 + (row % 2) - 1.5) * 0.46,
        y = (row - 1.5) * 0.46;
      // What leaves on one side comes back in on the other.
      [x + gone, x + 0.46 - gone].forEach((at, n) => {
        const X = mod(at + 0.92, 1.84) - 0.92;
        morphed(g, tinted(e, n), X, y, mix(0.215, 0.16, v) * smooth(0.92, 0.8, abs(X)), n ? ROUND : POINTED, v);
      });
    }
  },
};

const RIM = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
/** Two groups of three walk round the rim, two places at a time */
export const cornerWalk: Loader = {
  beat: 1,
  beats: 4,
  still: 0.1,
  make: () => (g, k, e) => {
    for (let i = 0; i < 9; i++) filled(g, unlit(e, 0.12), () => box(g, ((i % 3) - 1) * 0.6, (floor(i / 3) - 1) * 0.6, 0.27, 0.27, 0.054));
    const t = clamp(part(k) / 0.75);
    for (let i = 0; i < 6; i++) {
      const n = i % 3,
        group = floor(i / 3),
        // The one in front leaves first.
        w = clamp(rush(t) * 1.5 - (2 - n) * 0.25),
        s = floor(k) * 2 + group * 4 + n + 2 * w,
        [x, y] = RIM[mod(floor(s), 8)],
        [X, Y] = RIM[mod(floor(s) + 1, 8)],
        v = sin(w * PI);
      morphed(g, tinted(e, group + n * 0.25), mix(x, X, part(s)) * 0.6, mix(y, Y, part(s)) * 0.6, mix(0.29, 0.23, v), ROUND, v);
    }
  },
};
