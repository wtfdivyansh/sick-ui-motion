import { line } from "../parts";
import { dent, eased, jelly, knock, ramp, spring, type Score, type Track } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

/** Pulls in whatever sticks out further than `core` from the middle: 1 leaves it alone, 0 leaves only the core. */
const pulled = (n: number, core: number, share: number) => (Math.abs(n) <= core ? n : Math.sign(n) * (core + (Math.abs(n) - core) * share));
/** Shortens an arm without touching its round end, which starts `from` out. */
const shorter = (n: number, from: number, share: number) => n - Math.sign(n) * Math.min(Math.abs(n), from) * (1 - share);
/** How long an arm is: in quickly, and shot out again on a spring. */
const arm = (ms: number, inward: number, out: number) => (ms < out ? 1 - ramp(ms, 0, inward, eased.both) : spring(ms, out, 2.7, 0.36));

const corner: Spot = [27, 43];
/** The two strokes of the tick grow out of its corner. */
const ticked = (short: (ms: number) => number, long: (ms: number) => number): NonNullable<Track["bend"]> => (x, y, ms) => {
  const dx = x - corner[0], dy = y - corner[1];
  const up = Math.min(27, Math.max(0, dx * 0.65 - dy * 0.76)) * (1 - long(ms)), down = Math.min(13, Math.max(0, -dx * 0.7 - dy * 0.71)) * (1 - short(ms));
  return [x - 0.65 * up + 0.7 * down, y + 0.76 * up + 0.71 * down];
};

/** The head shoots ahead, the shaft stretches after it, and the tail catches up. Both arrows are drawn pointing left. */
const dash = (way: number): Score => ({
  ms: 1050,
  tracks: (how) => {
    const z = zest[how];
    const head = (ms: number) => 7 * dent(ms, 0, 230) - 19 * dent(ms, 130, 520) - 4 * knock(ms, 500, 3, 0.3);
    const tail = (ms: number) => -3 * dent(ms, 0, 230) - 14 * dent(ms, 240, 600) - 4 * knock(ms, 560, 3, 0.3);
    return {
      "0": {
        pivot: [32, 32],
        at: (ms) => ({ tall: 1 + z * (0.1 * dent(ms, 0, 220) - 0.17 * dent(ms, 150, 420) + 0.13 * knock(ms, 480, 3, 0.28)), wide: 1, x: way * 1.5 * z * knock(ms, 500, 3, 0.28) }),
        bend: (x, y, ms) => { const t = eased.soft(Math.min(1, Math.max(0, (x - 26) / 28))); return [x + z * (head(ms) * (1 - t) + tail(ms) * t), y]; },
      },
    };
  },
});

export const signs: Record<string, Score> = {
  // A minus with one more stroke through it
  add: {
    ms: 1050,
    tracks: (how) => {
      const z = zest[how], out = 210, long = (ms: number) => arm(ms, 170, out);
      return { "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + z * (0.1 * dent(ms, 60, out + 40) - 0.13 * knock(ms, out + 30, 3, 0.27)), tall: 1 + 0.05 * z * knock(ms, out + 30, 3, 0.27) }), bend: (x, y, ms) => [x, 32 + pulled(y - 32, 8, long(ms))] } };
    },
  },
  // Less, and less, and less
  remove: {
    ms: 1150,
    tracks: (how) => {
      const z = zest[how], cuts = [40, 200, 360], out = 570;
      const long = (ms: number) => (ms < out ? 1 - cuts.reduce((n, at) => n + 0.32 * ramp(ms, at, at + 90, eased.out), 0) : 0.04 + 0.96 * spring(ms, out, 2.7, 0.36));
      return { "0": { pivot: [32, 32], at: (ms) => ({ wide: 1, tall: 1 + z * (cuts.reduce((n, at) => n + 0.22 * dent(ms, at, at + 150), 0) - 0.26 * knock(ms, out + 20, 3, 0.27)) }), bend: (x, y, ms) => [32 + shorter(x - 32, 17, long(ms)), y] } };
    },
  },
  // Down, and a long flick up
  done: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], down = 160, up = 270;
      const gone = (ms: number) => 1 - ramp(ms, 0, 130, eased.both);
      return {
        "0": {
          pivot: [27, 52],
          at: (ms) => ({ wide: 1 + z * (0.12 * dent(ms, up - 60, up + 90) - 0.1 * knock(ms, up + 60, 3, 0.27)), tall: 1 + z * (-0.12 * dent(ms, up - 60, up + 90) + 0.1 * knock(ms, up + 60, 3, 0.27)), turn: -7 * z * knock(ms, up + 70, 2.7, 0.26) }),
          bend: ticked((ms) => (ms < down ? gone(ms) : ramp(ms, down, up + 10, eased.out)), (ms) => (ms < up ? gone(ms) : spring(ms, up, 2.7, 0.38))),
        },
      };
    },
  },
  // Snaps shut, and flies open again with a twist
  close: {
    ms: 1100,
    tracks: (how) => {
      const z = zest[how], shut = 170, out = 270, long = (ms: number) => arm(ms, shut, out);
      return {
        "0": {
          pivot: [32, 32],
          // while it is a ball nobody sees it start the quarter turn
          at: (ms) => ({ turn: ms < out ? 40 * ramp(ms, 0, shut, eased.in) : -50 * (1 - spring(ms, out, 2.5, 0.36)), wide: 1 + z * (0.12 * dent(ms, shut - 40, out + 20) + 0.09 * knock(ms, out + 40, 3, 0.27)) }),
          bend: (x, y, ms) => { const a = pulled((x + y - 64) / Math.SQRT2, 8, long(ms)), b = pulled((x - y) / Math.SQRT2, 8, long(ms));
            // with its arms in, it is a ball and not a block
            const far = Math.max(Math.abs(a), Math.abs(b)), round = 1 + (1.2 * (far / (Math.hypot(a, b) || 1)) - 1) * Math.max(0, 1 - 2.2 * long(ms));
            return [32 + ((a + b) / Math.SQRT2) * round, 32 + ((a - b) / Math.SQRT2) * round];
          },
        },
      };
    },
  },
  back: dash(-1),
  forward: dash(1),
  // Turned up, and up, and up, and off
  mute: {
    ms: 1250,
    cast: (p) => ["M41 26Q44.5 32 41 38", "M47.5 21Q54 32 47.5 43", "M54 16Q63.5 32 54 48"].map((d) => behind(3, line(d, p.sky.line, 4))),
    tracks: (how) => {
      const z = zest[how], louder = [80, 190, 300], off = 540;
      const loud = (ms: number) => louder.reduce((n, at, i) => n + (0.6 + 0.25 * i) * dent(ms, at, at + 170), 0);
      const hush = (ms: number) => knock(ms, off, 3.2, 0.27);
      const cone = { pivot: [22, 32] as Spot, at: (ms: number) => ({ wide: 1 + z * (0.12 * loud(ms) - 0.17 * hush(ms)), tall: 1 + z * (0.12 * loud(ms) - 0.12 * hush(ms)) }) };
      const arc = (i: number) => ({ pivot: [32, 32] as Spot, at: (ms: number) => ({ wide: ms < off - 70 ? 0.7 + 0.3 * spring(ms, louder[i], 3.2, 0.42) : 1 - 0.75 * ramp(ms, off - 70, off + 20, eased.in), seen: during(ms, louder[i], off + 20) }) });
      return {
        "0": { pivot: [25, 32], at: (ms) => ({ wide: 1 - 0.05 * z * loud(ms) + 0.07 * z * hush(ms) }) },
        "1": cone,
        "2": cone,
        "3": { pivot: [50, 32], at: (ms) => (ms < 200 ? { wide: tiny(1 - ramp(ms, 0, 90, eased.in)), seen: during(ms, 0, 90) } : { wide: tiny(spring(ms, off - 60, 3, 0.4)), seen: ms > off - 60 ? 1 : 0 }) },
        a: arc(0),
        b: arc(1),
        c: arc(2),
      };
    },
  },
  // Time runs backwards, hands and all
  history: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 110, stop = 700;
      const wound = (ms: number) => 12 * z * dent(ms, 0, 2 * go) - 360 * ramp(ms, go, stop, eased.soft) - 14 * z * knock(ms, stop - 50, 2.5, 0.3);
      const swell = (ms: number) => 1 + z * (-0.04 * dent(ms, 0, 220) + 0.06 * knock(ms, stop - 30, 3, 0.28));
      return {
        "0": { pivot: [32, 33], at: (ms) => ({ wide: swell(ms), turn: wound(ms) }) },
        "1": { pivot: [32, 33], at: (ms) => ({ turn: 2 * wound(ms) }) },
        "2": { pivot: [32, 33], at: (ms) => ({ turn: wound(ms) }) },
      };
    },
  },
  // Has a look round, until it is struck out
  hide: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], strike = 520, cut = 620;
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.05 * z * dent(ms, strike, cut + 130), tall: 1 + z * (0.08 * dent(ms, 60, strike) - 0.5 * dent(ms, strike - 10, cut + 110) + 0.12 * knock(ms, cut + 110, 3, 0.3)) }) },
        "0.1": { at: (ms) => ({ x: 9 * z * (-dent(ms, 60, 330) + dent(ms, 240, strike + 60)) }) },
        "1": { pivot: [32, 32], at: (ms) => ({ drawn: ms < 110 ? 1 - ramp(ms, 0, 110, eased.in) : ramp(ms, strike, cut, eased.soft), seen: ms < 105 || ms > strike + 12 ? 1 : 0, wide: 1 + 0.12 * z * knock(ms, cut - 20, 3.2, 0.28) }) },
      };
    },
  },
  // Pushed shut, the key goes round, and it springs open
  unlock: {
    ms: 1250,
    tracks: (how) => {
      const z = zest[how], shut = 140, click = 420;
      const down = (ms: number) => ramp(ms, 0, shut, eased.in) - spring(ms, click, 2.8, 0.3);
      const body = { pivot: [32, 57] as Spot, at: (ms: number) => jelly(z * (0.1 * dent(ms, shut - 30, shut + 130) + 0.16 * knock(ms, click, 3.3, 0.27))) };
      const key = { pivot: [32, 42.5] as Spot, at: (ms: number) => ({ turn: 90 * (ramp(ms, shut + 60, click - 20, eased.soft) - ramp(ms, click + 60, click + 260, eased.soft)), y: 14 * (1 - body.at(ms).tall!) }) };
      return {
        "0": { pivot: [32, 36], at: (ms) => ({ y: 9 * down(ms), tall: 1 - 0.1 * z * knock(ms, click + 20, 3, 0.28), wide: 1 }) },
        "1": body,
        "2": key,
        "3": key,
      };
    },
  },
};
