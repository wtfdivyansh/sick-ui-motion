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
  // The whale swims: a stroke starts at its head and ends in its tail
  deepseeklogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const on = (ms: number) => ramp(ms, 10, 180) * (1 - ramp(ms, 780, 1180));
      return { "0": { pivot: [26, 36], at: (ms) => ({ x: -3 * z * dent(ms, 60, 1050), y: 2.4 * z * Math.sin(ms / 95) * on(ms), turn: -5 * z * Math.sin(ms / 95 - 0.6) * on(ms) }), bend: (x, y, ms) => { const back = clamp((x - 24) / 37); return [x, y - 9.5 * z * back * back * Math.sin(ms / 95 - 1.7 * back - 0.4) * on(ms)]; } } };
    },
  },
  // Pulled apart along the slash, spun round, and slammed together again
  groklogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], shut = 620;
      const apart = (ms: number) => 3.6 * (ramp(ms, 30, 200, eased.out) - ramp(ms, shut - 110, shut, eased.in)) - 1.1 * z * dent(ms, 0, 70) + 1.5 * z * knock(ms, shut, 3.4, 0.3);
      const turn = (ms: number) => -14 * z * dent(ms, 0, 260) + 360 * ramp(ms, 130, shut + 30, eased.soft) + 11 * z * knock(ms, shut + 30, 2.6, 0.3);
      const half = (side: number) => ({ pivot: mid, at: (ms: number) => { const a = ((turn(ms) - 45) * Math.PI) / 180, size = 1 - 0.17 * dent(ms, 60, shut) + 0.08 * z * knock(ms, shut, 3, 0.32); return { x: side * apart(ms) * Math.cos(a), y: side * apart(ms) * Math.sin(a), turn: turn(ms), wide: size, tall: size }; } });
      return { "1": half(1), "2": half(-1) };
    },
  },
  // Shut to one line, which blinks like the cursor in a search box, and the answer opens out of it
  perplexitylogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], open = 560;
      const wide = (ms: number, y: number) => { const late = Math.abs(y - 32) * 3.2; return 1 + 0.07 * z * dent(ms, 0, 110) - ramp(ms, 50, 210, eased.in) + (ms > open ? spring(ms - late, open, 2.5, 0.42) : 0); };
      const off = (ms: number) => (ms > 285 && ms < 365) || (ms > 455 && ms < 535);
      return {
        "0": {
          pivot: mid,
          at: (ms) => ({ seen: off(ms) ? 0 : 1, tall: 1 + z * (0.07 * dent(ms, 170, 290) + 0.08 * knock(ms, open, 3, 0.35)), wide: 1 }),
          bend: (x, y, ms) => { const out = Math.abs(x - 32) - 1.35; return out <= 0 ? [x, y] : [32 + Math.sign(x - 32) * (1.3 + out * Math.max(0, wide(ms, y))), y]; },
        },
      };
    },
  },
  // Named after a wind: a gust takes it row by row
  mistrallogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const row = (i: number) => ({ at: (ms: number) => { const on = 20 + 65 * i; return { x: 8.5 * z * (ramp(ms, on, on + 170, eased.out) - spring(ms, on + 190, 2.5, 0.24)) - 1.5 * z * dent(ms, on - 20, on + 60) }; } });
      return Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), row(i)]));
    },
  },
  // A hug: both hands open wide, and squeeze
  huggingfacelogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], hug = 470, free = 860;
      const reach = (ms: number) => -5 * dent(ms, 20, hug) + 6.5 * (ramp(ms, 230, hug, eased.both) - spring(ms, free, 2.4, 0.4));
      const tight = (ms: number) => ramp(ms, hug - 90, hug) - ramp(ms, free, free + 140);
      const body = { pivot: [32, 57] as Spot, at: (ms: number) => ({ tall: 1 + z * (0.07 * tight(ms) + 0.05 * knock(ms, free + 60, 2.8, 0.3)), wide: 1 - 0.05 * z * tight(ms) }) };
      const arms = (x: number, y: number, ms: number): Spot => { const down = eased.soft(clamp((y - 31) / 12)), side = clamp((Math.abs(x - 32) - 3) / 8); return [x - Math.sign(x - 32) * z * reach(ms) * down * side, y - 1.4 * z * Math.max(0, reach(ms)) * down * side * 0.4]; };
      const eye = (x: number) => ({ pivot: [x, 57] as Spot, at: (ms: number) => ({ tall: body.at(ms).tall, wide: body.at(ms).wide }) });
      return {
        "0": { ...body, bend: arms }, "2": { ...body, bend: arms }, "3": { ...body, bend: arms }, "1": body,
        "4": { ...body, at: (ms) => ({ ...body.at(ms), wide: 1 + 0.16 * z * tight(ms), y: 0.4 * tight(ms) }) }, "5": eye(32), "6": eye(32),
        "7": { pivot: [32, 57], at: body.at }, "7.0": { pivot: [22.9, 23], at: (ms) => ({ tall: 1 - 0.75 * tight(ms), wide: 1 + 0.15 * tight(ms) }) }, "7.1": { pivot: [40.1, 23], at: (ms) => ({ tall: 1 - 0.75 * tight(ms), wide: 1 + 0.15 * tight(ms) }) },
      };
    },
  },
  // Out at sea: the boat rides a wave and the wind gets into the sails
  midjourneylogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const on = (ms: number) => ramp(ms, 10, 170) * (1 - ramp(ms, 820, 1230)), sea = (ms: number) => Math.sin(ms / 115) * on(ms);
      const ride = { pivot: [32, 50] as Spot, at: (ms: number) => ({ turn: 7.5 * z * sea(ms), y: -2.2 * z * Math.sin(ms / 115 - 1) * on(ms) }) };
      const sail = (low: number, x0: number) => ({ ...ride, bend: (x: number, y: number, ms: number): Spot => { const t = clamp((low - y) / 28); return [x + 4.6 * z * Math.sin(Math.PI * t) * Math.max(-0.35, Math.sin(ms / 115 - 0.7)) * on(ms) * clamp((x - x0) / 5 + 0.6), y]; } });
      return { "1": ride, "2": sail(42, 16), "3": sail(42, 28) };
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
