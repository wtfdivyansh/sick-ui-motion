import { dot, group, line, path, rect } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { code } from "../illustrated/code-paths";
import type { Shape } from "../illustrated/drawing";
import { dent, eased, ramp } from "../illustrated/score";
import { mascots } from "../illustrated/stories/mascots";
import { zest } from "../illustrated/stories/post";
import { told } from "../illustrated/told";
import { box, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff", orange = "#f03c2e";
const LOOP: [number, number][] = [[32, 5.4], [54.9, 18.7], [54.9, 45.3], [32, 58.6], [9.1, 45.3], [9.1, 18.7]];

/** A mark that stays filled in the outline version, where its edges would run together. */
const firm = (outline: string, colour: string): Shape => ({ ...path(outline, colour), solid: true });
/** A mark made of thin parts: its outline is drawn finer, so it stays open. */
const slim = (outline: string, colour: string): Shape => ({ ...path(outline, colour), pen: 0.55 });

/** Languages, runtimes and version control. The marks are their owners' own and are not repainted. */
export const codeTwo: FreshSet = {
  // The shield is opened like a page, and the 5 is marked up bar by bar
  htmllogo: {
    label: "HTML5",
    draw: () => [path(code.html[0], "#e44d26"), { ...path(code.html[1], "#f16529"), pen: 0 }, firm(code.html[2], "#ebebeb"), firm(code.html[3], "#ebebeb"), firm(code.html[4], white), firm(code.html[5], white)],
    score: told(1500, {
      "0": "@32,60 0 | 120 h.96 | 420 h1.02 out | 620 | 760 h.96 | 960 bounce", "1": "@32,32 0 | 120 | 390 w.06 in | 640 w1.1 out | 860 bounce",
      "2": "@32,20 0 | 180 z.8 s0 in | 660 z.8 s0 | 661 w.1 s1 cut | 860 w1.06 out | 1000", "4": "@32,20 0 | 180 z.8 s0 in | 580 z.8 s0 | 581 w.1 s1 cut | 760 w1.06 out | 900",
      "5": "@32,35 0 | 180 z.8 s0 in | 760 z.8 s0 | 761 h.1 s1 cut | 980 h1.05 out | 1120", "3": "@32,44 0 | 180 z.8 s0 in | 900 z.8 s0 | 901 w.1 s1 cut | 1080 w1.08 out | 1220",
    }),
    art: { back: s("copper", 1, 0, "##############/##############/##############/##############/##############/.############./.############./.############./.############./.############./.############./.############./..##########../..##########../...########.../.....####....."), top: d("paper", 4, 3, "55555555/55....../55......"), mid: d("paper", 4, 6, "55555555/......55/......55"), low: d("paper", 4, 9, "55....55/55....55/.555555./...55...") },
    act: { tracks: { back: "@c 0|2 w.7 cut|4 w.3 cut|6 w.7 cut|8|28", top: "0|2 s0 cut|9 s0|10 s1 a.4 cut|12 cut|28", mid: "0|2 s0 cut|13 s0|14 s1 b.4 cut|16 cut|28", low: "0|2 s0 cut|17 s0|18 s1 b.4 cut|20 cut !|22|28" } },
  },
  // A cascade: C, S and S fall into place, each a beat after the one before it
  csslogo: {
    label: "CSS",
    draw: () => [rect(4, 4, 56, 56, 9, "#663399"), ...[1, 2, 3].map((i) => firm(code.css[i], white))],
    score: told(1500, {
      "1": "@24,55.5 0 | 130 y-4 in | 270 y-22 s0 in | 300 y-24 s0 | 350 y-20 s1 | 540 h.72 w1.16 in | 660 y-3.6 h1.06 out | 780 h.94 in | 960 bounce", "2": "@36.8,55.5 0 | 190 y-4 in | 330 y-22 s0 in | 430 y-24 s0 | 480 y-20 s1 | 670 h.72 w1.16 in | 790 y-3.6 h1.06 out | 910 h.94 in | 1090 bounce",
      "3": "@49.4,55.5 0 | 250 y-4 in | 390 y-22 s0 in | 560 y-24 s0 | 610 y-20 s1 | 800 h.72 w1.16 in | 920 y-3.6 h1.06 out | 1040 h.94 in | 1220 bounce", "0": "@32,60 0 | 520 | 570 h.985 | 640 | 650 | 700 h.985 | 770 | 780 | 830 h.985 | 940",
    }),
    art: { tile: box("amethyst", 0, 0, 16, 16, 2), a: d("paper", 2, 9, "555/5../5../5../555"), b: d("paper", 6, 9, "555/5../555/..5/555"), c: d("paper", 10, 9, "555/5../555/..5/555") },
    act: { fx: "dust 10 3,14 paper 3 | dust 13 7,14 paper 3 | dust 16 11,14 paper 3", tracks: { a: "0|2 y-3 s0|7 y-5 s1|9 y-2|10 !|12|28", b: "0|3 y-3 s0|10 y-5 s1|12 y-2|13 !|15|28", c: "0|4 y-3 s0|13 y-5 s1|15 y-2|16 !|18|28" } },
  },
  // The event loop: a request runs once round the hexagon, and the S answers it
  nodelogo: {
    label: "Node.js",
    draw: () => [slim(code.node[0], "#5fa04e"), slim(code.node[1], "#5fa04e")],
    score: {
      ms: 1500,
      cast: () => [dot(32, 5.4, 4.4, "#b8e986")],
      tracks: (how) => {
        const z = zest[how], went = (ms: number) => 6 * ramp(ms, 130, 1000, eased.soft);
        return {
          "a": { at: (ms) => { const t = went(ms), i = Math.floor(t), u = t - i, [ax, ay] = LOOP[i % 6], [bx, by] = LOOP[(i + 1) % 6], size = Math.max(0.001, ramp(ms, 30, 130) * (1 - ramp(ms, 1000, 1090))); return { x: ax + (bx - ax) * u - 32, y: ay + (by - ay) * u - 5.4, wide: size, seen: ms > 30 && ms < 1090 ? 1 : 0 }; } },
          "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.05 * z * dent(ms, 30, 230) + 0.07 * z * dent(ms, 1000, 1240) }) },
          "1": { pivot: [35.7, 44], at: (ms) => { const j = dent(ms, 980, 1130); return { y: -5.5 * z * dent(ms, 1050, 1290), tall: 1 - 0.18 * j, wide: 1 + 0.12 * j }; } },
        };
      },
    },
    art: { hex: d("leaf", 1, 0, "......33....../....33..33..../..33......33../33..........33/3............3/3............3/3............3/3............3/3............3/3............3/3............3/3............3/33..........33/..33......33../....33..33..../......33......"), j: d("leaf", 5, 5, "..3/..3/..3/..3/..3/33."), s: d("leaf", 9, 5, ".33/3../.3./..3/..3/33.") },
    act: { extra: { req: pane("gold", 7, 0, 2, 2, 6) }, tracks: { req: "1|5 x6 y3|9 x6 y11|13 y14|17 x-6 y11|21 x-6 y3|25", s: "0|24|25 y-1 !|27 y-2|29|32", hex: "0|24 l1|26|32" } },
  },
  bunlogo: {
    label: "Bun",
    draw: () => [group("translate(0)", path(code.bun[0], "#fbf0df"), ...[1, 2, 3, 4].map((i) => path(code.bun[i], "#ccbea7")), path(code.bun[5], "#1a1a1a"), path(code.bun[6], "#1a1a1a"), path(code.bun[7], "#b71422"))],
    score: mascots.bunlogo,
    art: { bun: s("bone", 1, 1, "......##....../.....####...../...########.../.############./.############./##############/##############/##############/##############/##############/##############/.############./...########.../.....####....."), folds: d("clay", 6, 1, "..3.3/.3..3/3..3."), eyes: d("coal", 4, 7, "22....22/22....22"), mouth: d("ruby", 7, 10, "33/3.") },
    act: { extra: { _legs: d("clay", 4, 13, "..3..3../..3..3../..33.33.") }, art: { apart: d("clay", 4, 13, ".3....3./3......3/33.....33"), together: d("clay", 4, 13, "...33.../...33.../...3333.") }, tracks: { all: "0|2 h.85 cut|4 cut|24|26 h.85 hold|28 hold|32", "bun folds eyes mouth": "0|4 y-3|6 y-2|8 y-3|10 y-2|12 y-3|14 y-2|16 y-3|18 y-2|20 y-3|22 y-2|24|32", _legs: "4 #apart|6 #apart|7 #together hold|8 #together|9 #apart hold|10 #apart|11 #together hold|12 #together|13 #apart hold|14 #apart|15 #together hold|16 #together|17 #apart hold|18 #apart|19 #together hold|20 #together|22 #apart|23", eyes: "0|6 b.5 hold|22 b.5|24 hold|26 b.5 hold|28 hold|32" } },
  },
  // It strikes: gone in a flash, and down again before you see it move
  vitelogo: {
    label: "Vite",
    draw: () => [path(code.vite[0], "#9135ff")],
    score: told(1250, {
      "0": "@32,59 0 | 150 y-3 r4 h1.03 out | 250 x6 y-34 h1.3 w.8 s0 in | 360 x8 y-44 h1.4 w.7 s0 | 400 x7 y-34 h1.4 w.8 s1 | 480 y1 h.88 w1.1 in | 560 y-2 r-4 h1.05 | 640 y0 r3 | 860 bounce",
      "a": "@32,32 476 | 477 z1.04 cut | 540 z1.1 | 720 z1.34 s0 out", "b": "@32,59 380 x7 y-30 s0 | 420 x5 y-22 s.6 | 480 y0 s.5 in | 580 s0",
    }, () => [{ ...path(code.vite[0], "none", "#ffc83d", 2.4) }, path(code.vite[0], "#ffd45c")]),
    art: { bolt: s("amethyst", 1, 1, "...#########../..##########../.##########.../##########..../##########..../.....#########/.....########./....#########./...#########../...########.../.......###..../.......###..../.......##...../.......#......") },
    act: { fx: "zap 10 8,14 gold 5", tracks: { bolt: "0|2 y-1|4 y-8 s0 in|8 y-8 s0|9 y-3 s1 cut|10 cut !|12 x-1|13 x1|14|24" } },
  },
  // Commit, branch, commit: the line grows from dot to dot
  gitlogo: {
    label: "Git",
    draw: () => [group("translate(32 32) rotate(45)", rect(-20.85, -20.85, 41.7, 41.7, 3.6, orange)), line("M24.4 12.7L32.3 20.6V43.9", white, 3.6), line("M32.3 20.6L43.9 32.2", white, 3.6), dot(32.3, 20.6, 4.3, white), dot(32.3, 43.9, 4.3, white), dot(43.9, 32.2, 4.3, white)],
    score: told(1550, {
      "0": "@32,32 0 | 130 z.94 | 380 z1.03 out | 560 | 1160 | 1230 z1.04 | 1400",
      "1": "0 | 80 | 220 d0 in | 221 d0 s0 cut | 330 d0 s0 | 331 d.02 s1 cut | 480 d.32 | 760 d1 | 900", "2": "0 | 80 | 200 d0 in | 201 d0 s0 cut | 820 d0 s0 | 821 d.02 s1 cut | 1040 d1 | 1100",
      "3": "@32.3,20.6 0 | 60 | 200 z.01 in | 460 z.01 | 580 z1.35 out | 760 bounce", "4": "@32.3,43.9 0 | 40 | 170 z.01 in | 720 z.01 | 840 z1.35 out | 1020 bounce", "5": "@43.9,32.2 0 | 20 | 150 z.01 in | 1000 z.01 | 1120 z1.4 out | 1310 bounce",
    }),
    art: { body: s("ruby", 0, 0, ".......##......./......####....../.....######...../....########..../...##########.../..############../.##############./################/################/.##############./..############../...##########.../....########..../.....######...../......####....../.......##......."), trunk: d("paper", 5, 2, "5../.5./..5/..5/..5/..5/..5/..5/..5/..5"), limb: d("paper", 8, 5, "5../.5./..5"), a: pane("paper", 7, 4, 2, 2, 6), b: pane("paper", 7, 11, 2, 2, 6), c: pane("paper", 10, 7, 2, 2, 6) },
    act: { tracks: { trunk: "0|3 s0 cut|6 b.3 s1 cut|8 b.3|10 b.6 cut|12 cut|30", a: "0|2 s0 cut|8 s1 cut !|10|30", b: "0|2 s0 cut|14 s1 cut !|16|30", limb: "0|3 s0 cut|17 b.4 s1 cut|19 cut|30", c: "0|2 s0 cut|20 s1 cut !|22|30" } },
  },
  // Two snakes slither apart, blink at each other and wind together again
  pythonlogo: {
    label: "Python",
    draw: () => [group("translate(0)", path(code.python[0], "#3776ab"), path(code.python[1], white)), group("translate(0)", path(code.python[2], "#ffd43b"), path(code.python[3], white))],
    score: {
      ms: 1550,
      tracks: (how) => {
        const z = zest[how], part = (ms: number) => ramp(ms, 60, 480) - ramp(ms, 780, 1130, eased.in) - 0.16 * dent(ms, 1120, 1300);
        const snake = (way: number) => ({ at: (ms: number) => ({ x: way * 3.2 * part(ms), y: way * 4.4 * part(ms) }), bend: (x: number, y: number, ms: number): [number, number] => { const wave = 1.5 * z * dent(ms, 40, 1180); return [x + wave * Math.sin(y / 6.4 - ms / 88), y + 0.5 * wave * Math.sin(x / 7 - ms / 88)]; } });
        const blink = (x: number, y: number) => ({ pivot: [x, y] as [number, number], at: (ms: number) => ({ tall: 1 - 0.9 * dent(ms, 560, 690) }) });
        return { "0.0": snake(-1), "1.0": snake(1), "0": { at: () => ({}) }, "0.1": { ...blink(24.4, 10.6), at: (ms) => ({ x: -3.2 * part(ms), y: -4.4 * part(ms), tall: 1 - 0.9 * dent(ms, 560, 690) }) }, "1.1": { ...blink(39.6, 53.4), at: (ms) => ({ x: 3.2 * part(ms), y: 4.4 * part(ms), tall: 1 - 0.9 * dent(ms, 560, 690) }) } };
      },
    },
    art: { blue: s("sapphire", 1, 1, "....######./...########/...########/.##########/###########/###########/##########./###......../###......../###......../.##........"), gold: s("gold", 4, 4, "........##./........###/........###/........###/.##########/###########/###########/##########./########.../########.../.######...."), e1: pane("paper", 5, 2, 1, 1, 6), e2: pane("paper", 10, 13, 1, 1, 6) },
    act: { tracks: { "blue e1": "0|3 x-1|5 x-1 y-1|15 x-1 y-1|17 !|19|26", "gold e2": "0|3 x1|5 x1 y1|15 x1 y1|17 !|19|26", "e1+": "0|9 s0 cut|11 s1 cut|26", "e2+": "0|9 s0 cut|11 s1 cut|26" } },
  },
  // The cog ratchets round, tooth by tooth, while the R keeps still
  rustlogo: {
    label: "Rust",
    draw: () => [dark(), group("translate(0)", path(code.rust[0], white), ...[1, 2, 3, 4, 5].map((i) => path(code.rust[i], "#000000"))), path(code.rust[6], "#000000"), path(code.rust[7], "#000000")].map((shape) => ({ ...shape, ...(shape.tag === "path" && { pen: 0.6 }) })),
    score: {
      ms: 1500,
      tracks: (how) => ({ "1": { pivot: [32, 32], at: (ms) => ({ turn: 60 * [70, 240, 410, 580, 750, 920].reduce((n, at) => n + ramp(ms, at, at + 165, zest[how] > 1 ? eased.over : eased.both), 0) }) } }),
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), cog: d("paper", 2, 2, "..5..5..5.../.5555555555./..55....55../555......555/.55......55./555......555/555......555/.55......55./555......555/..55....55../.5555555555./...5..5..5.."), r: d("paper", 5, 5, "55555./5....5/55555./5..5../5...55") },
    act: { tracks: { cog: (step) => (step > 0 && step < 22 && step % 4 < 2 ? { g: "...5..5..5../.5555555555./555.....555./.55......55./555......555/.55......55./.55......55./555......555/.55......55./.555.....555/.5555555555./..5..5..5...".split("/") } : 0), r: "0|22 !|24|28" } },
  },
  // Go: the letters lean back, shoot forward and brake, with the wind trailing behind
  gologo: {
    label: "Go",
    draw: () => code.go.map((mark) => slim(mark, "#00add8")),
    score: told(1350, {
      "3": "@27,43 0 | 190 x-4 k-7 w.94 | 400 x7 k13 out | 560 x5 k5 | 640 x4 k-8 | 860 bounce", "4": "@46,43 0 | 160 x-4 k-7 w.94 | 370 x7 k13 out | 530 x5 k5 | 610 x4 k-8 | 830 bounce",
      "0": "@14,32 0 | 170 x2 w.3 | 400 x5 w1.5 out | 620 x-3 w1.1 | 820 bounce", "1": "@14,32 0 | 210 x2 w.3 | 450 x5 w1.4 out | 670 x-3 w1.1 | 870 bounce", "2": "@14,32 0 | 250 x2 w.2 | 500 x5 w1.7 out | 720 x-3 w1.1 | 920 bounce",
    }),
    art: { l: d("gem", 0, 6, ".3/33/.3"), g: d("gem", 3, 5, ".3333./33..../33..../33.333/33..33/.3333."), o: d("gem", 10, 5, ".3333./33..33/33..33/33..33/33..33/.3333.") },
    act: { fx: "windright 5 1,6 gem 4 | windright 7 1,10 gem 4", tracks: { "g o": "0|3 x-1|5 x2 k1|8 x2 k1|10 x1 k-1|12|22", l: "0|3 a-.4 cut|5 x1 cut|9 x-1|12|22" } },
  },
  // The bird beats its wings, dives and comes up in a swoop
  swiftlogo: {
    label: "Swift",
    draw: () => [rect(4, 4, 56, 56, 13, "#f05138"), path(code.swift[1], white)],
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how], fly = (ms: number) => ramp(ms, 0, 160) * (1 - ramp(ms, 1020, 1260));
        return { "1": { pivot: [36, 34], at: (ms) => { const a = 2 * Math.PI * ramp(ms, 160, 1080, eased.soft); return { x: 5 * Math.sin(a), y: 5 * (1 - Math.cos(a)) - 9 * dent(ms, 480, 1100), turn: -17 * Math.sin(a - 0.5) * fly(ms), wide: 1 - 0.1 * dent(ms, 420, 1060) }; }, bend: (x, y, ms) => { const wing = Math.max(0, 34 - x) / 20; return [x, y + 3.6 * z * fly(ms) * wing * wing * Math.sin(ms / 62)]; } } };
      },
    },
    art: { tile: box("copper", 0, 0, 16, 16, 2), bird: s("paper", 3, 4, ".......#../.#.#...##./..###..##./...###.##./....######/.....####./##########/.#########/...####...") },
    act: { tracks: { bird: "0|2 y1|4 x1 y2|6 x2 y1|8 x2 y-1|10 x1 y-2|12 y-1|14|24" } },
  },
};
