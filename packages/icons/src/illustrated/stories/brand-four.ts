import { group, line, rect } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32];

export const brandFour: Record<string, Score> = {
  // The P is a pin: it comes off the board, takes aim, and is stuck in for good. The board feels it.
  pinterestlogo: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], aim = 300, hit = 610;
      const off = (ms: number) => ramp(ms, 20, 250, eased.out) - ramp(ms, hit - 110, hit, eased.in);
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.03 * off(ms) - 0.09 * z * dent(ms, hit - 10, hit + 130) + 0.05 * z * knock(ms, hit + 90, 2.8, 0.26), y: 1.6 * z * dent(ms, hit - 10, hit + 140) }) },
        "1": { pivot: [22.8, 58], at: (ms) => ({ x: 3 * off(ms), y: -7 * off(ms) - 2.5 * z * dent(ms, aim, hit - 60), turn: z * (12 * off(ms) + 4 * dent(ms, aim, hit - 60) + 8 * knock(ms, hit, 5.2, 0.13)), wide: 1 + 0.1 * off(ms), tall: 1 + 0.1 * off(ms) - 0.1 * z * dent(ms, hit - 5, hit + 110) }) },
      };
    },
  },
  // It is a bank card: over to the back, one swipe of the magnetic stripe, and round to the front again
  stripelogo: {
    ms: 1700,
    cast: () => [group("translate(0)", rect(4, 14, 56, 10.5, 0, "#211c52"), rect(10, 33, 26, 7, 1.6, "#d9d6ff"))],
    tracks: (how) => {
      const z = zest[how], over = 250, swipe = [470, 850], back = 1130;
      const flat = (ms: number) => ramp(ms, 20, 330) - ramp(ms, back - 60, back + 230);
      const card = (ms: number) => {
        const face = Math.cos(Math.PI * (ramp(ms, 60, 2 * over - 60, eased.soft) + ramp(ms, back - 190, back + 190, eased.soft)));
        const x = -7 * ramp(ms, 380, swipe[0] + 60) + 14 * ramp(ms, swipe[0] + 60, swipe[1], eased.both) - 7 * ramp(ms, swipe[1] + 40, back);
        return { wide: Math.max(0.03, Math.abs(face)) * (1 + 0.04 * z * knock(ms, back + 190, 2.6, 0.3)), tall: 1 - 0.27 * flat(ms) + 0.05 * z * knock(ms, back + 210, 2.6, 0.3), x: x * z, turn: -5 * z * dent(ms, swipe[0], swipe[1]) };
      };
      const front = (ms: number) => ms < over || ms >= back;
      return { "0": { pivot: mid, at: card }, "1": { pivot: mid, at: (ms) => ({ ...card(ms), seen: front(ms) ? 1 : 0 }) }, a: { pivot: mid, at: (ms) => ({ ...card(ms), seen: front(ms) ? 0 : 1 }) } };
    },
  },
  // Sent: the red flap swings up, a letter shoots out from behind it, and the envelope snaps shut
  gmaillogo: {
    ms: 1500,
    cast: () => [behind(0, group("translate(0)", rect(18.5, 13, 27, 30, 2.5, "#dfe3ea"), line("M24 20.5H40", "#aab2c0", 2.4), line("M24 26.5H35", "#aab2c0", 2.4)))],
    tracks: (how) => {
      const z = zest[how], open = 70, go = 450, shut = 740;
      const flap = (ms: number) => ramp(ms, open, open + 230, eased.over) - ramp(ms, shut - 90, shut + 60, eased.in) - 0.16 * z * knock(ms, shut + 60, 3.4, 0.24);
      const press = (ms: number) => z * (0.1 * dent(ms, 0, open + 90) + 0.13 * dent(ms, go - 130, go + 40) - 0.08 * dent(ms, go, go + 200) + 0.15 * dent(ms, shut + 20, shut + 180));
      const part = { pivot: [32, 54.6] as Spot, at: (ms: number) => jelly(press(ms)) };
      return {
        "0": part, "4": part, "1": part, "2": part,
        // the shoulders hold, and the middle goes from a V to a roof
        "3": { ...part, bend: (x, y, ms) => [x, y - 24 * Math.max(0, 1 - Math.abs(x - 32) / 15.82) * flap(ms)] },
        a: { pivot: [32, 43], at: (ms) => { const up = ramp(ms, go, go + 330, eased.in); return { tall: 0.3 + 0.7 * ramp(ms, open + 130, open + 300, eased.out), y: 3 * dent(ms, go - 130, go + 60) - 52 * up, turn: 9 * z * up, seen: ramp(ms, open + 130, open + 190) * (1 - ramp(ms, go + 210, go + 320)) }; } },
      };
    },
  },
  // Music: the three lines swing like strings
  spotifylogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const loud = (ms: number) => ramp(ms, 20, 200) * (1 - ramp(ms, 760, 1200));
      const string = (size: number, late: number) => ({ at: () => ({}), bend: (x: number, y: number, ms: number): Spot => [x, y + size * z * loud(ms) * Math.sin(x / 7 - (ms - late) / 62)] });
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.035 * z * [60, 330, 600].reduce((n, at) => n + dent(ms, at, at + 190), 0) }) }, "3": string(3, 0), "2": string(2.6, 70), "1": string(2.2, 140) };
    },
  },
  // Something happens on the stream: it shoots up, eyes wide, and twitches
  twitchlogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], up = 150, down = 640;
      const tall = (ms: number) => ramp(ms, up - 20, up + 110, eased.out) - ramp(ms, down - 110, down, eased.in);
      const press = (ms: number) => z * (0.13 * dent(ms, 0, up + 40) - 0.1 * tall(ms) + 0.14 * dent(ms, down - 20, down + 140) - 0.05 * dent(ms, down + 120, down + 290));
      const jolt = (ms: number) => 5 * z * Math.sin(ms / 15) * tall(ms) * ramp(ms, 260, 300);
      const body = { pivot: [22, 58] as Spot, at: (ms: number) => ({ y: -3 * z * tall(ms), skew: jolt(ms) * 0.6, ...jelly(press(ms)) }) };
      return { "0": body, "1": body, "2": { ...body, at: (ms) => ({ ...body.at(ms), x: -0.35 * jolt(ms) }) }, "2.0": { pivot: [33, 21], at: (ms) => ({ tall: 1 + 0.45 * tall(ms) - 0.85 * dent(ms, down + 60, down + 220), wide: 1 + 0.3 * tall(ms) }) }, "2.1": { pivot: [44, 21], at: (ms) => ({ tall: 1 + 0.45 * tall(ms) - 0.85 * dent(ms, down + 60, down + 220), wide: 1 + 0.3 * tall(ms) }) } };
    },
  },
  // Both flaps fold shut, and the box springs open again
  dropboxlogo: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], open = 600;
      const lid = (side: number, late: number) => ({
        at: () => ({}),
        bend: (x: number, y: number, ms: number): Spot => {
          // u runs along the edge it turns on, v away from the box
          const dx = side * (x - 32) + 14.5, dy = y - 25.84, u = (dx / 14.5 - dy / 9.24) / 2, v = (-dy / 9.24 - dx / 14.5) / 2;
          const a = 3.1 * (ramp(ms, 20 + late, 270 + late, eased.soft) - spring(ms, open + late / 3, 2.4, 0.34)) , out = v * Math.cos(a), lift = v * Math.abs(Math.sin(a));
          return [32 + side * (14.5 * (u - out) - 14.5), 25.84 - 9.24 * (u + out) - 13 * lift + bump(ms)];
        },
      });
      const bump = (ms: number) => z * (1.6 * dent(ms, 240, 380) + 1.6 * dent(ms, 330, 480) + 2 * dent(ms, open - 110, open + 40) - 4 * hop(ms, open + 10, open + 250));
      const body = { at: (ms: number) => ({ y: bump(ms) }) };
      return { "0": lid(1, 0), "1": lid(-1, 100), "2": body, "3": body, "4": { at: (ms) => ({ y: bump(ms) + 1.6 * z * dent(ms, open + 130, open + 330) }) } };
    },
  },
  // Two mountains come up out of the ground, the big one past the small one
  atlassianlogo: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const peak = (x: number, down: number, up: number, slack: number) => ({ pivot: [x, 59.7] as Spot, at: (ms: number) => { const t = 1 - 0.93 * ramp(ms, down, down + 190, eased.in) + 0.93 * spring(ms, up, 2.4, slack); return { tall: t, wide: 1 + 0.1 * z * (1 - t) }; } });
      return { "0": peak(15, 60, 300, 0.36), "1": peak(44, 0, 420, 0.4) };
    },
  },
  // The two halves are pulled apart along the middle, and snap together with a jolt
  supabaselogo: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], hit = 430;
      const off = (ms: number) => 9 * (ramp(ms, 20, 240) - ramp(ms, hit - 100, hit, eased.in)) + z * 5.5 * -knock(ms, hit, 4.6, 0.17);
      const half = (side: number) => ({ pivot: mid, at: (ms: number) => ({ y: side * off(ms), wide: 1 + 0.07 * z * knock(ms, hit, 3, 0.3) }) });
      return { "0": half(-1), "1": half(1) };
    },
  },
  // The arms are drawn in, and shoot out one by one
  hubspotlogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], cx = 44.2, cy = 37.2, rim = 14.6;
      const pull = (ms: number, on: number) => ramp(ms, 20, 210) - spring(ms, on, 2.9, 0.34);
      return { "0": { pivot: [cx, cy], at: (ms) => ({ wide: 1 + 0.045 * z * [300, 450, 600].reduce((n, at) => n + knock(ms, at, 3.4, 0.35), 0) }), bend: (x, y, ms) => {
        const r = Math.hypot(x - cx, y - cy), far = eased.soft(clamp((r - rim) / 2.5));
        if (!far) return [x, y];
        // each arm slides along its own line, so that its knob stays round
        const [ax, ay, by, on] = x > cx - 7 ? [0, -1, 5, 450] : y < cy ? [-0.79, -0.61, 15, 300] : [-0.71, 0.71, 5.5, 600];
        const back = by * far * pull(ms, on);
        return [x - ax * back, y - ay * back];
      } } };
    },
  },
  // Pages turning, one behind the other
  mediumlogo: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const page = (x: number, from: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => { const t = ramp(ms, from, from + 420, eased.soft); return { wide: Math.max(0.06, Math.abs(Math.cos(2 * Math.PI * t))), tall: 1 + 0.1 * z * dent(ms, from, from + 420) + 0.05 * z * knock(ms, from + 420, 3, 0.3), x: -2 * z * Math.sin(2 * Math.PI * t) }; } });
      return { "1": page(22.9, 20), "2": page(41.8, 170), "3": page(50.9, 300) };
    },
  },
};
