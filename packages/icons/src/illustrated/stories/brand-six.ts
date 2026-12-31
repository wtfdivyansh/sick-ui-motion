import { marks } from "../brand-paths";
import { path } from "../parts";
import { clamp, dent, eased, knock, ramp, spring, type Score, type Track } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];

/** The biggest names in AI. */
export const brandSix: Record<string, Score> = {
  // A thought runs round the knot, and each loop swells as it goes through
  openailogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const at = (ms: number) => -Math.PI / 2 + 2 * Math.PI * ramp(ms, 60, 900, eased.soft), on = (ms: number) => ramp(ms, 40, 260) * (1 - ramp(ms, 770, 980));
      return { "1": { pivot: mid, at: (ms) => ({ wide: 1 - 0.07 * z * on(ms) + 0.06 * z * knock(ms, 870, 2.8, 0.34) }), bend: (x, y, ms) => {
        const dx = x - 32, dy = y - 32, far = clamp((Math.hypot(dx, dy) - 6) / 9), away = Math.atan2(dy, dx) - at(ms), near = Math.atan2(Math.sin(away), Math.cos(away));
        const by = 1 + z * on(ms) * far * (0.26 * Math.exp(-((near / 0.7) ** 2)) - 0.03);
        return [32 + dx * by, 32 + dy * by];
      } } };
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
  // Gemini are the twins: the star comes apart in two, they go once round each other, and are one again
  geminilogo: {
    ms: 1650,
    cast: () => [path(marks.gemini[0], "#3186ff")],
    tracks: (how) => {
      const z = zest[how], meet = 1060;
      const apart = (ms: number) => spring(ms, 130, 2.2, 0.62) * (1 - ramp(ms, meet - 190, meet, eased.in));
      const round = (ms: number) => -0.75 * Math.PI + 2 * Math.PI * ramp(ms, 130, meet, eased.soft);
      const twin = (side: number): Track => ({ pivot: mid, at: (ms) => {
        const far = apart(ms), a = round(ms), size = 1 - 0.5 * far + 0.07 * side * far * Math.sin(a) + z * (-0.07 * dent(ms, 0, 170) + 0.2 * knock(ms, meet, 2.5, 0.32));
        return { x: side * 15.5 * far * Math.cos(a), y: side * 15.5 * far * Math.sin(a), wide: size, ...(side < 0 && { seen: ms > 130 && ms < meet ? 1 : 0 }) };
      } });
      return { "0": twin(1), a: twin(-1) };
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
