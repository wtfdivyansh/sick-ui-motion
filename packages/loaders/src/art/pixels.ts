import { cooling, duet, lamps, on, picture, screen } from "../engine/finish";
import {
  PI,
  TAU,
  abs,
  chance,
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
  pulse,
  round,
  round01,
  rush,
  rush3,
  sin,
  smooth,
  spin,
  sqrt,
  trail,
} from "../engine/maths";
import { type Loader, both, css } from "../engine/paint";
import { arch, dot, shape } from "../engine/shapes";
import { sprite, tone } from "../engine/sprite";
import { type Cell, cell, lattice } from "../engine/tiles";
import { bandedBall, focusing, grains, inRing, kaleidoscope, whirling } from "./parts";

/** Square rings go out and turn as they fade */
export const squareEcho: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.2,
  make: (finish = "lamps") =>
    on(
      finish,
      25,
      picture(25, (k) => (x, y) => {
        const r = max(abs(x), abs(y)),
          [u, v] = spin([x, y], r * 0.7 - 0.2),
          d = max(abs(u), abs(v));
        return clamp(0.4 + 0.85 * sin((d * 1.9 - k) * TAU)) ** 1.6 * smooth(1.0, 0.35, d);
      }),
      finish === "lamps" ? 0.14 / 1.8 : 0,
    ),
};

/** Bands go across and down, over and under */
export const loom: Loader = {
  beat: 2,
  beats: 1,
  still: 0.1,
  make: (finish = "lamps") =>
    on(
      finish,
      24,
      picture(24, (k) => (x, y) => {
        const i = floor((x + 1) * 3),
          j = floor((y + 1) * 3),
          over = (i + j) % 2,
          u = part((x + 1) * 3),
          v = part((y + 1) * 3),
          a = trail(k + j * 0.17 - (j % 2 ? -x : x) * 0.5, 0.7),
          b = trail(k + i * 0.17 - (i % 2 ? -y : y) * 0.5, 0.7),
          A = v > 0.12 && v < 0.88 ? 0.14 + 0.86 * a : 0,
          B = u > 0.12 && u < 0.88 ? 0.14 + 0.86 * b : 0;
        return over ? A || B : B || A;
      }),
      finish === "lamps" ? 0.14 / 2.0 : 0,
    ),
};

/** Patches of light flow into each other */
export const slowHeat: Loader = {
  beat: 3.2,
  beats: 1,
  still: 0.1,
  make: (finish = "lamps") =>
    on(
      finish,
      24,
      picture(24, (k) => (x, y) => {
        const a = k * TAU,
          v = sin(x * 3.1 + a) + sin(y * 3.7 - a) + sin((x + y) * 2.6 + a) + sin(hypot(x + 0.4 * sin(a), y + 0.4 * cos(a)) * 6 - a);
        return clamp(0.42 + v * 0.27) ** 1.3 * inRing(hypot(x, y));
      }),
      finish === "lamps" ? 0.14 / 3.2 : 0,
    ),
};

/** Four square arms wind outwards */
const DRILL_STEPS = 14;
export const drill: Loader = {
  steps: DRILL_STEPS,
  beat: 1.5,
  beats: 1,
  still: 0.1,
  make: () =>
    sprite(
      21,
      DRILL_STEPS,
      (k) => (x, y) => {
        const r = max(abs(x), abs(y)),
          a = round01(x, y);
        if (r > 10) return -1;
        const v = 0.5 + 0.5 * cos((a * 4 + r * 0.115 - k) * TAU);
        return tone(v ** 1.8 * (1.2 - r * 0.1) + (r < 1.5 ? 0.5 : 0) - 0.05, 0);
      },
      { glow: true },
    ),
};

/** Grains circle the middle, the inner ones much faster */
export const galaxy: Loader = {
  beat: 6,
  beats: 1,
  still: 0.1,
  make: () =>
    grains(150, (i, k) => {
      const r = 0.16 + 0.78 * sqrt(chance(i)),
        a = chance(i + 500) + (chance(i + 90) - 0.5) * 0.1 + r * 0.9,
        turn = max(1, round(1.6 / r));
      return [...go(r, floor(a * 2) / 2 + part(a * 2) * 0.16 + r * 0.8 + k * turn), 0.02 + 0.022 * chance(i + 40), r < 0.3 ? 1 : 0];
    }),
};

/** Slow drops rise and sink inside a ball */
export const lamp: Loader = {
  beat: 4,
  beats: 1,
  still: 0.2,
  make: (finish = "lamps") =>
    on(
      finish,
      24,
      picture(24, (k) => {
        const at = [0, 1, 2, 3].map((n) => {
          const a = (k + n / 4) * TAU;
          return [0.34 * sin(a), 0.6 * cos(a), 0.05 + 0.025 * (n % 2)];
        });
        return (x, y) => {
          const r = hypot(x, y);
          if (r > 0.98) return 0;
          let f = 0;
          for (const [a, b, m] of at) f += m / ((x - a) ** 2 + (y - b) ** 2 + 0.002);
          return max(r > 0.9 ? 0.26 : 0.07, clamp((f - 0.55) * 1.5));
        };
      }),
      finish === "lamps" ? 0.16 / 4.0 : 0,
    ),
};

/** Short streaks fall, each lane in its own time */
export const rain: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0,
  make: (finish = "lamps") =>
    on(
      finish,
      22,
      picture(22, (k) => (x, y) => {
        const c = floor((x + 1) * 5.5);
        return mod(floor((x + 1) * 11), 2) ? 0 : trail(k * (c % 3 === 0 ? 2 : 1) + chance(c + 3) - (y + 1) / 2, 0.42) * 0.98;
      }),
      finish === "lamps" ? 0.16 / 1.4 : 0,
    ),
};

/** Two arms wind into the middle */
export const slowWhirlpool: Loader = {
  beat: 2,
  beats: 1,
  still: 0,
  make: (finish = "lamps") =>
    on(
      finish,
      24,
      picture(24, (k) => (x, y) => {
        const r = hypot(x, y);
        return r > 0.98
          ? 0
          : clamp(0.5 + 0.75 * sin((round01(x, y) * 2 - k * 2 + r * 1.35) * TAU)) ** 1.6 * smooth(1, 0.75, r) * smooth(0.02, 0.22, r);
      }),
      finish === "lamps" ? 0.16 / 2.0 : 0,
    ),
};

/** A moon goes from new to full and back */
export const phases: Loader = {
  beat: 3.2,
  beats: 1,
  still: 0.42,
  make: (finish = "lamps") =>
    on(
      finish,
      24,
      picture(24, (k) => (x, y) => {
        const r = x * x + y * y;
        if (r > 0.94) return 0;
        const z = sqrt(max(0, 0.94 - r)),
          a = k * TAU;
        return 0.12 + 0.88 * clamp((x * sin(a) - z * cos(a)) * 1.25 + 0.05);
      }),
      finish === "lamps" ? 0.16 / 3.2 : 0,
    ),
};

/** A sweep of light goes round a dial */
export const radar: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  make: (finish = "lamps") =>
    on(
      finish,
      23,
      picture(23, (k) => (x, y) => {
        const r = hypot(x, y);
        return r > 0.98 ? 0 : max(r > 0.88 ? 0.24 : 0.07, (1 - part(k - round01(x, y))) ** 2.6);
      }),
      finish === "lamps" ? 0.16 / 1.8 : 0,
    ),
};

/** A ball cut into five bands that race in opposite directions */
export const ditheredBands: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: (finish = "dither") => bandedBall(finish),
};

/** Three dots spin into a ring and settle again */
export const ditheredWhirl: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: (finish = "dither") => on(finish, 22, whirling(0.16)),
};

/** A ball that goes from a rough guess to sharp, and back */
export const ditheredFocus: Loader = {
  beat: 4.2,
  beats: 1,
  still: 0.5,
  make: (finish = "dither") => focusing(finish),
};

/** One small piece of pattern, mirrored eight times */
export const ditheredKaleido: Loader = {
  beat: 6,
  beats: 1,
  still: 0.1,
  make: (finish = "dither") => kaleidoscope(finish),
};

/** A ball cut into five bands that race in opposite directions */
export const phosphorBands: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: () => bandedBall("lamps", 0.12),
};

/** Two rings whip round in opposite directions */
export const phosphorDouble: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: () =>
    lamps(
      24,
      both(
        (g, _, e) => {
          g.strokeStyle = css(e.two, 0.08);
          for (const [r, w] of [
            [10.25, 3.3],
            [5, 2.8],
          ]) {
            g.beginPath();
            g.arc(0, 0, r / 12, 0, TAU);
            g.lineWidth = w / 12;
            g.stroke();
          }
        },
        cooling(
          (g, k) => {
            const e = floor(k) + rush3(part(k) * 1.05);
            for (const h of [0, 0.5]) {
              arch(g, 10.25 / 12, h + e, 0.1, 1.65 / 12);
              arch(g, 5 / 12, h - e, 0.06, 1.4 / 12);
            }
          },
          0.28,
          26,
        ),
      ),
    ),
};

/** Two dots trade places, one in front and one behind */
export const phosphorPass: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.2,
  make: () =>
    lamps(
      24,
      cooling((g, k) => {
        const q = part(k) * 2,
          s = q < 1 ? -4.4 : 4.4;
        dot(g, -s / 6, 0, 0.233);
        for (const h of [0, PI]) {
          const b = rush3(part(q) * 1.1) * PI + h,
            near = sin(b);
          dot(g, (s - 4.4 * cos(b)) / 12, (near * 2.3) / 12, (2.8 + 1.2 * near) / 12);
        }
      }, 0.25),
    ),
};

/** Lights streak past you from far away */
export const warp: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: () =>
    lamps(
      24,
      cooling((g, k) => {
        for (let n = 0; n < 10; n++) {
          const near = part(k + n * 0.3 + 0.05),
            [x, y] = go((1 + 12.5 * near ** 2.2) / 12, n / 10 + 0.0255);
          dot(g, x, y, ((0.6 + 1.3 * near) / 12) * smooth(1, 0.9, near));
        }
      }, 0.28),
    ),
};

/** Three dots leap up in turn and streak as they go */
export const phosphorHop: Loader = {
  beat: 1.3,
  beats: 1,
  still: 0.2,
  make: () =>
    lamps(
      23,
      cooling(
        (g, k) => {
          for (let n = 0; n < 3; n++) {
            const p = part(k - n * 0.13) * 1.9;
            dot(g, ((n - 1) * 8) / 11.5, (7.5 - (p < 1 ? 60 * p * (1 - p) : 0)) / 11.5, 0.252);
          }
        },
        0.32,
        24,
      ),
    ),
};

/** Three dots spin into a ring and settle again */
export const phosphorWhirl: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0,
  make: () => lamps(22, whirling(0.28)),
};

/** Five dots ride a wave */
export const phosphorBob: Loader = {
  beat: 1.3,
  beats: 1,
  still: 0,
  make: () =>
    lamps(
      23,
      picture(
        23,
        (k) => {
          const rows = [0, 1, 2, 3, 4].map((n) => [0, 1, 2, 3, 4].map((old) => round(6.5 * sin((k - old * 0.032 - n * 0.12) * TAU))));
          return (x, y) => {
            const i = floor((x + 1) * 11.5),
              Y = round(y * 11.5),
              old = i % 5 > 2 ? -1 : rows[floor(i / 5)].findIndex((at) => abs(Y - at) <= 1);
            return [1, 0.72, 0.46, 0.28, 0.14][old] ?? 0;
          };
        },
        true,
      ),
    ),
};

/** Pixels fill in evenly, row by row, then clear */
export const develop: Loader = {
  beat: 2.4,
  beats: 1,
  still: 0.25,
  make: () =>
    (() => {
      // The order a dither fills in: every cell waits its turn.
      const order = (x: number, y: number) => {
        let v = 0;
        for (let b = 0; b < 3; b++) {
          const p = (x >> b) & 1,
            q = (y >> b) & 1;
          v |= (((p ^ q) << 1) | q) << (2 * (2 - b));
        }
        return (v + 0.5) / 64;
      };
      return lamps(
        24,
        picture(
          24,
          (k) => {
            const q = part(k) * 2,
              t = part(q) * 1.75;
            return (x, y) => {
              const i = floor((x + 1) * 12),
                j = floor((y + 1) * 12),
                s = clamp((t - (j / 23) * 0.7 - order(i, j)) / 0.24);
              return mix(0.09, 1, q < 1 ? s : 1 - s);
            };
          },
          true,
        ),
        0.05,
      );
    })(),
};

/** It fills like a tank, then drains */
export const level: Loader = {
  beat: 2.6,
  beats: 1,
  still: 0.25,
  make: () =>
    lamps(
      22,
      picture(
        22,
        (k) => (x, y) => {
          x *= 11;
          y *= 11;
          if (hypot(x, y) > 10.95) return 0;
          const d = y - 11.6 * cos(k * TAU) - 1.1 * sin(x * 0.55 + k * 3 * TAU);
          return d < 0 ? 0.09 : d < 1.6 ? 1 : d < 4 ? 0.72 : 0.46;
        },
        true,
      ),
      0.06,
    ),
};

/** A string swings with one belly, then two, then three */
export const hum: Loader = {
  beat: 1.5,
  beats: 4,
  still: 1.34,
  make: () =>
    lamps(
      23,
      picture(
        23,
        (k) => {
          const q = part(k),
            bellies = [1, 2, 3, 2][mod(floor(k), 4)],
            at = (x: number, old: number) => 9.5 * sin(q * PI) * cos((q * 1.5 - old * 0.034) * TAU * 1.9) * sin(((x + 11) / 22) * PI * bellies);
          const lines = Array.from({ length: 6 }, (_, old) =>
            Array.from({ length: 23 }, (_, i) => {
              const a = at(i - 11.5, old),
                b = at(i - 10.5, old);
              return [round(min(a, b)), round(max(a, b))];
            }),
          );
          return (x, y) => {
            const i = floor((x + 1) * 11.5),
              Y = round(y * 11.5),
              old = lines.findIndex((l) => Y >= l[i][0] && Y <= l[i][1]);
            return old < 0 ? (Y ? 0 : 0.13) : [1, 0.6, 0.42, 0.3, 0.2, 0.13][old];
          };
        },
        true,
      ),
    ),
};

/** A ball that goes from a rough guess to sharp, and back */
export const focus: Loader = {
  beat: 4.2,
  beats: 1,
  still: 0.5,
  make: () => focusing("lamps", 0.06),
};

/** One small piece of pattern, mirrored eight times */
export const kaleido: Loader = {
  beat: 6,
  beats: 1,
  still: 0.1,
  make: () => kaleidoscope("lamps", 0.05),
};

/** Tiles turn and the lines through them join up in new ways */
export const reroute: Loader = {
  beat: 3.06,
  beats: 2,
  still: 0,
  make: () =>
    lamps(
      24,
      picture(
        24,
        (k) => {
          const tiles = [1, 6, 3, 4, 0, 8, 7, 2, 5].map((n, i) => {
            const s = k - n / 9,
              age = part(s) * 6,
              a = ((floor(s) + rush(age) + [0, 1, 1, 0, 1, 0, 0, 1, 1][i]) * TAU) / 4;
            return [cos(a), sin(a), 0.4 + 0.6 * (age < 0.1 ? age * 10 : exp(-max(0, age - 0.8) * 1.1))];
          });
          return (x, y) => {
            const i = floor((x + 1) * 12),
              j = floor((y + 1) * 12),
              [c, s, v] = tiles[floor(j / 8) * 3 + floor(i / 8)],
              u = (i % 8) - 3.5,
              w = (j % 8) - 3.5,
              X = u * c + w * s,
              Y = w * c - u * s;
            return min(abs(hypot(X + 4, Y + 4) - 4), abs(hypot(X - 4, Y - 4) - 4)) < 0.72 ? v : 0;
          };
        },
        true,
      ),
      0.06,
    ),
};

/** Two ripples cross, strong where they add up */
export const interference: Loader = {
  beat: 9,
  beats: 1,
  still: 0,
  make: () =>
    lamps(
      23,
      picture(
        23,
        (k) => {
          const [a, b] = [6 * cos(k * TAU), 6 * sin(k * TAU)],
            w = k * 6 * TAU;
          return (x, y) => {
            x *= 11.5;
            y *= 11.5;
            if (hypot(x, y) > 11.4) return 0;
            const v = cos(hypot(x - a, y - b) * 0.86 - w) + cos(hypot(x + a, y + b) * 0.86 - w);
            return v > 1.3 ? 1 : v > 0.75 ? 0.7 : v > 0.2 ? 0.4 : v > -0.35 ? 0.18 : 0;
          };
        },
        true,
      ),
      0.03,
    ),
};

/** Two arms, winding in */
export const pixelWhirlpool: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  make: () =>
    duet(21, (k) => (x, y) => {
      const r = hypot(x, y),
        a = 0.5 * cos((round01(x, y) - k) * TAU + 3.4 * Math.log(r + 0.12)),
        on = smooth(0.98, 0.86, r) * smooth(0.02, 0.2, r);
      return [smooth(0.62, 1, 0.5 + a) * on, smooth(0.62, 1, 0.5 - a) * on];
    }),
};

/** Three dots rise one after another */
export const threeInTurn: Loader = {
  beat: 1.15,
  beats: 1,
  still: 0.15,
  make: () =>
    lamps(
      13,
      shape((g, k) => {
        for (let i = -1; i < 2; i++) {
          const q = clamp(part(k - (i + 1) * 0.16) / 0.5);
          dot(g, (i * 9) / 13, (3 - 35.2 * q * (1 - q)) / 13, 3.6 / 13);
        }
      }, 0.09),
    ),
};

/** A bar of light runs the track and smears on the way */
export const shuttleBar: Loader = {
  beat: 0.85,
  beats: 2,
  still: 0,
  make: () =>
    lamps(
      13,
      both(
        (g, _, e) => {
          g.beginPath();
          g.roundRect(-1, -3 / 13, 2, 6 / 13, 2 / 13);
          g.fillStyle = css(e.one, 0.2);
          g.fill();
        },
        shape((g, k) => {
          const x = (mix(-9, 9, rush(part(k))) / 13) * (mod(floor(k), 2) < 0.5 ? 1 : -1);
          g.rect(x - 4 / 13, -3 / 13, 8 / 13, 6 / 13);
        }, 0.28),
      ),
    ),
};

/** One arc splits, races down both sides and meets itself */
export const halves: Loader = {
  beat: 0.95,
  beats: 2,
  still: 0.38,
  make: () =>
    lamps(
      13,
      shape((g, k) => {
        const a = 0.5 * pulse(k, 0.86);
        arch(g, 0.71, a, 0.2, 0.115);
        arch(g, 0.71, -a, 0.2, 0.115);
      }, 0.16),
    ),
};

/** Draws the ring, then follows it round and takes it back */
export const windRound: Loader = {
  beat: 0.95,
  beats: 2,
  still: 0.62,
  make: () =>
    lamps(
      13,
      shape((g, k) => {
        k = mod(k, 2);
        const head = mix(min(k, 1), rush(k), 0.6),
          end = mix(max(k - 1, 0), rush(k - 1), 0.6),
          span = mix(0.2, 0.96, head - end);
        arch(g, 0.71, end + span / 2, span, 0.115);
      }, 0.12),
    ),
};

/** A spinner whose tail is the lamps still cooling */
export const coolingLap: Loader = {
  beat: 1.05,
  beats: 1,
  still: 0.3,
  make: () =>
    lamps(
      13,
      picture(13, (k) => (x, y) => {
        const b = part(k - 0.09 * sin(k * TAU) - round01(x, y));
        return clamp(0.5 - (abs(hypot(x, y) - 0.71) - 0.115) * 6.5) * (1 - b) ** (1.9 * cools()) * smooth(0, 0.025, b);
      }),
    ),
};

/** Dots of ink swell as a wave runs round the ring */
export const halftoneSpinner: Loader = {
  beat: 1.1,
  beats: 1,
  still: 0.2,
  make: () =>
    screen(
      (k) => (x, y) => {
        const b = part(k - round01(x, y));
        return smooth(0.26, 0.06, abs(hypot(x, y) - 0.64)) * (1 - b) ** 1.5 * smooth(0, 0.05, b) * 1.1;
      },
      0.05,
    ),
};

/** Rings of ink go out from the middle, one after another */
export const halftoneRipple: Loader = {
  beat: 1.3,
  beats: 1,
  still: 0.3,
  make: () =>
    screen((k) => (x, y) => {
      const one = (q: number) => {
        const o = 1 - (1 - q) ** 2.6;
        return smooth(mix(0.2, 0.11, o), 0, abs(hypot(x, y) - o * 0.86)) * (1 - q * q) * smooth(0, 0.06, q);
      };
      return max(one(part(k)), one(part(k + 0.5)));
    }),
};

/** The light jumps dot to dot, and back to the start */
export const threeHops: Loader = {
  beat: 0.5,
  beats: 3,
  still: 0,
  make: () =>
    lamps(
      13,
      both(
        (g, _, e) => {
          g.beginPath();
          for (let i = -1; i < 2; i++) dot(g, (i * 8) / 13, 7 / 13, 3.5 / 13);
          g.fillStyle = css(e.one, 0.24);
          g.fill();
        },
        shape((g, k) => {
          k = mod(k, 3);
          const n = floor(k),
            e = smooth(0, 0.8, k - n),
            from = n - 1,
            to = n > 1.5 ? -1 : from + 1;
          dot(g, (mix(from, to, e) * 8) / 13, (7 - (n > 1.5 ? 15.2 : 12) * 4 * e * (1 - e)) / 13, 3.5 / 13);
        }, 0.2),
      ),
    ),
};

/** Blocks shoot in, fill the bar from the end, and are sent on */
export const packets: Loader = {
  beat: 0.5,
  beats: 4.8,
  still: 3.9,
  make: () =>
    lamps(
      13,
      shape((g, k) => {
        k = mod(k, 4.8);
        const u = 2 / 13;
        for (let n = 0; n < 4; n++) {
          const to = (4.5 - n * 3) * u;
          // The full bar is still on its way out when the next block comes in.
          for (const x of [mix(-1.5, to, rush((k - n) / 0.95)) + 2.2 * rush((k - 4.2) / 1.3), to + 2.2 * rush((k + 0.6) / 1.3)])
            if (abs(x) < 1.4) g.rect(x - u, -2.5 * u, 2 * u, 5 * u);
        }
      }, 0.32),
    ),
};

/** Leaves the middle as a square, arrives as a circle */
export const squareRipple: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.3,
  make: () =>
    screen((k) => (x, y) => {
      let v = 0;
      for (let i = 0; i < 2; i++) {
        const q = part(k + i * 0.5),
          o = 1 - (1 - q) ** 2.4,
          d = mix(max(abs(x), abs(y)), hypot(x, y), smooth(0.25, 0.95, o));
        v = max(v, smooth(mix(0.2, 0.13, o), 0, abs(d - o * 0.86)) * (1 - q * q) * smooth(0, 0.05, q));
      }
      return v;
    }),
};

/** Rings close in, the middle fills, and lets go */
export const breathe: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.3,
  make: () =>
    screen((k) => {
      const ring = (d: number, r: number, w: number) => smooth(w, 0, abs(d - r)),
        q = part(k),
        full = smooth(0.34, 0.6, q) * (1 - smooth(0.62, 0.74, q));
      return (x, y) => {
        const d = hypot(x, y);
        let v = full > 0.01 ? smooth(0.34 * full + 0.02, 0.2 * full, d) : 0;
        for (let i = 0; i < 2; i++) {
          const q = part(k - i * 0.13),
            a = clamp(q / 0.48),
            b = clamp((q - 0.56) / 0.44);
          if (q < 0.48) v = max(v, ring(d, 0.86 * (1 - a * a), 0.17) * smooth(0, 0.25, a));
          if (q > 0.56) v = max(v, ring(d, 0.88 * (1 - (1 - b) ** 2.4), 0.2) * (1 - b * b));
        }
        return v;
      };
    }),
};

const STITCHES: Cell[] = (() => {
  const out: Cell[] = [],
    s = 0.077,
    h = s / 2,
    l = s * 1.5;
  for (let q = -9; q <= 9; q++)
    for (let p = -9; p <= 9; p++) {
      const x = (2 * p - q) * s,
        y = (p + 2 * q) * s;
      if (hypot(x, y) > 0.86) continue;
      const plus = [[-h, -l], [h, -l], [h, -h], [l, -h], [l, h], [h, h], [h, l], [-h, l], [-h, h], [-l, h], [-l, -h], [-h, -h]];
      out.push(cell(plus.map(([a, b]) => [x + a, y + b] as const), 0, 0, 0.011));
    }
  return out;
})();
/** Four blades turn on a cloth of small crosses */
export const crossStitch: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  make: () => lattice(STITCHES, (k) => ({ a, d }) => trail(k - a * 4 - d * 0.5, 0.7) * smooth(0.02, 0.2, d)),
};
