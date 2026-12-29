import { PI, TAU, abs, clamp, cos, ease, floor, go, max, mix, part, pulse, rush, sin, spin, sqrt, there } from "../engine/maths";
import { type Loader } from "../engine/paint";
import { arch, bar, bite, box, dot, poly, radial, shape, softly, turned } from "../engine/shapes";

/** A square rolls round another of its own size */
export const roundTheBlock: Loader = {
  beat: 0.62,
  beats: 4,
  still: 0,
  make: () =>
    shape((g, k) => {
      const h = 0.29,
        m = floor(k) % 4,
        q = rush(part(k) / 0.96);
      box(g, 0, 0, h - 0.015, h - 0.015, 0.05);
      turned(g, (m * TAU) / 4, 0, 0, () => turned(g, q * PI, h, -h, () => box(g, -h, -h, h - 0.015, h - 0.015, 0.05)));
    }, 0.12),
};

/** A square is pinched to a star, and filled to a disc */
export const pinch: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: () =>
    shape((g, k) => {
      const p = 2 ** (0.9 + 1.9 * cos(k * TAU)),
        t = 0.125 * sin(k * TAU) * 0;
      radial(
        g,
        (a) => {
          const [x, y] = go(1, a);
          return 0.72 * (abs(x) ** p + abs(y) ** p) ** (-1 / p);
        },
        t + ease(part(k)) / 4,
        144,
      );
    }, 0.09),
};

/** A triangle breaks into three, which turn and close up */
export const threeFromOne: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.45,
  make: () =>
    shape((g, k) => {
      const q = part(k),
        e = there(q * 1.02),
        t = rush(q) / 3;
      for (let i = 0; i < 3; i++) {
        const [x, y] = go(0.42 + 0.14 * e, i / 3 + t * 1);
        softly(
          g,
          [0, 1, 2].map((v) => {
            const p = go(0.42, v / 3 + t * mix(1, 1, e) + e * 0 + t);
            return [p[0] + x, p[1] + y + 0.0];
          }),
          0.05,
        );
      }
      const c = 1 - e;
      if (c > 0.02)
        softly(
          g,
          [0, 1, 2].map((v) => go(0.42 * c, v / 3 + 0.5 + t)),
          0.01,
        );
    }, 0.09),
};

/** Four quarter discs turn in place: disc, windmill, star */
export const fourQuarters: Loader = {
  beat: 1,
  beats: 4,
  still: 0,
  make: () =>
    shape((g, k) => {
      const s = 0.36;
      for (let i = 0; i < 4; i++) {
        const x = i === 0 || i === 3 ? -1 : 1,
          y = i < 2 ? -1 : 1,
          a = i / 4 + (floor(k) + rush(part(k) * 1.2 - i * 0.05)) * (i % 2 ? -0.25 : 0.25),
          c = a * TAU;
        const p = spin([s, s], c);
        g.moveTo(x * (s + 0.02) + p[0], y * (s + 0.02) + p[1]);
        g.arc(x * (s + 0.02) + p[0], y * (s + 0.02) + p[1], s * 2, c + PI, c + PI * 1.5);
        g.closePath();
      }
    }, 0.08),
};

/** A disc shoots out eight points and takes them back */
export const starOut: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.45,
  make: () =>
    shape((g, k) => {
      const e = there(part(k) * 1.02),
        t = rush(part(k)) / 4;
      radial(
        g,
        (a) => {
          const w = abs(part(a * 8) * 2 - 1);
          return mix(0.56, mix(0.44, 0.88, w ** 1.4), e);
        },
        t,
        128,
      );
    }, 0.1),
};

/** Six blades close to a pinhole and open */
export const shutter: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    shape(
      (g, k) => {
        const e = there(part(k) * 1.02),
          t = rush(part(k)) / 6;
        dot(g, 0, 0, 0.8);
        const p = Array.from({ length: 6 }, (_, i) => go(mix(0.62, 0.12, e), i / 6 + t + 0.12 * e));
        poly(g, p);
      },
      0.1,
      "evenodd",
    ),
};

/** Three frames turn one after another and line up */
export const nestedSquares: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.3,
  make: () =>
    shape(
      (g, k) => {
        for (let i = 0; i < 3; i++) {
          const a = (rush((part(k) - i * 0.12) / 0.7) * TAU) / 4,
            h = 0.66 - i * 0.24;
          for (const d of [h, h - 0.105])
            softly(
              g,
              [
                [-d, -d],
                [d, -d],
                [d, d],
                [-d, d],
              ].map((p) => spin(p, a)),
              max(0.03, d * 0.22),
            );
        }
      },
      0.09,
      "evenodd",
    ),
};

/** A disc splits down the middle, its halves slide and meet again */
export const slippedHalves: Loader = {
  beat: 1.2,
  beats: 4,
  still: 0.3,
  make: () =>
    shape((g, k) => {
      const m = floor(k),
        q = part(k),
        e = there(q * 1.02) * 0.36,
        a = (m * TAU) / 4 + (rush(q) * TAU) / 4;
      for (const s of [1, -1]) {
        const [x, y] = spin([0.015 * s, e * s], a);
        g.moveTo(x, y);
        g.arc(x, y, 0.58, a + (s > 0 ? -PI / 2 : PI / 2), a + (s > 0 ? PI / 2 : (PI * 3) / 2));
        g.closePath();
      }
    }, 0.09),
};

/** A ring breaks into three, gathers into dots, and closes */
export const ringBreaks: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.5,
  make: () =>
    shape((g, k) => {
      const e = there(part(k) * 1.02),
        t = floor(k) + rush(part(k)) * (2 / 3),
        h = mix(1 / 6, 0.001, e),
        w = mix(0.1042, 0.19, e),
        r = mix(0.74, 0.6, e);
      for (let i = 0; i < 3; i++) {
        const m = i / 3 + t,
          a = (m - h) * TAU - PI / 2,
          b = (m + h) * TAU - PI / 2,
          [x, y] = go(r, m + h),
          [p, q] = go(r, m - h);
        g.moveTo((r + w) * cos(a), (r + w) * sin(a));
        g.arc(0, 0, r + w, a, b);
        g.arc(x, y, w, b, b + PI);
        g.arc(0, 0, r - w, b, a, true);
        g.arc(p, q, w, a + PI, a + TAU);
        g.closePath();
      }
    }, 0.09),
};

/** A disc grows teeth, turns, and smooths over again */
export const gear: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.5,
  make: () =>
    shape(
      (g, k) => {
        const e = there(part(k) * 1.02),
          t = rush(part(k)) / 4;
        radial(g, (a) => 0.6 + 0.17 * e * clamp(sin(a * 8 * TAU) * 2.4, -1, 1), t, 144);
        dot(g, 0, 0, 0.24);
      },
      0.1,
      "evenodd",
    ),
};

/** Two triangles tip over, tip to tip */
export const hourglass: Loader = {
  beat: 1.4,
  beats: 2,
  still: 0,
  make: () =>
    shape((g, k) => {
      const a = (floor(k) + rush(part(k) / 0.8)) * PI,
        s = 0.06;
      for (const w of [1, -1])
        softly(
          g,
          [
            [0, s * w],
            [0.6, 0.78 * w],
            [-0.6, 0.78 * w],
          ].map((p) => spin(p, a)),
          0.1,
        );
    }, 0.12),
};

/** A disc is served slice by slice, then fills up again */
export const pie: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.3,
  make: () =>
    shape((g, k) => {
      const q = part(k) * 2,
        e = ease(part(q)),
        a = q < 1 ? 0 : e,
        b = q < 1 ? e : 1;
      if (b - a < 0.002) return;
      g.moveTo(0, 0);
      g.arc(0, 0, 0.74, a * TAU - PI / 2, b * TAU - PI / 2);
      g.closePath();
    }, 0.05),
};

/** Three bars swing round into a triangle and stack up again */
export const threeBars: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.5,
  make: () =>
    shape(
      (g, k) => {
        const e = there(part(k) * 1.02),
          all = rush(part(k)) * PI;
        for (let i = -1; i <= 1; i++) {
          const [a, b] = go(0.36, 0.5 + i / 3),
            [x, y] = spin([a * e, mix(i * 0.46, b, e)], all),
            [u, v] = spin([0.6, 0], (i / 3) * TAU * e + all);
          bar(g, x - u, y - v, x + u, y + v, 0.12);
        }
      },
      0.08,
      "nonzero",
      16,
    ),
};

/** A full disc wanes to a ring and fills again */
export const eclipse: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.5,
  make: () =>
    shape((g, k) => {
      let t = part(k) * 2 - 1;
      t = 1.44 * t * mix(0.42, 1, abs(t)) * Math.SQRT1_2;
      bite(g, 0.76, t, -t, 0.54);
    }, 0.05),
};

/** A flat grid lifts into two rings that turn against each other */
export const gridToRings: Loader = {
  beat: 2,
  beats: 1,
  still: 0,
  make: () =>
    shape((g, k) => {
      const q = part(k),
        e = rush(q / 0.42) * (1 - rush((q - 0.58) / 0.42)),
        s = rush(q);
      for (let i = 0; i < 16; i++) {
        const m = floor(i / 3),
          a = (i - 12.5) / 4 - s * 0.5;
        const from = i < 12 ? spin([-0.75 + (i - m * 3) * 0.5, -0.75], (m * TAU) / 4 + s * PI) : go(0.3536, a),
          to = i < 12 ? go(0.8, (i - 1.5) / 12 + s * 0.5) : go(0.36, a);
        dot(g, mix(from[0], to[0], e), mix(from[1], to[1], e), 0.125);
      }
    }, 0.06),
};

/** Winds up until it's a blur, then stops dead level */
export const propeller: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: () =>
    shape(
      (g, k) =>
        turned(g, (floor(k) + rush(part(k) / 0.86)) * TAU + TAU / 8, 0, 0, () => {
          for (const x of [-0.44, 0.44]) {
            g.moveTo(x + 0.42, 0);
            g.ellipse(x, 0, 0.42, 0.19, 0, 0, TAU);
          }
        }),
      0.1,
      "nonzero",
      24,
    ),
};

/** One bar opens into a star and folds up again */
export const fanOut: Loader = {
  beat: 1.9,
  beats: 4,
  still: 0.5,
  make: () =>
    shape(
      (g, k) => {
        const q = part(k),
          a = rush(q / 0.62),
          b = rush((q - 0.38) / 0.62);
        for (let i = 0; i < 4; i++) {
          const [x, y] = go(0.72, (mix(b, a, i / 3) + floor(k)) * 0.375);
          bar(g, -x, -y, x, y, 0.1);
        }
      },
      0.05,
      "nonzero",
      14,
    ),
};

/** A ring that is always about to close */
export const crescent: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    shape((g, k) => {
      const s = 0.5 - 0.5 * cos(k * TAU),
        [x, y] = go(-mix(0.085, 0.235, s), pulse(k, 0.5));
      bite(g, 0.76, x, y, mix(0.68, 0.52, s));
    }, 0.09),
};

/** A shutter that breathes as it turns */
export const iris: Loader = {
  beat: 2,
  beats: 1,
  still: 0.5,
  make: () =>
    shape((g, k) => {
      const e = 0.5 - 0.5 * cos(k * TAU),
        r = mix(0.07, 0.52, rush(e)),
        a = (-k * TAU) / 7 - e * 1.1;
      // Where two lines cross: each one is given by its angle and its distance from the middle.
      const cross = (p: number, d: number, q: number, f: number) => {
        const s = sin(q - p);
        return [(d * sin(q) - f * sin(p)) / s, (f * cos(p) - d * cos(q)) / s];
      };
      const rim = (p: number, d: number) => p + Math.acos(d / 0.82);
      for (let i = 0; i < 7; i++) {
        const p = a + (i / 7) * TAU,
          q = p + TAU / 7,
          before = r - 0.022,
          after = r + 0.03,
          [x, y] = cross(p, before, q, after);
        g.moveTo(x, y);
        g.arc(0, 0, 0.82, rim(p, before), rim(q, after));
        g.closePath();
      }
    }, 0.06),
};

/** Curved blades that surge and blur into a disc */
export const turbine: Loader = {
  beat: 1.1,
  beats: 3,
  still: 0,
  make: () =>
    shape((g, k) => {
      radial(g, (a) => 0.84 * mix(0.36, 1, part(a * 3)), pulse(k, 0.72) / 3, 144);
      g.moveTo(0.17, 0);
      g.arc(0, 0, 0.17, 0, TAU, true);
    }, 0.15),
};

/** Four dots stretch into a ring and gather on the next spot */
export const dotsToRing: Loader = {
  beat: 0.95,
  beats: 4,
  still: 0.45,
  make: () =>
    shape((g, k) => {
      const q = part(k),
        head = floor(k) + rush(q / 0.72),
        end = floor(k) + rush((q - 0.24) / 0.72);
      for (let i = 0; i < 4; i++) arch(g, 0.74, (head + end) / 8 + i / 4, max(0.001, (head - end) / 4), 0.125);
    }, 0.08),
};

/** The classic spinner's bars turn sideways, one by one, into a ring */
export const spokesToRing: Loader = {
  beat: 1.2,
  beats: 2,
  still: 0,
  make: () =>
    shape((g, k) => {
      for (let i = 0; i < 8; i++) {
        const t = k - i * 0.055,
          [x, y] = go(0.6, i / 8),
          [u, v] = go(0.13, i / 8 + (floor(t) + rush(part(t) / 0.6)) / 4);
        bar(g, x - u, y - v, x + u, y + v, 0.09);
      }
    }, 0.07),
};

/** Four petals turn into a ring and back */
export const petals: Loader = {
  beat: 0.95,
  beats: 2,
  still: 0,
  make: () =>
    shape((g, k) => {
      const h = 0.41,
        R = 2 * h - 0.01,
        tipAt = sqrt(R * R - 2 * h * h),
        a = Math.atan2(tipAt, h * Math.SQRT2);
      for (let i = 0; i < 4; i++) {
        const x = i < 2 ? 1 : -1,
          y = i === 1 || i === 2 ? 1 : -1,
          lean = x * y < 0 ? PI / 4 : (PI * 3) / 4;
        turned(g, (pulse(k - i * 0.05, 0.95) * TAU) / 4 + lean, x * 0.42, y * 0.42, () => {
          g.moveTo(-h * Math.SQRT2 + R * cos(a), -R * sin(a));
          g.arc(-h * Math.SQRT2, 0, R, -a, a);
          g.arc(h * Math.SQRT2, 0, R, PI - a, PI + a);
          g.closePath();
        });
      }
    }, 0.14),
};

/** The quarters flip in turn, clockwise */
export const oneByOne: Loader = {
  beat: 1.6,
  beats: 2,
  still: 0.45,
  make: () =>
    shape((g, k) => {
      const h = 0.395;
      [
        [1, -1],
        [1, 1],
        [-1, 1],
        [-1, -1],
      ].forEach(([x, y], i) => {
        const q = k - i * 0.17;
        turned(g, (floor(q) + rush(part(q) / 0.46)) * PI, x * 0.425, y * 0.425, () => {
          g.moveTo(-x * h, -y * h);
          g.arc(-x * h, -y * h, 2 * h, x > 0 ? 0 : PI, (y * PI) / 2, x * y < 0);
          g.closePath();
        });
      });
    }, 0.075),
};
