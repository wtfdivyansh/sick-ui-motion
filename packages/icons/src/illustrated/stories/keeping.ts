import { form, group, line, pearl, rect } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { filmFrame, nightPicture } from "../utilities";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const keeping: Record<string, Score> = {
  // Swiped on to the next picture, and swiped back
  gallery: {
    ms: 1500,
    cast: (p) => [nightPicture(p)],
    tracks: (how) => {
      const z = zest[how];
      const on = (ms: number) => spring(ms, 90, 2.3, 0.55) - spring(ms, 760, 2.3, 0.5);
      const next = (ms: number) => ({ x: -14 * on(ms), wide: 1 + 0.43 * on(ms), tall: 1 + 0.5 * on(ms), turn: -5 * z * (dent(ms, 90, 330) - dent(ms, 760, 1000)) });
      return {
        "0": { pivot: [18, 32], at: (ms) => ({ x: 28 * on(ms), wide: 1 - 0.12 * dent(ms, 90, 400) - 0.12 * dent(ms, 760, 1070) }) },
        "1": { pivot: [46, 32], at: (ms) => ({ ...next(ms), seen: on(ms) < 0.5 ? 1 : 0 }) },
        "2": { pivot: [32, 32], at: (ms) => ({ x: -14 * on(ms), wide: 1 - 0.3 * on(ms), tall: 1 - 0.33 * on(ms), turn: -5 * z * (dent(ms, 90, 330) - dent(ms, 760, 1000)) }) },
        a: { pivot: [46, 32], at: (ms) => ({ ...next(ms), seen: on(ms) < 0.5 ? 0 : 1 }) },
      };
    },
  },
  // The film runs through, frame after frame, and stops on one
  movie: {
    ms: 1500,
    cast: (p) => [filmFrame(p)],
    tracks: (how) => {
      const z = zest[how], stop = 1080;
      const run = (ms: number) => 3 * ramp(ms, 40, stop, (t) => t * t * (3 - 2 * t));
      const part = (ms: number) => { const f = run(ms) % 1; return f < 0.004 || f > 0.996 ? 0 : f; };
      const jolt = (ms: number) => 2.4 * z * knock(ms, stop - 60, 3.2, 0.27);
      const hole = (i: number) => ({ at: (ms: number) => {
        const y = (9 * i + 4 + 36 * run(ms)) % 36;
        return { y: y - 9 * i - 4 + jolt(ms), seen: ramp(y, 0, 3, eased.even) * (1 - ramp(y, 32.5, 35.5, eased.even)) };
      } });
      return {
        "0": { pivot: [32, 53], at: (ms) => ({ y: 0.5 * jolt(ms), ...jelly(0.05 * z * knock(ms, stop - 40, 3, 0.3)) }) },
        "1": { pivot: [32, 15], at: (ms) => ({ tall: tiny(part(ms) ? part(ms) : 1), wide: 1, y: jolt(ms) }) },
        ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [String(2 + i), hole(i % 4)])),
        a: { pivot: [32, 49], at: (ms) => ({ tall: tiny(1 - part(ms)), wide: 1, seen: part(ms) ? 1 : 0 }) },
      };
    },
  },
  // The band comes off, and there is only a page; pulled tight round it, it is a PDF
  pdf: {
    ms: 1500,
    cast: (p) => [behind(2, line("M19 30H44M19 38H44M19 46H35", p.slate.shade, 3.2))],
    tracks: (how) => {
      const z = zest[how], from = 520, to = 860;
      const band = (ms: number) => 1 - ramp(ms, 20, 300, eased.both) + ramp(ms, from, to, eased.both);
      const tight = (ms: number) => ({ wide: 1 - 0.1 * z * dent(ms, to - 90, to + 130) + 0.05 * z * knock(ms, to + 110, 3, 0.27), tall: 1 + 0.04 * z * dent(ms, to - 90, to + 130) });
      const letter = (x: number, w: number) => ({ pivot: [x + w / 2, 43] as Spot, at: (ms: number) => {
        const shown = ramp(band(ms) * 54 + 5, x + w / 2, x + w + 3, eased.even);
        return { wide: tiny(shown), y: -5 * z * hop(ms, to - 60 + 3 * (x - 13), to + 150 + 3 * (x - 13)) };
      } });
      return {
        "0": { pivot: [32, 36], at: tight },
        "1": { pivot: [32, 36], at: tight },
        "2": { pivot: [5, 36], at: (ms) => ({ wide: tiny(band(ms) + 0.05 * z * knock(ms, to, 3, 0.3)), tall: 1, seen: band(ms) > 0.02 ? 1 : 0 }) },
        "3": letter(13, 9), "4": letter(28, 10), "5": letter(45, 7),
        a: { at: (ms) => ({ seen: during(ms, 40, to) }) },
      };
    },
  },
  // Each one shows for a moment as it is typed, and is then hidden
  password: {
    ms: 1750,
    cast: (p) => [
      form(p.green, "M15 17L22 30H8Z"),
      group("translate(0)", rect(21.5, 18.5, 11, 11, 2.5, p.rose.base, p.rose.line, 2.4)),
      pearl(39, 24, 5.6, p.blue),
      line("M0 17V31", p.blue.base, 3),
    ],
    tracks: (how) => {
      const z = zest[how], keys = [300, 560, 820], shut = 1190;
      const typed = (i: number, x: number) => ({ pivot: [x, 24] as Spot, at: (ms: number) => {
        const hide = keys[i] + 230;
        return ms < keys[0] - 40 ? { wide: tiny(1 - ramp(ms, 40 * (2 - i), 100 + 40 * (2 - i), eased.even)) } : { wide: tiny(spring(ms, hide, 3.4, 0.34)), seen: ms > hide ? 1 : 0 };
      } });
      const shown = (i: number, x: number) => ({ pivot: [x, 24] as Spot, at: (ms: number) => ({ wide: tiny(spring(ms, keys[i], 3.6, 0.36) * (1 - ramp(ms, keys[i] + 170, keys[i] + 250, eased.even))), seen: during(ms, keys[i], keys[i] + 250) }) });
      const lock = (ms: number) => ({ y: 1.8 * z * knock(ms, shut, 3.2, 0.27) });
      return {
        "0": { pivot: [32, 24], at: (ms) => jelly(0.06 * z * keys.reduce((sum, k) => sum + dent(ms, k - 30, k + 130), 0)) },
        "1": typed(0, 15), "2": typed(1, 27), "3": typed(2, 39),
        "4": { pivot: [54, 43], at: (ms) => ({ y: lock(ms).y - 5 * (ramp(ms, 40, 200, eased.both) - ramp(ms, shut - 90, shut, eased.in)) }) },
        "5": { pivot: [48, 59], at: (ms) => ({ ...lock(ms), ...jelly(0.12 * z * dent(ms, shut - 20, shut + 180)) }) },
        "6": { at: lock },
        a: shown(0, 15), b: shown(1, 27), c: shown(2, 39),
        d: { at: (ms) => ({ x: 9 + 12 * keys.reduce((sum, k) => sum + ramp(ms, k - 10, k + 50, eased.even), 0), seen: during(ms, 200, 1130) }) },
      };
    },
  },
  // The code jumps out of the phone, one figure at a time
  twofactor: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], jumps = [330, 520, 710], long = 330;
      const buzz = (ms: number) => jumps.reduce((sum, j) => sum + knock(ms, j - 10, 7, 0.22), 0);
      const phone = { pivot: [23, 60] as Spot, at: (ms: number) => ({ turn: 3.2 * z * buzz(ms), y: 1.6 * z * jumps.reduce((sum, j) => sum + dent(ms, j - 70, j + 70), 0) }) };
      return {
        "0": phone, "1": phone, "2": phone,
        "3": { pivot: [40, 44], at: (ms) => ({ y: 2.4 * z * jumps.reduce((sum, j) => sum + dent(ms, j + long - 20, j + long + 130), 0), turn: 3 * z * (dent(ms, jumps[2] + long, jumps[2] + long + 200) - dent(ms, jumps[0] + long, jumps[0] + long + 200)) }) },
        ...Object.fromEntries([29, 40, 51].map((x, i) => {
          const j = jumps[i], land = j + long;
          return [String(4 + i), { pivot: [x, 37] as Spot, at: (ms: number) => {
            if (ms < j) return { wide: tiny(1 - ramp(ms, 30 * i, 110 + 30 * i, eased.even)), seen: ms < 180 ? 1 : 0 };
            const t = ramp(ms, j, land, eased.even);
            return { x: (17 + 3 * i - x) * (1 - t), y: -17 * (1 - t) - 17 * 4 * t * (1 - t) + 2.4 * z * dent(ms, land - 20, land + 130), wide: ramp(ms, j, j + 90, eased.out) * (1 + 0.32 * z * dent(ms, land - 20, land + 120)), tall: ramp(ms, j, j + 90, eased.out) * (1 - 0.32 * z * dent(ms, land - 20, land + 120)) };
          } }];
        })),
      };
    },
  },
  // Something hits it, and the mark jumps
  shieldalert: {
    ms: 1350,
    cast: (p) => [pearl(56, 22, 5, p.slate)],
    tracks: (how) => {
      const z = zest[how], hit = 300;
      const shield = (ms: number) => ({ x: -4.5 * z * knock(ms, hit, 2.6, 0.24), turn: -9 * z * knock(ms, hit, 2.6, 0.24) });
      const up = (ms: number) => hop(ms, hit + 30, hit + 430) + 0.28 * hop(ms, hit + 430, hit + 640);
      const about: Spot = [32, 56];
      return {
        "0": { pivot: about, at: (ms) => ({ ...shield(ms), wide: 1 - 0.07 * z * dent(ms, hit - 20, hit + 120), tall: 1 }) },
        "1": { pivot: about, at: (ms) => ({ ...shield(ms), y: -11 * z * up(ms) }) },
        "2": { pivot: about, at: (ms) => ({ ...shield(ms), y: -2.5 * z * up(ms) }) },
        a: { at: (ms) => {
          const t = ramp(ms, 60, hit, eased.even), off = ramp(ms, hit, hit + 420, eased.even);
          return ms < hit ? { x: 10 * (1 - t), y: -24 * (1 - t), seen: ramp(ms, 60, 110, eased.even), turn: 0 } : { x: 17 * off, y: -26 * off + 62 * off * off, seen: 1 - ramp(off, 0.6, 1, eased.even) };
        } },
      };
    },
  },
  // Closed up small, and then arms wide open to everybody
  accessibility: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], open = 380;
      const shut = (ms: number) => ramp(ms, 0, 240, eased.both) - spring(ms, open, 2.3, 0.3);
      const y = (ms: number) => 3 * ramp(ms, 0, 240, eased.both) * (1 - ramp(ms, open, open + 90, eased.both)) - 7 * z * hop(ms, open + 20, open + 330) + 1.8 * dent(ms, open + 320, open + 480);
      const limb = (pivot: Spot, turn: number) => ({ pivot, at: (ms: number) => ({ y: y(ms), turn: turn * shut(ms) }) });
      return {
        "0": limb([30, 26], -72), "1": limb([34, 26], 72), "2": limb([30, 38], -26), "3": limb([34, 38], 26),
        "4": { pivot: [32, 38], at: (ms) => ({ y: y(ms) }) },
        "5": { pivot: [32, 18], at: (ms) => ({ y: y(ms) + 2.2 * shut(ms) }) },
      };
    },
  },
  // Switched on, and shone about
  flashlight: {
    ms: 1750,
    tracks: (how) => {
      const z = zest[how], on = 420;
      const sweep = (ms: number) => ({ turn: 13 * z * (dent(ms, 0, 1) + ramp(ms, 640, 900, eased.both) * -1 + 2 * ramp(ms, 900, 1240, eased.both) - ramp(ms, 1240, 1480, eased.both)) });
      const torch = { pivot: [32, 58] as Spot, at: (ms: number) => ({ ...sweep(ms), y: 1.6 * z * dent(ms, on - 60, on + 100) }) };
      const lens = (ms: number) => { const a = (sweep(ms).turn * Math.PI) / 180; return { x: 38 * Math.sin(a), y: 38 * (1 - Math.cos(a)) }; };
      return {
        "0": { pivot: [32, 20], at: (ms) => ({ ...sweep(ms), ...lens(ms), ...(ms < on ? { wide: 1, seen: 1 - ramp(ms, 60, 100, eased.even) } : { wide: 0.55 + 0.45 * spring(ms, on, 3, 0.32), tall: tiny(spring(ms, on, 3, 0.32)), seen: 1 - 0.7 * dent(ms, on + 110, on + 190) }) }) },
        "1": torch, "2": torch, "3": torch, "4": torch,
        "5": { pivot: [32, 58], at: (ms) => ({ ...torch.at(ms), y: torch.at(ms).y + 7 * (ramp(ms, 0, 80, eased.both) - ramp(ms, on - 70, on, eased.both)) }) },
      };
    },
  },
  // Press plus, and it hops over to its day
  calendarevent: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], go = 260, land = 640;
      const page = { pivot: [30, 54] as Spot, at: (ms: number) => ({ y: 0, ...jelly(0.08 * z * knock(ms, land - 10, 2.8, 0.27)) }) };
      return {
        "0": page, "1": page, "2": page, "3": page, "4": page,
        "5": { pivot: [25, 34.5], at: (ms) => {
          if (ms < go) return { wide: tiny(1 - ramp(ms, 0, 130, eased.in)), seen: ms < 130 ? 1 : 0 };
          const t = ramp(ms, go, land, eased.even);
          return { x: 21 * (1 - t), y: 8 * (1 - t) - 24 * 4 * t * (1 - t), turn: 24 * z * (1 - t) * Math.min(1, 4 * t), wide: tiny(0.2 + 0.8 * ramp(ms, go, go + 200, eased.out) + 0.16 * z * dent(ms, land - 10, land + 170)), tall: tiny(0.2 + 0.8 * ramp(ms, go, go + 200, eased.out) - 0.3 * z * dent(ms, land - 10, land + 170)) };
        } },
        "6": { pivot: [46, 45], at: (ms) => ({ wide: 1 - 0.26 * z * dent(ms, 60, go + 60) + 0.13 * z * knock(ms, go, 3, 0.27) }) },
      };
    },
  },
  // One day crossed off, and another, and another: that leaves this one
  deadline: {
    ms: 1750,
    tracks: (how) => {
      const z = zest[how], days = [230, 440, 650], due = 890, done = 1190;
      const shake = (ms: number) => ({ turn: 5 * z * knock(ms, done - 40, 3.4, 0.24), y: 1.2 * z * days.reduce((sum, d) => sum + dent(ms, d, d + 150), 0) });
      const page = { pivot: [32, 8] as Spot, at: shake };
      const fresh = (from: number, to: number) => (ms: number) => ({ ...shake(ms), ...(ms < from ? { seen: 1 - ramp(ms, 0, 130, eased.even) } : { seen: 1, drawn: ramp(ms, from, to, eased.soft) }) });
      return {
        "0": page, "1": page, "2": page, "3": page,
        ...Object.fromEntries(days.map((d, i) => [String(4 + i), { pivot: [32, 8] as Spot, at: fresh(d, d + 150) }])),
        "7": page,
        "8": { pivot: [32, 8], at: fresh(due, done) },
      };
    },
  },
};
