import { box, form, group, line, pearl, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, geo, geoPart, pane, s } from "../pixel/art/kit";
import { round } from "../pixel/acts/shapes";
import type { FreshSet } from "./kind";

export const devOne: FreshSet = {
  breakpoint: {
    label: "Breakpoint",
    draw: (p) => [box(p.slate, 5, 7, 54, 50, 8), box(p.gold, 16, 26.5, 40, 12, 4), line("M23 17H44M23 48H39", p.slate.light, 4.2), line("M23 32.5H48", p.gold.line, 4), pearl(14, 32.5, 6.6, p.red)],
    score: told(1300, { "1": "@36,32 0 | 100 y-15 s0 | 160 y-15.5 | 300 y-15.5 | 440 y1 in | 520 | 1300", "3": "0 | 440 | 500 x2 | 640 bounce", "4": "@14,32.5 0 | 420 | 520 z1.5 out | 660 z.95 | 780 z1.25 | 960 bounce" }),
    art: { card: slab("coal", 1, 2, 14, 12), run: pane("gold", 4, 7, 10, 3, 4), code: d("steel", 5, 4, "3333333/......./......./......./......./......./......./33333.."), now: pane("clay", 6, 8, 6, 1, 1), stop: disc("ruby", 0, 6, 5) },
    act: { fx: "ring 8 2,8 ruby 6", tracks: { run: "0|2 y-4|4 y-4|6 y-2|8 !|10|18", stop: "0|8 !|10|12 l1|14|18", card: "0|8 x-1|9|18" } },
  },
  stepover: {
    label: "Step over",
    draw: (p) => [tube(p.blue, "M9 35Q12 12 31 12Q46 12 52.5 27", 7.6), tube(p.blue, "M56 15.5L53 28L41 23.5", 7.6), pearl(32, 48, 9, p.gold)],
    score: told(1150, { "0": "0 | 60 d0 cut | 130 d0 | 430 d1 both | 900", "1": "@51,28 0 | 60 z0 cut | 130 z0 | 131 x-42 y12 r-95 z.6 cut | 280 x-20 y-15 r-50 z1 in | 430 x2 y3 r6 out | 640 bounce", "2": "@32,57 0 | 200 h.72 w1.16 | 340 h.72 w1.16 | 560 bounce" }),
    art: { arc: d("sapphire", 2, 3, "...555555../..5......5./.5......../5........../5.........."), head: s("sapphire", 10, 5, "#####/.###./..#.."), ball: disc("gold", 5, 9, 6) },
    act: { tracks: { arc: "@l 0|2 s0|4 a.3 cut|6 a.6 cut|8 a1 cut|18", head: "0|2 s0|4 x-7 y-3|6 x-4 y-4|8 y1|10|18", ball: "@b 0|4 h.7 cut|8 cut|18" }, fx: "dust 8 12,9 sapphire 3" },
  },
  stepinto: {
    label: "Step into",
    draw: (p) => [group("translate(0)", tube(p.green, "M32 6V24", 9), form(p.green, "M20.5 23H43.5Q46.5 23 44.6 25.3L34 37Q32 39 30 37L19.4 25.3Q17.5 23 20.5 23Z")), tube(p.slate, "M8 34V48Q8 57 17 57H47Q56 57 56 48V34", 8), pearl(32, 48, 6.2, p.gold)],
    score: told(1100, { "0": "@32,38 0 | 160 y-5 | 310 y7 in | 370 y6 h.92 | 600 bounce", "2": "@32,54 0 | 300 | 360 h.5 w1.4 | 520 y-3 h1.1 | 680 bounce", "1": "@32,57 0 | 300 | 370 y1.6 | 580 bounce" }),
    art: { arrow: s("leaf", 5, 1, "..##../..##../######/.####./..##.."), cup: s("steel", 1, 8, "##..........##/##..........##/##..........##/##..........##/##############/##############"), ball: disc("gold", 6, 8, 4) },
    act: { fx: "hit 6 8,9 leaf 5", tracks: { arrow: "0|2 y-1|4 y-2|6 y2|8 y1|10|18", ball: "0|6 y1|8 y-1|10|18", cup: "0|6 y1|8|18" } },
  },
  stepout: {
    label: "Step out",
    draw: (p) => [tube(p.slate, "M8 34V48Q8 57 17 57H47Q56 57 56 48V34", 8), group("translate(0)", tube(p.violet, "M32 40V24", 9), form(p.violet, "M20.5 22H43.5Q46.5 22 44.6 19.7L34 8Q32 6 30 8L19.4 19.7Q17.5 22 20.5 22Z")), pearl(32, 48, 6.2, p.gold)],
    score: told(1150, { "1": "@32,42 0 | 160 y5 h.8 w1.08 | 340 y-8 h1.12 out | 520 y-4 | 760 bounce", "2": "@32,54 0 | 160 h.75 w1.15 | 330 y-7 out | 500 y0 in | 550 h.75 w1.2 | 720 bounce", "0": "@32,57 0 | 160 y1.4 | 280 y-1 | 500 | 550 y1 | 700" }),
    art: { cup: s("steel", 1, 8, "##..........##/##..........##/##..........##/##..........##/##############/##############"), arrow: s("amethyst", 5, 1, "..##../.####./######/..##../..##../..##.."), ball: disc("gold", 6, 9, 4) },
    act: { fx: "windup 6 8,9 amethyst | dust 12 8,13 gold 3", tracks: { arrow: "0|2 y1|4 y1|6 y-2|8 y-2|10 y-1|12|18", ball: "0|2 y1|4|6 y-2|8 y-3|10 y-1|12 y1|14|18" } },
  },
  stacktrace: {
    label: "Stack trace",
    draw: (p) => [box(p.slate, 6, 46, 52, 12, 5), box(p.blue, 10, 33, 44, 12, 5), box(p.violet, 14, 20, 36, 12, 5), box(p.red, 18, 7, 28, 12, 5), line("M29 10.5L35 15.5M35 10.5L29 15.5", p.red.line, 3)],
    score: told(1300, { "3 4": "@32,13 0 | 160 y-8 r-7 out | 760 y-9 r5 | 900 y2 in | 960 y3 h.85 | 1120 bounce", "2": "@32,26 0 | 60 | 220 x16 s0 out | 600 x-16 s0 cut | 760 out | 900 | 960 y1.5 | 1120 bounce", "1": "@32,39 0 | 110 | 270 x-16 s0 out | 460 x16 s0 cut | 620 out | 1300", "0": "@32,58 0 | 900 | 960 h.9 | 1120 bounce" }),
    art: { a: slab("steel", 1, 12, 14, 2), b: slab("sapphire", 2, 9, 12, 2), c: slab("amethyst", 3, 6, 10, 2), e: s("ruby", 4, 2, "########/########/########"), x: d("paper", 7, 2, "5.5/.5./5.5".replace(/$/, "")) },
    act: { fx: "hit 10 8,4 ruby 5", tracks: { "e x": "0|2 y-1|8 y-1|10 y1|12|18", x: "0|10 !|12|18", b: "0|2 x-3|3 s0|4 x3|6|18", c: "0|2 x3|3 s0|6 x-3|8|18" } },
  },
  linter: {
    label: "Linter",
    draw: (p) => [box(p.paper, 5, 6, 54, 34, 6), line("M13 16H37M13 28H27", p.paper.line, 4), line("M33 29Q35.5 25 38 29T43 29T48 29T53 29", p.red.line, 3.2), group("translate(0)", tube(p.red, "M46 45V60", 7), tube(p.slate, "M34 33H55Q58 33 58 36V42Q58 45 55 45H46V48", 6.4), box(p.blue, 24, 33, 26, 13, 5))],
    score: told(1450, { "3": "@40,40 0 | 170 x-20 y-3 | 330 x-20 y-10 in | 760 x9 y-10 | 900 x9 y-4 | 1120 bounce", "2": "@53,29 0 | 420 | 700 w0 | 1000 w0 s0 | 1010 w1 s0 cut | 1200 s1", "0 1": "0 | 330 | 390 y1.5 | 560 bounce" }),
    art: { sheet: slab("paper", 1, 1, 14, 10), rows: d("steel", 3, 3, "222222/....../....../222..."), bad: d("ruby", 7, 6, ".4.4.4/4.4.4."), roll: slab("sapphire", 5, 8, 7, 3), grip: d("coal", 9, 11, "...11/...1./1111./1..../1....".replace(/\/1\.\.\.\.$/, "")), hold: pane("ruby", 9, 13, 2, 3, 3) },
    act: { fx: "twinkle 14 11,6 gem 3", tracks: { "roll grip hold": "0|2 x-4 y-2|4 x-4 y-3|6 x-1 y-3|8 x2 y-3|10 x2 y-1|12|18", bad: "@r 0|5|6 a-.6 cut|8 s0|16|18", sheet: "0|4 y1|5|18" } },
  },
  formatter: {
    label: "Formatter",
    draw: (p) => [box(p.violet, 7, 7, 24, 10, 4.5), box(p.sky, 34, 7, 15, 10, 4.5), box(p.gold, 18, 21, 30, 10, 4.5), box(p.rose, 18, 35, 16, 10, 4.5), box(p.green, 37, 35, 19, 10, 4.5), box(p.violet, 7, 49, 18, 10, 4.5)],
    score: told(1250, { "0": "@19,12 0 | 170 x9 y4 r16 | 380 x9 y4 r16 | 560 bounce", "1": "@41,12 0 | 170 x5 y-2 r-20 | 410 x5 y-2 r-20 | 590 bounce", "2": "@33,26 0 | 170 x-9 y3 r-12 | 440 x-9 y3 r-12 | 620 bounce", "3": "@26,40 0 | 170 x-9 y5 r22 | 470 x-9 y5 r22 | 650 bounce", "4": "@46,40 0 | 170 x-4 y5 r14 | 500 x-4 y5 r14 | 680 bounce", "5": "@16,54 0 | 170 x22 y-1 r-15 | 530 x22 y-1 r-15 | 720 bounce" }),
    art: { a: slab("amethyst", 1, 2, 6, 2), b: slab("gem", 9, 2, 4, 2), c: slab("gold", 4, 5, 8, 2), e: slab("pink", 4, 8, 4, 2), f: slab("leaf", 10, 8, 4, 2), g: slab("amethyst", 1, 12, 5, 2) },
    act: { fx: "hit 8 3,3 amethyst 3 | hit 12 12,9 leaf 3", tracks: { a: "0|2 x2 y1|6 x3 y1|8 !|10|18", b: "0|2 x1 y2|6 x1 y2|8|18", c: "0|2 x-3|6 x-3 y1|10 !|12|18", e: "0|2 x3 y1|8 x3 y2|10|18", f: "0|2 x-2 y2|10 x-2 y2|12 !|14|18", g: "0|2 x4 y-1|10 x4 y-1|12|18" } },
  },
  passingtests: {
    label: "Passing tests",
    draw: (p) => [box(p.slate, 17, 3, 30, 58, 10), ...[14, 32, 50].map((y) => group("translate(0)", pearl(32, y, 7.8, p.green), line(`M28.4 ${y + 0.4}L31 ${y + 3}L35.8 ${y - 2.6}`, p.green.line, 3)))],
    score: told(1350, { "1": "@32,14 0 | 110 z.3 s0 | 300 z.3 s0 | 420 z1.25 out | 600 bounce", "2": "@32,32 0 | 110 z.3 s0 | 460 z.3 s0 | 580 z1.25 out | 760 bounce", "3": "@32,50 0 | 110 z.3 s0 | 620 z.3 s0 | 740 z1.25 out | 920 bounce", "a": "@32,14 40 s0 | 110 | 310 z.8 | 360 z.4 s0", "b": "@32,32 40 s0 | 110 | 470 z.8 | 520 z.4 s0", "c": "@32,50 40 s0 | 110 | 630 z.8 | 680 z.4 s0", "0": "@32,61 0 | 700 | 760 h.95 w1.03 | 960 bounce" }, (p) => [pearl(32, 14, 6.4, p.gold), pearl(32, 32, 6.4, p.gold), pearl(32, 50, 6.4, p.gold)]),
    art: { rack: slab("coal", 4, 0, 8, 16), a: pane("leaf", 6, 2, 4, 3, 4, 0), b: pane("leaf", 6, 6, 4, 3, 4), c: pane("leaf", 6, 10, 4, 3, 4), ta: d("paper", 6, 2, "...5/5.5./.5.."), tb: d("paper", 6, 6, "...5/5.5./.5.."), tc: d("paper", 6, 10, "...5/5.5./.5..") },
    act: { fx: "hit 6 8,3 leaf 4 | hit 10 8,7 leaf 4 | hit 14 8,11 leaf 5", tracks: { a: "0|2 gold|6 leaf !|8|22", b: "0|2 gold|10 leaf !|12|22", c: "0|2 gold|14 leaf !|16|22", ta: "0|2 s0|8|22", tb: "0|2 s0|12|22", tc: "0|2 s0|16|22" } },
  },
  coverage: {
    label: "Code coverage",
    draw: (p) => [tube(p.slate, "M32 10C44 10 54 20 54 32C54 44 44 54 32 54C20 54 10 44 10 32C10 20 20 10 32 10Z", 11), tube(p.green, "M32 10C44 10 54 20 54 32C54 44 44 54 32 54C20 54 10 44 10 32", 11), line("M28 25L21.5 32L28 39M36 25L42.5 32L36 39", p.green.line, 4)],
    score: told(1250, { "1": "@32,32 0 | 60 d0 cut | 180 d0 | 640 d1 | 1000", "0": "@32,32 0 | 180 z.96 | 640 | 720 z1.05 | 900 bounce", "2": "@32,32 0 | 90 z.6 | 560 z.8 | 700 z1.2 out | 880 bounce" }),
    art: { rim: geoPart("steel", geo(0, (u, v) => Math.abs(Math.hypot(u, v) - 5.7) < 1.3, 8, 8)), done: { ...geoPart("leaf", geo(0, (u, v) => Math.abs(Math.hypot(u, v) - 5.7) < 1.3 && !(u < 0 && v < 0), 8, 8)), bare: true }, code: d("leaf", 5, 6, ".4.4./4...4/.4.4.".replace(/^/, "")) },
    act: { fx: "twinkle 12 2,8 leaf 3", tracks: { done: round(2, 12, 8, 8), code: "0|2 l-2|10 l-2|12 !|14|18" } },
  },
  profiler: {
    label: "Profiler",
    draw: (p) => [box(p.gold, 5, 47, 54, 11, 4), box(p.gold, 5, 34, 32, 11, 4), box(p.rose, 40, 34, 19, 11, 4), box(p.rose, 5, 21, 14, 11, 4), box(p.rose, 21, 21, 16, 11, 4), box(p.red, 21, 8, 11, 11, 4)],
    score: told(1200, { "0": "@5,52 0 | 90 w0 s0 in | 130 w0 | 300 w1 out | 420 | 1200", "1": "@5,45 0 | 90 h0 s0 in | 270 h0 | 400 h1.2 out | 560 bounce", "2": "@50,45 0 | 90 h0 s0 in | 330 h0 | 460 h1.2 out | 620 bounce", "3": "@12,32 0 | 90 h0 s0 in | 420 h0 | 550 h1.2 out | 710 bounce", "4": "@29,32 0 | 90 h0 s0 in | 460 h0 | 590 h1.2 out | 750 bounce", "5": "@26,19 0 | 90 h0 s0 in | 580 h0 | 730 h1.45 out | 860 h.9 | 1020 bounce" }),
    art: { a: pane("gold", 1, 12, 14, 2, 3), b: pane("gold", 1, 9, 8, 2, 4), c: pane("copper", 10, 9, 5, 2, 4), e: pane("copper", 1, 6, 3, 2, 5), f: pane("ruby", 5, 6, 4, 2, 4), g: pane("ruby", 5, 3, 2, 2, 5) },
    act: { fx: "rise 12 6,2 gold 4", tracks: { a: "@l 0|2 a.2 cut|4 a1 cut|18", b: "0|2 s0|6 !|8|18", c: "0|2 s0|6 s0|8 !|10|18", e: "0|2 s0|8 !|10|18", f: "0|2 s0|10 !|12|18", g: "0|2 s0|12 !|14|18" } },
  },
};
