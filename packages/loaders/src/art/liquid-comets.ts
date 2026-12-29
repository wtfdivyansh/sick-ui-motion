import { stream } from "../engine/flow";
import { chain, fluid } from "../engine/fluid";
import { PI, TAU, block, cos, floor, go, max, mix, mod, part, rush, sin, there } from "../engine/maths";
import { type Loader } from "../engine/paint";
import { wet } from "./parts";

/** Four arms of four colours whip round and curl */
export const wetPinwheel: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    fluid({
      pull: 0.2,
      core: 0.84,
      bits: (k) => {
        const e = 0.5 + 0.5 * cos(k * TAU);
        return [0, 1, 2, 3].flatMap((n) => chain(7, (s) => [...go(0.06 + 0.76 * s, n / 4 + k - s * 0.28 * e), mix(0.09, 0.15, s), n, 1]));
      },
    }),
};

/** Five drops go out and back, one petal each */
export const fivePetals: Loader = {
  beat: 2,
  beats: 1,
  still: 0.3,
  make: () =>
    wet(
      {
        many: 5,
        span: 0.24,
        width: 0.115,
        taper: 0.35,
        path: (n, u) => {
          const a = part(u),
            r = 0.78 * sin(a * PI) ** 0.9;
          return go(max(0.08, r), n / 5 + 0.2 * a + 0.0);
        },
      },
      { pull: 0.2 },
    ),
};

/** Four rush to the middle, turn as one, and leave */
export const fourCornersIn: Loader = {
  beat: 1.9,
  beats: 2,
  still: 0.5,
  make: () =>
    wet(
      {
        many: 4,
        span: 0.2,
        width: 0.15,
        taper: 0.28,
        path: (n, u) => {
          const q = part(u),
            e = rush(q / 0.46) * (1 - rush((q - 0.52) / 0.46));
          return go(mix(0.8, 0.17, e), n / 4 + 0.125 + (floor(u) + rush(q)) * 0.5);
        },
      },
      { pull: 0.22 },
    ),
};

/** Two meet in the middle, swing round, and let go */
export const pairUp: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.05,
  make: () =>
    wet(
      {
        many: 2,
        span: 0.3,
        width: 0.145,
        taper: 0.25,
        shade: () => 0,
        path: (n, u) => go(0.4 + 0.36 * cos(u * TAU), n / 2 + u * 1.0 + 0.08 * sin(u * TAU)),
      },
      { pull: 0.22 },
    ),
};

/** Two go opposite ways round a block and run through each other */
export const blockPass: Loader = {
  beat: 2,
  beats: 1,
  still: 0.15,
  make: () =>
    stream({
      many: 2,
      span: 0.32,
      width: 0.16,
      taper: 0.28,
      pull: 0.24,
      path: (n, u) => {
        const [x, y] = block(u + 0.125, 0.74, 0.36);
        return [n ? -x : x, y];
      },
    }),
};

/** The end drops swing out and knock through the rest */
export const cradle: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.2,
  make: () =>
    stream({
      many: 5,
      span: 0.13,
      width: 0.18,
      taper: 0.4,
      pull: 0.1,
      hue: (n) => n / 4,
      path: (n, u) => {
        const s = sin(u * TAU),
          a = n === 0 ? max(0, s) : n === 4 ? max(0, -s) : 0;
        return [(n - 2) * 0.32 + (n ? 1 : -1) * 0.17 * sin(a * 1.57), 0.22 - 0.55 * a * a];
      },
    }),
};

/** Three run their own loops and share the middle */
export const threeLoops: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.4,
  make: () =>
    stream({
      many: 3,
      span: 0.42,
      width: 0.15,
      taper: 0.25,
      pull: 0.2,
      hue: (n) => n / 2,
      path: (n, u) => {
        const a = go(0.4, n / 3),
          b = go(0.4, n / 3 + u);
        return [a[0] - b[0], a[1] - b[1] + 0.06];
      },
    }),
};

/** Five swing at slightly different speeds, drift apart and meet again */
export const pendulum: Loader = {
  beat: 14,
  beats: 1,
  still: 0.03,
  make: () =>
    stream({
      many: 5,
      span: 0.02,
      width: 0.15,
      taper: 0.4,
      pull: 0.15,
      hue: () => 0,
      path: (n, u) => [-0.8 + 0.4 * n, 0.7 * cos(u * TAU * (7 + n))],
    }),
};

/** Four shoot through the middle and out the other side */
export const throughTheMiddle: Loader = {
  beat: 1.2,
  beats: 2,
  still: 0.4,
  make: () =>
    stream({
      many: 4,
      span: 0.15,
      width: 0.19,
      taper: 0.35,
      pull: 0.22,
      hue: () => 0,
      path: (n, u) => go(mix(-0.74, 0.74, rush(part(u) / 0.92)) * (mod(floor(u), 2) < 0.5 ? 1 : -1), n / 4),
    }),
};

/** Four corners lift off, whirl together and land again */
export const cornerGather: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.5,
  make: () =>
    stream({
      many: 4,
      span: 0.16,
      width: 0.19,
      taper: 0.35,
      pull: 0.2,
      hue: () => 0,
      path: (n, u) => {
        const q = part(u);
        return go(mix(0.86, 0.38, rush(q / 0.46) * (1 - rush((q - 0.54) / 0.46))), (n + 0.5) / 4 + floor(u) + rush(q));
      },
    }),
};

/** Two start in opposite corners, meet and pass through */
export const meetHalfway: Loader = {
  beat: 1.1,
  beats: 2,
  still: 0.4,
  make: () =>
    stream({
      many: 2,
      span: 0.16,
      width: 0.23,
      taper: 0.35,
      pull: 0.3,
      hue: () => 0,
      path: (n, u) => {
        const e = mix(-0.6, 0.6, rush(part(u) / 0.92)) * (mod(floor(u), 2) < 0.5 === !n ? 1 : -1);
        return [e, e];
      },
    }),
};

/** One drop throws eight out and calls them back */
export const burst: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.5,
  make: () =>
    stream({
      many: 9,
      span: 0.1,
      width: 0.155,
      taper: 0.4,
      pull: 0.2,
      hue: () => 0,
      path: (n, u) => (n === 8 ? [0, 0, 1.5 - 0.5 * there(part(u) * 1.08)] : go(0.76 * there(part(n % 2 ? u : u - 0.09) * 1.08), n / 8)),
    }),
};

/** Five drops ride a wave */
export const bob: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0,
  make: () =>
    stream({
      many: 5,
      span: 0.2,
      width: 0.15,
      taper: 0.4,
      pull: 0.16,
      hue: () => 0,
      path: (n, u) => [-0.8 + 0.4 * n, 0.55 * sin((u - n * 0.12) * TAU)],
    }),
};

/** Two drops trade places, one in front and one behind */
export const pass: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.2,
  make: () =>
    stream({
      many: 3,
      span: 0.09,
      width: 0.2,
      taper: 0.35,
      pull: 0.2,
      hue: () => 0,
      path: (n, u) => {
        const q = part(u) * 2,
          s = q < 1 ? -0.33 : 0.33,
          a = rush(part(q) * 1.1) * PI + n * PI;
        return n === 2 ? [-2 * s, 0] : [s - 0.33 * cos(a), 0.34 * sin(a), 1 + 0.24 * sin(a)];
      },
    }),
};

/** Three drops leap up in turn and streak as they go */
export const hop: Loader = {
  beat: 1.3,
  beats: 1,
  still: 0.2,
  make: () =>
    stream({
      many: 3,
      span: 0.13,
      width: 0.2,
      taper: 0.35,
      pull: 0.16,
      hue: () => 0,
      path: (n, u) => {
        const q = part(u - n * 0.13) * 1.9;
        return [(n - 1) * 0.6, 0.5 - (q < 1 ? 4.4 * q * (1 - q) : 0)];
      },
    }),
};

/** Three drops spin into a ring and settle again */
export const whirl: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: () =>
    stream({
      many: 3,
      span: 0.13,
      width: 0.22,
      taper: 0.35,
      pull: 0.2,
      hue: () => 0,
      path: (n, u) => go(0.62, ((floor(u) + rush(part(u) * 1.08)) * 4 + n) / 3),
    }),
};

/** Three fall into the middle, turn as one and swing out */
export const gather: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0,
  make: () =>
    stream({
      many: 3,
      span: 0.24,
      width: 0.18,
      taper: 0.25,
      pull: 0.26,
      hue: () => 0,
      path: (n, u) => go(0.4 + 0.36 * cos(u * TAU), (u * 2 + n) / 3),
    }),
};
