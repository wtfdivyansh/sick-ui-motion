import { dot, group, path } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { dent, eased, knock, ramp } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { told } from "../illustrated/told";
import { web3 } from "../illustrated/web3-paths";
import { box, d, disc, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff";
const fine = (pen: number, shape: ReturnType<typeof path>) => ({ ...shape, pen });
const solid = (outline: string, colour: string) => ({ ...path(outline, colour), solid: true });
/** A pixel coin without the bright spot, so that it does not fight with the mark on it. */
const coin = (m: Parameters<typeof disc>[0]) => { const round = disc(m, 0, 0, 16); return { ...round, g: round.g.map((row) => row.replaceAll("6", "5")) }; };

/** Chains and coins. The marks are the projects' own and are not repainted. */
export const chainOne: FreshSet = {
  // A coin toss: up, over twice, and down flat
  bitcoinlogo: {
    label: "Bitcoin",
    draw: () => [group("translate(0)", dot(32, 32, 28, "#f7931a"), fine(0.8, path(web3.bitcoin[0], white)))],
    score: {
      ms: 1350,
      tracks: (how) => {
        const z = zest[how], up = 150, down = 800;
        return { "0": { pivot: [32, 60], at: (ms) => {
          const u = Math.min(1, Math.max(0, (ms - up) / (down - up))), over = Math.cos(4 * Math.PI * eased.soft(u)), hit = dent(ms, down - 10, down + 190), press = dent(ms, 0, up + 30);
          return { y: -15 * z * 4 * u * (1 - u), wide: 1 + 0.07 * (press + hit) * z, tall: Math.max(0.05, Math.abs(over)) * (1 - 0.11 * z * press - 0.13 * z * hit + 0.06 * z * knock(ms, down + 150, 3, 0.26)), turn: 5 * z * knock(ms, down, 2.6, 0.2) };
        } } };
      },
    },
    art: { coin: coin("copper"), b: d("paper", 5, 3, "..5.5../5555.../.5..5../.5..5../.555.../.5..5../.5...5./.5...5./5555.../..5.5..") },
    act: { tracks: { "coin b": "@8,8 0|2 h.9 y1 cut|4 y-3 h.4 cut|5 y-5 h.12 cut|6 y-6 h.7 cut|8 y-6 h.12 cut|9 y-5 h.7 cut|10 y-3 h1 cut|12 y1 h.85 cut|14 cut|18" } },
  },
  // The Merge: the two halves come apart, and are one again
  ethereumlogo: {
    label: "Ethereum",
    draw: () => [group("translate(0)", fine(0.6, path(web3.ethereum[1], "#8ea6f0")), fine(0.6, path(web3.ethereum[0], "#7486dc")), fine(0.6, path(web3.ethereum[5], "#6274d6")), fine(0.6, path(web3.ethereum[4], "#4c5bbd"))), group("translate(0)", fine(0.6, path(web3.ethereum[3], "#8ea6f0")), fine(0.6, path(web3.ethereum[2], "#6274d6")))],
    score: told(1400, {
      "0": "@32,24 0 | 90 y1 | 330 y-7 r-6 out | 480 y-6 r5 | 640 y-7.5 r-3 | 780 y2 h.95 in | 960 y-1 | 1150 bounce", "1": "@32,48 0 | 90 y-1 | 330 y7 r6 out | 480 y6 r-5 | 640 y7.5 r3 | 780 y-2 h.92 in | 960 y1 | 1150 bounce",
    }),
    art: { left: s("sapphire", 3, 0, "....#/...##/...##/..###/..###/.####/.####/#####/.####/...##"), right: s("amethyst", 8, 0, "#..../##.../##.../###../###../####./####./#####/####./##..."), l2: s("sapphire", 3, 10, "#..../.##../.####/..###/...##/....#"), r2: s("amethyst", 8, 10, "....#/..##./####./###../##.../#....") },
    act: { fx: "twinkle 12 8,9 paper 3", tracks: { "left right": "0|2 y-1|4 y-2|8 y-2|10 y1 in !|12|18", "l2 r2": "0|2 y1|4 y2|8 y2|10 y-1 in !|12|18" } },
  },
  // Fast: the three bars shoot past, one after the other, and are there again
  solanalogo: {
    label: "Solana",
    draw: () => [dark(), path(web3.solana[0], "#47f8c3"), path(web3.solana[1], "#7da2e0"), path(web3.solana[2], "#c44fe2")],
    score: told(1300, {
      "1": "@32,21 0 | 100 x-3 | 260 x15 w.7 s0 in | 270 x-15 w.7 s0 cut | 300 x-15 w.7 s0 | 440 x2.5 s1 out | 620 x-1 | 760", "2": "@32,32 0 | 160 x3 | 340 x-15 w.7 s0 in | 350 x15 w.7 s0 cut | 400 x15 w.7 s0 | 540 x-2.5 s1 out | 720 x1 | 860", "3": "@32,43 0 | 220 x-3 | 420 x15 w.7 s0 in | 430 x-15 w.7 s0 cut | 500 x-15 w.7 s0 | 640 x2.5 s1 out | 820 x-1 | 960",
    }),
    art: { tile: box("coal", 0, 0, 16, 16, 2), a: { ...d("gem", 3, 3, ".555555555/555555555."), bare: true }, b: d("sapphire", 3, 7, "555555555./.555555555"), c: d("amethyst", 3, 11, ".555555555/555555555.") },
    act: { tracks: { a: "0|2 x3 a.7 cut|3 s0|5 s0|6 x-3 a-.7 cut|8 x1 cut|10|18", b: "0|4 x-3 a-.7 cut|5 s0|7 s0|8 x3 a.7 cut|10 x-1 cut|12|18", c: "0|6 x3 a.7 cut|7 s0|9 s0|10 x-3 a-.7 cut|12 x1 cut|14|18" } },
  },
  // The peg: it is knocked off its level, swings, and always comes back to it
  tetherlogo: {
    label: "Tether",
    draw: () => [path(web3.tether[0], "#009393"), group("translate(0)", fine(0.6, path(web3.tether[1], white)), fine(0.6, path(web3.tether[2], "#009393")))],
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how], swing = (ms: number) => knock(ms, 60, 1.75, 0.14) * (1 - ramp(ms, 1000, 1400));
        return { "0": { pivot: [32, 55], at: (ms) => ({ turn: 10 * z * swing(ms) }) }, "1": { pivot: [32, 55], at: (ms) => ({ turn: 10 * z * swing(ms), x: 3 * z * swing(ms - 60) }) } };
      },
    },
    art: { gem: s("leaf", 0, 2, "...##########.../..############../..############../.##############./################/.##############./..############../...##########.../....########..../.....######...../......####....../.......##......."), t: d("paper", 4, 4, ".555555./...55.../55555555/.55..55./...55.../...55...") },
    act: { tracks: { "gem t": "@8,14 0|2 r12 cut|4 r12|6 r-10 cut|8 r-10|10 r6 cut|12 r-3 cut|14 cut|20" } },
  },
  // Built block by block: the pieces close in round the middle, and the last one locks it
  bnblogo: {
    label: "BNB Chain",
    draw: () => web3.bnb.map((d) => fine(0.6, path(d, "#f0b90b"))),
    score: told(1450, {
      "9": "@32,35 0 | 110 z.9 | 330 z1.05 | 900 | 960 z.92 | 1160 bounce",
      "0": "@32,9 0 | 110 y1 | 320 y-9 s0 out | 380 y-9 s0 | 500 y1 s1 in | 680 bounce", "1": "@52,20 0 | 110 x-1 | 320 x8 y-5 s0 out | 450 x8 y-5 s0 | 570 x-1 s1 in | 750 bounce", "2": "@50,42 0 | 110 x-1 | 320 x8 y5 s0 out | 520 x8 y5 s0 | 640 x-1 s1 in | 820 bounce", "3": "@32,56 0 | 110 y-1 | 320 y9 s0 out | 590 y9 s0 | 710 y-1 s1 in | 890 bounce", "4": "@14,42 0 | 110 x1 | 320 x-8 y5 s0 out | 660 x-8 y5 s0 | 780 x1 s1 in | 960 bounce", "5": "@12,20 0 | 110 x1 | 320 x-8 y-5 s0 out | 730 x-8 y-5 s0 | 850 x1 s1 in | 1030 bounce",
      "6": "@32,18 0 | 110 z.8 | 260 z0 | 800 z0 | 920 z1.15 out | 1100 bounce", "7": "@45,39 0 | 110 z.8 | 260 z0 | 830 z0 | 950 z1.15 out | 1130 bounce", "8": "@19,39 0 | 110 z.8 | 260 z0 | 860 z0 | 980 z1.15 out | 1160 bounce",
    }),
    art: { core: d("gold", 4, 5, "44....44/44444444/.444444./...44.../...44.../...44.../...44..."), top: d("gold", 4, 0, "...44.../.444444./44....44"), tr: d("gold", 12, 3, "44./.44/..4"), br: d("gold", 11, 7, "...4/...4/...4/..44/.44./4..."), low: d("gold", 6, 13, "4..4/.44."), bl: d("gold", 1, 7, "4.../4.../4.../44../.44./...4"), tl: d("gold", 1, 3, ".44/44./4..") },
    act: { tracks: { top: "0|2 y-2|3 s0|4 y-2 s0|5 y-1 s1|6 !|8|20", tr: "0|2 x2 y-1|3 s0|6 x2 y-1 s0|7 x1 s1|8 !|10|20", br: "0|2 x2 y1|3 s0|8 x2 y1 s0|9 x1 s1|10 !|12|20", low: "0|2 y2|3 s0|10 y2 s0|11 y1 s1|12 !|14|20", bl: "0|2 x-2 y1|3 s0|12 x-2 y1 s0|13 x-1 s1|14 !|16|20", tl: "0|2 x-2 y-1|3 s0|14 x-2 y-1 s0|15 x-1 s1|16 !|18|20", core: "0|16 l1|18|20" } },
  },
  // Settled in a moment: the two sides meet, and part
  xrplogo: {
    label: "XRP",
    draw: () => [dark(), fine(0.5, path(web3.xrp[0], white)), fine(0.5, path(web3.xrp[1], white))],
    score: {
      ms: 1300,
      tracks: (how) => {
        const z = zest[how];
        const near = (ms: number) => -1.1 * dent(ms, 0, 260) + ramp(ms, 160, 340, eased.in) - ramp(ms, 340, 560, eased.out) + 0.8 * (ramp(ms, 560, 720, eased.in) - ramp(ms, 720, 960, eased.out)) - 0.25 * z * knock(ms, 960, 3, 0.3);
        // a bow gives in the middle when it is pressed there
        const side = (up: number) => ({ at: () => ({}), bend: (x: number, y: number, ms: number): [number, number] => { const mid = 1 - Math.min(1, Math.abs(x - 32) / 18), n = near(ms); return [32 + (x - 32) * (1 + 0.07 * n), y + up * (4.6 * n * z - 4 * z * mid * (dent(ms, 290, 420) + 0.7 * dent(ms, 660, 800)))]; } });
        return { "1": side(1), "2": { ...side(-1) } };
      },
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), top: d("paper", 3, 3, "55......55/.55....55./..555555../...5555..."), low: d("paper", 3, 9, "...5555.../..555555../.55....55./55......55") },
    act: { tracks: { top: "0|2 y-1|4 y1 cut|6 y-1|8|10 y1 cut|12|18", low: "0|2 y1|4 y-1 cut|6 y1|8|10 y-1 cut|12|18" }, fx: "twinkle 4 8,8 gem 2 | twinkle 10 8,8 gem 2" },
  },
  // One dollar in, one out: the two arcs turn like a revolving door, and the sign with them
  usdclogo: {
    label: "USD Coin",
    draw: () => [path(web3.usdc[0], "#0b53bf"), group("translate(0)", solid(web3.usdc[1], white), solid(web3.usdc[2], white)), solid(web3.usdc[3], white)],
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how], turn = (ms: number) => ramp(ms, 120, 520, eased.both) + ramp(ms, 640, 1040, eased.both), over = (ms: number) => Math.cos(Math.PI * turn(ms));
        return { "1": { pivot: [32, 32], at: (ms) => ({ turn: 180 * turn(ms) - 14 * z * dent(ms, 0, 200) + 9 * z * knock(ms, 1040, 3, 0.26) }) }, "2": { pivot: [32, 32], at: (ms) => ({ wide: Math.max(0.05, Math.abs(over(ms))), tall: 1 + 0.08 * z * (dent(ms, 120, 520) + dent(ms, 640, 1040)) }) } };
      },
    },
    art: { coin: coin("sapphire"), left: d("paper", 2, 3, "..5/.5./5../5../5../5../5../5../.5./..5"), right: d("paper", 11, 3, "5../.5./..5/..5/..5/..5/..5/..5/.5./5.."), sign: d("paper", 6, 4, ".55./5..5/5.../.55./...5/5..5/.55.") },
    act: { art: { cross: d("paper", 3, 2, "...5555.../..5....5../.5......5./"), foot: d("paper", 3, 11, ".5......5./..5....5../...5555...") }, tracks: { left: "0|2 #cross cut|4 cut|10 #cross cut|12 cut|20", right: "0|2 #foot cut|4 cut|10 #foot cut|12 cut|20", sign: "@c 0|2 w.4 cut|4 cut !|6|10 w.4 cut|12 cut !|14|20" } },
  },
  // Stake spreads out from the middle, ring by ring
  cardanologo: {
    label: "Cardano",
    draw: () => [dot(32, 32, 28, "#0033ad"), ...web3.cardano.map((d) => group("translate(0)", solid(d, white)))],
    score: told(1500, {
      "1": "@32,32 0 | 130 z.72 | 300 z1.16 out | 460 z.95 | 620 z1.1 | 820 bounce", "2": "@32,32 0 | 170 z.6 s.6 | 380 z1.14 s1 out | 540 z.95 | 700 z1.08 | 900 bounce", "3": "@32,32 0 | 200 z.5 s.4 | 450 z1.12 s1 out | 610 z.95 | 780 z1.06 | 980 bounce", "4": "@32,32 0 | 230 z.42 s.2 | 520 z1.1 s1 out | 690 z.96 | 850 z1.05 | 1060 bounce", "5": "@32,32 0 | 260 z.36 s0 | 590 z1.08 s1 out | 760 z.97 | 920 z1.03 | 1140 bounce",
    }),
    art: { coin: coin("sapphire"), a: d("paper", 4, 5, ".55..55./......../55....55/55....55/......../.55..55."), b: d("paper", 3, 3, "....55..../........../.5......5./........../........../........../........../.5......5./........../....55...."), c: d("paper", 1, 1, "..5........5../............../5............5/............../............../............../............../............../............../............../............../5............5/............../..5........5..") },
    act: { tracks: { a: "@c 0|2 w.6 h.6 cut|4 !|6|18", b: "0|2 s0|6 !|8|18", c: "0|2 s0|8 !|10|18" } },
  },
  // To the moon: it shakes, takes off, and comes back down
  dogecoinlogo: {
    label: "Dogecoin",
    draw: () => [group("translate(0)", dot(32, 32, 28, "#c2a633"), fine(0.7, path(web3.dogecoin.join(""), white)))],
    score: told(1500, {
      "0": "@32,60 0 | 60 x-1 h.95 | 110 x1.2 h.92 | 160 x-1.2 h.9 | 210 x1.2 h.88 w1.05 | 440 y-24 h1.14 w.92 s1 in | 520 y-38 h1.14 w.92 s0 | 640 y-38 r-14 s0 cut | 720 y-28 r-12 s1 | 940 y0 r-3 h.86 w1.07 in | 1200 bounce",
    }),
    art: { coin: coin("gold"), sign: d("paper", 4, 3, ".55555../.55..55./.55...55/.55...55/5555..55/5555..55/.55...55/.55...55/.55..55./.55555..") },
    act: { fx: "dust 5 8,15 gold 6 | dust 15 8,15 gold 6", tracks: { "coin sign": "0|2 j1 y1 h.9|4 j1 y1 h.85|6 y-6 cut|7 y-14 in s0|9 y-14 s0|10 y-9 s1 cut|12 y1 h.85 in|14 y-1 cut|16|20" } },
  },
  // Energy runs round the facets, and the last one makes it jump
  tronlogo: {
    label: "TRON",
    draw: () => [dark("#c4342b"), fine(0.45, path(web3.tron[0], white)), ...web3.tron.slice(1).map((d) => fine(0.45, path(d, "#c4342b")))],
    score: told(1400, {
      "2": "@31,24 0 | 60 | 180 z0 in | 260 z0 | 420 z1.08 out | 560 z1 | 1000", "4": "@38,37 0 | 220 | 340 z0 in | 420 z0 | 580 z1.08 out | 720 z1 | 1000", "3": "@26,33 0 | 380 | 500 z0 in | 580 z0 | 740 z1.08 out | 880 z1 | 1000", "5": "@41,25 0 | 140 | 260 z0 in | 340 z0 | 500 z1.1 out | 640 z1 | 1000", "0": "@32,34 0 | 720 | 820 z.95 | 960 z1.05 out | 1140 bounce",
    }),
    art: { tile: box("ruby", 0, 0, 16, 16, 2), web: d("paper", 3, 3, "555......./5..5555.../5.5....55./.5.5....5./.5..5555../.5...5.5../..5..55.../..5..5..../..5.5...../...55...../...5......") },
    act: { art: { a: d("paper", 3, 3, "555......./5555555.../5.555555.../.5.555555./.5..5555../.5...5.5../..5..55.../..5..5..../..5.5...../...55...../...5......"), b: d("paper", 3, 3, "555......./5..5555.../5.5....55./.5.5....5./.5..5555../.5...555../..5..55.../..5..5..../..5.5...../...55...../...5......"), c: d("paper", 3, 3, "555......./5..5555.../555....55./.555....5./.5555555../.55555.5../..555.55.../..555.5..../..555...../...55...../...5......") }, tracks: { web: "0|2 #a|4|5 #b|7|8 #c|10|12 !|14|18" } },
  },
};
