import { dot, group, line } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";
import { drop } from "./props";

const mid: Spot = [32, 32];
const blue = { line: "#6172ff", shade: "#6172ff", base: "#6172ff", light: "#6172ff", shine: "#ffffff" };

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
  // Played like the gamepad it looks like: one button, the other, both at once, and it jumps for joy with its eyes shut
  discordlogo: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], left = [90, 470], right = [280], both = 690, up = 800, land = 1090;
      const press = (list: number[], ms: number) => list.reduce((n, at) => n + dent(ms, at, at + 190), 0) + dent(ms, both, both + 190);
      const glad = (ms: number) => ramp(ms, up - 40, up + 60) * (1 - ramp(ms, land + 90, land + 210));
      const eye = (x: number, list: number[]) => ({ pivot: [x, 34.07] as Spot, at: (ms: number) => ({ tall: 1 - 0.5 * press(list, ms) - 0.72 * glad(ms), wide: 1 + 0.1 * press(list, ms) + 0.16 * glad(ms), y: 1.8 * press(list, ms) - 1.5 * glad(ms) }) });
      return {
        "0": { pivot: [32, 50], at: (ms) => ({ turn: 7 * z * (press(right, ms) - press(left, ms)) * (1 - ramp(ms, both, both + 20)) + 7 * z * dent(ms, up, land), y: 2.4 * (press(left, ms) + press(right, ms)) - 12 * z * hop(ms, up, land), ...jelly(z * (0.12 * dent(ms, both, both + 160) + 0.17 * dent(ms, land - 20, land + 130) - 0.07 * dent(ms, land + 100, land + 270))) }) },
        "0.1": eye(22.9, left),
        "0.2": eye(41, right),
      };
    },
  },
  // Still the bird it used to be: the upper arms are its wings. Three beats up, a glide, and down on its feet
  xlogo: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how], beats = [180, 420, 660], land = 1260;
      const down = (ms: number) => beats.reduce((n, at) => n + dent(ms, at, at + 230), 0) + 0.62 * (ramp(ms, 880, 1010) - ramp(ms, land - 70, land + 90));
      const raised = (ms: number) => dent(ms, 0, 200) + 0.5 * dent(ms, land + 20, land + 260);
      const high = (ms: number) => ramp(ms, 200, 360) * 0.42 + ramp(ms, 440, 600) * 0.33 + ramp(ms, 680, 840) * 0.25 - ramp(ms, 960, land, eased.in);
      // every slice across an arm moves as one, by how far out along the arm it is, so the arm bends and keeps its width
      const arm = (along: Spot, wing: Spot, foot: Spot) => ({ at: () => ({}), bend: (x: number, y: number, ms: number): Spot => {
        const out = ((x - 32) * along[0] + (y - 32) * along[1]) / 21, far = Math.min(1.1, Math.abs(out)) ** 1.5, up = out > 0;
        const by = up ? far * (9 * down(ms) - 3.4 * raised(ms)) : 4 * far * high(ms), [across, low] = up ? wing : foot;
        return [x + across * by, y + low * by - 6 * high(ms) + z * 1.8 * dent(ms, land - 10, land + 190) * (up ? 1 + far : 1 - far)];
      } });
      const left = arm([-0.566, -0.824], [-0.62, 0.78], [-0.95, -0.2]), right = arm([0.652, -0.758], [0.62, 0.78], [0.95, -0.2]);
      return { "1": left, "2": right, "3": right };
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
  // Pressed: play opens into pause while the video runs along the bottom, and closes into play at the end
  youtubelogo: {
    ms: 1650,
    cast: () => [line("M12 46H52", "#ffffff", 3)],
    tracks: (how) => {
      const z = zest[how], press = 130, end = 1180;
      const open = (ms: number) => ramp(ms, press, press + 190) - ramp(ms, end, end + 190);
      // from left to right: a bar, the side of the gap, the thread between them, the other side, the other bar
      const spots: [number, number][] = [[26.17, 26.4], [33, 30.9], [33.3, 30.9], [33.6, 35.9], [33.9, 35.9], [41.07, 40.4]];
      const across = (x: number) => { const i = Math.max(1, spots.findIndex(([at]) => at >= x - 0.02)), [a, from] = spots[i - 1], [b, to] = spots[i]; return from + ((to - from) * (x - a)) / (b - a); };
      const deep = (x: number) => clamp((x - 33) / 0.3) * clamp((33.9 - x) / 0.3);
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.08 * z * (dent(ms, press - 100, press + 120) + 0.7 * dent(ms, end - 70, end + 120)) + 0.05 * z * (knock(ms, press + 60, 3, 0.3) + knock(ms, end + 70, 3, 0.3)) }) },
        "1": { pivot: [33, 32], at: (ms) => ({ wide: 1 - 0.2 * dent(ms, press - 100, press + 120) + 0.12 * z * knock(ms, press + 80, 2.8, 0.28) + 0.2 * z * knock(ms, end + 90, 2.8, 0.28) }), bend: (x, y, ms) => {
          const t = open(ms);
          if (!t) return [x, y];
          const side = x < 26.3 ? (y - 32) / 8.47 : x > 41 ? (y - 32) / 0.05 : Math.sign(y - 32), Y = 32 + 8.3 * side * (1 - deep(x));
          return [x + (across(x) - x) * t, y + (Y - y) * t];
        } },
        a: { at: (ms) => ({ drawn: ramp(ms, press + 130, end - 20, eased.even), seen: ms > press + 160 ? 1 - ramp(ms, end + 60, end + 190) : 0 }) },
      };
    },
  },
  // Comes up from the bottom edge, and there is something new for you
  facebooklogo: {
    ms: 1450,
    cast: () => [group("translate(0)", dot(51, 13, 10, "#ffffff"), dot(51, 13, 7.6, "#fa383e"))],
    tracks: (how) => {
      const z = zest[how], up = 200, news = 520;
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.05 * z * dent(ms, 0, 240), turn: 5 * z * knock(ms, news, 3.4, 0.2) }) },
        "1": { pivot: [34, 58.6], at: (ms) => ({ tall: ms < up ? tiny(1 - ramp(ms, 0, 150, eased.in)) : tiny(spring(ms, up, 2.7, 0.72)), wide: 1, turn: 5 * z * knock(ms, news, 3.4, 0.2), seen: ms < 146 || ms > up + 15 ? 1 : 0 }) },
        a: { pivot: [51, 13], at: (ms) => { const t = spring(ms, news - 20, 3, 0.3) * (1 - ramp(ms, 1130, 1260, eased.in)); return { wide: tiny(t), seen: t > 0.03 ? 1 : 0 }; } },
      };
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
  // The whale goes under, comes up, and blows
  dockerlogo: {
    ms: 1600,
    cast: () => [drop(blue, 0, 0, 0.62), drop(blue, 0, 0, 0.5), drop(blue, 0, 0, 0.5)],
    tracks: (how) => {
      const z = zest[how], blow = 640;
      const wet = (i: number, x: number, high: number) => ({ pivot: [0, 0] as Spot, at: (ms: number) => { const t = ramp(ms, blow + 25 * i, blow + 430, eased.even); return { x: 18 + x * t, y: 14 - high * 4 * t * (1 - t) + 4 * t, turn: x * 7 * t, wide: tiny(1 - 0.35 * t), seen: t > 0 && t < 1 ? 1 - ramp(t, 0.75, 1) : 0 }; } });
      return {
        "0": { pivot: [30, 40], at: (ms) => ({ y: 9 * ramp(ms, 40, 260) - 9 * spring(ms, 320, 2, 0.32), turn: z * (7 * dent(ms, 0, 330) - 8 * dent(ms, 290, 620)) + 2 * z * knock(ms, 640, 1.8, 0.2), ...jelly(0.1 * z * dent(ms, blow - 130, blow + 60)) }) },
        a: wet(0, 0.5, 11),
        b: wet(1, -9, 8),
        c: wet(2, 9, 8),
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
