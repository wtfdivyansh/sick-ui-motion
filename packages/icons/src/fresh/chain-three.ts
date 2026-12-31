import { dot, group, path, rect } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { clamp, dent, eased, knock, ramp } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { told } from "../illustrated/told";
import { web3 } from "../illustrated/web3-paths";
import { box, d, disc, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff";
const fine = (pen: number, shape: ReturnType<typeof path>) => ({ ...shape, pen });
const solid = (outline: string, colour: string) => ({ ...path(outline, colour), solid: true });
const coin = (m: Parameters<typeof disc>[0]) => { const round = disc(m, 0, 0, 16); return { ...round, g: round.g.map((row) => row.replaceAll("6", "5")) }; };

/** Wallets, markets and apps. The marks are the projects' own and are not repainted. */
export const chainThree: FreshSet = {
  // One block after another is put on the base, until they are one
  baselogo: {
    label: "Base",
    draw: () => [rect(6, 6, 52, 52, 5, "#0000ff")],
    score: told(1450, {
      "0": "@32,58 0 | 110 h.95 w1.02 | 200 z.4 s0 in | 860 z1 s0 cut | 950 z1 s1 | 1010 h1.05 w.98 | 1200 bounce",
      "a": "@19,57 170 s0 z.6 | 290 y3 w1.04 h.92 s1 | 400 | 1010", "b": "@45,57 300 y-34 s0 | 340 y-28 s1 | 460 y0 h.88 w1.04 in | 560 | 1010", "c": "@19,32 460 y-34 s0 | 500 y-28 s1 | 620 y0 h.88 w1.04 in | 720 | 1010", "d": "@45,32 620 y-34 s0 | 660 y-28 s1 | 780 y0 h.88 w1.04 in | 880 | 1010",
    }, () => [[6, 32], [32, 32], [6, 6], [32, 6]].map(([x, y]) => rect(x, y, 26, 26, 4, "#0000ff"))),
    art: { base: box("sapphire", 1, 1, 14, 14, 1) },
    act: { extra: { a: box("sapphire", 1, 8, 7, 7, 0), b: box("sapphire", 8, 8, 7, 7, 0), c: box("sapphire", 1, 1, 7, 7, 0), e: box("sapphire", 8, 1, 7, 7, 0) }, tracks: { base: "0|2 s0|14 s0|15 !|16|20", a: "2|15", b: "4 y-6|6 y1 in|8|15", c: "7 y-6|9 y1 in|11|15", e: "10 y-6|12 y1 in|14|15" } },
  },
  // The unicorn throws its head back, and the mane comes after it
  uniswaplogo: {
    label: "Uniswap",
    draw: () => web3.uniswap.map((outline, i) => (i === 4 ? solid(outline, "#ff007a") : fine(0.45, path(outline, "#ff007a")))),
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how];
        const toss = (ms: number) => 7 * dent(ms, 0, 300) - 17 * (ramp(ms, 160, 420, eased.out) - ramp(ms, 520, 760)) - 9 * dent(ms, 760, 1060) + 4 * knock(ms, 1020, 2.4, 0.3);
        const part = (late: number, by: number, x = 40, y = 58) => ({ pivot: [x, y] as [number, number], at: (ms: number) => ({ turn: z * by * toss(ms - late), y: -2.5 * z * dent(ms - late, 180, 600) }) });
        return { "0": part(0, 1), "4": { pivot: [40, 58], at: (ms) => ({ ...part(0, 1).at(ms) }) }, "1": part(45, 1.12), "2": part(80, 1.2), "3": part(120, 1.28) };
      },
    },
    art: { horn: d("pink", 0, 1, "5../.4./..4"), head: s("pink", 1, 2, "......##..../....#####.../...#######../...########./..#########./.##########./############/###########./##..#######./....########/...#########/...#########"), mane: d("amethyst", 8, 3, "44.../.444./..444/.3444/..444/.3444/3444./.3444/..444/.3444"), eye: d("coal", 5, 6, "1") },
    act: { tracks: { "horn head eye": "@9,15 0|2 r6 cut|4 r-12 y-1 cut|7 r-12 y-1|8 r-4 cut|10 r-9 cut|12 cut|18", mane: "@9,15 0|2 r4 cut|4 r-4 cut|6 r-14 y-1 cut|9 r-14 y-1|10 r-6 cut|12 r-8 cut|14 cut|18" } },
  },
  // The ghost peeps to both sides, blinks, and gives a little jump
  aavelogo: {
    label: "Aave",
    draw: () => [dark("#9391f7"), fine(0.75, path(web3.aave[0], white)), solid(web3.aave[1], white), solid(web3.aave[2], white)],
    score: told(1500, {
      "1": "@32,42 0 | 160 x-1.4 | 440 x-1.4 | 620 x1.4 | 780 x1.4 | 900 h.86 w1.05 | 1060 y-7 h1.1 w.97 out | 1190 y0 h.86 w1.06 in | 1380 bounce", "2": "@27.2,38 0 | 160 x-3.4 | 440 x-3.4 | 620 x3.4 | 690 x3.4 h.12 | 780 x3.4 | 900 y1.4 | 1060 y-8.5 h1.15 out | 1190 y1 h.8 in | 1380 bounce", "3": "@36.8,38 0 | 160 x-3.4 | 440 x-3.4 | 620 x3.4 | 690 x3.4 h.12 | 780 x3.4 | 900 y1.4 | 1060 y-8.5 h1.15 out | 1190 y1 h.8 in | 1380 bounce",
    }),
    art: { tile: box("amethyst", 0, 0, 16, 16, 2), arch: d("paper", 3, 5, "...5555.../.55....55./.5......5./5........5/5........5"), eyes: d("paper", 5, 8, "55..55/55..55") },
    act: { tracks: { eyes: "0|2 x-1|6 x-1|8 x1|9 x1 b.5 cut|10 x1 cut|12 y1|14 y-2|16 y1|18|20", arch: "0|12 y1|14 y-2|16 y1|18|20" } },
  },
  // Liquid: it runs over from one side to the other, and back
  hyperliquidlogo: {
    label: "Hyperliquid",
    draw: () => [dark("#072723"), path(web3.hyperliquid[0], "#50d2c1")],
    score: {
      ms: 1550,
      tracks: (how) => {
        const z = zest[how], run = (ms: number) => Math.sin(((ms - 60) / 1100) * 4 * Math.PI) * ramp(ms, 60, 220) * (1 - ramp(ms, 760, 1260));
        return { "1": { at: () => ({}), bend: (x, y, ms) => {
          const side = clamp((x - 10) / 44) * 2 - 1, r = run(ms), full = 1 + z * r * 0.42 * -side, neck = 1 - Math.abs(side);
          // what goes through the middle makes it bulge
          return [x + z * 2.6 * r * -neck, 32 + (y - 32) * (full + 0.55 * neck * Math.abs(run(ms + 130) - r) * z)];
        } } };
      },
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), blob: d("gem", 2, 3, "........33../.......3333./.33....3333./3333..33333./33333333333./33333333333./3333..33333./.33....3333./.......3333./........33..") },
    act: { art: { left: d("gem", 2, 3, ".33......../3333......./33333....33/33333...333/33333333333/33333333333/33333...333/33333....33/3333......./.33........") }, tracks: { blob: "0|2 x1|4 #left x-1 cut|7 #left|8 x1 cut|11|12 #left cut|14 cut|18" } },
  },
  // The fox follows you: a look to one side, a look to the other, and a blink
  metamasklogo: {
    label: "MetaMask",
    draw: () => ["#ff5c16", "#ff5c16", "#e34807", "#ff8d5d", "#661800", "#c0c4cd", "#e7ebf6", "#661800", "#661800"].map((colour, i) => (i > 6 ? solid(web3.metamask[i], colour) : fine(0.45, path(web3.metamask[i], colour)))),
    score: {
      ms: 1450,
      tracks: (how) => {
        const z = zest[how];
        const aside = (ms: number) => -ramp(ms, 60, 280) + 2 * ramp(ms, 500, 780) - ramp(ms, 1010, 1260), low = (ms: number) => 0.5 * dent(ms, 60, 520) - 0.8 * dent(ms, 480, 1000);
        // the nose is nearest, so it goes furthest, and the ears turn a little the other way
        const head = { at: () => ({}), bend: (x: number, y: number, ms: number): [number, number] => { const near = 1 - Math.hypot(x - 32, (y - 46) * 0.85) / 30; return [x + z * 6.4 * near * aside(ms), y + z * 3.4 * near * low(ms)]; } };
        const eye = (x: number) => ({ pivot: [x, 39.5] as [number, number], at: (ms: number) => ({ tall: 1 - 0.92 * dent(ms, 850, 990), wide: 1, x: z * 5 * 0.7 * aside(ms), y: z * 2.2 * low(ms) }) });
        return { "0": head, "1": head, "2": head, "3": head, "4": head, "5": head, "6": head, "7": eye(22.7), "8": eye(41.3) };
      },
    },
    art: { face: s("copper", 1, 1, "#............#/##..........##/###........###/####......####/##############/##############/##############/##############/.############./.############./..##########../...########.../....######...."), ears: d("coal", 1, 1, "2............2/22..........22/222........222/.222......222."), cheeks: d("copper", 3, 10, "5........5/55......55/.55....55."), chin: d("steel", 6, 10, "5555/5115/.55."), eyes: d("coal", 4, 7, "11....11/.1....1.") },
    act: { tracks: { "chin eyes cheeks": "0|2 x-1|6 x-1|8 x1|12 x1|14|20", ears: "0|2 x0|20", eyes: "0|10 s0|12|20", chin: "0|2 x-1 y1|6 x-1 y1|8 y-1|12 y-1|14|20" } },
  },
  // It fades into the wall, and is back with a boo
  phantomlogo: {
    label: "Phantom",
    draw: () => [dark("#ab9ff2"), path(web3.phantom[0], white), solid(web3.phantom[1], "#ab9ff2"), solid(web3.phantom[2], "#ab9ff2")],
    score: {
      ms: 1600,
      tracks: (how) => {
        const z = zest[how], boo = 640;
        const size = (ms: number) => 1 - 0.3 * (ramp(ms, 220, 460) - ramp(ms, boo, boo + 110, eased.out)) + 0.17 * z * dent(ms, boo + 30, boo + 330) - 0.05 * z * knock(ms, boo + 320, 2.6, 0.3);
        const seen = (ms: number) => 1 - 0.86 * (ramp(ms, 220, 460) - ramp(ms, boo - 10, boo + 80)), up = (ms: number) => -2.4 * Math.sin((ms / 1500) * 4 * Math.PI) * (1 - ramp(ms, 1200, 1500)) * ramp(ms, 0, 160);
        const eye = (x: number) => ({ pivot: [x, 26.6] as [number, number], at: (ms: number) => ({ x: (x - 32) * (size(ms) - 1), y: up(ms) - 5.4 * (size(ms) - 1), wide: 1 + 0.4 * z * dent(ms, boo, boo + 420), tall: (1 + 0.5 * z * dent(ms, boo, boo + 420)) * (1 - 0.9 * dent(ms, 90, 210)), seen: seen(ms) }) });
        return { "1": { pivot: [32, 32], at: (ms) => ({ wide: size(ms), y: up(ms), seen: seen(ms) }), bend: (x, y, ms) => { const low = clamp((y - 30) / 18), on = 1 - ramp(ms, 1200, 1550); return [x + 2.4 * z * on * low ** 1.5 * Math.sin(ms / 95 + y / 6) * ramp(ms, 0, 200), y + 1.8 * z * on * low * Math.sin(ms / 80 - x / 5) * ramp(ms, 0, 200)]; } }, "2": eye(37.9), "3": eye(44.8) };
      },
    },
    art: { tile: box("amethyst", 0, 0, 16, 16, 2), ghost: d("paper", 2, 3, ".....55555../...55555555./..555555555./.5555555555./.5555555555./55555555555./5555555555../555555555.../555.55.5..../.5....."), eyes: d("coal", 9, 6, "1.1/1.1") },
    act: { art: { wave: d("paper", 2, 3, ".....55555../...55555555./..555555555./.5555555555./.5555555555./55555555555./5555555555../555555555.../.55.555.5.../..5..5....") }, tracks: { ghost: "0|2 y-1 #wave|4 d.6|6 d.2|8 d.2|10 #wave y-1 ! cut|12 y-1|14 #wave|16|20", eyes: "0|2 y-1|4|5 s0|9 s0|10 y-1 cut|12 y-1|14|20" } },
  },
  // Connected: the signal rises twice, comes down, and the line below takes it
  walletconnectlogo: {
    label: "WalletConnect",
    draw: () => [dark("#3b99fc"), fine(0.65, path(web3.walletconnect[0], white)), fine(0.65, path(web3.walletconnect[1], white))],
    score: told(1450, {
      "1": "@32,30 0 | 100 y1.5 z.92 | 280 y-5 z1.14 s.15 out | 300 y3 z.6 s0 cut | 420 y0 z1 s1 out | 480 | 640 y-5 z1.14 s.15 out | 660 y-10 z1 s0 cut | 720 y-9 s1 | 860 y4.5 in | 960 y2.6 | 1200 bounce", "2": "@32,45 0 | 100 h.94 | 280 | 480 | 860 | 930 y2.6 h.86 w1.05 | 1070 y-1 h1.05 | 1270 bounce",
    }),
    art: { tile: box("sapphire", 0, 0, 16, 16, 2), arc: d("paper", 4, 4, "..5555../.55..55./5......5"), w: d("paper", 2, 7, "5....55....5/.5..5..5..5./..55....55..") },
    act: { tracks: { arc: "0|2 y-1|3 y-2 d.4|4 y1 s0|5 y1 s1 cut|6|8 y-1|9 y-2 d.4|10 y-3 s1 cut|12 y1 in|14|20", w: "0|12 y1|14|20" } },
  },
  // A coin comes in through the opening, and is kept
  coinbaselogo: {
    label: "Coinbase",
    draw: () => [dot(32, 32, 28, "#0052ff"), path(web3.coinbase[0], white)],
    score: told(1400, {
      "1": "@32,32 0 | 130 x-1.5 z1.04 | 430 x-1 | 510 x2.4 z.95 | 640 x-1 z1.02 | 800 | 900 z.92 | 1000 z1.07 out | 1200 bounce", "0": "@32,32 0 | 860 | 930 z.96 | 1030 z1.03 out | 1220 bounce",
      "a": "@32,32 120 x32 z.8 s0 | 190 x26 z1 s1 | 440 x-1.4 in | 540 x1.2 | 660 x0 | 800 z1.12 | 920 z.1 s1 in | 940 z.1 s0",
    }, () => [dot(32, 32, 6.2, white)]),
    art: { coin: coin("sapphire"), c: d("paper", 3, 3, "...5555.../.55555555./.555..555./555....55./55......../55......../555....55./.555..555./.55555555./...5555...") },
    act: { extra: { bit: d("paper", 6, 6, ".55./5555/5555/.55.") }, tracks: { bit: "2 x8|4 x5|6 x0 in|8 x1|10 !|11 d.5|13", c: "0|6 x-1|8|12 !|13|18" } },
  },
  // Under sail: it climbs a wave, tips over the top, and rides down
  opensealogo: {
    label: "OpenSea",
    draw: () => [dot(32, 32, 28, "#2081e2"), group("translate(0)", fine(0.6, path(web3.opensea[0], white)), fine(0.6, path(web3.opensea[1], white)))],
    score: {
      ms: 1600,
      tracks: (how) => {
        const z = zest[how], on = (ms: number) => ramp(ms, 0, 200) * (1 - ramp(ms, 1050, 1480)), wave = (ms: number) => Math.sin((ms / 760) * 2 * Math.PI);
        return { "1": { pivot: [32, 50], at: (ms) => ({ turn: -11 * z * on(ms) * wave(ms), y: -3.4 * z * on(ms) * Math.sin(((ms - 190) / 760) * 2 * Math.PI) - 0.6 * on(ms), x: 2.4 * z * on(ms) * wave(ms - 120) }) }, "1.0": { pivot: [22, 38], at: (ms) => ({ wide: 1 + 0.13 * z * on(ms) * wave(ms - 160), tall: 1 }) } };
      },
    },
    art: { coin: coin("sapphire"), ship: d("paper", 3, 3, "....5...../..5.55..../..5.555.../.55.555.../.55.555.../555.55..../....5....5/5555555555/.55555555./..555555..") },
    act: { tracks: { ship: "@8,12 0|2 r-10 y-1 cut|4 r-10 y-1|6 cut|8 r10 y1 cut|10 r10 y1|12 cut|14 r-6 cut|16 cut|20" } },
  },
  // Locked: the frame closes in on the key, and opens when it is pressed
  ledgerlogo: {
    label: "Ledger",
    draw: () => [dark(), ...web3.ledger.map((outline) => solid(outline, white))],
    score: told(1350, {
      "1": "@14,16 0 | 90 x-1.4 y-1.4 | 280 x6 y5.5 in | 400 x5 y4.5 | 660 x5.4 y5 | 830 x-1.6 y-1.6 out | 1040 bounce", "2": "@50,16 0 | 90 x1.4 y-1.4 | 280 x-6 y5.5 in | 400 x-5 y4.5 | 660 x-5.4 y5 | 830 x1.6 y-1.6 out | 1040 bounce", "3": "@14,48 0 | 90 x-1.4 y1.4 | 280 x6 y-5.5 in | 400 x5 y-4.5 | 660 x5.4 y-5 | 830 x-1.6 y1.6 out | 1040 bounce", "4": "@50,48 0 | 90 x1.4 y1.4 | 280 x-6 y-5.5 in | 400 x-5 y-4.5 | 660 x-5.4 y-5 | 830 x1.6 y1.6 out | 1040 bounce",
      "5": "@32,32 0 | 220 | 300 z.86 | 420 z.92 | 560 | 650 z.72 | 800 z1.12 out | 1000 bounce",
    }),
    art: { tile: box("coal", 0, 0, 16, 16, 2), a: d("paper", 2, 3, "5555/5.../5..."), b: d("paper", 10, 3, "5555/...5/...5"), c: d("paper", 2, 10, "5.../5.../5555"), e: d("paper", 10, 10, "...5/...5/5555"), l: d("paper", 7, 5, "5../5../5../5../5../555") },
    act: { tracks: { a: "0|2 x1 y1|4 x2 y1|10 x2 y1|12 x-1 y-1 cut|14|18", b: "0|2 x-1 y1|4 x-2 y1|10 x-2 y1|12 x1 y-1 cut|14|18", c: "0|2 x1 y-1|4 x2 y-1|10 x2 y-1|12 x-1 y1 cut|14|18", e: "0|2 x-1 y-1|4 x-2 y-1|10 x-2 y-1|12 x1 y1 cut|14|18", l: "0|8 y1|10 !|11|18" } },
  },
};
