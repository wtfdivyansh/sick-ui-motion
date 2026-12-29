import { liquid } from "../engine/flow";
import { chain, fluid } from "../engine/fluid";
import { PI, TAU, abs, atan2, clamp, cos, exp, floor, go, hypot, max, min, mix, part, rush, sin, smin, smooth } from "../engine/maths";
import { type Loader, both, css } from "../engine/paint";
import { shape } from "../engine/shapes";

/** One drop that never settles, two colours turning inside it */
export const blob: Loader = {
  beat: 3,
  beats: 1,
  still: 0,
  make: () =>
    fluid({
      core: 1,
      bits: () => [],
      form: (k) => (x, y) => {
        const a = atan2(x, -y);
        return (hypot(x, y) - 0.64 - 0.075 * sin(2 * a + k * TAU) - 0.055 * sin(3 * a - k * 2 * TAU)) * 0.9;
      },
      dye: (k) => (x, y) => {
        const r = hypot(x, y);
        return clamp(0.5 + 0.62 * sin(atan2(x, -y) - k * TAU + r * 1.6) * smooth(0, 0.5, r));
      },
    }),
};

/** It flattens when it lands and stretches when it leaves */
export const bouncingDrop: Loader = {
  beat: 0.85,
  beats: 1,
  still: 0.4,
  make: () =>
    shape((g, k) => {
      const q = part(k),
        h = 4 * q * (1 - q),
        land = exp(-min(q, 1 - q) * 15),
        wide = 1 + 0.55 * land - 0.16 * abs(1 - 2 * q) * (1 - land),
        r = 0.27;
      g.ellipse(0, 0.72 - r / wide - h * 0.95, r * wide, r / wide, 0, 0, TAU);
    }, 0.1),
};

/** A drop spins until it opens into a ring, breaks into beads, and falls back together */
export const flungApart: Loader = {
  beat: 2.2,
  beats: 1,
  still: 0.5,
  make: () =>
    (() => {
      const out = (k: number) => {
        const q = part(k);
        return mix(q < 0.5 ? smooth(0, 0.5, q) : 1 - smooth(0.5, 1, q), rush(q / 0.46) * (1 - rush((q - 0.54) / 0.46)), 0.35);
      };
      return liquid({
        many: 7,
        shutter: 0.045,
        hue: () => 0,
        pull: (k) => mix(0.34, 0.03, smooth(0.45, 1, out(k))),
        drop: (n, k) => {
          const o = out(k);
          return [...go(0.66 * o, ((floor(k) + rush(part(k))) * 6 + n) / 7), mix(0.24, 0.125, o)];
        },
      });
    })(),
};

/** Liquid in a ring. It swings, goes right over the top, and settles */
export const slosh: Loader = {
  beat: 3.2,
  beats: 1,
  still: 0.15,
  make: () =>
    (() => {
      const swing = (k: number) => {
        k = part(k);
        const A = 1.5,
          W = 15,
          E = 0.36;
        if (k >= E) {
          const x = (k - E) / (1 - E);
          return TAU + A * exp(-2.6 * x) * (1 - x) ** 2 * sin(W * x);
        }
        const x = k / E;
        return TAU * x * x * (3 - 2 * x) + ((A * W * E) / (1 - E)) * x * x * (x - 1) - 22 * x * x * (1 - x) ** 3;
      };
      return both(
        (g, _, e) => {
          g.beginPath();
          g.arc(0, 0, 0.68, 0, TAU);
          g.lineWidth = 0.26;
          g.strokeStyle = css(e.one, 0.16);
          g.stroke();
        },
        fluid({
          core: 1,
          pull: 0.1,
          inside: (x, y) => abs(hypot(x, y) - 0.68) - 0.13,
          bits: (k) => {
            const at = (s: number) => swing(k - s * 0.075) - (s - 0.5) * 1.5;
            // Spread over a longer stretch there is less of it at any one place.
            return chain(28, (s) => {
              const a = at(s),
                far = abs(at(min(1, s + 0.05)) - at(max(0, s - 0.05))) / (min(1, s + 0.05) - max(0, s - 0.05));
              return [-0.68 * sin(a), 0.68 * cos(a), 0.125, 0, clamp(2.4 / max(far, 0.1), 0.5, 1)];
            });
          },
        }),
      );
    })(),
};

/** Three dots swing in, touch, and land one place on */
export const cutTheCorner: Loader = {
  beat: 1,
  beats: 1,
  still: 0,
  make: () =>
    liquid({
      many: 3,
      pull: 0.26,
      shutter: 0.13,
      hue: () => 0,
      drop: (n, k) => {
        const e = rush(part(k) / 0.9),
          near = sin(e * PI) ** 2,
          [x, y] = go(mix(0.68, 0.12, near), (n + e) / 3);
        return [x, y + 0.1, mix(0.215, 0.27, near)];
      },
    }),
};

/** The ends dive in, become one drop, and change sides */
export const squeezeThrough: Loader = {
  beat: 1.05,
  beats: 1,
  still: 0,
  make: () =>
    (() => {
      const at = (k: number) => {
        const x = mix(-0.74, 0.74, rush(part(k) / 0.86));
        return [x, smooth(0.42, 0, abs(x))];
      };
      return liquid({
        many: 2,
        pull: 0.24,
        shutter: 0.12,
        hue: () => 0,
        drop: (n, k) => {
          const [x, near] = at(k);
          return [n ? -x : x, 0, mix(0.21, 0.2, near)];
        },
        // The middle one swallows them, then shivers.
        also: (x, y, d, k) => {
          const after = part(k) - 0.55,
            wob = after > 0 ? exp(-after * 11) * sin(after * 34) * 0.22 : 0;
          return smin(d, hypot(x / (1 - wob), y / (1 + wob)) - mix(0.21, 0.36, at(k)[1]), 0.24);
        },
      });
    })(),
};
