import { box, burst, form, group, line, path, pearl, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, geo, geoPart, pane, s } from "../pixel/art/kit";
import { round } from "../pixel/acts/shapes";
import type { FreshSet } from "./kind";

export const gitOne: FreshSet = {
  closedpr: {
    label: "Closed pull request",
    draw: (p) => [tube(p.slate, "M14 14V50", 7.5), tube(p.slate, "M50 50V31", 7.5), group("translate(0)", tube(p.red, "M42.5 7.5L57.5 22.5", 9), tube(p.red, "M57.5 7.5L42.5 22.5", 9)), pearl(14, 13, 7.6, p.blue), pearl(14, 51, 7.6, p.blue), pearl(50, 51, 7.6, p.red)],
    score: told(1100, { "1": "@50,50 0 | 110 h.15 in | 300 h1.5 out | 400 h.8 in | 620 bounce", "2.0": "@50,15 0 | 100 z0 in | 380 z0 | 470 z1.4 out | 640 bounce", "2.1": "@50,15 0 | 100 z0 in | 470 z0 | 560 z1.4 out | 730 bounce", "3 4": "0 | 400 | 460 x-2 | 640 bounce", "5": "0 | 100 y1.5 | 260 y-3 | 400 y2 in | 640 bounce" }),
    art: { left: pane("steel", 3, 5, 2, 7, 3), right: pane("steel", 11, 8, 2, 4, 3), a: disc("sapphire", 1, 1, 5), b: disc("sapphire", 1, 10, 5), c: disc("ruby", 10, 10, 5), x: s("ruby", 9, 2, "##..##/.####./..##../.####./##..##") },
    act: { fx: "hit 8 12,4 ruby 5", tracks: { x: "0|2 s0|6 y-2|8 !|10|18", right: "@b 0|2 h.5 cut|4 cut|18", "x+ c": "0|10 x1|11 x-1|12|18", c: "0|8 !|10|18" } },
  },
  draftpr: {
    label: "Draft pull request",
    draw: (p) => [tube(p.slate, "M14 14V50", 7.5), pearl(14, 13, 7.6, p.blue), pearl(14, 51, 7.6, p.blue), pearl(50, 13, 4.4, p.slate), pearl(50, 25, 4.4, p.slate), pearl(50, 37, 4.4, p.slate), pearl(50, 51, 7.6, p.slate)],
    score: told(1200, { "6": "@50,51 0 | 130 z.8 | 280 z1.2 out | 460 bounce", "5": "@50,37 0 | 120 z0 in | 240 z0 | 360 z1.6 out | 560 bounce", "4": "@50,25 0 | 120 z0 in | 360 z0 | 480 z1.6 out | 680 bounce", "3": "@50,13 0 | 120 z0 in | 480 z0 | 600 z1.6 out | 800 bounce" }),
    art: { left: pane("steel", 3, 5, 2, 7, 3), a: disc("sapphire", 1, 1, 5), b: disc("sapphire", 1, 10, 5), c: disc("steel", 10, 10, 5), p1: s("steel", 11, 7, "##"), p2: s("steel", 11, 4, "##"), p3: s("steel", 11, 1, "##") },
    act: { tracks: { c: "0|2 !|4|18", p1: "0|2 s0|4 !|6 y-1|8|18", p2: "0|2 s0|6 !|8 y-1|10|18", p3: "0|2 s0|8 !|10 y-1|12|18" }, fx: "twinkle 12 12,2 gem 3" },
  },
  mergequeue: {
    label: "Merge queue",
    draw: (p) => [tube(p.slate, "M5 34H48", 7.5), tube(p.slate, "M50 9V56", 7.5), pearl(9, 34, 6.4, p.gold), pearl(27, 34, 6.4, p.gold), pearl(50, 34, 8.6, p.green)],
    score: told(1200, { "4": "@50,34 0 | 160 y3 | 380 y-26 z.6 s0 in | 385 z.7 x-23 s0 cut | 390 x-23 z.74 cut | 620 x2 z1 | 800 bounce", "3": "@27,34 0 | 389 | 390 x-18 cut | 660 x2 | 800 bounce", "2": "@9,34 0 | 389 | 390 z0 x-4 cut | 480 z0 x-4 | 700 z1.2 out | 860 bounce", "1": "0 | 600 | 660 x2 | 860 bounce" }),
    art: { lane: pane("steel", 1, 7, 11, 2, 3), trunk: pane("steel", 11, 1, 2, 14, 3), q1: disc("gold", 0, 6, 4), q2: disc("gold", 5, 6, 4), on: disc("leaf", 9, 5, 6) },
    act: { fx: "hit 10 12,8 leaf 6 | windup 4 12,4 leaf", tracks: { on: "0|2 y1|4 y-3|6 y-6|7 s0|8 s0|10 !|12|18", q2: "0|4|6 x2|8 x4 leaf|9 s0|10 x-5|12|18", q1: "0|4|6 x2|8 x4|9 x5|10 s0|12 x-1|14|18" } },
  },
  openissue: {
    label: "Open issue",
    draw: (p) => [tube(p.green, "M32 10C44 10 54 20 54 32C54 44 44 54 32 54C20 54 10 44 10 32C10 20 20 10 32 10Z", 9.5), pearl(32, 32, 7.4, p.green)],
    score: told(1100, { "1": "@32,39 0 | 100 h.75 w1.2 | 330 y-9 h1.15 w.9 out | 480 y8 in | 530 y8.5 h.7 w1.3 | 700 y-3 out | 860 bounce", "0": "@32,54 0 | 470 | 540 y2 h.95 w1.03 | 800 bounce" }),
    art: { rim: { ...geoPart("leaf", geo(0, (u, v) => Math.abs(Math.hypot(u, v) - 5.6) < 1.1, 8, 8)) }, core: disc("leaf", 6, 6, 4) },
    act: { fx: "ring 8 8,8 leaf 9", tracks: { core: "0|2 y-2|4 y-2|6 y2|8 !|10|18", rim: "0|6 y1|8 l1|10|18" } },
  },
  closedissue: {
    label: "Closed issue",
    draw: (p) => [tube(p.violet, "M32 10C44 10 54 20 54 32C54 44 44 54 32 54C20 54 10 44 10 32C10 20 20 10 32 10", 9.5), tube(p.violet, "M23 32.5L29.5 39L41.5 26", 9)],
    score: told(1200, { "0": "@32,32 0 | 60 d0 cut | 480 d1 r0 | 620 z1.08 | 860 bounce", "1": "@32,33 0 | 60 d0 cut | 440 d0 | 660 d1 out | 740 z1.18 | 940 bounce" }),
    art: { rim: { ...geoPart("amethyst", geo(0, (u, v) => Math.abs(Math.hypot(u, v) - 5.6) < 1.1, 8, 8)) }, tick: d("amethyst", 5, 6, ".....5/....55/5..55./5555../.55...") },
    act: { fx: "hit 12 8,8 amethyst 5", tracks: { rim: round(2, 9), tick: "@l 0|2 s0|10 a.35 cut|12 a1 cut !|14|18" } },
  },
  cherrypick: {
    label: "Cherry-pick",
    draw: (p) => [group("translate(0)", line("M35 9Q22 20 19.5 38", p.lime.line, 4.6), pearl(19, 47, 11, p.red)), group("translate(0)", line("M35 9Q42 22 45 37", p.lime.line, 4.6), pearl(45, 46, 11, p.red)), form(p.lime, "M35 10Q42 1 57 6Q52 18 35 10Z", "M42 8L49 7.5")],
    score: told(1300, { "1": "@35,9 0 | 130 h.94 | 320 h1.22 r-3 out | 430 h.86 in | 760 bounce", "0": "@35,9 0 | 420 | 560 r9 out | 820 r-5 | 1040 bounce", "2": "@35,10 0 | 320 r8 | 430 r-14 in | 760 bounce" }),
    art: { stem: d("leaf", 4, 3, ".....22/....2.2/...2..2/..2...2/..2...2"), leaf: s("leaf", 9, 1, ".###/###./#..."), a: disc("ruby", 2, 8, 6), b: disc("ruby", 9, 7, 6) },
    act: { fx: "hit 6 12,10 ruby 4 | dust 10 12,14 4", tracks: { b: "0|2 y1|4 y2|6 y-1 !|8 y1|10|18", a: "0|6 x-1|8 x1|10|18", leaf: "0|4 y1|6 y-1|8|18", stem: "0|6 l1|8|18" } },
  },
  rebase: {
    label: "Rebase",
    draw: (p) => [tube(p.slate, "M14 10V56", 7.5), pearl(14, 52, 6.8, p.blue), group("translate(0)", tube(p.violet, "M16 32H22Q31 32 31 24V22Q31 14 40 14H44", 7.5), pearl(49, 14, 8, p.violet)), pearl(14, 32, 7.6, p.blue), pearl(14, 12, 6.8, p.blue)],
    score: told(1250, { "2": "@14,32 0 | 170 y20 in | 330 y20 | 450 x9 y20 out | 690 x9 y-2 | 790 x-2 in | 1000 bounce", "3": "@14,32 0 | 780 | 830 z1.25 x-2 out | 1040 bounce", "1": "@14,52 0 | 160 | 230 z1.2 | 420 | 500 z.85 | 660", "0": "0 | 780 | 830 x-2 | 1040 bounce" }),
    art: { trunk: pane("steel", 3, 2, 2, 12, 3), lo: disc("sapphire", 2, 11, 4), arm: d("amethyst", 5, 3, ".....333/....3333/....33../...333../33333.../3333...."), tip: disc("amethyst", 11, 1, 5), mid: disc("sapphire", 1, 6, 5), up: disc("sapphire", 2, 0, 4) },
    act: { fx: "hit 12 5,8 sapphire 5", tracks: { "arm tip": "0|2 y5 cut|4 y5|6 x2 y5|8 x2 y2|10 x2|12 cut !|14|18", mid: "0|12 !|14|18", lo: "0|4 !|6|18" } },
  },
  stash: {
    label: "Stash",
    draw: (p) => [path("M9 33L15 24H49L55 33Z", p.gold.shade, p.gold.line, 2.6), group("translate(0)", tube(p.slate, "M32 6V20", 7.2), pearl(32, 20, 10, p.blue)), box(p.gold, 6, 31, 52, 26, 6), box(p.gold, 22, 38, 20, 8, 4)],
    score: told(1200, { "1": "@32,30 0 | 150 y-7 out | 330 y24 in | 560 y24 | 820 y-3 out | 1000 bounce", "2 3": "@32,57 0 | 320 | 390 h.86 w1.05 | 560 | 640 h1.06 | 860 bounce" }),
    art: { back: d("clay", 3, 6, "2222222222/2222222222"), ball: disc("sapphire", 5, 1, 6), crate: slab("copper", 2, 8, 12, 6), grip: pane("clay", 6, 10, 4, 1, 1) },
    act: { fx: "dust 6 8,15 7", tracks: { ball: "0|2 y-1|4 y3|6 y6|7 s0|12 y6|14 y2|16 y-1|18", "crate grip": "0|6 y1|8|12 y-1|14|18", crate: "0|6 l1|8|18" } },
  },
  conflict: {
    label: "Merge conflict",
    draw: (p) => [form(p.blue, "M4 30Q4 27 7 27H15V20Q15 17 17.5 19L29 32.5Q31 35 29 37.5L17.5 51Q15 53 15 50V43H7Q4 43 4 40Z"), form(p.red, "M60 30Q60 27 57 27H49V20Q49 17 46.5 19L35 32.5Q33 35 35 37.5L46.5 51Q49 53 49 50V43H57Q60 43 60 40Z"), burst(32, 12, 9, p.gold)],
    score: told(1050, { "0": "@29,35 0 | 200 x-5 | 310 x3.5 w.88 in | 700 bounce", "1": "@35,35 0 | 200 x5 | 310 x-3.5 w.88 in | 700 bounce", "2": "@32,14 0 | 120 z0 in | 300 z0 | 400 z1.6 r40 y-2 out | 640 bounce" }),
    art: { a: s("sapphire", 0, 4, "...#.../...##../######./#######/######./...##../...#..."), b: s("ruby", 9, 4, "...#.../..##.../.######/#######/.######/..##.../...#..."), spark: d("gold", 6, 0, "..5../.565./..5..") },
    act: { fx: "hit 6 8,7 gold 7", tracks: { a: "0|2 x-1|4 x-2|6 x1 !|8 x-1|10|18", b: "0|2 x1|4 x2|6 x-1 !|8 x1|10|18", spark: "0|2 s0|8 !|10|12 !|14|18" } },
  },
  squashcommits: {
    label: "Squash commits",
    draw: (p) => [pearl(32, 21.5, 6.6, p.blue), pearl(32, 32, 6.6, p.violet), pearl(32, 42.5, 6.6, p.rose), box(p.slate, 11, 4, 42, 11, 5), box(p.slate, 11, 49, 42, 11, 5)],
    score: told(1150, { "3": "@32,10 0 | 140 y-3 | 300 y11 in | 440 y11 | 800 bounce", "4": "@32,54 0 | 140 y3 | 300 y-11 in | 440 y-11 | 800 bounce", "0": "@32,32 0 | 140 | 300 h.4 w1.7 y5 in | 440 h.4 w1.7 y5 | 800 bounce", "1": "@32,32 0 | 140 | 300 h.4 w1.8 in | 440 h.4 w1.8 | 800 bounce", "2": "@32,32 0 | 140 | 300 h.4 w1.7 y-5 in | 440 h.4 w1.7 y-5 | 800 bounce" }),
    art: { a: disc("sapphire", 6, 4, 4), b: disc("amethyst", 6, 6, 4), c: disc("pink", 6, 8, 4), top: slab("steel", 3, 1, 10, 2), low: slab("steel", 3, 13, 10, 2) },
    act: { fx: "hit 6 8,8 amethyst 6", tracks: { top: "0|2 y-1|4 y2|6 y4|8 y4|10 y1|12|18", low: "0|2 y1|4 y-2|6 y-4|8 y-4|10 y-1|12|18", a: "0|4 y2|6 s0|10 y1|12|18", c: "0|4 y-2|6 s0|10 y-1|12|18", b: "@c 0|6 w2 h.5 cut !|8 w2 h.5|10 cut|18" } },
  },
};
