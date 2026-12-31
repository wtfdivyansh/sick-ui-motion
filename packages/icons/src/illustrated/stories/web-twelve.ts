import { box, group, line, tube } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const webTwelve: Record<string, Score> = {
  // A file is committed to it, and the history on the front grows by a branch
  repository: {
    ms: 1300,
    cast: (p) => [behind(1, group("translate(0)", box(p.paper, 17, 7, 30, 34, 4), line("M23.5 15.5H40.5M23.5 23H34", p.paper.line, 3)))],
    tracks: (how) => {
      const z = zest[how], land = 340;
      const press = (ms: number) => jelly(z * (0.13 * dent(ms, land - 15, land + 140) - 0.05 * dent(ms, land + 110, land + 260)));
      const folder = { pivot: [32, 58] as Spot, at: press };
      const grows = (from: number, to: number) => ({ at: (ms: number) => { const t = ms < 120 ? 1 - ramp(ms, 0, 100) : ramp(ms, from, to, eased.soft); return { drawn: Math.max(0.01, t), seen: t > 0.02 ? 1 : 0 }; } });
      const pops = (x: number, y: number, from: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ wide: tiny(ms < 120 ? 1 - ramp(ms, 0, 100) : spring(ms, from, 3.6, 0.34)), seen: ms > 100 && ms <= from ? 0 : 1 }) });
      return {
        "0": folder, "1": folder,
        "2": grows(land + 70, land + 200), "3": grows(land + 230, land + 390),
        "4": pops(22, 49, land + 20), "5": pops(22, 29.5, land + 170), "6": pops(42, 29.5, land + 360),
        a: { pivot: [32, 24], at: (ms) => ({ y: -34 * (1 - ramp(ms, 40, land, eased.in)) + 14 * ramp(ms, land - 60, land + 40), turn: -9 * z * (1 - ramp(ms, 40, land)), seen: ms < land + 40 ? ramp(ms, 40, 110) : 0 }) },
      };
    },
  },
  // Two good blows, and the nail is in
  hammer: {
    ms: 1500,
    cast: (p) => [behind(0, box(p.slate, 8, 46, 15, 5, 2)), behind(0, box(p.slate, 13, 49, 5, 13, 2))],
    tracks: () => {
      const one = 430, two = 780, home = 960;
      const over = (ms: number) => ramp(ms, 0, 210) - ramp(ms, home, 1240);
      const down = (ms: number) => (ms < one ? ramp(ms, 280, one, eased.in) : ms < two ? 1 - ramp(ms, one + 40, 610) + ramp(ms, 640, two, eased.in) : 1 - ramp(ms, home - 60, home + 130));
      const deep = (ms: number) => 4.5 * ramp(ms, one - 8, one + 8) + 5.5 * ramp(ms, two - 8, two + 8);
      const size = (ms: number) => tiny(ramp(ms, 60, 200, eased.out) * (1 - ramp(ms, 1000, 1120)));
      return {
        "0": { pivot: [32, 34], at: (ms) => ({ turn: -32 * over(ms) - 58 * down(ms), x: 3 * over(ms), y: -5 * over(ms) + (ms < one + 40 ? 0 : 5) * down(ms) - 3 * down(ms) }) },
        a: { pivot: [15, 64], at: (ms) => ({ y: 3 + deep(ms), wide: size(ms), seen: during(ms, 70, 1120) }) },
        b: { pivot: [15, 62], at: (ms) => ({ y: 2, wide: size(ms), tall: size(ms) * (1 - deep(ms) / 12), seen: during(ms, 70, 1120) }) },
      };
    },
  },
  // Whatever is in there shoves at the lid, and at the third go it flies off
  unarchive: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], shoves = [60, 250, 440];
      const push = (ms: number) => dent(ms, shoves[0], 220) + dent(ms, shoves[1], 410) + 1.9 * dent(ms, shoves[2], 720);
      return {
        "0": { pivot: [32, 56], at: (ms) => jelly(z * (0.05 * push(ms) + 0.1 * dent(ms, 800, 940))) },
        "1": { pivot: [32, 49], at: (ms) => ({ y: 2 * dent(ms, 0, 110) - 5.5 * z * push(ms) }) },
        "2": { pivot: [6, 23], at: (ms) => ({ y: -2.6 * z * (dent(ms, shoves[0] + 40, 230) + dent(ms, shoves[1] + 40, 420)) - 13 * z * hop(ms, 500, 830), turn: -15 * z * dent(ms, 500, 840) + 2.5 * z * knock(ms, 830, 3.4, 0.28) }) },
      };
    },
  },
  // Rolled up tight, let go, and it drops open; then the mark goes on it
  bookmarkadd: {
    ms: 1300,
    cast: (p) => [tube(p.red, "M14 11H50", 13)],
    tracks: (how) => {
      const z = zest[how], go = 270, end = 560;
      const open = (ms: number) => 1 - 0.86 * (ramp(ms, 0, 210) - ramp(ms, go, end, eased.in));
      return {
        "0": { pivot: [32, 5], at: (ms) => ({ tall: open(ms) + 0.09 * z * knock(ms, end, 3, 0.28), wide: 1 }) },
        "1": { pivot: [32, 26.5], at: (ms) => ({ wide: tiny(ms < 200 ? 1 - ramp(ms, 0, 120, eased.in) : spring(ms, end + 60, 3, 0.36)), turn: ms < 200 ? 0 : -90 * (1 - spring(ms, end + 60, 2.6, 0.42)) }) },
        a: { pivot: [32, 11], at: (ms) => ({ y: 48 * (open(ms) - 0.14), tall: tiny(1.15 * (1 - open(ms)) + 0.15), wide: 1, seen: during(ms, 25, end - 15) }) },
      };
    },
  },
  // Two posts are dropped in, and the beam lands between them
  heading: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how];
      const post = (x: number, from: number) => ({ pivot: [x, 58] as Spot, at: (ms: number) => ({ y: -10 * z * (ramp(ms, from - 170, from) - ramp(ms, from + 30, from + 150, eased.in)), ...jelly(0.16 * z * dent(ms, from + 140, from + 280)) }) });
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ y: -21 * (ramp(ms, 0, 200) - ramp(ms, 560, 690, eased.in)) + 3.5 * z * knock(ms, 680, 3.2, 0.26) }) },
        "1": post(16.5, 170),
        "2": post(47.5, 330),
      };
    },
  },
  // Pressed out of the plus, straight into its place at the bottom
  addtolist: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], go = 250, hit = 440;
      const away = (ms: number) => ramp(ms, 0, 130, eased.in) * (ms < go ? 1 : 0);
      const lift = (n: number) => ({ at: (ms: number) => ({ y: -n * z * knock(ms, hit - 30, 2.9, 0.3) }) });
      return {
        "0": lift(2.6),
        "1": lift(4),
        "2": { pivot: [9, 46], at: (ms) => ({ x: ms < go ? -10 * away(ms) : -3.5 * z * knock(ms, hit, 3.2, 0.3), drawn: ms < go ? 1 : ramp(ms, go, hit, eased.out), seen: ms < 90 ? 1 - ramp(ms, 0, 90) : ms > go + 12 ? 1 : 0 }) },
        "3": { pivot: [47, 47.5], at: (ms) => ({ wide: 1 - 0.24 * z * dent(ms, 90, go + 60), x: 4.5 * z * knock(ms, go, 2.7, 0.3), turn: 90 * spring(ms, go, 2.6, 0.42) * (ms < 940 ? 1 : 0) }) },
      };
    },
  },
  // Jumps up in alarm and stamps on its own dot
  exclamation: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], up = 150, hit = 460;
      return {
        "0": { pivot: [32, 40.5], at: (ms) => ({ y: 3 * dent(ms, 0, up + 60) - 8 * z * hop(ms, up, hit) + 6 * z * dent(ms, hit - 30, hit + 130) - 3 * z * hop(ms, hit + 110, hit + 290), tall: 1 - 0.1 * z * dent(ms, 0, up + 40) + 0.07 * z * dent(ms, up, hit) - 0.1 * z * dent(ms, hit, hit + 130), wide: 1 + 0.12 * z * dent(ms, 0, up + 40) + 0.14 * z * dent(ms, hit, hit + 130) }) },
        "1": { pivot: [32, 59], at: (ms) => ({ ...jelly(0.4 * z * dent(ms, hit - 20, hit + 140) + 0.12 * z * dent(ms, 0, up + 60)), y: -3 * z * hop(ms, hit + 120, hit + 300) }) },
      };
    },
  },
  // Yesterday is turned over the rings, and today is ticked
  calendarcheck: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], turn = 260, tick = 620;
      const page = (ms: number) => 1 - ramp(ms, 0, turn, eased.in) * (ms < turn ? 1 : 0) - (ms >= turn ? 1 - spring(ms, turn, 2.7, 0.45) : 0);
      return {
        "1": { pivot: [32, 20], at: (ms) => ({ tall: Math.max(0.06, page(ms)), wide: 1 + 0.06 * (1 - clamp(page(ms))) }) },
        "2": { pivot: [32, 20], at: (ms) => ms < turn ? { tall: Math.max(0.06, page(ms)), wide: 1, seen: ms < turn - 15 ? 1 : 0 } : { drawn: ramp(ms, tick, tick + 200, eased.soft), seen: ms > tick + 15 ? 1 : 0, wide: 1 + 0.12 * z * knock(ms, tick + 190, 3.2, 0.3) } },
        "3": { pivot: [32, 24], at: (ms) => ({ y: -2.4 * z * dent(ms, turn - 70, turn + 110) }) },
      };
    },
  },
  // The first one drops, and the second drops on top of it
  doublechevrondown: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how];
      const lift = (ms: number, from: number, to: number) => -9 * (ramp(ms, 0, 210, eased.soft) - ramp(ms, from, to, eased.in));
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ y: lift(ms, 390, 510) + 6 * z * dent(ms, 490, 640) - 2 * z * dent(ms, 620, 800) }) },
        "1": { pivot: [32, 57], at: (ms) => ({ y: lift(ms, 230, 350) - 3 * z * hop(ms, 350, 480), ...jelly(z * (0.13 * dent(ms, 335, 430) + 0.24 * dent(ms, 490, 650) - 0.08 * dent(ms, 640, 800))) }) },
      };
    },
  },
  // Looks into every corner, one after the other
  scansearch: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], stops: [number, number][] = [[0, 0], [-7, -7], [9, -7], [7, 7], [-7, 9], [0, 0]];
      const at = (ms: number) => stops.slice(1).reduce(([x, y], [a, b], i) => { const t = ramp(ms, 215 * i, 215 * i + 190, eased.soft); return [x + (a - x) * t, y + (b - y) * t]; }, [0, 0]);
      const corner = (i: number, dx: number, dy: number) => ({ at: (ms: number) => { const n = 3.6 * z * knock(ms, 215 * i + 150, 3.2, 0.28); return { x: dx * n, y: dy * n }; } });
      return { "0": corner(0, -1, -1), "1": corner(1, 1, -1), "2": corner(2, 1, 1), "3": corner(3, -1, 1), "4": { pivot: [32, 32], at: (ms) => { const [x, y] = at(ms); return { x, y }; } } };
    },
  },
};
