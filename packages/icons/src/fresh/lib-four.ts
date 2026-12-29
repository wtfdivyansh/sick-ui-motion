import { box, dot, form, line, path, pearl } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const libFour: FreshSet = {
  libwidgets: {
    label: "Widgets",
    draw: (p) => [box(p.rose, 6, 6, 24, 24, 7), box(p.blue, 35, 6, 23, 52, 7), box(p.gold, 6, 35, 24, 23, 7), dot(18, 18, 4.6, p.rose.shine), line("M42 48V38M51 48V26", p.blue.shine, 4.4), line("M13 46.5H23", p.gold.shine, 4.4)],
    score: told(1450, { "1": "@46.5,58 0 | 160 h.45 in | 420 h.45 | 640 h1.05 out | 800 bounce", "4": "0 | 60 d0 s0 cut | 640 d0 s0 | 660 d0 s1 | 900 d1 out | 1450", "0 3": "@6,18 0 | 220 x0 | 400 x28.6 out | 460 x28.6 | 640 x-1 in | 800 bounce", "2 5": "@18,58 0 | 640 | 700 h.95 | 860 bounce" }),
    art: { a: slab("pink", 0, 0, 7, 7), e: pane("pink", 2, 2, 3, 3, 5), b: slab("sapphire", 9, 0, 7, 16), c: slab("gold", 0, 9, 7, 7), bars: d("sapphire", 11, 6, "..5/..5/..5/5.5/5.5/5.5/5.5") },
    act: { fx: "", tracks: { b: "@b 0|2 h.75 cut|4 h.5 cut|11 h.75 cut|13 h1 cut !|15|22", bars: "@b 0|2 s0|15 s1 h.5 cut|17 h1 cut|22", "a e": "0|3|5 x4|7 x9|9 x9|11 x4|13 x0|22", c: "0|13 !|15|22" } },
  },
  libdisplay: {
    label: "Display",
    draw: (p) => [box(p.violet, 4, 17, 22, 30, 5), box(p.gold, 38, 17, 22, 30, 5), box(p.blue, 15, 8, 34, 48, 7), pearl(26, 21, 4, p.gold), path("M19 47L28 33L35 41L39 36L45 47Z", p.blue.shine)],
    score: told(1500, { "2 3 4": "@32,32 0 | 120 z1.03 | 340 x-15 z.68 in | 480 x-14 z.68 | 760 x-14 z.68 | 1000 x1 z1.02 out | 1160 bounce", "1": "@49,32 0 | 340 x-17 z1.44 in | 480 x-17 z1.4 | 760 x-17 z1.4 | 1000 x1 z.96 out | 1160 bounce", "0": "@15,32 0 | 300 x34 in | 760 x34 | 1000 x-1 out | 1160 bounce" }),
    art: { l: slab("amethyst", 0, 4, 6, 8), r: slab("gold", 10, 4, 6, 8), m: slab("sapphire", 3, 1, 10, 14), pic: d("sapphire", 4, 8, "..5...../.555..5./55555555"), sun: pane("gold", 9, 4, 2, 2, 5) },
    act: { fx: "", tracks: { "m pic sun": "0|2 x-1|4 x-3 s0|15 x-3 s1|17 x-1|19 x0 !|21|26", r: "@13,8 0|2 x-1 w1.2 h1.2 cut|4 x-5 w1.7 h1.7 cut !|6 x-5|15 x-3 w1.3 h1.3 cut|17 w1 h1 x0 cut|26", l: "0|2 x3|4 x10|15 x5|17 x0|26" } },
  },
  libchoices: {
    label: "Choices",
    draw: (p) => [box(p.slate, 6, 6, 23, 23, 7), box(p.slate, 6, 35, 23, 23, 7), box(p.green, 6, 6, 23, 23, 7), line("M12 18L16.4 22.4L23.4 13.6", p.green.shine, 4.4), line("M38 17.5H57M38 46.5H52", p.slate.base, 6)],
    score: told(1550, { "2": "@17.5,17.5 0 | 120 z.86 | 300 z.4 s0 in | 860 z.4 s0 | 880 z.5 s1 | 1060 z1.1 out | 1220 bounce", "3": "0 | 60 d1 | 200 d0 | 210 s0 | 1040 d0 s0 | 1050 s1 | 1240 d1 out | 1550", "a": "@17.5,46.5 300 z.5 s1 | 470 z1.1 | 620 z1 | 760 z1 | 900 z.4 s0 in", "b": "400 d0 s1 | 580 d1 | 760 d1 | 850 d0 s0" }, (p) => [box(p.green, 6, 35, 23, 23, 7), line("M12 47L16.4 51.4L23.4 42.6", p.green.shine, 4.4)]),
    art: { a: slab("coal", 0, 0, 7, 7), b: slab("coal", 0, 9, 7, 7), on: slab("leaf", 0, 0, 7, 7), t: d("leaf", 1, 1, "....5/...5./5.5../.5..."), rows: d("steel", 9, 3, "3333333/3333333/......./......./......./......./......./......./......./33333../33333..") },
    act: { fx: "", tracks: { on: "0|2 !|4 y9|6 y9 !|8 y9|13 y9|14 y0|16 !|18|26", t: "0|1|2 s0 cut|6 s0|7 y9 s1 cut|12 y9|19 y0 s0 cut|20 y0 s1 cut|26" } },
  },
  libfields: {
    label: "Fields",
    draw: (p) => [box(p.paper, 4, 16, 56, 32, 9), dot(22, 32, 3.8, p.slate.line), dot(33, 32, 3.8, p.slate.line), line("M46 24V40", p.blue.base, 4.8)],
    score: told(1500, { "3": "0 | 60 x-32 cut | 340 x-32 | 400 x-20 out | 620 x-20 | 680 x-10 out | 860 x0 out | 1000 s1 | 1040 s0 cut | 1200 s0 | 1210 s1 cut | 1500", "1": "@22,32 0 | 60 z.3 s0 cut | 350 z.3 s0 | 360 z.4 s1 | 480 z1.25 out | 620 bounce", "2": "@33,32 0 | 60 z.3 s0 cut | 630 z.3 s0 | 640 z.4 s1 | 760 z1.25 out | 900 bounce" }),
    art: { b: slab("paper", 0, 3, 16, 10), one: pane("coal", 3, 7, 2, 2, 2), two: pane("coal", 7, 7, 2, 2, 2), car: pane("sapphire", 11, 5, 2, 6, 3) },
    act: { fx: "", tracks: { car: "0|1 x-9|4 s0|6 x-9 s1|8 x-5|12 x0|15 s0|17 s1|20", one: "0|1 s0|8 !|10|20", two: "0|1 s0|12 !|14|20", b: "0|8 y1|9 y0|12 y1|13 y0|20" } },
  },
  libfeedback: {
    label: "Feedback bubble",
    draw: (p) => [form(p.blue, "M14 8H50Q60 8 60 18V34Q60 44 50 44H33L21 55.4Q17 58.6 17 53V44H14Q4 44 4 34V18Q4 8 14 8Z"), dot(19, 26, 4.2, p.blue.shine), dot(32, 26, 4.2, p.blue.shine), dot(45, 26, 4.2, p.blue.shine)],
    score: told(1450, { "0": "@18,56 0 | 100 z.6 in | 320 z1.05 out | 460 z.98 | 600 bounce", "1": "0 | 60 s0 cut | 400 s0 y3 | 440 s1 y3 | 560 y-6 out | 700 y1 in | 820 | 940 y-3 | 1080 bounce", "2": "0 | 60 s0 cut | 480 s0 y3 | 520 s1 y3 | 640 y-6 out | 780 y1 in | 900 | 1020 y-3 | 1160 bounce", "3": "0 | 60 s0 cut | 560 s0 y3 | 600 s1 y3 | 720 y-6 out | 860 y1 in | 980 | 1100 y-3 | 1240 bounce" }),
    art: { b: s("sapphire", 0, 1, ".##############./################/################/################/################/################/################/################/.##############./...####........./...###........../...#............"), x1: pane("sapphire", 3, 5, 2, 2, 5), x2: pane("sapphire", 7, 5, 2, 2, 5), x3: pane("sapphire", 11, 5, 2, 2, 5) },
    act: { fx: "", tracks: { b: "@4,13 0|1 a.4 cut|3 a1 cut !|5|22", x1: "0|1 s0|6 y-1 s1|8 y0|12 y-1|14 y0|22", x2: "0|1 s0|8 y-1 s1|10 y0|14 y-1|16 y0|22", x3: "0|1 s0|10 y-1 s1|12 y0|16 y-1|18 y0|22" } },
  },
  libcontent: {
    label: "Content",
    draw: (p) => [box(p.paper, 7, 5, 50, 54, 8), box(p.blue, 13, 11, 38, 20, 4), pearl(22, 18, 3, p.gold), path("M18 31L29 20L36 27L40 23.6L48 31Z", p.blue.shine), line("M15 40H49M15 49H36", p.slate.base, 5)],
    score: told(1450, { "1 2 3": "@13,31 0 | 60 h.1 s0 cut | 120 h.1 s1 | 340 h1.06 out | 480 bounce", "4": "0 | 60 d0 s0 cut | 420 d0 s0 | 430 s1 | 840 d1 even | 1450", "0": "@32,59 0 | 800 | 870 h.97 | 1020 bounce" }),
    art: { pg: slab("paper", 1, 0, 14, 16), pic: pane("sapphire", 3, 2, 10, 6, 3), hill: d("sapphire", 3, 5, "...5....../..555..5../.555555555"), sun: pane("gold", 10, 3, 2, 1, 5), t: d("steel", 3, 10, "2222222222/........../222222....") },
    act: { fx: "", tracks: { pic: "@t 0|1 s0|3 h.5 s1 cut|5 h1 cut !|7|22", "hill sun": "0|1 s0|7 s1|22", t: "@l 0|1 s0|9 a.3 s1 cut|11 a.6 cut|13 a1 cut|22" } },
  },
  libnumbers: {
    label: "Numbers",
    draw: (p) => [box(p.slate, 6, 38, 14, 20, 5), box(p.blue, 25, 24, 14, 34, 5), box(p.green, 44, 8, 14, 50, 5)],
    score: told(1450, { "0": "@13,58 0 | 140 h.3 in | 340 h1.5 out | 560 h1.5 | 760 h.92 in | 920 bounce", "1": "@32,58 0 | 200 h.3 in | 440 h1.32 out | 620 h1.32 | 820 h.95 in | 980 bounce", "2": "@51,58 0 | 260 h.2 in | 540 h.6 out | 680 h.6 | 900 h1.04 out | 1060 bounce" }),
    art: { a: slab("coal", 1, 10, 4, 6), b: slab("sapphire", 6, 6, 4, 10), c: slab("leaf", 11, 1, 4, 15) },
    act: { fx: "twinkle 16 13,1 leaf 4", tracks: { a: "@b 0|2 h.34 cut|6 h.67 cut|8 h1 cut !|10|22", b: "@b 0|2 h.2 cut|6 h.5 cut|8 h.7 cut|10 h1 cut !|12|22", c: "@b 0|2 h.14 cut|6 h.34 cut|8 h.54 cut|10 h.74 cut|12 h.87 cut|14 h1 cut !|16|22" } },
  },
  libupdown: {
    label: "Change the value",
    draw: (p) => [line("M15 25L32 9L49 25", p.blue.base, 9.4), line("M15 39L32 55L49 39", p.blue.base, 9.4)],
    score: told(1150, { "0": "0 | 130 y5 in | 330 y-5 out | 480 y1 | 620 bounce", "1": "0 | 380 | 480 y-5 in | 680 y5 out | 830 y-1 | 970 bounce" }),
    art: { u: s("sapphire", 2, 1, ".....##...../....####..../...######.../..###..###../.###....###./##........##"), w: s("sapphire", 2, 9, "##........##/.###....###./..###..###../...######.../....####..../.....##.....") },
    act: { fx: "", tracks: { u: "0|2 y1|4 y-1 !|6 y-1|8 y0|18", w: "0|8 y-1|10 y1 !|12 y1|14 y0|18" } },
  },
  liball: {
    label: "Everything",
    draw: (p) => [box(p.violet, 6, 6, 23, 23, 7), pearl(46.5, 17.5, 11.5, p.gold), path("M17.5 35.5Q19 34 20.5 35.5L29.4 53Q31 58 26 58H9Q4 58 5.6 53L14.5 35.5Q16 33 17.5 35.5Z", p.green.base, p.green.line, 2.4), box(p.rose, 35, 41, 23, 12, 6)],
    score: told(1500, { "0": "@17.5,17.5 0 | 120 z.2 s0 in | 240 z.2 s0 | 250 s1 | 420 z1.12 out | 580 z.97 | 720 bounce", "1": "@46.5,17.5 0 | 120 z.2 s0 in | 340 z.2 s0 | 350 s1 | 520 z1.12 out | 680 z.97 | 820 bounce", "3": "@46.5,47 0 | 120 z.2 s0 in | 440 z.2 s0 | 450 s1 | 620 z1.12 out | 780 z.97 | 920 bounce", "2": "@17.5,47 0 | 120 z.2 s0 in | 540 z.2 s0 | 550 s1 | 720 z1.12 out | 880 z.97 | 1020 bounce" }),
    art: { a: slab("amethyst", 0, 0, 7, 7), b: disc("gold", 9, 0, 7), c: s("leaf", 0, 9, "...#.../..###../..###../.#####./.#####./#######/#######"), e: slab("pink", 9, 11, 7, 4) },
    act: { fx: "", tracks: { a: "0|1 s0|4 !|6|22", b: "0|1 s0|7 !|9|22", e: "0|1 s0|10 !|12|22", c: "0|1 s0|13 !|15|22" } },
  },
  libinstall: {
    label: "Install",
    draw: (p) => [box(p.slate, 5, 8, 54, 48, 9), line("M15 21L24 29L15 37", p.green.base, 5.6), line("M30 37H45", p.slate.shine, 5.4)],
    score: told(1500, { "1": "0 | 120 x-2 | 300 x3 out | 460 | 1000 | 1080 x3 | 1240 bounce", "2": "0 | 60 d0 s0 cut | 340 d0 s0 | 350 d0 s1 | 860 d1 even | 1500", "a": "@14,47 0 s0 w0 | 860 w0 s0 | 870 w.05 s1 | 1240 w1 | 1340 s0" }, (p) => [line("M14 47H50", p.green.base, 4.4)]),
    art: { w: slab("coal", 0, 1, 16, 14), a: d("leaf", 3, 4, "5.../.5../..5./.5../5..."), t: pane("paper", 8, 8, 5, 1, 4) },
    act: { extra: { bar: pane("leaf", 2, 11, 12, 1, 4) }, fx: "", tracks: { t: "@l 0|1 s0|5 w.4 s1 cut|7 w.8 cut|9 w1 cut|24", bar: "@l 11 w.25 cut|13 w.5 cut|15 w.75 cut|17 w1 cut !|19|20 s0", a: "0|2 s0|3 s1|17 !|19|24" } },
  },
};
