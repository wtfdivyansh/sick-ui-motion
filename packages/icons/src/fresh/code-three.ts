import { dot, group, line, path, rect } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { code } from "../illustrated/code-paths";
import type { Shape } from "../illustrated/drawing";
import { dent, eased, ramp } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { behind } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff", pink = "#e10098";
const PLACES: [number, number][] = [[32, 9], [51.9, 20.5], [51.9, 43.5], [32, 55], [12.1, 43.5], [12.1, 20.5]];
const mark = (index: number, colour: string): Shape => path(code.three[index], colour);

/** A mark that stays filled in the outline version, where its edges would run together. */
const firm = (outline: string, colour: string): Shape => ({ ...path(outline, colour), solid: true });
/** A mark made of thin parts: its outline is drawn finer, so it stays open. */
const slim = (outline: string, colour: string): Shape => ({ ...path(outline, colour), pen: 0.55 });

/** The bars of Prettier by row: where each starts, how long it is and its colour. */
const [TEAL, PLUM, RED, SUN, GREY] = ["#56b3b4", "#bf85bf", "#ea5e5e", "#f7ba3e", "#b4b9c1"];
const ROWS: [number, number, string][][] = [
  [[0, 13, TEAL], [14, 7, GREY]], [[0, 4, RED], [5, 11, SUN], [17, 4, GREY]], [[0, 8, TEAL], [9, 5, PLUM], [15, 2, TEAL], [18, 3, GREY]], [[0, 3, SUN], [4, 2, TEAL], [7, 4, GREY], [12, 6, RED], [19, 2, GREY]],
  [[0, 6, PLUM], [7, 4, GREY], [12, 6, SUN], [19, 2, GREY]], [[0, 2, RED], [3, 4, SUN], [8, 9, TEAL], [18, 3, GREY]], [[0, 5, TEAL], [6, 5, RED], [12, 4, PLUM], [17, 4, GREY]], [[0, 2, PLUM], [3, 10, SUN], [14, 3, GREY], [18, 3, GREY]],
  [[0, 6, PLUM], [7, 3, GREY], [11, 10, GREY]], [[0, 3, TEAL], [4, 2, SUN], [7, 5, GREY], [13, 2, GREY], [16, 5, GREY]], [[0, 6, RED], [7, 7, GREY], [15, 6, GREY]],
];

/** Frameworks for apps and 3D, and the tools that keep code tidy. The marks are their owners' own and are not repainted. */
export const codeThree: FreshSet = {
  // Folded like paper: the lower flap closes and opens again
  kotlinlogo: {
    label: "Kotlin",
    draw: () => [path("M4 4H60L4 60Z", "#7f52ff"), group("rotate(-45 4 60)", path("M4 60H43.6V99.6Z", "#e2447e"))],
    score: told(1400, { "1.0": "@4,60 0 | 130 h1.05 | 400 h.03 in | 520 h.03 | 780 h1.14 out | 1020 bounce", "0": "@4,60 0 | 130 r-1.5 | 390 r5 z.97 | 540 r5 z.97 | 780 r-3 z1.02 out | 1020 bounce" }),
    art: { top: s("amethyst", 1, 1, "##############/#############./############../###########.../##########..../#########...../########....../#######......./######......../#####........./####........../###.........../##............/#............."), low: s("pink", 1, 8, "......##....../.....####...../....######..../...########.../..##########../.############./##############") },
    act: { tracks: { low: "@b 0|2 h.7 cut|4 h.4 cut|6 h.15 cut|9 h.4 cut|11 h.7 cut|13 cut !|15|24", top: "0|6 l1|9|24" } },
  },
  // Hot reload: every blade slides out along its own slant and back in
  flutterlogo: {
    label: "Flutter",
    draw: () => [path("M18 40.6L9.4 32L37.4 4H54.6Z", "#54c5f8"), path("M30.9 53.5L37.4 60H54.6L39.5 44.9Z", "#01579b"), path("M54.6 29.9H37.4L22.3 44.9L30.9 53.5Z", "#54c5f8"), path("M30.9 36.3L22.3 44.9L30.9 53.5L39.5 44.9Z", "#29b6f6")],
    score: told(1450, {
      "0": "@32,22 0 | 110 x-1.5 y1.5 | 290 x15 y-15 s0 in | 300 x-13 y13 s0 cut | 420 x-13 y13 s0 | 450 x-10 y10 s1 | 640 x1.6 y-1.6 out | 840 bounce",
      "2": "@38,42 0 | 170 x-1.5 y1.5 | 350 x15 y-15 s0 in | 360 x-13 y13 s0 cut | 520 x-13 y13 s0 | 550 x-10 y10 s1 | 740 x1.6 y-1.6 out | 940 bounce", "3": "@30.9,44.9 0 | 170 | 330 z.1 s0 in | 720 z.1 s0 | 740 z.3 s1 | 900 z1.14 out | 1080 bounce",
      "1": "@35,49 0 | 170 | 350 x9 y9 s0 in | 360 x-9 y-9 s0 cut | 700 x-9 y-9 s0 | 720 x-8 y-8 s1 | 900 x1.4 y1.4 out | 1100 bounce",
    }),
    art: { a: s("gem", 2, 0, "......#####/.....#####./....#####../...#####.../..#####..../.#####...../#####....../.###......./..#........"), b: s("gem", 5, 7, "....#####/...#####./..#####../.#####.../#####..../.###...../..#......"), c: s("sapphire", 8, 12, "##.../.###./..###") },
    act: { tracks: { a: "0|2 x2 y-2|4 s0|7 x-2 y2 s1|9 !|11|26", b: "0|4 x2 y-2|6 s0|10 x-2 y2 s1|12 !|14|26", c: "0|5 s0 cut|14 x-1 y-1 s1 cut|16 cut !|18|26" } },
  },
  // One query: it asks every node in turn, and the answer is drawn between them
  graphqllogo: {
    label: "GraphQL",
    draw: () => [line("M32 9L51.9 20.5V43.5L32 55L12.1 43.5V20.5Z", pink, 2.6), line("M32 9L51.9 43.5H12.1Z", pink, 2.6), ...PLACES.map(([x, y]) => dot(x, y, 5, pink))],
    score: told(1600, {
      "1": "0 | 70 | 260 d0 in | 261 d0 s0 cut | 860 d0 s0 | 861 d.02 s1 cut | 1240 d1 | 1400",
      ...Object.fromEntries(PLACES.map(([x, y], i) => [String(i + 2), `@${x},${y} 0 | ${100 + i * 110} | ${190 + i * 110} z1.5 out | ${330 + i * 110} z.9 | ${460 + i * 110} z1 | 1240 | 1310 z1.18 | 1470`])),
    }),
    art: { hex: d("pink", 2, 2, ".....33...../...33..33.../.33......33./3..........3/3..........3/3..........3/3..........3/3..........3/3..........3/3..........3/.33......33./...33..33.../.....33....."), tri: d("pink", 3, 3, "....33..../...3..3.../...3..3.../..3....3../..3....3../.3......3./.3......3./3........3/3333333333"), a: pane("ruby", 7, 0, 2, 3, 4), b: pane("ruby", 13, 4, 2, 2, 4), c: pane("ruby", 13, 11, 2, 2, 4), e: pane("ruby", 7, 14, 2, 2, 4), f: pane("ruby", 1, 11, 2, 2, 4), g: pane("ruby", 1, 4, 2, 2, 4) },
    act: { tracks: { tri: "0|2 s0 cut|20 b.4 s1 cut|22 b.7 cut|24 cut|30", a: "0|3 !|5|30", b: "0|6 !|8|30", c: "0|9 !|11|30", e: "0|12 !|14|30", f: "0|15 !|17|30", g: "0|18 !|20|30" } },
  },
  // Solid to wireframe: the faces close one by one and open again from the other corner
  threelogo: {
    label: "Three.js",
    draw: () => [dark(), mark(0, white), ...Array.from({ length: 16 }, (_, i) => mark(i + 1, "#000000"))].map((shape, i) => (i ? { ...shape, pen: i > 1 ? 1 : 0.5, solid: i > 1 } : shape)),
    score: {
      ms: 1500,
      tracks: (how) => {
        const spots = code.three.slice(1).map((outline) => { const n = outline.match(/-?[\d.]+/g)!.map(Number); return [(n[0] + n[2] + n[4]) / 3, (n[1] + n[3] + n[5]) / 3] as [number, number]; });
        return Object.fromEntries(spots.map(([x, y], i) => {
          const late = ((x + y - 26) / 40) * 330;
          return [String(i + 2), { pivot: [x, y] as [number, number], at: (ms: number) => { const shut = ramp(ms, 60 + late, 270 + late) - ramp(ms, 640 + late, 900 + late, zest[how] > 1 ? eased.over : eased.both); return { wide: Math.max(0.001, 1 - shut) }; } }];
        }));
      },
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), solid: d("paper", 3, 3, "555......./.55555..../.5555555../..55555555/..5555555./...55555../...5555.../....55..../....5....."), a: pane("coal", 5, 5, 1, 1, 2), b: pane("coal", 8, 5, 1, 1, 2), c: pane("coal", 6, 7, 1, 1, 2), e: pane("coal", 9, 7, 1, 1, 2), f: pane("coal", 7, 9, 1, 1, 2) },
    act: { tracks: { a: "0|2 s0 cut|14 s1 cut|26", b: "0|4 s0 cut|16 s1 cut|26", c: "0|4 s0 cut|16 s1 cut|26", e: "0|6 s0 cut|18 s1 cut|26", f: "0|8 s0 cut|20 s1 cut|26", solid: "0|10 !|12|26" } },
  },
  // Copied into your code: two strokes, wiped and drawn again
  shadcnlogo: {
    label: "shadcn/ui",
    draw: () => [dark(), line("M13.7 46.8L46.8 13.7", white, 3.9), line("M32.9 50.3L50.3 32.9", white, 3.9)],
    score: told(1250, { "1": "0 | 90 x-1.5 y1.5 | 320 x9 y-9 d0 in | 321 d0 s0 cut | 420 d0 s0 | 421 d.02 s1 cut | 720 d1 x1.4 y-1.4 out | 920 bounce", "2": "0 | 130 x-1 y1 | 330 x7 y-7 d0 in | 331 d0 s0 cut | 620 d0 s0 | 621 d.02 s1 cut | 840 d1 x1.4 y-1.4 out | 1040 bounce" }),
    art: { tile: box("coal", 0, 0, 16, 16, 2), long: d("paper", 3, 3, "........5/.......5./......5../.....5.../....5..../...5...../..5....../.5......./5........"), short: d("paper", 8, 8, "....5/...5./..5../.5.../5....") },
    act: { tracks: { long: "0|2 b.6 cut|4 b.3 cut|6 s0 cut|9 b-.3 s1 cut|11 b-.6 cut|13 cut|22", short: "0|3 b.5 cut|5 s0 cut|15 b-.5 s1 cut|17 cut !|19|22" } },
  },
  // The cover opens on a page, and the ribbon flips up as it shuts
  storybooklogo: {
    label: "Storybook",
    draw: () => [group("translate(0)", path(code.storybook[0], "#ff4785"), path(code.storybook[1], white), path(code.storybook[2], white))],
    score: told(1500, {
      "0": "@10,32 0 | 110 w1.03 | 430 w.2 k-5 in | 700 w.16 k-6 | 960 w1.05 in | 1140 bounce", "a": "@10,32 40 | 420 x1 | 700 x1 | 980", "b": "@16,24 300 d0 | 420 d0 | 640 d1 | 960 d1 | 980 d1",
      "0.1": "@45.5,5 0 | 940 | 1030 h1.3 | 1130 h.8 | 1300 bounce",
    }, () => [behind(0, path("M11.4 7.4L51.6 5.6V58.4L12.6 56.6Z", "#f3e9ee")), behind(0, group("translate(0)", line("M24 21H44M24 30H44M24 39H36", "#e0b3c6", 3)))]),
    art: { cover: s("pink", 2, 1, "############/############/############/############/############/############/############/############/############/############/############/############/############/.###########"), rib: d("paper", 11, 0, "55/55/55"), s: d("paper", 5, 4, ".555./5...5/5..../.555./....5/5...5/.555.") },
    act: { extra: { _page: box("paper", 3, 1, 11, 14, 0) }, tracks: { "cover s rib": "@3,15 0|2 w.7 cut|4 w.4 cut|6 w.2 cut|14 w.2 cut|16 w.5 cut|18 cut !|20|26", _page: "1|18 cut" } },
  },
  // The rule turns against its frame until both line up
  eslintlogo: {
    label: "ESLint",
    draw: () => [{ ...path(code.eslint[0], "#4b32c3"), attrs: { d: code.eslint[0], fill: "#4b32c3", fillRule: "evenodd" } }, path(code.eslint[1], "#8080f2")],
    score: told(1500, { "0": "@32,32 0 | 150 r-14 z.97 | 780 r374 | 1000 r360 bounce", "1": "@32,32 0 | 150 r12 z.9 | 460 r-170 z.66 | 780 r-376 z1.12 | 1020 r-360 bounce" }),
    art: { ring: d("amethyst", 0, 1, "....33333333..../...3333333333.../...33......33.../..33........33../.33..........33./.33..........33./33............33/33............33/.33..........33./.33..........33./..33........33../...33......33.../...3333333333.../....33333333...."), core: s("sapphire", 5, 5, ".####./######/######/######/######/.####.") },
    act: { fx: "ring 16 8,8 amethyst 7", tracks: { ring: "@c 0|2 r30 cut|4 r60 cut|6 r90 cut|8 r120 cut|10 r150 cut|12 r180 cut|14 cut !|16|26", core: "@c 0|2 w.8 h.8 cut|12 w.6 h.6 cut|14 w1.2 h1.2 cut|16|26" } },
  },
  // Messy lines, saved: row by row they snap back to the margin
  prettierlogo: {
    label: "Prettier",
    draw: () => ROWS.map((row, y) => group("translate(0)", ...row.map(([x, length, colour]) => rect(4 + x * 2.667, 4 + y * 5.333, length * 2.667, 2.667, 1.1, colour)))),
    score: told(1650, Object.fromEntries(ROWS.map((_, y) => {
      const off = [6, -5, 9, 3, -7, 8, -3, 6, -8, 4, -5][y], at = 470 + y * 62;
      return [String(y), `0 | ${60 + y * 12} | ${270 + y * 12} x${off} | ${at} x${off} | ${at + 110} x${-off * 0.16} out | ${at + 280} bounce`];
    }))),
    art: { a: d("gem", 1, 1, "333333333.55"), b: d("gold", 1, 3, "33.3333333"), c: d("amethyst", 1, 5, "33333.333.33"), e: d("ruby", 1, 7, "33.33333"), f: d("gem", 1, 9, "3333.33333.3"), g: d("gold", 1, 11, "3.333333"), h: d("pink", 1, 13, "33333.33") },
    act: { tracks: { a: "0|2 x2|9 x2|10 !|12|28", b: "0|2 x-1|11 x-1|12 !|14|28", c: "0|3 x2|13 x2|14 !|16|28", e: "0|3 x3|15 x3|16 !|18|28", f: "0|4 x-1|17 x-1|18 !|20|28", g: "0|4 x3|19 x3|20 !|22|28", h: "0|5 x1|21 x1|22 !|24|28" } },
  },
  // Three electrons run once round the core, each a little behind the last
  electronlogo: {
    label: "Electron",
    draw: () => [rect(4, 4, 56, 56, 28, "#2b2e3a"), ...code.electron.map((outline, i) => ({ ...path(outline, "#9feaf9"), pen: i < 6 ? 0.5 : 1 }))],
    score: told(1650, {
      "1": "@32,32 0 | 140 r-10 | 900 r368 | 1140 r360 bounce", "2": "@32,32 0 | 170 r-10 | 980 r368 | 1220 r360 bounce", "3": "@32,32 0 | 200 r-10 | 1060 r368 | 1300 r360 bounce", "4 5 6": "@32,32 0 | 140 r8 z.98 | 900 r-368 z.94 | 1200 r-360 bounce",
      "7": "@32,32 0 | 140 z.7 | 420 z1.5 out | 760 z1.3 | 940 z.85 | 1140 bounce",
    }),
    art: { disc: disc("coal", 0, 0, 16), x: d("gem", 3, 3, "33......33/3.3....3.3/.3.3..3.3./...3333.../...3..3.../...3..3.../...3333.../.3.3..3.3./3.3....3.3/33......33"), core: pane("gem", 7, 7, 2, 2, 6), e: pane("paper", 7, 1, 2, 2, 6), f: pane("paper", 2, 10, 2, 2, 6), g: pane("paper", 12, 10, 2, 2, 6) },
    act: { tracks: { e: "0|3 x5 y3|6 x5 y9|9 y11|12 x-5 y9|15 x-5 y3|18|26", f: "0|3 x5 y2|6 x10 y0|9 x10 y-6|12 x5 y-9|15 x0 y-6|18|26", g: "0|3 y-6|6 x-5 y-9|9 x-10 y-6|12 x-10 y0|15 x-5 y2|18|26", core: "0|4 l1|18 !|20|26" } },
  },
  // One way round: an action, the store, the view, in three clicks
  reduxlogo: {
    label: "Redux",
    draw: () => code.redux.map((outline) => slim(outline, "#764abc")),
    score: {
      ms: 1500,
      tracks: (how) => {
        const clicks = [70, 430, 790], z = zest[how];
        const loop = (late: number) => ({ pivot: [32, 34.6] as [number, number], at: (ms: number) => ({ turn: 120 * clicks.reduce((n, at) => n + ramp(ms, at + late, at + late + 310, z > 1 ? eased.over : eased.both), 0), wide: 1 - 0.1 * z * clicks.reduce((n, at) => n + dent(ms, at + late, at + late + 310), 0) }) });
        return { "0": loop(0), "1": loop(26), "2": loop(52) };
      },
    },
    art: { a: d("amethyst", 1, 8, ".#........./#........##/#........#./#.......#../#......##../.#...##..../..###......"), b: d("amethyst", 6, 5, ".#......./#####..../.....##../.......#./........#/........#/........#/........#/.......#./....###.."), c: d("amethyst", 4, 1, "...##.../.##..##./.#....#./#......#/#......./#......./#......./#......./##....../.##...../.##.....") },
    act: { fx: "ring 20 8,9 amethyst 6", tracks: { a: "0|3 l1|5|26", b: "0|8 l1|10|26", c: "0|13 l1|15|26", all: "@c 0|18 !|20|26" } },
  },
};
