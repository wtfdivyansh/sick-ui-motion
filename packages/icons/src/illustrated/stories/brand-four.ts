import { group, rect } from "../parts";
import { clamp, dent, eased, hop, knock, ramp, spring, type Score, type Track } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";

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
  // Only the M: its red V is the flap of an envelope. It flies open, and is slapped shut
  gmaillogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], slap = 860, hinge = 23.4;
      const at = (ms: number) => {
        const p = z * (0.1 * dent(ms, 0, 200) - 0.07 * dent(ms, 180, 420) + 0.17 * dent(ms, slap - 20, slap + 130) - 0.06 * dent(ms, slap + 110, slap + 300));
        return { y: -5 * z * hop(ms, 170, 430), wide: 1 + 0.6 * p, tall: 1 - p };
      };
      // 1 hangs down as a V, -1 stands up as a roof
      const flap = (ms: number) => 1 - 2 * spring(ms, 130, 2.1, 0.55) * (1 - ramp(ms, 640, slap, eased.in)) + 0.24 * z * knock(ms, slap, 4, 0.22);
      const whole: Track = { pivot: [32, 54.6], at };
      return { "0": whole, "1": whole, "2": whole, "4": whole, "3": { ...whole, bend: (x, y, ms) => [x, hinge + (y - hinge) * flap(ms)] } };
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
  // One page after the other goes by: each shape moves up a place and takes on the look of the next
  mediumlogo: {
    ms: 1600,
    tracks: () => {
      // where they stand, out of sight at both ends, and how wide and high they are there
      const places = [[8, 0, 9], [22.85, 11.85, 11.94], [41.76, 5.93, 11.23], [50.92, 2.09, 10.06], [55, 0, 9]];
      const page = (own: number): Track => ({ pivot: [places[own][0], 32], at: (ms) => {
        const s = (own + 4 * ramp(ms, 40, 1300, eased.soft)) % 4, i = Math.floor(s), t = s - i, [x, wide, tall] = places[i].map((n, k) => n + (places[i + 1][k] - n) * t);
        return { x: x - places[own][0], wide: tiny(wide / places[own][1]), tall: tall / places[own][2], seen: wide > 0.25 ? 1 : 0 };
      } });
      return { "1": page(1), "2": page(2), "3": page(3) };
    },
  },
};
