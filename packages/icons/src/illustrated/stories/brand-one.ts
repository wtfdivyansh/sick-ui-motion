import { group, line } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score, type Track } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];

/** The marks keep their shape: they only move, and come back to exactly where they were. */
export const brandOne: Record<string, Score> = {
  // The cat ducks down behind the edge, pops up again, tilts its head and wags its tail
  githublogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], up = 330;
      const low = (ms: number) => 36 * (ramp(ms, 30, 230, eased.in) - spring(ms, up, 2.5, 0.42));
      const tilt = (ms: number) => 5 * z * (dent(ms, 560, 860) - dent(ms, 800, 1120));
      const cat = (x: number, y: number, ms: number): Spot => [x + (tilt(ms) * Math.max(0, 50 - y)) / 28, Math.min(59, y + low(ms) - Math.max(0, 50 - y) * 0.1 * dent(ms, 20, 120) * -1)];
      const wag = (ms: number) => 24 * z * Math.sin((ms - 520) / 48) * ramp(ms, 520, 600) * (1 - ramp(ms, 1050, 1230));
      return { "1": { pivot: [32, 32.42], at: (ms) => ({ wide: 1 + 0.05 * z * knock(ms, up + 90, 2.8, 0.3) }) }, "2": { at: () => ({}), bend: cat }, "3": { pivot: [27.6, 45.4], at: (ms) => ({ turn: wag(ms) }), bend: (x, y, ms) => [x, Math.min(59, y + low(ms))] } };
    },
  },
  // The dot of the i goes over to the n to say hello, and comes back
  linkedinlogo: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], go = 130, there = 420, leave = 620, home = 900;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.03 * z * knock(ms, home, 3, 0.3) }) },
        "1": { pivot: [18.5, 48], at: (ms) => jelly(0.14 * z * (dent(ms, 0, go + 60) + dent(ms, home - 15, home + 130))) },
        "2": { pivot: [40, 48], at: (ms) => jelly(z * (0.16 * dent(ms, there - 15, there + 130) + 0.12 * dent(ms, leave - 90, leave + 50))) },
        "3": { pivot: [18.5, 18.5], at: (ms) => { const over = ramp(ms, go, there, eased.even) - ramp(ms, leave, home, eased.even); return { x: 24 * over, y: 1.5 * over - 9 * z * (hop(ms, go, there) + hop(ms, leave, home)) + 2 * dent(ms, there, there + 140) }; } },
      };
    },
  },
  // Each colour goes once round, one after the other, and they close up again
  googlelogo: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how];
      const round = (i: number) => ({ pivot: mid, at: (ms: number) => ({ turn: 360 * ramp(ms, 40 + 85 * i, 640 + 85 * i), wide: 1 + 0.07 * z * knock(ms, 900, 2.8, 0.3) }) });
      return { "3": round(0), "1": round(1), "0": round(2), "2": round(3) };
    },
  },
  // The four strands pull out, one by one, and are woven tight again
  slacklogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], shut = 640;
      const strand = (i: number, x: number, y: number) => ({ at: (ms: number) => { const out = 5.5 * z * (ramp(ms, 60 * i, 170 + 60 * i, eased.out) - spring(ms, shut - 130, 2.9, 0.38)); return { x: x * out, y: y * out }; } });
      return { "0": strand(0, -1, 0), "1": strand(1, 0, -1), "2": strand(2, 1, 0), "3": strand(3, 0, 1) };
    },
  },
  // Moby tosses its containers up and they stack themselves back on, row by row. It laughs as the last one lands
  dockerlogo: {
    ms: 1450,
    cast: () => [group("translate(0)", line("M17.8 39.6Q20.6 35.8 23.4 39.6", "#ffffff", 1.3))],
    tracks: (how) => {
      const z = zest[how], toss = 190, lands = [450, 485, 520, 555, 590, 645, 680, 715, 830], last = lands[8], deck = 32;
      const boxes: Spot[] = [[11.85, 28.6], [17.82, 28.6], [23.8, 28.6], [29.76, 28.6], [35.66, 28.6], [17.82, 22.7], [23.8, 22.7], [29.76, 22.7], [29.76, 16.7]];
      const press = (ms: number) => z * (0.24 * dent(ms, 20, toss + 40) - 0.13 * dent(ms, toss - 10, toss + 190) + lands.slice(0, 8).reduce((n, at) => n + 0.03 * dent(ms, at - 15, at + 110), 0) + 0.24 * dent(ms, last - 15, last + 140) - 0.09 * dent(ms, last + 95, last + 270));
      const low = (ms: number) => z * (1.6 * dent(ms, 20, toss + 60) - 3.4 * dent(ms, toss, toss + 270) + 2.6 * dent(ms, last - 10, last + 170));
      const tilt = (ms: number) => z * (3 * dent(ms, 20, toss) - 3 * dent(ms, toss - 20, toss + 260));
      const glad = (ms: number) => ramp(ms, last - 10, last + 50) * (1 - ramp(ms, last + 300, last + 350));
      const waits = (ms: number) => ramp(ms, toss, toss + 80) * (1 - ramp(ms, last - 40, last));
      const whale: Track = { pivot: [30, 49.85], at: (ms) => ({ y: low(ms), turn: tilt(ms), ...jelly(press(ms)) }) };
      // where the back of the whale has gone, for whatever stands on it
      const carried = (x: number, y: number, ms: number) => {
        const p = press(ms), a = (tilt(ms) * Math.PI) / 180, X = (x - 30) * (1 + p * 0.8), Y = (deck - 49.85) * (1 - p) + (y - deck);
        return { x: 30 + X * Math.cos(a) - Y * Math.sin(a) - x, y: 49.85 + X * Math.sin(a) + Y * Math.cos(a) + low(ms) - y, turn: tilt(ms) };
      };
      // the middle of its mouth, between the two lips
      const lip = (x: number) => (x < 12 ? 43.63 + (x - 7.4) * 0.015 : 43.7 - (x - 12) ** 2 * 0.026);
      const wag = (ms: number) => z * (0.5 * dent(ms, 20, toss + 20) - 0.6 * dent(ms, toss - 40, toss + 260) + 0.45 * Math.sin((ms - last) / 42) * ramp(ms, last, last + 60) * (1 - ramp(ms, last + 260, last + 380)));
      return {
        "0": whale,
        "0.0": { at: () => ({}), bend: (x, y, ms) => {
          const by = wag(ms) * eased.soft(clamp((x - 42) / 11)), X = x - 47, Y = y - 31;
          return [47 + X * Math.cos(by) - Y * Math.sin(by), 31 + X * Math.sin(by) + Y * Math.cos(by)];
        } },
        // its lower lip drops while it stares up, and further when it laughs
        "0.1": { at: () => ({}), bend: (x, y, ms) => [x, y + (y > lip(x) ? Math.sin(Math.PI * clamp((x - 7.4) / 11)) ** 0.8 * (1.1 * waits(ms) + 3.1 * glad(ms)) : 0)] },
        "0.2": { pivot: [20.2, 40.54], at: (ms) => ({ y: -1.1 * waits(ms), wide: 1 + 0.55 * waits(ms), tall: tiny((1 + 0.55 * waits(ms) - 0.7 * dent(ms, 40, toss)) * (1 - glad(ms))), seen: glad(ms) > 0.6 ? 0 : 1 }) },
        "0.2.1": { at: (ms) => ({ x: 0.35 * waits(ms), y: -0.55 * waits(ms) }) },
        a: { ...whale, at: (ms) => ({ ...whale.at(ms), seen: ramp(ms, last + 20, last + 45) * (1 - ramp(ms, last + 305, last + 328)) }) },
        ...Object.fromEntries(boxes.map(([x, y], i): [string, Track] => {
          const land = lands[i], up = toss + 4 * (8 - i), high = i === 8 ? 18 : 5 + 14 * ((land - up) / 1000);
          return [String(i + 1), { pivot: [x, y], at: (ms) => {
            const air = ms > up && ms < land, by = carried(x, y, ms), t = clamp((ms - up) / (land - up));
            if (!air) return { ...by, turn: by.turn + (ms >= land ? 360 : 0), ...jelly(0.22 * z * dent(ms, land - 10, land + 120)) };
            const from = carried(x, y, up), to = carried(x, y, land);
            return { x: from.x + (to.x - from.x) * t + (x - 23.8) * 0.22 * 4 * t * (1 - t), y: from.y + (to.y - from.y) * t - high * z * 4 * t * (1 - t), turn: from.turn + (360 + to.turn - from.turn) * t };
          } }];
        })),
      };
    },
  },
  // Finds its focus, and the corner flashes as the picture is taken
  instagramlogo: {
    ms: 1350,
    cast: () => [group("translate(0)", ...[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => { const a = (deg * Math.PI) / 180, at = (r: number) => `${(46.5 + r * Math.cos(a)).toFixed(1)} ${(17.5 + r * Math.sin(a)).toFixed(1)}`; return line(`M${at(6)}L${at(9.4)}`, "#ff0069", 2.4); }))],
    tracks: (how) => {
      const z = zest[how], snap = 620;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.1 * z * dent(ms, snap - 60, snap + 110) + 0.05 * z * knock(ms, snap + 80, 2.8, 0.3) }) },
        "1": { pivot: mid, at: (ms) => ({ wide: 1 - 0.3 * dent(ms, 40, 340) + 0.16 * dent(ms, 260, 540) - 0.42 * dent(ms, snap - 60, snap + 120) }) },
        "2": { pivot: [46.5, 17.5], at: (ms) => ({ wide: 1 + 0.75 * z * dent(ms, snap - 40, snap + 230) }) },
        a: { pivot: [46.5, 17.5], at: (ms) => ({ wide: 0.55 + 0.6 * ramp(ms, snap - 20, snap + 200, eased.out), seen: ms < snap - 20 ? 0 : 1 - ramp(ms, snap + 150, snap + 270) }) },
      };
    },
  },
};
