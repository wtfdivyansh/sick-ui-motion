import { form, group, line, rect } from "../parts";
import { clamp, dent, eased, fall, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];

export const webFive: Record<string, Score> = {
  // Folded up into the top one, and let down again branch by branch
  treeview: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], shut = 230;
      const branch = (from: number, home: number) => ({ at: (ms: number) => ({ drawn: ms < shut ? 1 - ramp(ms, home, home + 130, eased.in) : ramp(ms, from, from + 130, eased.out), seen: ms < home + 125 || ms > from + 8 ? 1 : 0 }) });
      const leaf = (y: number, from: number, home: number) => ({ pivot: [30, y] as Spot, at: (ms: number) => { const out = ms < shut ? 1 - ramp(ms, home - 40, home + 60, eased.in) : spring(ms, from + 90, 3, 0.34); return { wide: tiny(out), seen: out > 0.02 ? 1 : 0 }; } });
      return {
        "0": branch(shut + 30, 90),
        "1": branch(shut + 190, 30),
        "2": { pivot: [18, 13], at: (ms) => ({ wide: 1 + z * (0.12 * dent(ms, 130, 330) - 0.05 * dent(ms, 0, 130)) }) },
        "3": leaf(33, shut + 30, 90),
        "4": leaf(52, shut + 190, 30),
      };
    },
  },
  // The crane takes the top one up, it swings, and down it goes with a clang
  containers: {
    ms: 1400,
    cast: (p) => [group("translate(0)", line("M32 -9V4", p.slate.line, 3), line("M21 13L32 4L43 13", p.slate.line, 3))],
    tracks: (how) => {
      const z = zest[how], down = 800;
      const high = (ms: number) => -11 * (ramp(ms, 200, 440, eased.soft) - 1 + fall(ms, 620, down));
      const turn = (ms: number) => 7 * z * Math.sin((ms - 330) / 95) * ramp(ms, 330, 450) * (1 - ramp(ms, 640, 760));
      const under = (x: number) => ({ pivot: [x, 57] as Spot, at: (ms: number) => ({ ...jelly(0.12 * z * dent(ms, down - 10, down + 130) - 0.05 * z * dent(ms, 230, 400)) }) });
      return {
        "0": under(17),
        "1": under(47),
        "2": { pivot: [32, 4], at: (ms) => ({ y: high(ms) + 2 * z * dent(ms, down - 10, down + 130), turn: turn(ms), wide: 1 + 0.05 * z * dent(ms, down - 10, down + 120) }) },
        a: { pivot: [32, 4], at: (ms) => ({ y: ms < 200 ? -18 * (1 - ramp(ms, 0, 170, eased.out)) : high(ms) - 22 * ramp(ms, down + 60, down + 260, eased.in), turn: turn(ms), seen: ramp(ms, 5, 90, eased.even) * (1 - ramp(ms, down + 130, down + 230, eased.even)) }) },
      };
    },
  },
  // Pulled in to the one in the middle, and all let go at once
  apps: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], go = 260;
      return Object.fromEntries(Array.from({ length: 9 }, (_, i) => {
        const x = [13, 32, 51][i % 3], y = [13, 32, 51][Math.floor(i / 3)], far = Math.hypot(x - 32, y - 32);
        const near = (ms: number) => 0.62 * (ramp(ms, 0, 210, eased.in) - spring(ms, go + far, 2.7, 0.34));
        return [String(i), { pivot: [x, y] as Spot, at: (ms: number) => ({ x: (32 - x) * near(ms), y: (32 - y) * near(ms), wide: 1 - 0.35 * near(ms) + (far ? 0 : 0.5 * z * near(ms)) }) }];
      }));
    },
  },
  // On the air: what the red one says goes out on both sides, and out, and out
  broadcast: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], says = [90, 520];
      const kick = (ms: number) => knock(ms, says[0], 3.6, 0.3) + knock(ms, says[1], 3.2, 0.26);
      const ring = (near: number, late: number) => ({ pivot: mid, at: (ms: number) => {
        const second = ms >= says[1] + late, from = says[second ? 1 : 0] + late;
        if (ms < says[0] + late) return { wide: 1 + 0.25 * ramp(ms, 0, says[0] + late, eased.in), seen: 1 - ramp(ms, 0, says[0] + late, eased.even) };
        const out = second ? spring(ms, from, 2.8, 0.36) : ramp(ms, from, from + 200, eased.out);
        const off = second ? 0 : ramp(ms, says[1] - 150, says[1] + late - 10, eased.in);
        return { wide: near + (1 - near) * out + 0.25 * off, seen: clamp(4 * out) * (1 - off) };
      } });
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.3 * z * kick(ms) }) }, "1": ring(0.45, 40), "2": ring(0.45, 40), "3": ring(0.62, 130), "4": ring(0.62, 130) };
    },
  },
  // The loose one drops into the gap, and is lifted out for next time
  blocks: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], hit = 290, out = 760;
      const inn = (ms: number) => ramp(ms, 120, hit, eased.in) - spring(ms, out, 2.7, 0.36);
      const shove = (x: number, y: number) => ({ at: (ms: number) => { const k = z * knock(ms, hit, 3, 0.28); return { x: x * k, y: y * k }; } });
      return {
        "0": shove(-3.5, 0),
        "1": shove(-1.5, 1.5),
        "2": shove(0, 3.5),
        "3": { pivot: [46.5, 16.5], at: (ms) => ({ x: 1.5 * dent(ms, 0, 160) - 7 * inn(ms), y: -2 * dent(ms, 0, 160) + 7 * inn(ms) + 2 * z * knock(ms, hit, 3, 0.28), wide: 1 - 0.08 * z * dent(ms, hit - 10, hit + 120), turn: 10 * z * dent(ms, out, out + 260) }) },
      };
    },
  },
  // The front one is lifted for a look at what is under it, and let fall
  tags: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], hit = 640;
      const hang = [15.5, 23.5] as Spot;
      return {
        "0": { pivot: [28.5, 15.5], at: (ms) => ({ turn: -9 * z * dent(ms, 150, 560) + 8 * z * knock(ms, hit, 2.8, 0.24), wide: 1 + 0.06 * dent(ms, 150, 560) }) },
        "1": { pivot: hang, at: (ms) => ({ turn: 46 * ramp(ms, 0, 260, eased.out) * fall(ms, 400, hit) - 13 * z * knock(ms, hit, 2.8, 0.22) }) },
      };
    },
  },
  // The two bars are dancing about, and are stopped in line
  pausecircle: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], stop = 640;
      const bar = (x: number, late: number) => ({ pivot: [x, 41] as Spot, at: (ms: number) => {
        const on = ramp(ms, 0, 90, eased.soft) * (1 - ramp(ms, stop - 50, stop, eased.in));
        return { tall: 1 - on * (0.42 + 0.42 * Math.sin(ms / 46 + late)) + 0.16 * z * knock(ms, stop, 3, 0.28), wide: 1, y: 1.5 * z * dent(ms, stop - 20, stop + 120) };
      } });
      return { "0": { pivot: mid, at: (ms) => ({ wide: 1 - 0.1 * z * dent(ms, stop - 30, stop + 120) + 0.07 * z * knock(ms, stop + 90, 3, 0.3), y: 1.5 * z * dent(ms, stop - 20, stop + 120) }) }, "1": bar(25, 0), "2": bar(39, 2.6) };
    },
  },
  // All in the wrong order, and each one drops to where it belongs
  sortdescending: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], mixed = [40.5, -13.5, 0, -27];
      const row = (i: number) => ({ pivot: [35, 12 + 13.5 * i] as Spot, at: (ms: number) => { const from = 330 + 90 * i; return { y: mixed[i] * (ramp(ms, 0, 210, eased.both) - spring(ms, from, 2.9, 0.38)), x: 6 * z * dent(ms, 0, 210) + 5 * z * dent(ms, from, from + 210) }; } });
      return { "0": { pivot: [17, 30], at: (ms) => ({ y: -5 * z * dent(ms, 200, 420) + 6 * z * dent(ms, 380, 800), tall: 1 + 0.09 * z * dent(ms, 380, 800), wide: 1 }) }, "1": row(0), "2": row(1), "3": row(2), "4": row(3) };
    },
  },
  // One cell picked, and its number pulled down over the ones below
  spreadsheet: {
    ms: 1450,
    cast: (p) => [
      group("translate(0)", rect(23, 21.5, 17.5, 34, 1.5, p.blue.light, p.blue.line, 2.8)),
      line("M27.5 27.5H36M27.5 39H36M27.5 50.5H36", p.blue.line, 3.4),
      form(p.blue, "M38 53H43V58H38Z"),
    ],
    tracks: (how) => {
      const z = zest[how], pull = 330, end = 640, off = 1130;
      const far = (ms: number) => 0.335 + 0.665 * (ramp(ms, pull, end, eased.both) + 0.05 * z * knock(ms, end - 30, 3.2, 0.3));
      const seen = (ms: number) => during(ms, 40, off);
      return {
        all: { pivot: [32, 57], at: (ms) => jelly(0.05 * z * knock(ms, end - 30, 3.2, 0.28)) },
        a: { pivot: [31.7, 21.5], at: (ms) => ({ tall: tiny(far(ms) * spring(ms, 40, 3.2, 0.5)), wide: tiny(spring(ms, 40, 3.2, 0.5) * (1 - ramp(ms, off - 120, off, eased.in))), seen: seen(ms) }) },
        b: { pivot: [31.7, 27.5], at: (ms) => ({ drawn: ms < pull ? 0.34 * ramp(ms, 90, 200, eased.soft) : 0.34 + 0.66 * ramp(ms, pull, end, eased.both), seen: ms > 95 ? 1 - ramp(ms, off - 130, off - 40, eased.even) : 0 }) },
        c: { pivot: [40.5, 55.5], at: (ms) => ({ y: 34 * (far(ms) - 1), wide: tiny(spring(ms, 110, 3.2, 0.45) * (1 - ramp(ms, off - 140, off - 20, eased.in))), seen: seen(ms) }) },
      };
    },
  },
  // It comes undone, the lock swings loose on its bow, and is clicked home again
  shieldlock: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], loose = 150, shut = 760, hook: Spot = [39, 29];
      const off = (ms: number) => ramp(ms, loose - 60, loose + 60, eased.out) * (1 - ramp(ms, shut - 130, shut, eased.in));
      const thud = (ms: number) => knock(ms, shut, 3, 0.27);
      const body = (ms: number) => ({ x: 1.5 * z * dent(ms, loose, loose + 200), y: 3.5 * z * thud(ms), wide: 1 - 0.05 * z * dent(ms, 0, loose + 60) + 0.11 * z * thud(ms) });
      return {
        "0": { pivot: mid, at: body },
        "1": { pivot: [32, 31], at: (ms) => ({ y: body(ms).y - 2.5 * off(ms), tall: 1 + 0.14 * z * dent(ms, shut - 60, shut + 90), wide: 1 }) },
        "2": { pivot: hook, at: (ms) => ({ y: body(ms).y + 3 * off(ms), turn: off(ms) * (-19 + 19 * Math.exp(-Math.max(0, ms - loose) / 260) * Math.cos((ms - loose) / 62)), wide: 1 + 0.13 * z * dent(ms, shut - 20, shut + 130) }) },
      };
    },
  },
};
