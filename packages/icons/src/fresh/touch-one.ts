import type { Inks } from "../illustrated/ink";
import { box, dot, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { ring } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { at, box as slab, d, disc, pane, s, x } from "../pixel/art/kit";
import { hand } from "../pixel/acts/shapes";
import type { FreshSet } from "./kind";

/** A pointing hand. Its fingertip is at x and y. */
const finger = (p: Inks, x: number, y: number, scale = 1) => group(`translate(${x} ${y}) scale(${scale})`, form(p.gold, "M-4.6 4Q-4.6 -1 0 -1Q4.6 -1 4.6 4V16H15Q20 16 20 21V29Q20 39 10 39H3Q-3 39 -6 34.5L-13 25Q-15 22 -12 20Q-9.6 18.6 -7.4 21L-4.6 24Z", "M-1.6 4V14"), line("M9.8 17V24M14.8 18V24", p.gold.line, 2.2));
const paw = (x: number, y: number) => s("gold", x, y, ".##...../.##...../.##...../.##.#.../.######./########/########/.#######/..#####.");

export const touchOne: FreshSet = {
  swipe: {
    label: "Swipe",
    draw: (p) => [box(p.violet, 34, 6, 26, 32, 6), box(p.blue, 5, 6, 26, 32, 6), dot(18, 17, 4, p.blue.shine), line("M11 29H25", p.blue.shine, 3.4), dot(47, 17, 4, p.violet.shine), line("M40 29H54", p.violet.shine, 3.4), finger(p, 38, 25, 0.86)],
    score: told(1500, { "1 2 3": "0 | 160 x2 | 420 x-14 s0 in | 760 x-14 s0 | 1000 x-6 s0 | 1160 x1 s1 out | 1300 bounce", "0 4 5": "0 | 160 x2 | 460 x-30 out | 560 x-28 | 940 x-28 | 1160 x2 out | 1320 bounce", "6": "0 | 160 x5 z1.04 | 460 x-17 r-8 out | 600 x-17 r-8 | 900 x-15 | 1160 x3 r3 out | 1320 bounce" }),
    art: { b: slab("amethyst", 9, 0, 7, 10), a: slab("sapphire", 0, 0, 7, 10), hand: paw(6, 7) },
    act: { fx: "windleft 5 8,6 paper 5", tracks: { hand: "0|2 x3|4 x1|6 x-4|10 x-4|12 x0|14 x3|16|20", a: "0|4 x-2|5 s0|14 x-2 s0|15 x-1 s1|17|20", b: "0|4 x-3|6 x-9|10 x-9|12 x-6|14 x-2|16|20" } },
  },
  pinch: {
    label: "Pinch to zoom",
    draw: (p) => [box(p.blue, 15, 15, 34, 34, 7), path("M20 43L28 31L34 38L38 33L45 43Z", p.sky.light), dot(38, 24, 3.4, p.gold.base), pearl(10, 54, 7, p.gold), pearl(54, 10, 7, p.gold), line("M18 46L23 41M46 18L41 23", p.paper.shine, 3.6)],
    score: told(1500, { "3": "0 | 200 x16 y-16 in | 420 x16 y-16 | 640 x-1.5 y1.5 out | 800 bounce", "4": "0 | 200 x-16 y16 in | 420 x-16 y16 | 640 x1.5 y-1.5 out | 800 bounce", "0 1 2": "@32,32 0 | 200 z.42 in | 420 z.42 | 640 z1.1 out | 800 bounce", "5": "0 | 100 s0 | 660 s0 | 800" }),
    art: { pic: slab("sapphire", 3, 3, 10, 10), hill: d("gem", 4, 8, "..4...../.444.4../44444444/44444444"), sun: pane("gold", 9, 5, 2, 2, 5), a: disc("gold", 0, 11, 5), b: disc("gold", 11, 0, 5) },
    act: { fx: "", tracks: { a: "0|2 x2 y-2|4 x4 y-4|8 x4 y-4|10 x2 y-2|12 !|14|20", b: "0|2 x-2 y2|4 x-4 y4|8 x-4 y4|10 x-2 y2|12 !|14|20", pic: "@8,8 0|2 w.7 h.7 cut|4 w.4 h.4 cut|8|10 w.7 h.7 cut|12 cut|20", "hill sun": "0|2 s0|12|20" } },
  },
  doubletap: {
    label: "Double tap",
    draw: (p) => [oval(27, 20, 17, 17, "none", p.sky.base, 3.6), oval(27, 20, 10, 10, "none", p.blue.base, 4), finger(p, 27, 20, 0.95)],
    score: told(1350, { "2": "@32,58 0 | 120 y6 r5 | 250 y-1 z.95 in | 370 y6 r5 out | 500 y-1 z.95 in | 640 y3 r2 out | 840 bounce", "1": "@27,20 0 | 90 z.3 s0 | 250 z.3 s0 | 260 z.3 s1 | 460 z1.2 out | 480 s0 | 500 z.3 s0 | 510 z.3 s1 | 700 z1.1 out | 860 bounce", "0": "@27,20 0 | 90 z.4 s0 | 520 z.4 s0 | 540 z.5 s1 | 800 z1.12 out | 960 bounce" }),
    art: { hand: paw(4, 5), r: d("gem", 1, 1, "...444.../.44...44./.4.....4./4.......4/4.......4/4.......4/.4.....4./.44...44./...444...") },
    act: { fx: "ring 4 6,5 gem 7 | ring 10 6,5 gem 7", tracks: { hand: "0|2 y2|4 y0|6 y3|8 y3|10 y0|12 y1|14|20", r: "0|2 s0|14|20" } },
  },
  longpress: {
    label: "Long press",
    draw: (p) => [oval(27, 21, 17, 17, "none", p.slate.light, 5.4), path("M27 4A17 17 0 1 1 26.9 4", "none", p.green.base, 5.4), finger(p, 27, 21, 0.92)],
    score: told(1550, { "2": "@27,40 0 | 130 y5 | 260 y0 z.94 in | 1000 y0 z.92 | 1120 y4 z1 out | 1300 bounce", "1": "@27,21 0 | 60 d0 cut | 280 d0 | 960 d1 even | 1060 z1.14 out | 1240 bounce", "0": "@27,21 0 | 260 | 960 | 1060 z1.14 out | 1240 bounce" }),
    art: { r: d("steel", 1, 0, "...22222.../..2.....2../.2.......2./2.........2/2.........2/2.........2/2.........2/2.........2/.2.......2./..2.....2../...22222..."), g: d("leaf", 1, 0, "...55555.../..5.....5../.5.......5./5.........5/5.........5/5.........5/5.........5/5.........5/.5.......5./..5.....5../...55555..."), hand: paw(5, 5) },
    act: { fx: "ring 14 6,5 leaf 8", tracks: { hand: "0|2 y2|4|14 y2|16 y1|18|22", g: "@t 0|2 s0|4 b.2 cut|6 b.4 cut|8 b.6 cut|10 b.8 cut|12 b1 cut !|14|22" } },
  },
  facescan: {
    label: "Face scan",
    draw: (p) => [tube(p.slate, "M6 18V12Q6 6 12 6H18M46 6H52Q58 6 58 12V18M58 46V52Q58 58 52 58H46M18 58H12Q6 58 6 52V46", 7.4), pearl(32, 32, 17, p.gold), dot(26, 28.6, 2.4, p.gold.line), dot(38, 28.6, 2.4, p.gold.line), line("M25.6 38Q32 43.6 38.4 38", p.gold.line, 3.2)],
    score: told(1500, { "0": "@32,32 0 | 140 z1.06 | 300 z.9 in | 900 z.9 | 1040 z1.05 out | 1200 bounce", "2 3": "@32,28.6 0 | 1060 | 1110 h.1 | 1170 | 1400", "4": "@32,39 0 | 100 w.5 h.4 | 960 w.5 h.4 | 1100 w1.12 h1.15 out | 1280 bounce", "a": "240 y-17 s0 | 280 y-17 s1 | 560 y17 even | 840 y-17 even | 900 y-17 s0" }, (p) => [line("M12 32H52", p.green.base, 4.4)]),
    art: { frame: d("steel", 0, 0, "3333........3333/3..............3/3..............3/3..............3/................/................/................/................/................/................/................/................/3..............3/3..............3/3..............3/3333........3333"), face: disc("gold", 3, 3, 10), eyes: d("clay", 6, 6, "1..1/1..1"), mouth: d("clay", 5, 9, "1....1/.1111.") },
    act: { extra: { bar: pane("leaf", 1, 8, 14, 1, 5) }, fx: "ring 14 8,8 leaf 8", tracks: { bar: "2 y-6|4 y-2|6 y2|8 y5|10 y1|12 y-4|13 s0", mouth: "0|2 s0|14|20", eyes: "0|15 s0|16|20", frame: "0|14 leaf !|16 leaf|18|20" } },
  },
  haptics: {
    label: "Haptics",
    draw: (p) => [box(p.slate, 19, 5, 26, 54, 7), rect(23, 11, 18, 38, 3, p.sky.base), line("M29 54H35", p.slate.light, 3), line("M12 22V42M5 27V37", p.rose.base, 4.6), line("M52 22V42M59 27V37", p.rose.base, 4.6)],
    score: told(1250, { "0 1 2": "@32,32 0 | 90 x-2.4 r-4 | 150 x2.4 r4 | 210 x-2.4 r-4 | 270 x2.4 r4 | 330 x-1.6 r-3 | 400 | 600 | 660 x-2 r-3 | 720 x2 r3 | 780 x-1.6 r-2 | 840 x1.4 r2 | 920", "3": "@19,32 0 | 90 z.5 s0 | 230 z1.14 s1 out | 400 z.9 | 600 z.6 s.2 | 740 z1.1 s1 out | 940 bounce", "4": "@45,32 0 | 90 z.5 s0 | 230 z1.14 s1 out | 400 z.9 | 600 z.6 s.2 | 740 z1.1 s1 out | 940 bounce" }),
    art: { phone: slab("coal", 4, 0, 8, 16), glass: pane("gem", 5, 2, 6, 10, 3), l: d("pink", 0, 4, "..4/4.4/4.4/4.4/4.4/4.4/4.4/..4"), r: d("pink", 13, 4, "4../4.4/4.4/4.4/4.4/4.4/4.4/4..") },
    act: { fx: "", tracks: { "phone glass": "0|1 x-1|2 x1|3 x-1|4 x1|5 x-1|6|10|11 x-1|12 x1|13 x-1|14|18", l: "0|1 !|3 s0|4 !|6|10 s0|11 !|13|18", r: "0|1 !|3 s0|4 !|6|10 s0|11 !|13|18" } },
  },
  taptopay: {
    label: "Tap to pay",
    draw: (p) => [box(p.slate, 6, 26, 31, 33, 6), rect(11, 31, 21, 11, 2.6, p.green.light), ...[0, 1, 2].flatMap((c) => [dot(14.6 + 7 * c, 48, 1.9, p.slate.shine), dot(14.6 + 7 * c, 53.6, 1.9, p.slate.shine)]), line("M16 36.6L20 40L27 33.6", p.green.line, 3.4), group("rotate(-12 44 14)", box(p.blue, 27, 4, 33, 21, 4.4), line("M28 11H59", p.blue.line, 4.4), line("M32 19H39", p.blue.shine, 3))],
    score: told(1400, { "9": "@44,14 0 | 160 x5 y-3 r8 | 340 x-7 y7 r12 in | 600 x-7 y7 r12 | 780 x2 y-2 out | 940 bounce", "8": "0 | 60 d0 cut | 660 d0 | 820 d1 out | 1300", "1": "0 | 120 s.4 | 640 s.4 | 700 s1 | 1300", "0": "@21,59 0 | 330 | 380 h.95 | 520 | 680 | 740 h.95 | 900 bounce", "a": "@21,26 360 z.4 s1 | 620 z1.5 s0" }, (p) => [ring(p.sky, 21, 25, 14, 9, 3.4)]),
    art: { till: slab("coal", 0, 6, 9, 10), glass: pane("leaf", 2, 7, 5, 3, 4), keys: d("steel", 2, 11, "3.3.3/...../3.3.3"), card: slab("sapphire", 6, 1, 10, 6), stripe: pane("coal", 6, 3, 10, 1, 1) },
    act: { fx: "ring 6 5,7 gem 6 | twinkle 12 4,8 leaf 4", tracks: { "card stripe": "0|2 x1 y-1|4 x-2 y1|6 x-3 y2|10 x-3 y2|12 x0 y-1|14|20", glass: "0|2 l-2|10 !|12|20", till: "0|6 y0 l1|8|20" } },
  },
  nearbyshare: {
    label: "Nearby share",
    draw: (p) => [box(p.slate, 4, 21, 19, 36, 5), rect(7.6, 26, 11.8, 24, 2, p.blue.base), box(p.slate, 41, 21, 19, 36, 5), rect(44.6, 26, 11.8, 24, 2, p.green.base), path("M13.5 14Q32 -2 50.5 14", "none", p.slate.light, 3.4), box(p.gold, 25, 3, 14, 14, 4)],
    score: told(1450, { "5": "@32,10 0 | 140 x-18.5 y27 z.6 in | 340 x-18.5 y27 z.6 | 480 x-14 y6 z.9 out | 620 x0 y-2 even | 760 x14 y6 even | 880 x18.5 y27 z.6 in | 1100 x18.5 y27 z.6 | 1101 s0 z.6 x0 cut | 1160 s0 z.6 | 1320 z1 out", "4": "0 | 60 d0 cut | 440 d0 | 760 d1 even | 1400", "0 1": "@13,57 0 | 340 | 410 h.94 | 540 bounce", "2 3": "@50,57 0 | 860 | 920 h.92 w1.05 | 1080 bounce" }),
    art: { a: slab("coal", 0, 5, 6, 11), ag: pane("sapphire", 1, 7, 4, 6, 3), b: slab("coal", 10, 5, 6, 11), bg: pane("leaf", 11, 7, 4, 6, 3), arc: d("steel", 3, 1, "..222222../.2......2./2........2"), file: slab("gold", 6, 0, 4, 4) },
    act: { fx: "hit 12 13,9 leaf 4", tracks: { file: "0|2 x-5 y8 s1|4 x-5 y6|6 x-3 y2|8 x0 y0|10 x4 y3|12 x5 y8|14 s0|18|22", arc: "@l 0|2 s0|6 a.4 cut|8 a.8 cut|10 a1 cut|22", bg: "0|12 !|14|22" } },
  },
  splitscreen: {
    label: "Split screen",
    draw: (p) => [box(p.slate, 4, 8, 56, 48, 8), box(p.blue, 9, 13, 21, 38, 4), box(p.violet, 34, 13, 21, 38, 4), box(p.paper, 29.4, 25, 5.2, 14, 2.6)],
    score: told(1450, { "1": "@9,32 0 | 140 w2.18 out | 420 w2.18 | 600 w.9 out | 760 w1.3 | 900 w.95 | 1060 bounce", "2": "@55,32 0 | 140 w.1 s0 in | 420 w.1 s0 | 600 w1.1 s1 out | 760 w.7 | 900 w1.05 | 1060 bounce", "3": "@32,32 0 | 140 x23 s0 in | 420 x23 | 600 x-2 s1 out | 760 x6.4 | 900 x-1 | 1060 bounce" }),
    art: { win: slab("coal", 0, 1, 16, 14), a: pane("sapphire", 2, 3, 5, 10, 3), b: pane("amethyst", 9, 3, 5, 10, 3), bar: pane("paper", 7, 6, 2, 4, 5) },
    act: { fx: "", tracks: { a: "@l 0|2 w1.6 cut|4 w2.4 cut|8 w1.6 cut|10 w.8 cut|12 cut|20", b: "@r 0|2 w.4 cut|4 s0|8 w.4 s1 cut|10 w1.2 cut|12 cut !|14|20", bar: "0|2 x3|4 s0|8 x3 s1|10 x-1|12 !|14|20" } },
  },
  appfolder: {
    label: "App folder",
    draw: (p) => [box(p.slate, 6, 6, 52, 52, 14), box(p.blue, 13, 13, 17, 17, 5), box(p.rose, 34, 13, 17, 17, 5), box(p.gold, 13, 34, 17, 17, 5), box(p.green, 34, 34, 17, 17, 5)],
    score: told(1400, { "0": "@32,32 0 | 120 z.94 | 260 z.94 | 480 z1.05 | 640 | 760 z.96 | 920 bounce", "1": "@21.5,21.5 0 | 120 x-5 y-5 z.4 s0 in | 220 x-9 y-9 z1.3 s0 | 400 z.94 s1 in | 560 bounce", "2": "@42.5,21.5 0 | 120 x5 y-5 z.4 s0 in | 310 x9 y-9 z1.3 s0 | 490 z.94 s1 in | 650 bounce", "3": "@21.5,42.5 0 | 120 x-5 y5 z.4 s0 in | 400 x-9 y9 z1.3 s0 | 580 z.94 s1 in | 740 bounce", "4": "@42.5,42.5 0 | 120 x5 y5 z.4 s0 in | 490 x9 y9 z1.3 s0 | 670 z.94 s1 in | 830 bounce" }),
    art: { tray: slab("coal", 0, 0, 16, 16, 2), a: slab("sapphire", 2, 2, 5, 5), b: slab("pink", 9, 2, 5, 5), c: slab("gold", 2, 9, 5, 5), e: slab("leaf", 9, 9, 5, 5) },
    act: { fx: "twinkle 14 12,4 gold 4", tracks: { a: "0|2 s0|3 y-1 s1|5 !|7|20", b: "0|2 s0|5 y-1 s1|7 !|9|20", c: "0|2 s0|7 y-1 s1|9 !|11|20", e: "0|2 s0|9 y-1 s1|11 !|13|20" } },
  },
};
