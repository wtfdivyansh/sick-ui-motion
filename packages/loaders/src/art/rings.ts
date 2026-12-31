import { PI, TAU, clamp, cools, cos, exp, floor, go, max, min, mix, part, pulse, rush, sin, smooth, there } from "../engine/maths";
import { oppositeDots, oppositeLight } from "../engine/opposite";
import { type Loader, blend, css, smear } from "../engine/paint";
import { dot } from "../engine/shapes";
import { bead, hoop, onHoop } from "../engine/space";

/** One flat ring pulls apart into a ball, then claps shut */
export const openBall: Loader = {
  beat: 1.9,
  beats: 1,
  still: 0.5,
  make: () =>
    smear(
      (g, k, e) => {
        const open = there(part(k) * 1.02),
          s = sin(0.42),
          w = cos(0.42);
        for (let i = -2; i <= 2; i++)
          for (let j = 0; j < 12; j++) {
            const up = i * 0.6 * open,
              r = 0.86 * cos(up),
              y = 0.86 * sin(up),
              a = (j / 12 + (floor(k) + rush(part(k))) / 6 + i * open * 0.04) * TAU,
              Z = r * cos(a),
              z = Z * w - y * s,
              near = clamp((z / 0.86) * 0.5 + 0.5);
            g.beginPath();
            dot(g, r * sin(a), y * w + Z * s, mix(0.035, 0.085, near));
            g.fillStyle = css(blend(e.two, e.one, smooth(0.1, 0.6, near)), mix(0.25, 1, near));
            g.fill();
          }
      },
      0.06,
      4,
    ),
};

/** Two rings of dots, two directions */
export const opposite: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.2,
  make: () => (g, k, e) => {
    for (const { cx, cy, offset } of oppositeDots) {
      g.beginPath();
      dot(g, cx, cy, 0.085);
      g.fillStyle = css(e.one, oppositeLight(part(k - offset)));
      g.fill();
    }
  },
};

/** Two rings turn over in opposite directions and land together */
export const twoHoops: Loader = {
  beat: 1.4,
  beats: 2,
  still: 0,
  make: () =>
    smear(
      (g, k, e) => {
        const a = pulse(k, 0.8) * PI;
        hoop(g, e, 0.8, 0, a, 0.0833);
        hoop(g, e, 0.46, TAU / 4, -a, 0.0833);
      },
      0.06,
      5,
    ),
};

/** Light runs round a ring that lies back, and the ring itself never stops turning about its middle */
export const leaningLap: Loader = {
  beat: 1.25,
  // four laps of the light to one turn of the ring
  beats: 4,
  still: 0.45,
  make: () =>
    smear(
      (g, k, e) => {
        // what is in front comes out larger, so the middle of the ring lies a little low
        g.save();
        // level in the still picture
        g.rotate(((k - 0.45) / 4) * TAU);
        g.translate(0, -0.14);
        for (let i = 0; i < 12; i++) bead(g, e, onHoop(0.82, i / 12, 0, 1.02), 0.105, min(1, 1.3 * mix(0.16, 1, (1 - part(k - i / 12)) ** (1.6 * cools()))));
        g.restore();
      },
      0,
      1,
    ),
};

/** The pulse leaves as one slow arm that turns */
export const twist: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.3,
  make: () => (g, k, e) => {
    for (let ring = 0; ring < 5; ring++)
      for (let i = 0; i < max(1, ring * 6); i++) {
        const a = ring ? i / (ring * 6) : 0,
          q = part(k - ring * 0.13 - a),
          v = min(1, exp(-q * 4.2 - max(0, q - 0.07) * 4.2 * (cools() - 1)) * smooth(0, 0.07, q) * 1.15),
          [x, y] = go(ring * 0.205, a);
        g.beginPath();
        dot(g, x, y, mix(0.026, 0.078, v));
        g.fillStyle = css(e.one, mix(0.26, 1, v));
        g.fill();
      }
  },
};

/** Nested rings tumble one after another and settle flat */
export const threeHoops: Loader = {
  beat: 1.6,
  beats: 2,
  still: 0,
  make: () =>
    smear(
      (g, k, e) => {
        for (let n = 0; n < 3; n++) hoop(g, e, 0.84 - n * 0.27, n === 1 ? TAU / 4 : 0, (n === 1 ? -1 : 1) * pulse(k - n * 0.09, 0.82) * PI, 0.0833);
      },
      0.045,
      5,
    ),
};

/** One ring parts into two that cross, and closes again */
export const unlace: Loader = {
  beat: 1.3,
  beats: 2,
  still: 0,
  make: () =>
    smear(
      (g, k, e) => {
        const a = pulse(k, 0.8) * PI;
        for (let i = 0; i < 12; i++) bead(g, e, onHoop(0.78, (i + 0.5) / 12, i % 2 ? TAU / 4 : 0, i % 2 ? -a : a), 0.115);
      },
      0.08,
      6,
    ),
};

/** Outer ring tips forward, inner ring tips sideways */
export const counterTilt: Loader = {
  beat: 1.35,
  beats: 2,
  still: 0,
  make: () =>
    smear(
      (g, k, e) => {
        const a = pulse(k, 0.85) * PI,
          b = -pulse(k - 0.12, 0.85) * PI;
        for (let i = 0; i < 12; i++) bead(g, e, onHoop(0.8, i / 12, 0, a), 0.1);
        for (let i = 0; i < 6; i++) bead(g, e, onHoop(0.4, i / 6, TAU / 4, b), 0.1);
      },
      0.075,
      6,
    ),
};
