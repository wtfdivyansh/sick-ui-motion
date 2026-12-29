import { box, dot, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const libOne: FreshSet = {
  libsearch: {
    label: "Library search",
    draw: (p) => [box(p.paper, 5, 8, 40, 48, 7), line("M13 19H36M13 29H36M13 39H26", p.paper.line, 4.6), group("", tube(p.slate, "M45 46L54.5 55.5", 10.4), oval(37, 37, 13, 13, p.sky.light, p.blue.base, 6))],
    score: told(1450, { "2": "@37,37 0 | 140 x3 y3 | 360 x-15 y-15 in | 600 x-2 y-15 even | 740 x-15 y-4 in | 960 x-2 y-4 even | 1120 x2 y2 out | 1280 bounce", "1": "0 | 340 | 420 s.55 | 940 s.55 | 1100 s1 | 1300", "0": "@25,56 0 | 1080 | 1160 h.97 | 1300 bounce" }),
    art: { page: slab("paper", 0, 1, 11, 14), rows: d("steel", 2, 4, "2222222/......./2222222/......./2222..."), lens: d("gem", 6, 6, ".3333../355553./3555553/3555553/355553./.3333../.......") , rim: d("sapphire", 6, 6, ".1111.../1....1../1....1../1....1../1....1../.1111.../.....11./......11") },
    act: { fx: "twinkle 16 9,8 gem 4", tracks: { "lens rim": "0|2 x1 y1|4 x-4 y-4|6 x-2 y-4|8 x0 y-4|10 x-4 y-1|12 x-2 y-1|14 x0 y0|16 !|18|22", rows: "0|4 l1|12 l1|14 l0|22" } },
  },
  libpreview: {
    label: "Full preview",
    draw: (p) => [box(p.blue, 20, 20, 24, 24, 6), tube(p.slate, "M8 22V14Q8 8 14 8H22", 8.2), tube(p.slate, "M42 8H50Q56 8 56 14V22", 8.2), tube(p.slate, "M56 42V50Q56 56 50 56H42", 8.2), tube(p.slate, "M22 56H14Q8 56 8 50V42", 8.2)],
    score: told(1350, { "0": "@32,32 0 | 140 z.76 in | 330 z1.5 out | 720 z1.42 | 880 z.9 in | 1060 bounce", "1": "0 | 140 x7 y7 in | 330 x-3 y-3 out | 720 x-2 y-2 | 880 x4 y4 in | 1060 bounce", "2": "0 | 140 x-7 y7 in | 330 x3 y-3 out | 720 x2 y-2 | 880 x-4 y4 in | 1060 bounce", "3": "0 | 140 x-7 y-7 in | 330 x3 y3 out | 720 x2 y2 | 880 x-4 y-4 in | 1060 bounce", "4": "0 | 140 x7 y-7 in | 330 x-3 y3 out | 720 x-2 y2 | 880 x4 y-4 in | 1060 bounce" }),
    art: { a: d("steel", 1, 1, "1111/1.../1.../1..."), b: d("steel", 11, 1, "1111/...1/...1/...1"), c: d("steel", 11, 11, "...1/...1/...1/1111"), e: d("steel", 1, 11, "1.../1.../1.../1111"), pic: slab("sapphire", 5, 5, 6, 6) },
    act: { fx: "", tracks: { a: "0|2 x2 y2|4 x-1 y-1|12 x-1 y-1|14 x1 y1|16|20", b: "0|2 x-2 y2|4 x1 y-1|12 x1 y-1|14 x-1 y1|16|20", c: "0|2 x-2 y-2|4 x1 y1|12 x1 y1|14 x-1 y-1|16|20", e: "0|2 x2 y-2|4 x-1 y1|12 x-1 y1|14 x1 y-1|16|20", pic: "@c 0|2 w.6 h.6 cut|4 w1.4 h1.4 cut !|6 w1.7 h1.7 cut|12 w1.3 h1.3 cut|14 cut|20" } },
  },
  libpanel: {
    label: "Description panel",
    draw: (p) => [box(p.slate, 5, 9, 54, 46, 9), rect(11, 15, 42, 34, 4, p.slate.shine), box(p.blue, 32, 15, 21, 34, 4), line("M38 24H47M38 32H47M38 40H43", p.blue.shine, 3.6)],
    score: told(1450, { "2": "@53,32 0 | 130 w1.12 | 330 w.12 in | 620 w.12 | 800 w1.18 out | 980 bounce", "3": "0 | 60 d1 | 200 s0 | 760 d0 s0 | 800 d0 s1 | 1060 d1 out | 1450", "0 1": "@32,32 0 | 310 | 370 x1.6 | 520 bounce | 780 | 860 x-1.6 | 1000 bounce" }),
    art: { win: slab("coal", 0, 2, 16, 12), page: pane("steel", 2, 4, 12, 8, 4), side: pane("sapphire", 8, 4, 6, 8, 3), rows: d("sapphire", 10, 5, "555/.../555/.../55.") },
    act: { fx: "", tracks: { side: "@r 0|2 w.66 cut|4 w.33 cut|6 s0|11 s1 w.33 cut|13 w.66 cut|15 w1 cut !|17|22", rows: "0|2 s0|17|22" } },
  },
  libsidebar: {
    label: "Library sidebar",
    draw: (p) => [box(p.slate, 5, 9, 54, 46, 9), rect(11, 15, 42, 34, 4, p.slate.shine), box(p.violet, 11, 15, 17, 34, 4), dot(19.5, 23, 2.8, p.violet.shine), dot(19.5, 32, 2.8, p.violet.shine), dot(19.5, 41, 2.8, p.violet.shine)],
    score: told(1500, { "2": "@11,32 0 | 130 w.9 | 320 w1.75 out | 700 w1.66 | 860 w.8 in | 1040 bounce", "3": "0 | 130 | 320 x5 z1.2 out | 700 x4 | 860 x-1 | 1040 bounce", "4": "0 | 170 | 380 x5 z1.2 out | 700 x4 | 900 x-1 | 1080 bounce", "5": "0 | 210 | 440 x5 z1.2 out | 700 x4 | 940 x-1 | 1120 bounce" }),
    art: { win: slab("coal", 0, 2, 16, 12), page: pane("steel", 2, 4, 12, 8, 4), side: pane("amethyst", 2, 4, 4, 8, 3), a: pane("amethyst", 3, 5, 2, 1, 5), b: pane("amethyst", 3, 7, 2, 1, 5), c: pane("amethyst", 3, 9, 2, 1, 5) },
    act: { fx: "", tracks: { side: "@l 0|2 w1.5 cut|4 w2 cut|14 w1.5 cut|16 w1 cut|22", a: "@l 0|4 w2 cut !|6 w2|14 w1 cut|22", b: "@l 0|6 w2 cut !|8 w2|14 w1 cut|22", c: "@l 0|8 w2 cut !|10 w2|14 w1 cut|22" } },
  },
  libcode: {
    label: "Source code",
    draw: (p) => [line("M19 16L6 32L19 48", p.blue.base, 8.4), line("M45 16L58 32L45 48", p.blue.base, 8.4), line("M37 12L27 52", p.rose.base, 7.4)],
    score: told(1350, { "0": "0 | 150 x9 in | 340 x-3 out | 520 x1 | 680 | 760 x-1.4 | 900 bounce", "1": "0 | 150 x-9 in | 340 x3 out | 520 x-1 | 680 | 760 x1.4 | 900 bounce", "2": "@27,52 0 | 150 d0 s0 in | 340 d0 s0 | 360 d0 s1 | 640 d1 out | 760 y1 | 900 bounce" }),
    art: { l: s("sapphire", 0, 3, "...##/..##./.##../##.../##.../.##../..##./...##"), r: s("sapphire", 11, 3, "##.../.##../..##./...##/...##/..##./.##../##..."), sl: s("ruby", 6, 2, "...#/..##/..#./..#./.##./.#../.#../##../#...") },
    act: { fx: "", tracks: { l: "0|2 x2|4 x3|6 x-1|8|20", r: "0|2 x-2|4 x-3|6 x1|8|20", sl: "@b 0|2 s0|7 s1 b.3 cut|9 b.6 cut|11 b1 cut !|13|20" } },
  },
  libgrid: {
    label: "Browse the grid",
    draw: (p) => [box(p.blue, 7, 7, 22, 22, 6), box(p.gold, 35, 7, 22, 22, 6), box(p.green, 35, 35, 22, 22, 6), box(p.rose, 7, 35, 22, 22, 6)],
    score: told(1500, { "0": "0 | 120 z.9 | 330 x28 z.9 in | 480 x28 | 700 x28 y28 in | 850 x28 y28 | 1070 x-1 y-1 out | 1240 bounce", "1": "0 | 120 z.9 | 330 y28 z.9 in | 480 y28 | 700 x-28 y28 in | 850 x-28 y28 | 1070 x1 y-1 out | 1240 bounce", "2": "0 | 120 z.9 | 330 x-28 z.9 in | 480 x-28 | 700 x-28 y-28 in | 850 x-28 y-28 | 1070 x1 y1 out | 1240 bounce", "3": "0 | 120 z.9 | 330 y-28 z.9 in | 480 y-28 | 700 x28 y-28 in | 850 x28 y-28 | 1070 x-1 y1 out | 1240 bounce" }),
    art: { a: slab("sapphire", 1, 1, 6, 6), b: slab("gold", 9, 1, 6, 6), c: slab("leaf", 9, 9, 6, 6), e: slab("ruby", 1, 9, 6, 6) },
    act: { fx: "", tracks: { a: "0|2 x3|4 x8|8|9 x8|10 x8 y3|12 x8 y8|15|17 x8 y8|18 x4 y4|20 x0 y0 !|22|26", b: "0|2 y3|4 y8|9 y8|10 x-3 y8|12 x-8 y8|17 x-8 y8|18 x-4 y4|20 x0 y0 !|22|26", c: "0|2 x-3|4 x-8|9 x-8|10 x-8 y-3|12 x-8 y-8|17 x-8 y-8|18 x-4 y-4|20 x0 y0 !|22|26", e: "0|2 y-3|4 y-8|9 y-8|10 x3 y-8|12 x8 y-8|17 x8 y-8|18 x4 y-4|20 x0 y0 !|22|26" } },
  },
  libtheme: {
    label: "Light and dark",
    draw: (p) => [pearl(32, 32, 25, p.gold), { ...path("M32 7A25 25 0 0 1 32 57Z", p.violet.line), role: "ink" }],
    score: told(1450, { "1": "@32,32 0 | 110 r-14 | 460 r190 in | 560 r180 | 760 r180 | 860 r166 | 1210 r368 in | 1320 r360", "0": "@32,32 0 | 420 | 480 z1.05 | 620 | 1170 | 1230 z1.05 | 1380" }),
    art: { sun: disc("gold", 1, 1, 14), night: d("amethyst", 8, 1, "111..../11111../111111./111111./1111111/1111111/1111111/1111111/1111111/1111111/111111./111111./11111../111....") },
    act: { fx: "twinkle 9 12,4 gold 4 | twinkle 20 3,11 gold 4", tracks: { night: "@8,8 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|13 r225 cut|15 r270 cut|17 r315 cut|19 r360 cut|26", sun: "0|8 !|10|19 !|21|26" } },
  },
  libsound: {
    label: "Sound on",
    draw: (p) => [form(p.slate, "M6 24Q6 21 9 21H18L31 10Q34 8 34 12V52Q34 56 31 54L18 43H9Q6 43 6 40Z", "M18 24V40"), line("M42 24Q47 32 42 40", p.blue.base, 6), line("M50 16Q60 32 50 48", p.sky.base, 6)],
    score: told(1300, { "0": "@6,32 0 | 90 w.92 h1.05 | 200 w1.06 h.97 out | 380 | 620 w.94 h1.04 | 730 w1.05 out | 900 bounce", "1": "@36,32 0 | 90 z.5 s0 | 170 z.6 s1 | 330 z1.14 out | 480 | 620 z.5 s0 | 700 z.6 s1 | 860 z1.14 out | 1020 bounce", "2": "@36,32 0 | 90 z.6 s0 | 260 z.6 s0 | 290 z.7 s1 | 440 z1.08 out | 580 | 620 z.6 s0 | 780 z.6 s0 | 820 z.7 s1 | 980 z1.08 out | 1160 bounce" }),
    art: { cone: s("steel", 0, 2, "......##/.....###/....####/########/########/########/########/########/########/....####/.....###/......##"), w1: d("sapphire", 9, 5, "3./.3/.3/.3/.3/3."), w2: d("gem", 12, 2, "3../.3./..3/..3/..3/..3/..3/..3/..3/..3/.3./3..") },
    act: { fx: "", tracks: { cone: "0|1 !|2 x-1|4|10|11 !|12 x-1|14|22", w1: "0|1 s0|4 !|6|10 s0|14 !|16|22", w2: "0|1 s0|6 !|8|10 s0|16 !|18|22" } },
  },
  libmute: {
    label: "Sound off",
    draw: (p) => [form(p.slate, "M6 24Q6 21 9 21H18L31 10Q34 8 34 12V52Q34 56 31 54L18 43H9Q6 43 6 40Z", "M18 24V40"), line("M43 24L58 40", p.rose.base, 6.6), line("M58 24L43 40", p.rose.base, 6.6)],
    score: told(1350, { "0": "@6,32 0 | 120 w1.05 | 320 w.92 h.96 in | 480 w1.03 | 640 bounce", "1": "0 | 60 s0 d0 cut | 470 s0 d0 | 480 s1 d0 | 640 d1 out | 900 | 960 x-1.6 | 1020 x1.6 | 1080 x-1 | 1160", "2": "0 | 60 s0 d0 cut | 600 s0 d0 | 610 s1 d0 | 770 d1 out | 900 | 960 x-1.6 | 1020 x1.6 | 1080 x-1 | 1160", "a": "70 x0 s1 | 330 x-7 z.3 s0 in" }, (p) => [group("", line("M42 24Q47 32 42 40", p.blue.base, 6), line("M50 16Q60 32 50 48", p.sky.base, 6))]),
    art: { cone: s("steel", 0, 2, "......##/.....###/....####/########/########/########/########/########/########/....####/.....###/......##"), a: d("ruby", 10, 5, "3...../.3..../..3.../...3../....3./.....3"), b: d("ruby", 10, 5, ".....3/....3./...3../..3.../.3..../3.....") },
    act: { extra: { w: d("sapphire", 10, 4, "3../.3./..3/..3/..3/..3/.3./3..") }, fx: "hit 11 13,8 ruby 4", tracks: { w: "1|3 x-1|5 x-2|6 s0", a: "0|1 s0|7 !|9|11 x-1|12 x1|13|22", b: "0|1 s0|10 !|11 x-1|12 x1|13|22", cone: "0|6 x-1|8|10 x-1|12|22" } },
  },
  libcustomize: {
    label: "Customize",
    draw: (p) => [line("M8 15H56", p.slate.base, 5), line("M8 32H56", p.slate.base, 5), line("M8 49H56", p.slate.base, 5), pearl(42, 15, 7.4, p.blue), pearl(21, 32, 7.4, p.rose), pearl(38, 49, 7.4, p.green)],
    score: told(1500, { "3": "0 | 120 x3 | 340 x-28 in | 520 x-25 | 860 x-25 | 1080 x2 out | 1240 bounce", "4": "0 | 200 x-3 | 420 x29 in | 600 x26 | 920 x26 | 1140 x-2 out | 1300 bounce", "5": "0 | 280 x3 | 500 x-24 in | 680 x-21 | 980 x-21 | 1200 x2 out | 1360 bounce" }),
    art: { r: d("steel", 1, 3, "33333333333333/............../............../............../............../33333333333333/............../............../............../............../33333333333333"), a: disc("sapphire", 9, 1, 5), b: disc("ruby", 2, 6, 5), c: disc("leaf", 8, 11, 5) },
    act: { fx: "", tracks: { a: "0|2 x-3|4 x-7|5 x-8 !|7 x-8|15 x-8|17 x-4|19 x0 !|21|26", b: "0|3 x3|5 x7|6 x8 !|8 x8|16 x8|18 x4|20 x0 !|22|26", c: "0|4 x-3|6 x-6|7 x-7 !|9 x-7|17 x-7|19 x-3|21 x0 !|23|26" } },
  },
};
