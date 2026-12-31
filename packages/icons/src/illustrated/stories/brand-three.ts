import { tracer } from "../geometry";
import { group, path } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];

/** The middle of Meta's band, once round. */
const loop = (() => {
  const on: Spot[] = [[32.5, 26.5], [37.5, 20], [44.6, 16.2], [52.5, 21.5], [57.2, 36], [55.5, 45], [51, 47.8], [45, 45], [39, 37], [32.5, 26.5], [27, 20], [19.9, 16.2], [11.5, 22], [6.6, 37], [8.5, 45], [13.6, 47.8], [19.5, 44.5], [26, 35]];
  const at = (i: number) => on[(i + on.length) % on.length];
  return tracer(on.map((p, i) => { const a = at(i - 1), q = at(i + 1), b = at(i + 2); return `${i ? "" : `M${p.join(" ")}`}C${p[0] + (q[0] - a[0]) / 6} ${p[1] + (q[1] - a[1]) / 6} ${q[0] - (b[0] - p[0]) / 6} ${q[1] - (b[1] - p[1]) / 6} ${q[0]} ${q[1]}`; }).join(""));
})();

export const brandThree: Record<string, Score> = {
  // A swell rolls through the puffs from one end to the other, and flicks up the flare
  cloudflarelogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const roll = (from: number, to: number, size: number) => (x: number, ms: number) => size * Math.exp(-(((x - (-12 + 88 * ramp(ms, from, to, eased.even))) / 14) ** 2)) * ramp(ms, from, from + 60) * (1 - ramp(ms, to - 60, to));
      const one = roll(20, 640, 0.42), two = roll(330, 1000, 0.3);
      const swell = (x: number, y: number, ms: number): Spot => [x, 45.1 - (45.1 - y) * (1 + z * (one(x, ms) + two(x, ms)))];
      return { "0": { at: () => ({}), bend: swell }, "1": { at: () => ({}), bend: swell } };
    },
  },
  // Something runs all the way round the loop, inside the band
  metalogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.05 * z * knock(ms, 960, 2.8, 0.3) }), bend: (x, y, ms) => {
        const share = ramp(ms, 30, 1010, eased.soft), on = 0.95 * z * ramp(ms, 20, 150) * (1 - ramp(ms, 900, 1020));
        if (!on) return [x, y];
        const [px, py] = loop(share), [qx, qy] = loop((share + 0.01) % 1), long = Math.hypot(qx - px, qy - py) || 1;
        // only sideways, away from the middle of the band
        const dx = x - px, dy = y - py, side = (dy * (qx - px) - dx * (qy - py)) / long, near = Math.exp(-(dx * dx + dy * dy) / 80);
        return [x - ((qy - py) / long) * side * near * on, y + ((qx - px) / long) * side * near * on];
      } } };
    },
  },
  // The eye shuts, opens wide, and looks round
  nvidialogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], open = 260;
      const lid = (ms: number) => (ms < open ? 1 - 0.88 * ramp(ms, 30, 200) : 0.12 + 0.88 * spring(ms, open, 2.8, 0.4));
      const look = (ms: number) => -ramp(ms, 560, 700) + 2 * ramp(ms, 800, 960) - ramp(ms, 1090, 1220);
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.03 * z * knock(ms, open, 2.8, 0.3) }) }, "1": { pivot: [18, 32], at: (ms) => ({ tall: lid(ms), wide: 1 }) }, "2": { pivot: [26, 31], at: (ms) => ({ x: 2.6 * look(ms), tall: lid(ms), wide: 1 }) } };
    },
  },
  // From one pocket to the other
  paypallogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], meet = 560;
      const gap = (ms: number) => ramp(ms, 20, 240) - ramp(ms, meet - 170, meet, eased.in) - 0.28 * z * knock(ms, meet, 3, 0.34);
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.04 * z * knock(ms, meet, 2.8, 0.3) }) }, "1": { at: (ms) => ({ x: -4.5 * gap(ms), y: -2.5 * gap(ms) }) }, "2": { at: (ms) => ({ x: 6.5 * gap(ms), y: 2.5 * gap(ms) }) }, "3": { at: (ms) => ({ x: 6.5 * gap(ms), y: 2.5 * gap(ms), seen: 1 - ramp(ms, 30, 110) + ramp(ms, meet - 50, meet) }) } };
    },
  },
  // The smile goes from a to z, and every letter it passes jumps
  awslogo: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], from = 200, to = 640;
      const edge = (ms: number) => (ms < from ? 9 + 47 * (1 - ramp(ms, 0, 140)) : 9 + 47 * ramp(ms, from, to, eased.soft));
      const letter = (x: number, at: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => ({ y: -5 * z * hop(ms, at, at + 230), ...jelly(0.14 * z * dent(ms, at + 215, at + 340)) }) });
      return {
        "1": letter(16, 290),
        "2": letter(32, 400),
        "3": letter(48, 520),
        "4": { at: (ms) => ({ seen: edge(ms) > 9.6 ? 1 : 0 }), bend: (x, y, ms) => [Math.min(x, edge(ms)), y] },
        "5": { pivot: [54, 40], at: (ms) => { const t = ms < from ? 1 - ramp(ms, 0, 90) : spring(ms, to - 50, 2.9, 0.34); return { wide: tiny(t), x: -4 * (1 - t), seen: t > 0.03 ? 1 : 0 }; } },
      };
    },
  },
  // A message pops up out of its own tail, and the receiver swings after it
  whatsapplogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], pop = 210;
      const size = (ms: number) => (ms < pop ? 1 - 0.9 * ramp(ms, 0, pop - 10, eased.in) : 0.1 + 0.9 * spring(ms, pop, 2.4, 0.5));
      return { all: { pivot: [6, 59], at: (ms) => ({ wide: size(ms), turn: z * (-14 * (1 - Math.min(1, size(ms))) + 4 * knock(ms, pop + 130, 2.6, 0.24)) }) }, "1": { pivot: [32, 32], at: (ms) => ({ turn: 46 * z * -knock(ms, pop + 60, 2.5, 0.2), wide: 1 + 0.12 * z * knock(ms, pop + 160, 2.6, 0.25) }) } };
    },
  },
  // It folds up like a stepladder, and is set down open again
  azurelogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], open = 330;
      const shut = (ms: number) => 0.62 * (ramp(ms, 20, 240) - spring(ms, open, 2.5, 0.32));
      const fold = (x: number, y: number, ms: number): Spot => { const c = shut(ms); const down = (y - 5.5) / 53; return [x - 27 * c * down * Math.max(-1, Math.min(1, (x - 32) / (10 + 18 * down))), 58.5 - (58.5 - y) * (1 + 0.1 * z * c) - 5 * z * hop(ms, 130, open + 90)]; };
      const part = { at: () => ({}), bend: fold };
      return { "0": part, "1": part, "2": part };
    },
  },
  // One shape is picked up, taken out of line, and snaps back
  figmalogo: {
    ms: 1650,
    cast: () => [group("translate(0)", path("M0 0V15L4 11.8L6.8 18.2L10.2 16.7L7.4 10.4L12.4 10Z", "#111111", "#ffffff", 2.4))],
    tracks: (how) => {
      const z = zest[how], grab = 330, away = 640, snap = 960;
      const drag = (ms: number) => ramp(ms, grab + 40, away) - ramp(ms, snap - 190, snap);
      const x = (ms: number) => 7 * drag(ms) + 2.5 * z * dent(ms, grab, snap), y = (ms: number) => 13 * drag(ms);
      return {
        "3": { pivot: [41.5, 32], at: (ms) => ({ x: x(ms), y: y(ms), wide: 1 + 0.1 * (ramp(ms, grab - 20, grab + 60) - ramp(ms, snap - 30, snap + 40)) + 0.14 * z * knock(ms, snap, 2.9, 0.3) }) },
        a: { pivot: [0, 0], at: (ms) => { const come = 1 - ramp(ms, 60, grab - 40), go = ramp(ms, snap + 80, snap + 330); return { x: 43 + 14 * come + x(ms) * (ms < snap ? 1 : 0) + 12 * go, y: 33 + 18 * come + y(ms) * (ms < snap ? 1 : 0) + 15 * go, wide: 1 - 0.16 * (ramp(ms, grab - 50, grab) - ramp(ms, snap, snap + 60)), seen: ramp(ms, 60, 130) * (1 - ramp(ms, snap + 230, snap + 330)) }; } },
      };
    },
  },
  // Four beats, and the colours come loose on every one
  tiktoklogo: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], beats = [70, 330, 590, 720];
      const hit = (ms: number) => beats.reduce((n, at) => n + (ms < at ? 0 : Math.exp(-(ms - at) / 75) * ramp(ms, at, at + 25)), 0);
      const side = (ms: number) => beats.reduce((n, at, i) => (ms >= at ? (i % 2 ? -1 : 1) : n), 1);
      return {
        "1": { at: (ms) => ({ x: -4.4 * z * hit(ms), y: 1.6 * z * side(ms) * hit(ms) }) },
        "2": { at: (ms) => ({ x: 4.4 * z * hit(ms), y: -1.6 * z * side(ms) * hit(ms) }) },
        "3": { pivot: [32, 50], at: (ms) => ({ turn: 6 * z * side(ms) * hit(ms), tall: 1 + 0.08 * z * hit(ms), wide: 1 }) },
      };
    },
  },
  // The letter jumps out of the box, has a look, and drops back in
  notionlogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], up = 140, land = 600;
      return { "0": { pivot: [32, 58], at: (ms) => jelly(z * (0.08 * dent(ms, 0, up + 60) + 0.12 * dent(ms, land - 20, land + 130) - 0.05 * dent(ms, land + 110, land + 290))) }, "1": { pivot: [35.6, 50], at: (ms) => ({ y: -25 * z * hop(ms, up, land), turn: 13 * z * (dent(ms, up, 380) - dent(ms, 350, land)), ...jelly(z * (0.16 * dent(ms, 0, up + 40) + 0.16 * dent(ms, land - 20, land + 130))) }) } };
    },
  },
};
