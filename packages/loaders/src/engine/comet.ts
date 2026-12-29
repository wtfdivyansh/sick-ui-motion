import { PI, TAU, atan2, hypot, max, min, mix, round, smooth } from "./maths";
import { type Draw, type G, blend, css, layer, tint, shine } from "./paint";

export type Point = readonly [x: number, y: number, size?: number];
export type Comet = {
  many?: number;
  /** How long each tail is, in beats. */
  span: number;
  path: (n: number, u: number) => Point;
  width?: number;
  taper?: number;
  look?: "tail" | "each" | "rims";
  hue?: (n: number) => number;
  /** Palette number along the tail: s is 0 at the head and 1 at the end. */
  shade?: (n: number, s: number, k: number) => number;
};
const BITS = 7,
  FINE = 4;
const EDGE = 0.7;
/** A band of light: bright rims, fading along its length. The path is walked back in time, so speed stretches it. */
export const comet =
  ({ many = 1, span, path, width = 0.1042, taper = 0.55, look = "tail", hue = (n) => n % 2, shade }: Comet): Draw =>
  (g, k, e) => {
    const steps = BITS * FINE,
      reach = span * (0.12 + 0.88 * e.blur);
    for (let n = 0; n < many; n++) {
      const head = path(n, k),
        big = head[2] ?? 1;
      if (big < 0.02) continue;
      let xs: number[] = [],
        ys: number[] = [],
        far: number[] = [];
      // Fast stretches are walked in smaller steps, and places where it stands still count once.
      for (const by of [1, 2.5]) {
        const all = round(steps * by);
        let widest = 0;
        xs = [head[0]];
        ys = [head[1]];
        far = [0];
        for (let i = 1; i <= all; i++) {
          const [x, y, near = 1] = path(n, k - (reach * i) / all),
            o = xs.length - 1,
            d = hypot(x - xs[o], y - ys[o]);
          if (d > 0.42 || near < 0.1) break;
          if (d < 0.006) continue;
          widest = max(widest, d);
          xs.push(x);
          ys.push(y);
          far.push(far[o] + d);
        }
        if (widest < 0.16) break;
      }
      const last = xs.length - 1,
        long = max(far[last], width * 5),
        fade = smooth(0.08, 0.6, big) * min(1, 0.25 + 0.75 * big);
      const nx: number[] = [],
        ny: number[] = [],
        w: number[] = [];
      let dx = 1,
        dy = 0;
      for (let i = 0; i <= last; i++) {
        const a = max(0, i - 1),
          b = min(last, i + 1),
          x = xs[a] - xs[b],
          y = ys[a] - ys[b],
          l = hypot(x, y);
        if (l > 1e-4) {
          dx = x / l;
          dy = y / l;
        }
        nx.push(-dy);
        ny.push(dx);
        w.push(width * big * mix(1, taper, far[i] / long));
      }
      let folded = false;
      for (let i = 1; i < last && !folded; i++) {
        const ax = xs[i - 1] - xs[i],
          ay = ys[i - 1] - ys[i],
          bx = xs[i] - xs[i + 1],
          by = ys[i] - ys[i + 1];
        folded = ax * bx + ay * by < 0.8 * hypot(ax, ay) * hypot(bx, by);
      }
      const dye = (s: number) =>
        shade
          ? tint(e, shade(n, s, k))
          : look === "each"
            ? blend(e.one, e.two, hue(n))
            : blend(e.one, e.two, look === "rims" ? 0 : smooth(0, 0.6, s));
      const paint = (l: G) => {
        l.globalCompositeOperation = "lighter";
        const tone = (i: number, rim: boolean) => {
          const s = far[i] / long,
            left = 1 - s,
            core = min(1, 0.84 * left ** 1.35),
            top = left ** 1.05;
          return css([0, 0, 0], (rim ? top : core) * fade);
        };
        if (folded) {
          // Round a sharp corner or back on itself: strokes from the tail to the head, each replacing what it covers. Rims first, then the core.
          l.lineCap = "round";
          for (const rim of [true, false])
            for (let i = last, j; i > 0; i = j) {
              // Steps too small to see go together.
              for (j = i - 1; j > 0 && far[i] - far[j - 1] < 0.045;) j--;
              l.beginPath();
              l.moveTo(xs[i], ys[i]);
              for (let q = i - 1; q >= j; q--) l.lineTo(xs[q], ys[q]);
              l.lineJoin = "round";
              l.lineWidth = w[j] * 2 * (rim ? 1 : EDGE);
              l.globalCompositeOperation = "destination-out";
              l.strokeStyle = "#000";
              l.stroke();
              l.globalCompositeOperation = "lighter";
              l.strokeStyle = tone(j, rim);
              l.stroke();
            }
        } else {
          // Three lanes side by side: rim, core, rim. Neighbours add up along the seam, so none shows.
          for (let at = 0; at < last; at += FINE) {
            const to = min(last, at + FINE),
              flat = hypot(xs[to] - xs[at], ys[to] - ys[at]) < 1e-3;
            if (flat && far[to] - far[at] < 1e-3) continue;
            for (const rim of [true, false]) {
              let fill: string | CanvasGradient = tone(at, rim);
              if (!flat) {
                fill = l.createLinearGradient(xs[at], ys[at], xs[to], ys[to]);
                fill.addColorStop(0, tone(at, rim));
                fill.addColorStop(1, tone(to, rim));
              }
              l.fillStyle = fill;
              l.beginPath();
              for (const [a, b] of rim
                ? [
                    [-1, -EDGE],
                    [EDGE, 1],
                  ]
                : [[-EDGE, EDGE]]) {
                for (let i = at; i <= to; i++) l.lineTo(xs[i] + nx[i] * w[i] * a, ys[i] + ny[i] * w[i] * a);
                for (let i = to; i >= at; i--) l.lineTo(xs[i] + nx[i] * w[i] * b, ys[i] + ny[i] * w[i] * b);
                l.closePath();
              }
              l.fill();
            }
          }
          // Round ends.
          const cap = (i: number, way: number) => {
            const a = atan2(ny[i] * way, nx[i] * way);
            l.beginPath();
            l.arc(xs[i], ys[i], w[i], a - PI, a);
            l.fillStyle = tone(i, false);
            l.fill();
          };
          cap(0, 1);
          cap(last, -1);
        }
        l.globalCompositeOperation = "source-atop";
        if (look !== "tail") {
          l.fillStyle = css(dye(0));
          l.fillRect(-2, -2, 4, 4);
        }
        if (look === "rims") return;
        if (look === "tail") {
          l.lineCap = "round";
          const by = shade ? 1 : 3;
          for (let i = last; i >= 0; i -= by) {
            const j = max(0, i - by);
            l.beginPath();
            l.moveTo(xs[i], ys[i]);
            for (let q = i - 1; q > j; q--) l.lineTo(xs[q], ys[q]);
            l.lineTo(xs[j] + 1e-4, ys[j]);
            l.lineWidth = w[i] * 3;
            l.strokeStyle = css(dye(far[i] / long));
            l.stroke();
          }
        }
      };
      if (fade > 0.3) {
        const r = width * big * 2.4,
          glow = g.createRadialGradient(xs[0], ys[0], 0, xs[0], ys[0], r),
          c = dye(0);
        glow.addColorStop(0.25, css(c, 0.24 * fade * shine(c)));
        glow.addColorStop(1, css(c, 0));
        g.fillStyle = glow;
        g.beginPath();
        g.arc(xs[0], ys[0], r, 0, TAU);
        g.fill();
      }
      layer(g, paint);
    }
  };
