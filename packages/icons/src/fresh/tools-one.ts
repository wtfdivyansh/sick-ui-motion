import { box, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { rays } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const toolsOne: FreshSet = {
  screwdriver: {
    label: "Screwdriver",
    draw: (p) => [box(p.slate, 28.5, 30, 7, 20, 2), form(p.red, "M22 12Q22 3 32 3Q42 3 42 12V25Q42 32 36 32H28Q22 32 22 25Z"), line("M28 10V25M36 10V25", p.red.line, 2.8), group("translate(0)", oval(32, 56, 13, 4.6, p.gold.base, p.gold.line), line("M27 56H37", p.gold.line, 2.8))],
    score: told(1250, { "0 1": "@32,30 0 | 120 y-4 | 260 y3 in | 620 y5 | 760 y-3 out | 960 bounce", "2": "@32,18 0 | 120 y-4 | 260 y3 in | 300 y3 w.4 x-3 | 345 y3 w1 x4 cut | 430 y4 w.4 x-3 | 435 y4 w1 x4 cut | 520 y5 w.4 x-3 | 525 y5 w1 x4 cut | 610 y5 w1 | 760 y-3 out | 960 bounce", "3": "@32,56 0 | 260 | 350 w.35 | 440 w1 | 530 w.35 | 620 w1 y1.5 | 760 | 900" }),
    art: { shaft: s("steel", 7, 8, "##/##/##/##"), grip: slab("ruby", 5, 1, 6, 7), ridge: d("coal", 6, 3, "1.1./1.1./1.1."), screw: s("gold", 4, 13, "########") },
    act: { fx: "bits 10 8,13 gold 4", tracks: { "shaft grip ridge": "0|2 y-1|4 y1|10 y1|12 y-1|14|18", ridge: "0|4 x1|6 x0|8 x1|10|18", screw: "@c 0|4 w.5 cut|6 cut|8 w.5 cut|10 cut !|12|18" } },
  },
  pliers: {
    label: "Pliers",
    draw: (p) => [group("translate(0)", form(p.slate, "M35 30L26 26Q19 18 23 6Q24 3 27 5L31 9Z"), tube(p.red, "M36 30Q49 40 45 57", 9.5)), group("translate(0)", form(p.slate, "M29 30L38 26Q45 18 41 6Q40 3 37 5L33 9Z"), tube(p.red, "M28 30Q15 40 19 57", 9.5)), pearl(32, 28, 5.4, p.paper)],
    score: told(1150, { "0": "@32,28 0 | 170 r-13 out | 290 r4 in | 440 r-13 out | 560 r4 in | 820 bounce", "1": "@32,28 0 | 170 r13 out | 290 r-4 in | 440 r13 out | 560 r-4 in | 820 bounce", "2": "@32,28 0 | 290 | 340 z1.15 | 440 | 560 | 610 z1.2 | 800" }),
    art: { jl: s("steel", 5, 1, "##./##./##./###/.##"), jr: s("steel", 9, 1, ".##/.##/.##/###/##."), hl: s("ruby", 3, 7, "...##/..##./.##../.##../.##../.##../.##.."), hr: s("ruby", 9, 7, "##.../.##../..##./..##./..##./..##./..##."), pin: disc("gold", 7, 5, 3) },
    act: { fx: "hit 6 8,2 5 | hit 12 8,2 5", tracks: { "jl hr": "0|2 x-1|4 x-1|6|8 x-1|10 x-1|12|18", "jr hl": "0|2 x1|4 x1|6|8 x1|10 x1|12|18", "hl+": "0|2 x-2|4 x-2|6|8 x-2|10 x-2|12|18", "hr+": "0|2 x2|4 x2|6|8 x2|10 x2|12|18", "jl+ jr+": "0|6 !|8|12 !|14|18" } },
  },
  saw: {
    label: "Hand saw",
    draw: (p) => [form(p.paper, "M22 19L59 27Q61 27.5 61 30V36L56 41L51 36.5L46 41L41 36.5L36 41L31 36.5L26 41L22 37Z", "M27 25L54 31"), form(p.gold, "M6 20Q6 14 12 14H22Q27 14 27 19V41Q27 47 21 47H14Q6 47 6 39Z"), path("M13 25Q13 22 16 22H19V38H17Q13 38 13 34Z", p.gold.line)],
    score: told(1300, { "0 1 2": "0 | 130 x-5 | 270 x4 y2 | 400 x-5 y3 | 530 x4 y5 | 660 x-5 y6 | 790 x4 y7 | 1000 bounce", "a": "@44,48 200 z.4 | 330 z1 y4 x-3 out | 480 z.3 y12 x-5 s0 in", "b": "@36,48 460 z.4 | 590 z1 y4 x3 out | 740 z.3 y11 x6 s0 in", "c": "@46,50 700 z.4 | 830 z1 y3 out | 980 z.3 y9 s0 in" }, (p) => [pearl(44, 48, 3, p.gold), pearl(36, 48, 3, p.gold), pearl(46, 50, 3, p.gold)]),
    art: { blade: s("steel", 6, 5, "####...../#######../#########/#########/#.#.#.#.#"), grip: s("copper", 1, 4, "#####/##.##/##.##/##.##/#####/.###.") },
    act: { fx: "bits 6 11,11 gold 4 | bits 10 9,11 gold 4", tracks: { "blade grip": "0|2 x-2|4 x1|6 x-2 y1|8 x1 y1|10 x-2 y2|12 x1 y1|14|18" } },
  },
  drill: {
    label: "Drill",
    draw: (p) => [path("M50 21H61L63 23L61 25H50Z", p.slate.base, p.slate.line, 2.4), box(p.slate, 41, 15.5, 12, 15, 4), form(p.gold, "M5 15Q5 9 11 9H37Q43 9 43 15V31Q43 37 37 37H29L27 48H11L14 36Q5 34 5 28Z", "M10 17Q10 14 13 14H30"), box(p.slate, 7, 47, 24, 11, 4), line("M31 38Q31 43 28 43", p.gold.line, 3.4), line("M16 20H28M16 26H28", p.gold.line, 3)],
    score: told(1200, { "2 3 4 5": "0 | 120 x-3 | 200 x-2 | 230 x-3 | 260 x-1.5 | 290 x-3 | 320 x-1.5 | 350 x-3 | 380 x-1 | 410 x-2.5 | 440 x-1 | 470 x-2.5 | 500 x-1 | 560 x1 | 800 bounce", "0": "@56,23 0 | 160 | 200 h.4 | 240 h1.2 | 280 h.4 | 320 h1.2 | 360 h.4 | 400 h1.2 | 440 h.4 | 480 h1.2 | 540", "1": "0 | 180 | 220 y.8 | 260 y-.8 | 300 y.8 | 340 y-.8 | 380 y.8 | 420 y-.8 | 460 y.8 | 520", "a": "@60,23 200 z.3 | 340 z1 x-1 y-13 out | 480 z.2 y-15 s0", "b": "@60,23 330 z.3 | 470 z1 x-1 y13 out | 610 z.2 y17 s0" }, (p) => [pearl(59, 23, 2.6, p.gold), pearl(59, 23, 2.6, p.gold)]),
    art: { bit: d("steel", 12, 5, "444"), chuck: s("steel", 10, 4, "##/##/##"), body: s("gold", 1, 2, "#########/#########/#########/#########/#########/..####.../..###..../..###...."), vents: d("coal", 3, 4, "111/.../111"), cell: s("steel", 2, 11, "#####/#####") },
    act: { fx: "bits 4 15,5 gold 4 | bits 8 15,5 gold 4", tracks: { bit: "0|2 l1|4 l-1|6 l2|8 l-1|10|18", "body vents cell chuck": "0|2 x-1|3|4 x-1|5|6 x-1|7|8 x-1|9|10|18", chuck: "0|2 l-1|4 l1|6 l-1|8 l1|10|18" } },
  },
  tapemeasure: {
    label: "Tape measure",
    draw: (p) => [group("translate(0)", rect(24, 43, 32, 10, 2, p.paper.light, p.paper.line, 2.4), line("M38 44V48M44 44V50M50 44V48", p.paper.line, 2.4), tube(p.slate, "M57 42V56", 7)), box(p.gold, 5, 9, 36, 46, 10), pearl(23, 29, 9.5, p.slate)],
    score: told(1200, { "0": "0 | 120 x-14 in | 200 x-14 | 520 x4 | 640 x4 | 740 x-16 in | 900 x-14 | 1060 bounce", "1": "@23,55 0 | 640 | 740 | 800 x-3 r-4 | 1000 bounce", "2": "@23,29 0 | 200 | 520 z1.08 | 640 | 760 z.8 | 960 bounce" }),
    art: { tape: d("paper", 8, 11, "6666666/5252525"), hook: pane("steel", 14, 10, 1, 4, 2), body: slab("gold", 1, 2, 8, 12), hub: disc("coal", 2, 5, 6) },
    act: { fx: "hit 12 11,12 gold 4", tracks: { "tape hook": "0|2 x-5|4 x-4|6 x-2|8|10|12 x-5|14 x-4|16|18", "body hub": "0|12 x-1|14|18", hub: "0|4 l1|6|8 l1|10|12 !|14|18" } },
  },
  spiritlevel: {
    label: "Spirit level",
    draw: (p) => [box(p.green, 3, 20, 58, 25, 6), rect(17, 25, 30, 13, 6.5, p.lime.light, p.green.line, 2.6), oval(32, 31.5, 5.2, 4, p.lime.shine, p.green.line, 2.2), line("M25 26V37M39 26V37", p.green.line, 2.2)],
    score: told(1450, { "all": "@32,32 0 | 220 r-13 | 520 r11 | 780 r-6 | 1000 r3 | 1180", "2": "0 | 260 x8 | 560 x-8 | 820 x4.5 | 1040 x-2 | 1240" }),
    art: { bar: slab("leaf", 1, 5, 14, 6), vial: pane("land", 4, 6, 8, 3, 6), marks: d("coal", 6, 6, "1..1/1..1/1..1"), bubble: pane("paper", 7, 7, 2, 1, 6) },
    act: { fx: "twinkle 16 8,7 leaf 3", tracks: { "bar vial marks": "@8,8 0|2 r-10 cut|6 r-10|8 r10 cut|10 r10|12|20", bubble: "0|2 x1 y-1|4 x3 y-1|8 x-1 y-1|10 x-3 y-1|12 x-1|14|20" } },
  },
  nail: {
    label: "Nail",
    draw: (p) => [path("M29 12H35V34L32 40L29 34Z", p.slate.base, p.slate.line, 2.6), box(p.slate, 21, 5, 22, 8, 4), box(p.gold, 5, 36, 54, 21, 5), line("M12 44H26M36 49H52", p.gold.line, 2.6)],
    score: told(1250, { "0 1": "@32,36 0 | 140 y-2 | 200 y5 in | 340 y5 | 400 y10 in | 540 y10 | 600 y15 in | 780 y15 | 980 y-3 out | 1140 bounce", "2 3": "@32,57 0 | 190 | 230 y2 | 320 | 390 | 430 y2 | 520 | 590 | 640 y2.5 | 760", "a": "@32,8 180 z.2 y6 | 260 z1 y2 out | 340 z.4 y6 s0", "b": "@32,8 380 z.2 y12 | 460 z1 y7 out | 540 z.4 y12 s0", "c": "@32,8 580 z.2 y20 | 670 z1.2 y12 out | 760 z.4 y18 s0" }, (p) => [rays(p.gold, 32, 8, 13, 20, 8, 12), rays(p.gold, 32, 8, 13, 20, 8, 12), rays(p.gold, 32, 8, 13, 20, 8, 12)]),
    art: { pin: s("steel", 7, 3, "##/##/##/##/##/##"), head: s("steel", 5, 1, "######"), wood: slab("copper", 1, 9, 14, 5), grain: d("clay", 3, 11, "222.....22") },
    act: { fx: "hit 2 8,2 4 | hit 6 8,4 4 | hit 10 8,6 5", tracks: { "pin head": "0|2 y2|4 y2|6 y4|8 y4|10 y6|14 y6|16 y2|18|20", "wood grain": "0|2 y1|4|6 y1|8|10 y1|12|20" } },
  },
  nutbolt: {
    label: "Nut and bolt",
    draw: (p) => [box(p.slate, 25, 15, 14, 45, 4), line("M25.5 24L38.5 28M25.5 31L38.5 35M25.5 38L38.5 42M25.5 45L38.5 49M25.5 52L38.5 56", p.slate.line, 2.4), box(p.slate, 15, 4, 34, 13, 4), line("M26 5V16M38 5V16", p.slate.line, 2.4), group("translate(0)", box(p.gold, 14, 31, 36, 14, 4), line("M25.5 32V44M38.5 32V44", p.gold.line, 2.4))],
    score: told(1300, { "4": "@32,38 0 | 140 y14 w.86 | 200 y14 | 260 y11 w.84 | 320 y8 | 380 y5 w.84 | 440 y2 | 500 y-1 w.84 | 560 y-4 | 620 y-7 w.84 | 700 y-13 in | 1000 y-13 | 1160 bounce", "0 1 2 3": "@32,60 0 | 690 | 740 y-2.5 | 940 bounce" }),
    art: { rod: s("steel", 6, 4, "####/####/####/####/####/####/####/####/####/####"), thread: d("coal", 6, 6, "11../..11/11../..11/11../..11/11.."), head: slab("steel", 3, 1, 10, 3), nut: s("gold", 3, 8, "##########/##########/##########"), cut: d("copper", 6, 8, "2..2/2..2/2..2") },
    act: { fx: "hit 12 8,4 gold 6", tracks: { "nut cut": "0|2 y3|4 y2|6 y1|8 y-1|10 y-2|12 y-3|14 y-3|16|18", cut: "0|2 x1|4|6 x1|8|10 x1|12|18", nut: "0|12 !|14|18", "rod thread head": "0|12 y-1|14|18" } },
  },
  axe: {
    label: "Axe",
    draw: (p) => [tube(p.gold, "M38 7V58", 9), form(p.red, "M46 11H28L12 7Q8 6 8 10Q4 21 8 32Q8 36 12 35L28 30H46Q49 30 49 27V14Q49 11 46 11Z"), path("M8 10Q4 21 8 32Q8 36 12 35L16 33.6Q12 21 16 8.2L12 7Q8 6 8 10Z", p.paper.light, p.paper.line, 2.4)],
    score: told(1150, { "all": "@38,58 0 | 230 r28 out | 300 r30 | 420 r-24 in | 470 r-21 | 520 r-24 | 640 r-23 | 900 bounce", "a": "@8,46 400 z.3 | 500 z1 y-4 out | 640 z.4 y-3 x-2 s0" }, (p) => [rays(p.gold, 3, 47, 5, 12, 5, 200)]),
    art: { haft: s("copper", 9, 1, "##/##/##/##/##/##/##/##/##/##/##/##/##/##"), head: s("ruby", 4, 2, ".#######/########/########/########/.#######"), edge: d("paper", 2, 2, ".6/65/65/65/.6") },
    act: { fx: "hit 8 2,9 5", tracks: { "haft head edge": "@10,14 0|2 r15 cut|4 r25 cut|6 r25|8 r-25 cut|10 r-20 cut|12 r-25 cut|14 cut|18" } },
  },
  toolbox: {
    label: "Toolbox",
    draw: (p) => [group("translate(0)", tube(p.slate, "M21 42V17", 7), form(p.slate, "M13 9Q13 5 16 8L21 12L26 8Q29 5 29 9V14Q27 21 21 21Q15 21 13 14Z")), group("translate(0)", box(p.gold, 38, 5, 10, 17, 4), box(p.slate, 40.5, 20, 5, 24, 2)), box(p.red, 4, 28, 56, 30, 7), line("M5 39H59", p.red.line, 2.6), box(p.gold, 25, 34, 14, 11, 3)],
    score: told(1250, { "0": "@21,42 0 | 150 y13 in | 340 y13 | 510 y-6 r-8 out | 680 y1 | 860 bounce", "1": "@43,42 0 | 150 y13 in | 440 y13 | 610 y-6 r8 out | 780 y1 | 960 bounce", "2 3 4": "@32,58 0 | 150 h.92 w1.03 | 260 | 340 h.92 w1.04 | 520 h1.05 | 760 bounce" }),
    art: { wrench: s("steel", 3, 1, "#.#/###/.#./.#./.#."), driver: s("gold", 9, 1, "##/##/##/##/##"), box: slab("ruby", 1, 6, 14, 8), seam: pane("coal", 2, 9, 12, 1, 1), clasp: s("gold", 6, 8, "####/####") },
    act: { fx: "hit 8 8,9 gold 4", tracks: { wrench: "0|2 y5|6 y5|8 y-1|10|18", driver: "0|2 y5|8 y5|10 y-1|12|18", "box seam clasp": "0|2 y1|4|6 y1|8|18", clasp: "0|8 !|10|18" } },
  },
};
