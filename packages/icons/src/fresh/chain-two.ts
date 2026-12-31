import { dot, group, path } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { clamp, dent, eased, knock, ramp } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { trades } from "../illustrated/stories/trades";
import { told } from "../illustrated/told";
import { web3 } from "../illustrated/web3-paths";
import { box, d, disc, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff";
const fine = (pen: number, shape: ReturnType<typeof path>) => ({ ...shape, pen });
const solid = (outline: string, colour: string) => ({ ...path(outline, colour), solid: true });
const coin = (m: Parameters<typeof disc>[0]) => { const round = disc(m, 0, 0, 16); return { ...round, g: round.g.map((row) => row.replaceAll("6", "5")) }; };

/** Chains and networks. The marks are the projects' own and are not repainted. */
export const chainTwo: FreshSet = {
  // The mountain shakes, and a piece of it comes down its side
  avalanchelogo: {
    label: "Avalanche",
    draw: () => [dot(32, 32, 28, "#e84142"), path(web3.avalanche[1], white), path(web3.avalanche[0], white)],
    score: told(1450, {
      "2": "@26,48 0 | 80 x-1 | 140 x1.2 | 200 x-1.2 | 260 x1 | 330 | 700 | 760 x-1.4 r-2 | 980 bounce", "1": "@42.5,42 0 | 80 x.8 | 140 x-1 | 200 x1 | 330 x7 y4 z.6 s0 in | 340 x-13 y-19 z.5 s0 cut | 400 x-13 y-19 z.6 s1 | 700 x1.6 z1.05 in | 800 x2 r4 | 1000 bounce",
    }),
    art: { coin: coin("ruby"), small: d("paper", 10, 9, ".55./5555/5555"), big: d("paper", 3, 3, "....55../...5555./...5555./..5555../..5555../.5555.../.555..../5555..../5555....") },
    act: { tracks: { big: "0|2 j1|6 j0|18", small: "0|2 x1|4 x2 y1 s0|6 x-4 y-6 s0|7 x-4 y-6 s1|10 y1 in|12|18" } },
  },
  // Many chains round one: they are drawn in, and let go again one after the other
  polkadotlogo: {
    label: "Polkadot",
    draw: () => web3.polkadot.map((d) => path(d, "#e6007a")),
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how];
        return Object.fromEntries([[32, 10], [51, 21], [51, 43], [32, 54], [13, 43], [13, 21]].map(([x, y], i) => {
          const out = 520 + i * 90;
          return [String(i), { pivot: [x, y] as [number, number], at: (ms: number) => { const near = ramp(ms, 60 + i * 30, 330 + i * 30) - ramp(ms, out, out + 220, eased.out) - 0.16 * z * knock(ms, out + 200, 3, 0.26); return { x: (32 - x) * 0.4 * near, y: (32 - y) * 0.4 * near, wide: 1 - 0.18 * near }; } }];
        }));
      },
    },
    art: Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => ["abcefg"[i], [s("pink", 5, 1, ".####./######/..##.."), s("pink", 11, 3, "###./####/.###/.###"), s("pink", 11, 9, ".###/.###/####/###."), s("pink", 5, 12, "..##../######/.####."), s("pink", 1, 9, "###./###./####/.###"), s("pink", 1, 3, ".###/####/###./###.")][i]])),
    act: { tracks: Object.fromEntries([[0, 1], [-1, 1], [-1, -1], [0, -1], [1, -1], [1, 1]].map(([x, y], i) => ["abcefg"[i], `0|2 x${x} y${y}|4 x${2 * x} y${2 * y}|${6 + i} x${2 * x} y${2 * y}|${8 + i} x${-x} y${-y} l1 cut|${10 + i}|20`])) },
  },
  // Another link comes in, is hooked on, holds when it is pulled, and is let go
  chainlinklogo: {
    label: "Chainlink",
    draw: () => [path(web3.chainlink[0], "#2e61de")],
    score: told(1600, {
      "0": "@32,32 0 | 130 z.96 | 400 x-13 z.72 out | 520 x-12 z.72 | 620 x-15 z.72 | 720 x-12 z.72 | 820 x-15 z.72 | 920 x-13 z.72 | 1150 x1.5 z1.03 | 1330 bounce",
      "a": "@32,32 180 x40 z.72 s0 r14 | 260 x34 z.72 s1 r10 | 440 x10 z.72 out | 520 x12 z.72 | 620 x15 z.72 | 720 x12 z.72 | 820 x15 z.72 | 920 x13 z.72 | 1080 x36 z.72 r12 s1 in | 1130 x40 z.72 r14 s0",
    }, () => [path(web3.chainlink[0], "#2e61de")]),
    art: { link: d("sapphire", 2, 0, ".....44...../...444444.../.4444..4444./444......444/44........44/44........44/44........44/44........44/44........44/44........44/444......444/.4444..4444./...444444.../.....44.....") },
    act: { art: { left: d("sapphire", 0, 3, "...44.../.444444./44....44/44....44/44....44/44....44/44....44/.444444./...44...") }, extra: { other: d("gem", 8, 3, "...44.../.444444./44....44/44....44/44....44/44....44/44....44/.444444./...44...") }, tracks: { link: "0|2 #left cut|6 #left x1|8 #left|10 #left x1|14 #left|16 cut|20", other: "2 x5|4 x2|6 x-1|8 x0|10 x-1|12 x0|14 x3|16 x6" } },
  },
  // Two loops of one band: they are pulled apart, and spring together
  polygonlogo: {
    label: "Polygon",
    draw: () => [fine(0.7, path(web3.polygon[0], "#8247e5"))],
    score: {
      ms: 1350,
      tracks: (how) => {
        const z = zest[how], pull = (ms: number) => -0.4 * dent(ms, 0, 260) + ramp(ms, 160, 440, eased.out) - ramp(ms, 520, 640, eased.in) - 0.55 * z * knock(ms, 640, 3.1, 0.2);
        return { "0": { at: () => ({}), bend: (x, y, ms) => {
          // the loops keep their shape, only the band between them stretches
          const u = clamp((x - 25) / 14), side = eased.soft(u) * 2 - 1, p = pull(ms), narrow = 1 - 0.16 * p * (1 - Math.abs(side));
          return [x + side * 5 * p * z, 32 + (y - 32) * narrow - side * 3.4 * p * z];
        } } };
      },
    },
    art: { left: d("amethyst", 0, 6, "...444.../.44..444./44....444/44...../44...../44....44/.44..44../...44..."), right: d("amethyst", 7, 1, "....44.../..44..44./.44....44/.44....44/......44/.....444/.44.444../..4444.../...4.....") },
    act: { tracks: { left: "0|2 x1|4 x-1 y1 out|8 x-1 y1|10 x1 y-1 cut l1|12|18", right: "0|2 x-1|4 x1 y-1 out|8 x1 y-1|10 x-1 y1 cut l1|12|18" } },
  },
  // Paid with: a tap on the reader, and it goes through
  litecoinlogo: {
    label: "Litecoin",
    draw: () => [dot(32, 32, 28, "#345d9d"), path(web3.litecoin[0], white)],
    score: trades.litecoinlogo,
    art: { coin: coin("sapphire"), sign: d("paper", 4, 3, "...555../...555../..555.../..555.5./..5555../.555..../5555..../.55...../55555555/5555555.") },
    act: { extra: { reader: d("steel", 8, 5, ".555555./55555555/51111115/51111115/51111115/55555555/53535355/55555555/53535355/.555555."), paid: d("leaf", 9, 7, "444444/444444/444444"), tick: d("paper", 10, 7, "...5/5.5./.5.."), mini: d("sapphire", 0, 2, ".44444./4455444/4454444/4454444/4455544/4444444/.33333.") }, tracks: { "coin sign": "@c 0|2 w.7 h.7 cut|4 s0 hold|22 w.8 h.8 hold|24 l1 cut|26|34", mini: "4|8|10 x3 y1 in|12 x3 y1|14|22", reader: "4 y6|6 out|10|12 x1 hold|14 hold|20|22 y6", paid: "12|21", tick: "12|21" } },
  },
  // Cut like a gem: the edge in the middle runs to one side and the other as it turns
  tonlogo: {
    label: "TON",
    draw: () => [dot(32, 32, 28, "#0098ea"), group("translate(0)", fine(0.5, path(web3.ton[0], white)), fine(0.5, path(web3.ton[1], "#0098ea")), fine(0.5, path(web3.ton[2], "#0098ea")))],
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how], turn = (ms: number) => 7.4 * Math.sin(((ms - 80) / 1000) * 4 * Math.PI) * ramp(ms, 80, 200) * (1 - ramp(ms, 780, 1100));
        // the outer edges stay, and everything between them and the middle is pressed or stretched
        const pane = { at: () => ({}), bend: (x: number, y: number, ms: number): [number, number] => { const near = clamp(1 - Math.abs(x - 32) / (13.5 - 11.5 * clamp((y - 19) / 22) + 0.5)); return [x + turn(ms) * near * (1 - 0.8 * clamp((y - 19) / 24)), y]; } };
        return { "1": { pivot: [32, 48], at: (ms) => ({ wide: 1 - 0.13 * z * Math.abs(turn(ms)) / 7.4, tall: 1 + 0.05 * z * dent(ms, 80, 1080) }) }, "1.1": pane, "1.2": pane };
      },
    },
    art: { coin: coin("sapphire"), gem: d("paper", 3, 4, ".55555555./5...55...5/5...55...5/.5..55..5./.5..55..5./..5.55.5../..5.55.5../...5555.../....55....") },
    act: { art: { l: d("paper", 3, 4, ".55555555./5.55.....5/5.55.....5/.5.55...5./.5.55...5./..555..5../..5.55.5../...5555.../....55...."), r: d("paper", 3, 4, ".55555555./5.....55.5/5.....55.5/.5...55.5./.5...55.5./..5..555../..5.55.5../...5555.../....55....") }, tracks: { gem: "0|2 #l|4 #l|6 cut|8 #r|10 #r|12 cut|14 #l|16 cut|20" } },
  },
  // A drop: it gathers, falls, spreads where it lands, and is a drop again
  suilogo: {
    label: "Sui",
    draw: () => [fine(0.75, path(web3.sui[0], "#4da2ff"))],
    score: {
      ms: 1450,
      tracks: (how) => {
        const z = zest[how], fall = 420, land = 600;
        const drop = (ms: number) => -13 * (ramp(ms, 60, 330) - ramp(ms, fall, land, (t) => t * t));
        const flat = (ms: number) => dent(ms, land - 20, land + 260) - 0.42 * z * knock(ms, land + 210, 2.7, 0.24);
        const long = (ms: number) => 0.13 * dent(ms, 90, fall + 60) + 0.16 * dent(ms, fall, land);
        return { "0": { at: () => ({}), bend: (x, y, ms) => {
          const up = (61 - y) / 58, f = flat(ms), h = 1 - 0.36 * f + long(ms), w = 1 + (0.32 * f - 0.6 * long(ms)) * (0.45 + 0.55 * (1 - up)), sway = 3 * z * knock(ms, land + 120, 2.2, 0.2) * up ** 2;
          return [32 + (x - 32) * w + sway, 61 - (61 - y) * h + drop(ms)];
        } } };
      },
    },
    art: { drop: s("gem", 2, 1, ".....##...../....####..../...##..##.../..###...##../..##.....#../.####....##./##.##.....##/##..##....##/#....###...#/##....###.##/##.....##.##/.##.....###./.###....###./..########../....####....") },
    act: { fx: "ring 10 8,14 gem 8", tracks: { drop: "@8,15 0|2 y-2|4 y-4 h1.1|6 y-4 h1.1|8 h1.1 in|10 h.6 w1.25 cut|12 h1.1 w.9 cut|14|20" } },
  },
  // Near and far: the two sides are pressed together, and spring apart
  nearlogo: {
    label: "NEAR",
    draw: () => [dark("#00ec97"), fine(0.65, path(web3.near[0], "#000000"))],
    score: {
      ms: 1300,
      tracks: (how) => {
        const z = zest[how], near = (ms: number) => ramp(ms, 60, 320) - ramp(ms, 480, 620, eased.in) - 0.42 * z * knock(ms, 620, 3, 0.2);
        return { "1": { at: () => ({}), bend: (x, y, ms) => { const n = near(ms); return [32 + (x - 32) * (1 - 0.34 * n), 32 + (y - 32) * (1 + 0.11 * n)]; } }, "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.07 * near(ms), tall: 1 + 0.02 * near(ms) }) } };
      },
    },
    art: { tile: box("leaf", 0, 0, 16, 16, 2), left: d("coal", 3, 3, ".1/11/11/11/11/11/11/11/11/1."), right: d("coal", 11, 3, ".1/11/11/11/11/11/11/11/11/1."), across: d("coal", 5, 3, "1...../11..../.1..../.11.../..1.../...1../...11./....1./....11/.....1") },
    act: { art: { steep: d("coal", 6, 3, "1.../1.../11../.1../.1../..1./..1./..11/...1/...1") }, tracks: { left: "0|2 x1|6 x1|8 x-1 cut|10|18", right: "0|2 x-1|6 x-1|8 x1 cut|10|18", across: "0|2 #steep cut|6 #steep|8 cut|18" } },
  },
  // Rolled up: the bars go down together, and come up as one stack, faster than before
  arbitrumlogo: {
    label: "Arbitrum",
    draw: () => [fine(0.6, path(web3.arbitrum[0], "#9dcced")), fine(0, path(web3.arbitrum[1], "#213147")), group("translate(0)", ...[2, 3].map((i) => fine(0.55, path(web3.arbitrum[i], white))), ...[4, 5].map((i) => fine(0.55, path(web3.arbitrum[i], "#12aaff"))), fine(0, path(web3.arbitrum[6], "#213147")))],
    score: told(1350, {
      "2.0": "@16,54 0 | 200 x-3 y9 z.5 s0 in | 420 x-3 y9 z.5 s0 | 600 x1 y-3 z1 s1 out | 800 bounce", "2.1": "@24,58 0 | 60 | 240 x-3 y9 z.5 s0 in | 480 x-3 y9 z.5 s0 | 660 x1 y-3 z1 s1 out | 860 bounce", "2.2": "@40,58 0 | 100 | 280 x-2 y5 z.5 s0 in | 540 x-2 y5 z.5 s0 | 720 x1 y-3 z1 s1 out | 920 bounce", "2.3": "@50,54 0 | 140 | 320 x-3 y8 z.5 s0 in | 600 x-3 y8 z.5 s0 | 780 x1 y-3 z1 s1 out | 980 bounce", "2.4": "0 | 120 s0 | 620 s0 | 800 s1", "0 1": "@32,32 0 | 330 z.97 | 700 | 800 z1.03 | 1000 bounce",
    }),
    art: { hex: s("coal", 1, 0, "......##....../....######..../...########.../.############./##############/##############/##############/##############/##############/##############/##############/##############/.############./..##########../....######..../......##......"), a: d("paper", 4, 5, "...5/..55/..5./.55./.5../55.."), b: d("paper", 6, 5, "...55/...55/..55./..55./.55../.55../55.../5...."), c: d("sapphire", 9, 9, ".5./55./555/.55/..5"), e: d("sapphire", 11, 7, "5../55./.5./.55/..5") },
    act: { tracks: { a: "0|2 x-1 y3 b.5|3 s0|6 s0|7 x-1 y2 s1 b.6|8 y-1 cut|10|18", b: "0|2 x-1 y3 b.5|3 s0|7 s0|8 x-1 y2 s1 b.6|10 y-1 cut|12|18", c: "0|2 y2 b.5|3 s0|9 s0|10 y2 b.5 s1|12 y-1 cut|14|18", e: "0|2 y2 b.5|3 s0|11 s0|12 y2 b.5 s1|14 y-1 cut|16|18" } },
  },
  // Always looking up: the O rolls over in a jump, and the P kicks it on
  optimismlogo: {
    label: "Optimism",
    draw: () => [dot(32, 32, 28, "#ff0420"), fine(0.6, path(web3.optimism[0], white)), fine(0.6, path(web3.optimism[1], white))],
    score: told(1350, {
      "1": "@21.6,32 0 | 110 y2.4 h.84 w1.08 | 560 y0 r-360 hop13 | 640 y2 r-360 h.86 w1.08 | 860 r-360 y0 bounce", "2": "@38,42 0 | 80 r5 | 200 r-11 out | 400 r-3 | 560 | 640 y1.4 h.92 | 740 y-3 r4 out | 880 y1 h.94 in | 1080 bounce",
    }),
    art: { coin: coin("ruby"), o: d("paper", 2, 5, ".5555/55..5/5...5/5..55/5555."), p: d("paper", 8, 5, ".5555/.5..5/.5555/55.../5....") },
    act: { tracks: { o: "@4.5,7.5 0|2 y1 h.8|4 y-2 r-90 cut|6 y-3 r-180 cut|8 y-2 r-270 cut|10 y1 cut|12|18", p: "0|2 r-10|4|10 y1|12 y-1|14|18" } },
  },
};
