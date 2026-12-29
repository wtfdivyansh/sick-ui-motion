import { box, burst, bust, form, group, line, pearl } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const guard: Record<string, Score> = {
  // Whatever comes flying at it bounces straight off
  protected: {
    ms: 1200,
    cast: (p) => [pearl(0, 0, 5, p.red), pearl(0, 0, 5, p.red)],
    tracks: (how) => {
      const z = zest[how], hits = [230, 480];
      const shove = (ms: number, i: number) => dent(ms, hits[i] - 50, hits[i] + 170);
      const ball = (i: number, way: number, y: number) => ({
        pivot: [0, 0] as Spot,
        at: (ms: number) => { const hit = hits[i], come = ramp(ms, hit - 190, hit, eased.even), go = ramp(ms, hit, hit + 300, eased.even), edge = 32 + way * 28; return { x: edge + way * (26 * (1 - come) + 27 * go), y: y - 12 * (1 - come) - 26 * z * hop(ms, hit, hit + 330) + 12 * go, seen: ramp(ms, hit - 190, hit - 120, eased.even) * (1 - ramp(go, 0.6, 1, eased.even)), ...jelly(-0.3 * dent(ms, hit - 30, hit + 60)) }; },
      });
      return {
        "0": { pivot: [32, 56], at: (ms) => ({ x: 4 * z * (shove(ms, 0) * -1 + shove(ms, 1)), turn: 7 * z * (shove(ms, 1) - shove(ms, 0)) + 3 * z * knock(ms, 650, 2.8, 0.28), wide: 1 + 0.05 * z * (shove(ms, 0) + shove(ms, 1)) + 0.05 * z * knock(ms, 650, 3, 0.28) }) },
        "0.2": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.2 * z * (shove(ms, 0) + shove(ms, 1)) }) },
        a: ball(0, -1, 26),
        b: ball(1, 1, 24),
      };
    },
  },
  // It empties, and fills right up with a thump
  favourite: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], fill = 260;
      const full = (ms: number) => tiny(1 - ramp(ms, 0, 160, eased.both) + spring(ms, fill, 2.8, 0.4));
      const inside = { pivot: [33, 33] as Spot, at: (ms: number) => ({ wide: full(ms) }) };
      return {
        "0": { pivot: [32, 36], at: (ms) => ({ wide: 1 + z * (-0.1 * dent(ms, 40, fill + 70) + 0.16 * dent(ms, fill + 40, fill + 240) - 0.07 * dent(ms, fill + 230, fill + 390) + 0.07 * dent(ms, fill + 380, fill + 540)) }) },
        "0.1": inside,
        "1": { pivot: [52, 47], at: (ms) => ({ y: 5 * z * dent(ms, fill + 60, fill + 360), tall: 1 + 0.45 * z * dent(ms, fill + 40, fill + 300) - 0.12 * z * knock(ms, fill + 320, 3, 0.28), wide: 1 }) },
      };
    },
  },
  // It looks left, looks right, knows you, and jumps for it
  passkey: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], turn = 420, sure = 760;
      // the key goes in, turns, and springs back, and its owner is let through
      const push = (ms: number) => dent(ms, 40, 330) + 0.7 * dent(ms, 330, sure + 60);
      return {
        "0": { pivot: [22, 55], at: (ms) => ({ y: -5 * z * hop(ms, sure, sure + 300), ...jelly(z * (0.07 * dent(ms, sure - 130, sure + 60) + 0.09 * knock(ms, sure + 290, 3.2, 0.27))) }) },
        "1": { pivot: [47, 34], at: (ms) => ({ x: -4.5 * push(ms), turn: 90 * z * (ramp(ms, turn - 60, turn + 130, eased.both) - spring(ms, sure, 2.6, 0.42)), wide: 1 + 0.1 * z * dent(ms, sure - 60, sure + 160) }) },
      };
    },
  },
  // One lands on it, and that sets it off
  alerts: {
    ms: 1350,
    cast: (p) => [group("translate(47 15)", pearl(0, 0, 9.5, p.blue), line("M-2.4 -2.4L0.6 -4.6V4.6", p.blue.line, 3))],
    tracks: (how) => {
      const z = zest[how], land = 260;
      const swing = (ms: number) => 15 * z * knock(ms, land, 2.6, 0.2);
      const flash = (way: number) => ({ pivot: [32 + 12 * way, 26] as Spot, at: (ms: number) => ({ wide: ms < land ? 1 - 0.4 * ramp(ms, 0, 120) : 0.6 + 0.4 * spring(ms, land + 20, 2.8, 0.3), seen: ms < land + 20 ? 1 - ramp(ms, 0, 110, eased.even) : ramp(ms, land + 20, land + 60, eased.even) }) });
      return {
        "0": { pivot: [32, 57], at: (ms) => jelly(z * (0.13 * dent(ms, land - 10, land + 150) - 0.05 * dent(ms, land + 130, land + 290))) },
        "0.0": { pivot: [32, 12], at: (ms) => ({ turn: -1.5 * swing(ms - 60) }) },
        "0.1": { pivot: [32, 9], at: (ms) => ({ turn: swing(ms) }) },
        "1": flash(-1),
        "2": flash(1),
        a: { pivot: [47, 15], at: (ms) => ({ y: -28 * (1 - ramp(ms, 60, land, eased.in)) - 0.35 * swing(ms), x: -0.1 * swing(ms), ...jelly(z * 0.35 * dent(ms, land - 20, land + 120)), wide: tiny((1 + 0.25 * z * dent(ms, land - 20, land + 120)) * (1 - ramp(ms, 930, 1050, eased.in))), tall: tiny((1 - 0.25 * z * dent(ms, land - 20, land + 120)) * (1 - ramp(ms, 930, 1050, eased.in))), seen: ramp(ms, 60, 130, eased.even) * during(ms, 0, 1050) }) },
      };
    },
  },
  // Opens, a new page drops in, and it shuts on it
  directory: {
    ms: 1200,
    cast: (p) => [behind(3, group("translate(0)", box(p.green, 15, 21, 34, 20, 4), line("M22 28H42M22 34.5H35", p.green.line, 2.8)))],
    tracks: (how) => {
      const z = zest[how], land = 480, shut = 640;
      const open = (ms: number) => spring(ms, 30, 2.8, 0.45) - ramp(ms, land, shut, eased.in);
      const thud = (ms: number) => knock(ms, land, 3.2, 0.27);
      const give = (late: number) => ({ pivot: [32, 50] as Spot, at: (ms: number) => ({ y: 3.5 * z * knock(ms, land + late, 3, 0.25) }) });
      return {
        all: { pivot: [32, 55], at: (ms) => jelly(z * (0.05 * dent(ms, 0, 160) + 0.07 * thud(ms) + 0.09 * knock(ms, shut, 3.2, 0.27))) },
        "1": give(20),
        "2": give(0),
        "3": { pivot: [32, 55], at: (ms) => ({ tall: 1 - 0.3 * z * open(ms), wide: 1 + 0.05 * open(ms) }) },
        a: { pivot: [32, 35], at: (ms) => { const down = ramp(ms, 130, land, eased.in); return { y: -30 + 42 * down, turn: -13 * (1 - down) + 5 * Math.sin(down * 6) * (1 - down), wide: 0.8 + 0.2 * down, seen: ramp(ms, 110, 190, eased.even) * (ms < 760 ? 1 : 0) }; } },
      };
    },
  },
  // Nothing here, nothing there, and there it is
  magnify: {
    ms: 1300,
    cast: (p) => [burst(26, 25, 9, p.gold)],
    tracks: (how) => {
      const z = zest[how], found = 590;
      const x = (ms: number) => z * (-9 * dent(ms, 20, 330) + 13 * dent(ms, 230, found)), y = (ms: number) => z * (4 * dent(ms, 20, 330) - 6 * dent(ms, 230, found));
      const big = (ms: number) => dent(ms, found - 60, found + 330);
      return {
        "0": { pivot: [46, 46], at: (ms) => ({ x: x(ms), y: y(ms), wide: 1 + z * (0.12 * big(ms) - 0.05 * knock(ms, found + 270, 3, 0.28)) }) },
        "1": { pivot: [44, 22], at: (ms) => ({ wide: ms < found ? 1 : 0.4 + 0.6 * spring(ms, found, 2.8, 0.35), seen: ms < found ? 1 - ramp(ms, 0, 100, eased.even) : ramp(ms, found, found + 40, eased.even) }) },
        a: { pivot: [26, 25], at: (ms) => ({ x: -3 * big(ms), y: -3 * big(ms), wide: tiny(spring(ms, found - 60, 3, 0.45) * (1 - ramp(ms, 900, 1040, eased.in))), turn: 40 * (1 - ramp(ms, found - 60, found + 200, eased.out)), seen: during(ms, found - 60, 1040) }) },
      };
    },
  },
  // Flash, and the picture comes out at the bottom
  photo: {
    ms: 1400,
    cast: (p) => [behind(0, group("translate(0)", box(p.paper, 18, 26, 29, 29, 3), box(p.sky, 21.5, 34, 22, 17, 2), form(p.green, "M22 51L29 42L34 47L38 43L43 51Z")))],
    tracks: (how) => {
      const z = zest[how], snap = 150, print = 280, off = 860;
      const lift = (ms: number) => 9 * z * (spring(ms, print - 30, 2.4, 0.5) - spring(ms, off, 2.6, 0.35));
      return {
        "0": { pivot: [32, 53], at: (ms) => ({ y: -lift(ms), ...jelly(z * (0.13 * dent(ms, snap - 60, snap + 100) + 0.03 * Math.sin(ms / 17) * dent(ms, print, 640))) }) },
        "0.0": { pivot: [15, 20], at: (ms) => ({ y: 4.5 * dent(ms, 40, snap + 70) }) },
        "0.5": { pivot: [32, 38], at: (ms) => ({ wide: 1 - 0.22 * z * dent(ms, snap - 50, snap + 90) + 0.08 * z * knock(ms, snap + 70, 3, 0.28) }) },
        "1": { pivot: [47, 18], at: (ms) => ({ wide: ms < snap ? 1 - 0.6 * ramp(ms, 0, 100) : 0.4 + 0.6 * spring(ms, snap, 3, 0.3), seen: ms < snap ? 1 - ramp(ms, 0, 100, eased.even) : 1 }) },
        a: { pivot: [32, 40], at: (ms) => ({ y: -lift(ms) * (ms < off ? 1 : 0) + 23 * ramp(ms, print, 640, eased.soft) + 15 * ramp(ms, off - 60, off + 150, eased.in), turn: 7 * ramp(ms, off - 60, off + 150, eased.in), seen: during(ms, print - 20, off + 150) * (1 - ramp(ms, off, off + 150, eased.even)) }) },
      };
    },
  },
  // Press plus, and there is somebody new
  invite: {
    ms: 1300,
    cast: (p) => [behind(0, bust(p.gold, 42, 33, 0.92))],
    tracks: (how) => {
      const z = zest[how], press = 170, go = 820;
      const here = (ms: number) => spring(ms, press + 20, 2.7, 0.36) - ramp(ms, go, go + 170, eased.in);
      return {
        "0": { pivot: [26, 55], at: (ms) => ({ x: -6 * z * (spring(ms, press + 10, 2.7, 0.4) - spring(ms, go + 60, 2.7, 0.4)), ...jelly(z * (0.06 * dent(ms, press, press + 200) - 0.05 * knock(ms, go + 100, 3, 0.28))) }) },
        "1": { pivot: [48, 39], at: (ms) => ({ y: 3 * dent(ms, 50, press + 80), wide: 1 + z * (-0.26 * dent(ms, 50, press + 80) + 0.24 * dent(ms, press + 30, press + 240) - 0.06 * knock(ms, press + 230, 3, 0.28)) }) },
        a: { pivot: [42, 54], at: (ms) => ({ x: -10 * (1 - here(ms)), wide: tiny(here(ms)), tall: tiny(here(ms)), seen: during(ms, press + 20, go + 150) }) },
      };
    },
  },
  // In through the door, which swallows it whole
  signin: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], gone = 290, come = 370;
      const gulp = (ms: number) => dent(ms, gone - 90, gone + 130);
      return {
        "0": { pivot: [40, 58], at: (ms) => ({ x: 2.5 * z * gulp(ms), wide: 1 + z * (0.2 * gulp(ms) - 0.08 * knock(ms, gone + 110, 3, 0.28)), tall: 1 - z * (0.08 * gulp(ms) - 0.06 * knock(ms, gone + 110, 3, 0.28)) }) },
        "1": {
          pivot: [44, 32],
          at: (ms) => {
            if (ms < come) { const t = ramp(ms, 120, gone, eased.in); return { x: -8 * z * dent(ms, 0, 230), wide: tiny((1 + 0.1 * z * dent(ms, 70, 260)) * (1 - t)), tall: 1 - 0.45 * t, seen: ms < gone ? 1 : 0 }; }
            const size = tiny(spring(ms, come, 2.7, 0.55));
            return { x: -36 * (1 - spring(ms, come, 2.3, 0.42)), wide: size, tall: size, seen: ms < come + 20 ? 0 : 1 };
          },
        },
      };
    },
  },
  // Pulled back inside, and out it bursts
  signout: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], out = 260;
      const kick = (ms: number) => dent(ms, out, out + 200);
      return {
        "0": { pivot: [24, 58], at: (ms) => ({ x: -4 * z * kick(ms) + 1.5 * z * knock(ms, out + 190, 2.8, 0.28), wide: 1 + z * (0.14 * dent(ms, 60, out + 60) - 0.1 * kick(ms)), tall: 1 - z * (0.07 * dent(ms, 60, out + 60) - 0.05 * kick(ms)) }) },
        "1": { pivot: [18, 32], at: (ms) => { const long = tiny(1 - 0.9 * ramp(ms, 0, 180, eased.both) + 0.9 * spring(ms, out, 2.6, 0.3)); return { x: 9 * z * dent(ms, out + 20, out + 280), wide: long, tall: 0.62 + 0.38 * Math.min(1.1, long), seen: ramp(long, 0.1, 0.3, eased.even) }; } },
      };
    },
  },
};
