import { pearl, tube } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind, sheet } from "./props";

const mid: Spot = [32, 32], node = "M32 20C38.6 20 44 25.4 44 32C44 38.6 38.6 44 32 44C25.4 44 20 38.6 20 32C20 25.4 25.4 20 32 20";
const across = rider("M50 50V25Q50 14 39 14H35", 0.06);

export const webTen: Record<string, Score> = {
  // A page comes over in one hop, and the folder gives as it drops in
  movetofolder: {
    ms: 1250,
    cast: (p) => [behind(1, sheet(p, 19, 14, 26, 30))],
    tracks: (how) => {
      const z = zest[how], land = 560;
      const front = (ms: number) => ({ ...jelly(z * 0.16 * knock(ms, land, 3, 0.28)) });
      return {
        "0": { pivot: [32, 56], at: front },
        "1": { pivot: [32, 56], at: front },
        "2": { pivot: [32, 40], at: (ms) => ({ x: -5 * z * dent(ms, 0, 260) + 6 * z * dent(ms, 230, land + 60), y: 3 * z * knock(ms, land, 3, 0.28) }) },
        a: { pivot: [32, 30], at: (ms) => { const t = ramp(ms, 60, 440, eased.even); return { x: -34 * (1 - t), y: 12 * (1 - t) - 24 * z * hop(ms, 60, 470) + 13 * ramp(ms, 430, land, eased.in), turn: -26 * (1 - t), wide: 0.85, seen: during(ms, 60, land + 20) * ramp(ms, 60, 130, eased.even) }; } },
      };
    },
  },
  // One goes into the past, and the next is made
  commit: {
    ms: 1200,
    cast: (p) => [tube(p.blue, node, 9.5), pearl(32, 32, 7.5, p.paper)],
    tracks: (how) => {
      const z = zest[how], go = 90, next = 330;
      const old = { pivot: [32, 32] as Spot, at: (ms: number) => ms < 640 ? { x: 4 * dent(ms, 0, 170) - 27 * ramp(ms, go, 380, eased.in), wide: tiny(1 - ramp(ms, 230, 390, eased.in)), seen: ms < 385 ? 1 : 0 } : { seen: ms > 1150 ? 1 : 0 } };
      const made = { pivot: mid, at: (ms: number) => ({ x: 27 * (1 - spring(ms, next, 2.5, 0.4)), wide: tiny(0.2 + 0.8 * spring(ms, next, 2.9, 0.36)), seen: ms > next && ms < 1175 ? 1 : 0 }) };
      return { "0": { pivot: mid, at: (ms) => ({ y: 1.6 * z * knock(ms, next + 130, 3.4, 0.28) }) }, "1": old, "2": old, a: made, b: made };
    },
  },
  // One tells the next, which tells the next
  webhook: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      const arm = (i: number) => {
        const a = ((120 * i) * Math.PI) / 180, from = 60 + 210 * i;
        return { pivot: [32, 36] as Spot, at: (ms: number) => { const out = 6.5 * z * knock(ms, from, 2.7, 0.27); return { x: Math.sin(a) * out, y: -Math.cos(a) * out, turn: 11 * z * dent(ms, from, from + 280), wide: 1 + 0.09 * z * knock(ms, from, 2.7, 0.27) }; } };
      };
      return { "0": arm(0), "1": arm(1), "2": arm(2) };
    },
  },
  // Tooth by tooth: the big one goes round once, and the small one twice
  settingsgears: {
    ms: 1700,
    tracks: (how) => {
      const z = zest[how];
      const way = (ms: number) => ramp(ms, 40, 1330, eased.both) + (12 * z * knock(ms, 1240, 2.3, 0.3)) / 360;
      return { "0": { pivot: [25, 25.5], at: (ms) => ({ turn: 360 * way(ms) }) }, "1": { pivot: [45.6, 46.3], at: (ms) => ({ turn: -720 * way(ms) }) } };
    },
  },
  // Up from its own line, round the corner, and it asks to be let in
  pullrequest: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], from = 170, hit = 560;
      const way = (ms: number) => (ms < 110 ? 1 : ramp(ms, from, hit, eased.soft));
      const seen = (ms: number) => (ms < 110 ? 1 - ramp(ms, 0, 105, eased.even) : ms > from + 14 ? 1 : 0);
      const ask = (ms: number) => -3.5 * z * (dent(ms, hit + 30, hit + 190) + dent(ms, hit + 200, hit + 360));
      return {
        "1": { at: (ms) => ({ drawn: way(ms), seen: seen(ms) }) },
        "2": { pivot: [35, 14], at: (ms) => { const r = across(way(ms)); return { ...r, x: r.x + ask(ms), seen: seen(ms), wide: 1 + 0.18 * z * knock(ms, hit - 20, 3, 0.3) }; } },
        "3": { pivot: [14, 13], at: (ms) => ({ x: 0.7 * ask(ms - 40), wide: 1 + 0.32 * z * knock(ms, hit + 230, 2.9, 0.28) }) },
        "5": { pivot: [50, 58], at: (ms) => jelly(z * (0.24 * dent(ms, 0, from + 30) - 0.16 * dent(ms, from, from + 200))) },
      };
    },
  },
  // One row is drawn out, the others close up, and it pushes back in between them
  tablerows: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], back = 470;
      const out = (ms: number) => ramp(ms, 0, 240, eased.both) - spring(ms, back, 2.7, 0.42);
      const shut = (ms: number) => ramp(ms, 170, 370, eased.both) - spring(ms, back + 30, 3, 0.32);
      return {
        "0": { pivot: [32, 14], at: (ms) => ({ y: 8.6 * shut(ms) }) },
        "1": { pivot: mid, at: (ms) => ({ x: 46 * out(ms), wide: 1 - 0.5 * clamp(out(ms)), tall: 1 - 0.5 * clamp(out(ms)), seen: 1 - clamp(1.7 * out(ms) - 0.6) }) },
        "2": { pivot: [32, 50], at: (ms) => ({ y: -8.6 * shut(ms), x: 0.6 * z * out(ms) }) },
      };
    },
  },
  // It dances on the page: left foot, right foot
  audiofile: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], beats = [40, 310, 580, 850];
      const page = { pivot: [32, 58] as Spot, at: (ms: number) => jelly(0.06 * z * beats.slice(1).reduce((n, at) => n + dent(ms, at - 30, at + 130), 0)) };
      return {
        "0": page,
        "1": page,
        "2": { pivot: [31, 48], at: (ms) => ({ y: -7 * z * beats.slice(0, 3).reduce((n, at) => n + hop(ms, at, at + 270), 0), x: 3.5 * z * (dent(ms, beats[0], beats[1] + 130) - dent(ms, beats[1], beats[2] + 130)), turn: 15 * z * (dent(ms, beats[0], beats[1] + 90) - dent(ms, beats[1], beats[2] + 90) + 0.6 * dent(ms, beats[2], beats[3] + 90)), ...jelly(0.15 * z * beats.slice(1).reduce((n, at) => n + dent(ms, at - 25, at + 85), 0)) }) },
      };
    },
  },
  // Lets out all its air, and only just gets it back
  cloudoff: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], sag = 480, back = 800;
      const flat = (ms: number) => 0.46 * (ramp(ms, 90, sag, eased.both) - spring(ms, back, 2.2, 0.5));
      return { "0": { pivot: [32, 50], at: (ms) => ({ tall: 1 + 0.08 * z * dent(ms, 0, 180) - flat(ms), wide: 1 + 0.2 * flat(ms), x: 1.7 * Math.sin(ms / 19) * ramp(ms, 90, 160) * (1 - ramp(ms, 330, sag)) }) } };
    },
  },
  // Two rows more than it needs, pushed together into one
  collapserows: {
    ms: 1300,
    cast: (p) => [behind(2, tube(p.sky, "M14 21H50", 8.5)), behind(2, tube(p.sky, "M14 43H50", 8.5))],
    tracks: (how) => {
      const z = zest[how], push = 460, hit = 590;
      const open = (ms: number) => spring(ms, 40, 3, 0.45) * (1 - ramp(ms, push, hit, eased.in));
      const chevron = (dir: number, y: number) => ({ pivot: [32, y] as Spot, at: (ms: number) => ({ y: dir * (9 * open(ms) - 4 * z * knock(ms, hit - 20, 2.9, 0.28)) }) });
      const row = (dir: number, y: number) => ({ pivot: [32, y] as Spot, at: (ms: number) => ({ y: dir * -11 * (1 - open(ms)), seen: during(ms, 45, hit) }) });
      return { "0": chevron(-1, 15), "1": chevron(1, 49), "2": { pivot: mid, at: (ms) => ({ wide: 1 + 0.13 * z * knock(ms, hit, 3, 0.28), tall: 1 + 0.3 * z * dent(ms, hit - 20, hit + 130) }) }, a: row(1, 21), b: row(-1, 43) };
    },
  },
  // The screen is pulled down, and the figures come up on it
  presentation: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], pull = 260, show = 480;
      const down = (ms: number) => 1 - ramp(ms, 60, 220, eased.in) + spring(ms, pull, 2.9, 0.36);
      const bar = (x: number, from: number) => ({ pivot: [x, 40] as Spot, at: (ms: number) => { const t = ms < pull ? 1 - ramp(ms, 0, 80, eased.in) : spring(ms, from, 3, 0.33); return { tall: tiny(t), wide: 1, seen: t > 0.03 ? 1 : 0 }; } });
      return {
        "2": { pivot: [32, 12], at: (ms) => ({ tall: tiny(down(ms)), wide: 1 }) },
        "3": bar(21, show),
        "4": bar(32, show + 90),
        "5": bar(43, show + 180),
        "6": { pivot: [32, 9], at: (ms) => ({ y: 2 * z * knock(ms, pull + 110, 3.2, 0.28), wide: 1 + 0.03 * dent(ms, 80, 300) }) },
      };
    },
  },
};
