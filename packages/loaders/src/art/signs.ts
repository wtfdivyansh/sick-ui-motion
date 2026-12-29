import {
  type Sign,
  type Stitch,
  asteriskSign,
  barSign,
  cloth,
  cloverSign,
  cogSign,
  cornersSign,
  crescentSign,
  crossSign,
  crossedBoxSign,
  curlSign,
  diamondSign,
  dropSign,
  equalsSign,
  eyeSign,
  frameSign,
  hexagonSign,
  passing,
  pinwheelSign,
  plusSign,
  scaleSign,
  seenFrom,
  signAt,
  slotSign,
  sparkleSign,
  squarely,
  timesSign,
  triangleSign,
  turnedBy,
  waveSign,
} from "../engine/cloth";
import { PI, TAU, abs, clamp, cos, floor, go, hypot, max, mix, mod, part, rush, sin, smooth, stepped, there, trail, wave } from "../engine/maths";
import { type Loader, fit } from "../engine/paint";
import { ngon, track } from "../engine/tracks";

/** The first cloths reach a little further out. */
const LARGE = { size: 1.86, reach: 0.94 };
/** Three lights in turn, `lap` of a round long. */
const threeLaps = ({ a }: Stitch, k: number, lap: number) => max(trail(k - a, lap), trail(k - a + 1 / 3, lap), trail(k - a + 2 / 3, lap));

/** A bar of little frames turns, and its light lags behind */
export const frameBar: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      12,
      frameSign,
      (at, k, e) => {
        const bar = (late: number) => smooth(0.26, 0.14, abs(seenFrom(at, k / 2 - late * e.blur)[0]));
        return max(bar(0), 0.5 * bar(0.07), 0.25 * bar(0.13));
      },
      LARGE,
    ),
};

/** Light sweeps round a cloth of small crosses */
export const crossPie: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  board: true,
  make: () => cloth(12, timesSign, ({ a }, k) => trail(k - a, 0.95), LARGE),
};

/** Short strokes point outwards, and three wide rays go round them */
export const hatchTurn: Loader = {
  beat: 2,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      13,
      turnedBy(barSign, ({ a }) => a),
      ({ a, d }, k) => (d > 0.2 ? wave(a * 3 - k) ** 1.6 : 0),
      LARGE,
    ),
};

/** Three patches of small drops circle the middle */
export const dropsOrbit: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      13,
      dropSign,
      ({ x, y }, k, e) => {
        let v = 0,
          hue = 0;
        for (let n = 0; n < 3; n++)
          for (let m = 0; m < 5; m++) {
            const [X, Y] = go(0.56, k + n / 3 - m * 0.035 * e.blur),
              b = smooth(0.36, 0.108, hypot(x - X, y - Y)) * (1 - m * 0.18);
            if (b > v) {
              v = b;
              hue = n;
            }
          }
        return [v, hue];
      },
      LARGE,
    ),
};

/** Two arms wind round a cloth of short waves */
export const waveStitch: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  board: true,
  make: () => cloth(12, waveSign, ({ a, d }, k) => (d > 0.12 ? smooth(0.25, 0.9, wave(a * 2 - k - d * 0.5)) : 0), LARGE),
};

/** Small asterisks swell into a large one and draw back */
export const asteriskPulse: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      10,
      asteriskSign,
      ({ a, d }, k) => {
        const v = there(part(k));
        return smooth(0, 0.22, mix(0.3, 0.9, v) * mix(1, abs(cos(a * 3 * PI)), v * 0.9) - d + 0.12);
      },
      { ...LARGE, odd: true, tall: 0.87 },
    ),
};

/** Pluses turn into crosses and back as a ring goes out */
export const plusTwist: Loader = (() => {
  const ring = ({ d }: Stitch, k: number) => wave(k - d * 0.7);
  return {
    beat: 1.5,
    beats: 1,
    still: 0.1,
    board: true,
    make: () =>
      cloth(
        11,
        turnedBy(plusSign, (at, k) => ring(at, k) * 0.25),
        (at, k) => [0.3 + 0.7 * ring(at, k), at.d * 1.6],
        LARGE,
      ),
  };
})();

/** Light runs down the scales of a fish */
export const scales: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.2,
  board: true,
  make: () => fit(0.94, cloth(10, scaleSign, ({ x, y }, k) => [0.2 + 0.8 * trail(k - (y + 1) * 0.36 - abs(x) * 0.16, 0.7), (y + 1) * 0.8], { ...LARGE, odd: true, tall: 0.62 })),
};

/** A light goes round a ring of small sparkles */
export const sparkleRing: Loader = {
  beat: 1.4,
  beats: 1,
  still: 0.1,
  board: true,
  make: () => cloth(9, sparkleSign, ({ a, d }, k) => (d > 0.3 ? trail(k - a - d * 0.25, 0.7) : 0), LARGE),
};

/** Four patches of clover swing out from the middle as they turn */
export const cloversSwell: Loader = {
  beat: 1.8,
  beats: 2,
  still: 0.1,
  board: true,
  make: () =>
    cloth(8, cloverSign, ({ x, y }, k) => {
      let v = 0,
        hue = 0;
      for (let n = 0; n < 4; n++) {
        const [X, Y] = go(0.2 + 0.36 * there(part(k)), (n + stepped(k, 0)) / 4 + 0.125),
          b = smooth(0.42, 0.14, hypot(x - X, y - Y));
        if (b > v) {
          v = b;
          hue = (n % 2) * 1.2;
        }
      }
      return [v, hue];
    }),
};

/** Small cogs turn against each other while two lights go round */
export const cogsPair: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      8,
      turnedBy(cogSign, ({ i, j }, k) => ((i + j) % 2 ? k : -k) / 6),
      passing((u) => go(0.52, u), { span: 0.34, wide: 0.42, many: 2 }),
      { low: 0.6 },
    ),
};

/** Square rings of viewfinder corners close in on the middle */
export const cornersFocus: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      9,
      cornersSign,
      ({ x, y }, k) => {
        const m = squarely(x, y),
          ring = (n: number) => smooth(0.3, 0.05, abs(m - 1.05 * (1 - part(k) + n)));
        return [max(ring(-1), ring(0), ring(1)), m * 1.8];
      },
      { whole: true },
    ),
};

/** A light goes round a ring of small moons */
export const crescentsLap: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      9,
      turnedBy(crescentSign, ({ a }) => a - 0.25),
      ({ a, d }, k) => (d > 0.3 ? trail(k - a, 0.9) : 0),
    ),
};

/** Three lights go round, and the frames they reach get a cross */
export const crossBoxes: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      9,
      (g, r, colour, at, k, v) => (v > 0.55 ? crossedBoxSign : frameSign)(g, r, colour, at, k, v),
      (at, k) => {
        const v = at.d > 0.25 ? threeLaps(at, k, 0.4) : 0;
        return [v, 1.4 * (1 - v)];
      },
    ),
};

/** A light runs round a diamond of small curls */
export const curlsDiamond: Loader = {
  beat: 1.8,
  beats: 1,
  still: 0.1,
  board: true,
  make: () => cloth(9, curlSign, passing(track(ngon(4, 0.72), 0.08), { span: 0.7, wide: 0.27 })),
};

/** Stacks of short bars rise and fall like a level meter */
export const equalsLevels: Loader = {
  beat: 1.5,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(9, equalsSign, ({ y, i }, k) => {
      const top = 0.55 * sin((k + i * 0.13) * TAU);
      return y > top ? [1, 1.4 * clamp((y - top) * 1.2)] : 0;
    }),
};

/** Small eyes open one after another, and close again */
export const eyesOpen: Loader = {
  beat: 1.6,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      8,
      (g, r, colour, at, k, v) => {
        g.scale(1, mix(0.2, 1, v));
        eyeSign(g, r, colour, at, k, v);
      },
      ({ x, y }, k) => trail(k - (x + 1) * 0.34 - y * 0.12, 0.75),
      { odd: true, tall: 0.87, low: 0.85 },
    ),
};

/** An open square of little frames turns in quarters, and tightens on the way */
export const framesHollowSquare: Loader = {
  beat: 1.8,
  beats: 2,
  still: 0.1,
  board: true,
  make: () =>
    cloth(10, frameSign, (at, k) => {
      const [x, y] = seenFrom(at, stepped(k, 0) / 4);
      return [smooth(0.2, 0.1, abs(squarely(x, y) - 0.56 + 0.1 * there(part(k)))), x > 0 !== y > 0 ? 1 : 0];
    }),
};

/** Small pinwheels turn, and a ring of light goes out over them */
export const pinwheelsSpin: Loader = {
  beat: 1.5,
  beats: 2,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      7,
      turnedBy(pinwheelSign, ({ d }, k) => k / 2 + d * 0.3),
      ({ d }, k) => [0.25 + 0.75 * wave(k - d * 0.8), d * 1.8],
    ),
};

/** Two lights go round frames that are open towards the edge */
export const slotsFace: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      9,
      turnedBy(slotSign, ({ a }) => a + 0.25),
      ({ a, d }, k) => (d > 0.2 ? max(trail(k - a, 0.62), trail(k - a + 0.5, 0.62)) : 0),
    ),
};

/** Small triangles turn over as light crosses them on the slant */
export const trianglesTurnOver: Loader = {
  beat: 1.7,
  beats: 1,
  still: 0.1,
  board: true,
  make: () =>
    cloth(
      10,
      turnedBy(triangleSign, ({ i, j }, _, v) => (((i + j) % 2) + v) / 2),
      ({ x, y }, k) => wave(k - (x + y) * 0.36) ** 1.8,
      { whole: true },
    ),
};

/** Twelve signs of each formation stand outside, the other four in the middle. */
const FORMATIONS: ((i: number) => readonly [number, number])[] = (() => {
  const onRing = (r: number, i: number) => go(r, i / 12),
    onSquare = (h: number, i: number): [number, number] => {
      const at = part(i / 12 + 0.125) * 4,
        side = floor(at),
        p = (at - side) * 2 * h - h;
      return ([[p, -h], [h, p], [-p, h], [-h, -p]] as [number, number][])[side];
    };
  return [
    (i) => (i < 12 ? onSquare(0.6, i) : onSquare(0.2, (i - 12) * 3 + 1.5)),
    (i) => (i < 12 ? onRing(0.78, i) : onRing(0.3, (i - 12) * 3 + 1.5)),
    // Three at the end of each arm of a plus.
    (i) => {
      if (i > 11) return onRing(0.27, (i - 12) * 3 + 1.5);
      const arm = floor((i + 1) / 3) % 4,
        n = ((i + 1) % 3) - 1,
        [x, y] = go(n ? 0.62 : 0.84, arm / 4),
        [X, Y] = go(n * 0.23, (arm + 1) / 4);
      return [x + X, y + Y];
    },
    // A square on its point.
    (i) => {
      if (i > 11) return onRing(0.24, (i - 12) * 3);
      const [a, b] = go(0.84, floor(i / 3) / 4),
        [c, d] = go(0.84, (floor(i / 3) + 1) / 4);
      return [mix(a, c, (i % 3) / 3), mix(b, d, (i % 3) / 3)];
    },
  ];
})();
/** Sixteen diamonds march from a square to a ring, a plus and a point */
export const fourFormations: Loader = {
  beat: 1.25,
  beats: 4,
  still: 0.1,
  make: () => (g, k, e) => {
    const m = floor(k);
    for (let i = 0; i < 16; i++) {
      const t = rush(part(k) * 1.5 - (i % 4) * 0.05),
        [x, y] = FORMATIONS[mod(m, 4)](i),
        [X, Y] = FORMATIONS[mod(m + 1, 4)](i);
      signAt(g, e, diamondSign, mix(x, X, t), mix(y, Y, t), 0.125, ((m + t) * PI) / 2, i < 12 ? 0 : 1);
    }
  },
};

const CHANGES: Sign[] = [frameSign, crossSign, hexagonSign, sparkleSign];
/** Sixteen signs spin away and come back as the next one */
export const signsChange: Loader = {
  beat: 1.1,
  beats: 4,
  still: 0.1,
  make: () => (g, k, e) => {
    for (let i = 0; i < 16; i++) {
      const col = i % 4,
        row = floor(i / 4),
        u = k - (col + row) * 0.07,
        q = part(u),
        now = mod(floor(u), 4),
        old = mod(now - 1, 4),
        gone = smooth(0, 0.22, q),
        here = smooth(0.12, 0.42, q),
        x = (col - 1.5) * 0.45,
        y = (row - 1.5) * 0.45;
      signAt(g, e, CHANGES[old], x, y, 0.19 * (1 - gone), gone * 1.5, old * 0.6);
      signAt(g, e, CHANGES[now], x, y, 0.19 * here, (here - 1) * 1.5, now * 0.6);
    }
  },
};
