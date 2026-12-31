import { clamp, dent, eased, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];

/** The biggest names in AI. */
export const brandSix: Record<string, Score> = {
  // The knot is wound tighter, and comes loose again
  openailogo: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], let_ = 420;
      const wind = (ms: number) => ramp(ms, 20, let_ - 40, eased.soft) - spring(ms, let_, 2, 0.26);
      return { "1": { pivot: mid, at: (ms) => ({ wide: 1 - 0.1 * z * wind(ms) }), bend: (x, y, ms) => { const dx = x - 32, dy = y - 32, a = 1.15 * z * wind(ms) * (1 - Math.min(1, Math.hypot(dx, dy) / 23)), c = Math.cos(a), s = Math.sin(a); return [32 + dx * c - dy * s, 32 + dx * s + dy * c]; } } };
    },
  },
  // The rays are drawn in, and burst out one by one
  claudelogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], cx = 32, cy = 32;
      const order = [0, 7, 3, 10, 5, 1, 8, 4, 11, 2, 9, 6], apart = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
      // where each ray of the mark points
      const rays = [[4, 30.6], [9, 15.3], [18.7, 4.2], [36.7, 4.8], [51.7, 11.6], [59.7, 27.3], [59.9, 37.2], [53.7, 50.5], [46.8, 55.2], [31, 59.5], [17.5, 55.3], [10.5, 46.2]].map(([x, y]) => (Math.atan2(y - cy, x - cx) * 180) / Math.PI);
      return { "0": { pivot: [cx, cy], at: (ms) => ({ wide: 1 + 0.05 * z * knock(ms, 640, 2.8, 0.3) }), bend: (x, y, ms) => {
        const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy), far = clamp((r - 6) / 6);
        if (!far) return [x, y];
        const way = (Math.atan2(dy, dx) * 180) / Math.PI, ray = rays.reduce((best, at, i) => (apart(at, way) < apart(rays[best], way) ? i : best), 0), on = 250 + 32 * order[ray];
        const long = 1 - 0.58 * far * (ramp(ms, 10, 220, eased.in) - spring(ms, on, 2.6, 0.34));
        return [cx + dx * long, cy + dy * long];
      } } };
    },
  },
  // The star rounds up into a ball, and shoots its four points out again
  geminilogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], out = 380;
      const ball = (ms: number) => ramp(ms, 20, 250) - spring(ms, out, 2.4, 0.3);
      return { "0": { pivot: mid, at: (ms) => ({ y: -4 * z * dent(ms, 180, out + 120), ...jelly(0.1 * z * (dent(ms, 0, 160) + dent(ms, out - 90, out + 40))) }), bend: (x, y, ms) => { const dx = x - 32, dy = y - 32, r = Math.hypot(dx, dy) || 1, to = (r + (15 - r) * ball(ms)) / r; return [32 + dx * to, 32 + dy * to]; } } };
    },
  },
  // Two bars, and they speak
  elevenlabslogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const on = (ms: number) => ramp(ms, 0, 90) * (1 - ramp(ms, 760, 1000));
      const bar = (x: number, a: number, b: number, late: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => { const t = ms - late; return { tall: tiny(1 + z * on(ms) * (0.36 * Math.sin(t / a) * Math.cos(t / b) - 0.24) + 0.1 * z * knock(ms, 930, 3, 0.32)), wide: 1 }; } });
      return { "1": bar(25.6, 46, 170, 0), "2": bar(38.4, 58, 130, 70) };
    },
  },
};
