import { box, form, group, line, path, pearl, rect, tube } from "../illustrated/parts";
import { drop, rays } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const toolsTwo: FreshSet = {
  shovel: {
    label: "Shovel",
    draw: (p) => [group("translate(0)", tube(p.gold, "M32 14V38", 7.5), tube(p.red, "M24 8H40", 8.5), form(p.slate, "M20 33Q20 31 22 31H42Q44 31 44 33V41Q44 52 32 59Q20 52 20 41Z", "M25 36V43"))],
    score: told(1300, { "0": "@32,58 0 | 150 y-6 | 290 y3 in | 420 y3 | 520 y3 r-9 | 640 y-7 r16 out | 800 y-5 r14 | 1040 bounce", "a": "@22,58 270 z.6 | 340 z1.1 out | 520 z1 | 640 x5 y-16 | 880 x26 y-6 z.7 | 960 x32 y8 z.3 s0", "b": "@28,58 270 z.6 | 340 z1 out | 540 z1 | 680 x3 y-22 | 900 x18 y-20 z.8 | 1040 x26 y4 z.3 s0" }, (p) => [pearl(20, 56, 4.4, p.gold), pearl(30, 57, 3.4, p.gold)]),
    art: { grip: s("ruby", 5, 1, "######"), shaft: pane("clay", 7, 3, 2, 6, 4), blade: s("steel", 5, 8, "######/######/######/.####./..##..") },
    act: { fx: "bits 8 8,12 gold 5 | dust 4 8,14 gold 6", tracks: { "grip shaft blade": "0|2 y-2|4 y1|6 y1|8 y-2 x1|10 y-1|12|18", blade: "0|4 !|6|18" } },
  },
  ladder: {
    label: "Ladder",
    draw: (p) => [tube(p.gold, "M20 16H44M20 28H44M20 40H44M20 52H44", 7), tube(p.gold, "M17 6V58", 8), tube(p.gold, "M47 6V58", 8)],
    score: told(1500, { "a": "@32,58 60 y0 z.4 | 180 z1 out | 200 | 360 y-12 hop7 | 420 y-12 | 580 y-24 hop7 | 640 y-24 | 800 y-36 hop7 | 860 y-36 | 1040 y-44 hop10 z1 | 1160 y-50 z0 in", "0 1 2": "@32,58 0 | 340 | 380 y1.2 | 440 | 560 | 600 y1.2 | 660 | 780 | 820 y1.2 | 880 | 1040 h.97 | 1200 bounce" }, (p) => [pearl(32, 48, 5, p.blue)]),
    art: { l: s("copper", 3, 1, "##/##/##/##/##/##/##/##/##/##/##/##/##/##"), r: s("copper", 11, 1, "##/##/##/##/##/##/##/##/##/##/##/##/##/##"), rungs: d("clay", 5, 3, "333333/....../....../333333/....../....../333333/....../....../333333") },
    act: { extra: { man: d("sapphire", 7, 10, ".5/55/33".replace(".5", "55")) }, tracks: { man: "2 s0|3|4 y-3|6 y-3|8 y-6|10 y-6|12 y-9|14 y-10|15", "l r rungs": "0|4 y1|5|8 y1|9|12 y1|13|18" }, fx: "twinkle 14 8,1 gem 3" },
  },
  paintbrush: {
    label: "Paint brush",
    draw: (p) => [tube(p.violet, "M10 56H54", 9), group("translate(0)", form(p.red, "M28 4H36Q38 4 38 7L36.5 20H45Q48 20 48 23V28H16V23Q16 20 19 20H27.5L26 7Q26 4 28 4Z"), rect(16, 27, 32, 8, 1.5, p.gold.base, p.gold.line), form(p.paper, "M17 35H47V46Q47 50 44 50L40 46.5L35 50L30 46.5L25 50L20 47Q17 49 17 45Z"), path("M17 43H47V46Q47 50 44 50L40 46.5L35 50L30 46.5L25 50L20 47Q17 49 17 45Z", p.violet.base))],
    score: told(1300, { "0": "0 | 60 d0 cut | 300 d0 | 640 d1 | 900", "1": "@32,50 0 | 140 x-20 y-3 | 260 x-22 y1 r-8 | 300 x-22 y1 r-10 | 640 x20 y1 r10 | 760 x20 y-5 r4 | 1000 bounce" }),
    art: { paint: s("amethyst", 2, 13, "############/.###..####.."), grip: s("ruby", 7, 1, "##/##/##/##"), wide: s("ruby", 3, 5, "##########/##########"), band: pane("gold", 3, 7, 10, 1, 4), hair: d("bone", 3, 8, "5545545545/5545545545"), tipp: d("amethyst", 3, 10, "4444444444/4.44.44.44") },
    act: { tracks: { "grip wide band hair tipp": "0|2 x-3 y-1|4 x-3 y1|6 x0 y1|8 x3 y1|10 x3 y-1|12|18", paint: "@l 0|2 s0|4 a.2 cut|6 a.6 cut|8 a1 cut|10 !|12|18" }, fx: "dust 10 12,14 amethyst 4" },
  },
  spraycan: {
    label: "Spray can",
    draw: (p) => [box(p.slate, 34, 5, 12, 9, 3), form(p.paper, "M28 22Q28 13 37 13H43Q52 13 52 22V25H28Z"), box(p.blue, 24, 23, 32, 36, 6), box(p.gold, 24, 33, 32, 15, 2)],
    score: told(1400, { "all": "0 | 80 y-5 r-5 | 160 y3 r4 | 240 y-5 r-5 | 320 y3 r4 | 420 | 1400", "0": "@40,14 0 | 430 | 500 y3 h.8 out | 900 y3 h.8 | 1040 bounce", "a": "@34,10 480 z.2 | 640 z1 x-10 y-2 out | 860 z1.5 x-16 y-2 s0", "b": "@34,10 580 z.2 | 740 z1 x-10 y3 out | 960 z1.6 x-17 y5 s0", "c": "@34,10 680 z.2 | 840 z1 x-10 y-6 out | 1060 z1.6 x-16 y-9 s0" }, (p) => [pearl(27, 10, 4.5, p.rose), pearl(27, 10, 4.5, p.rose), pearl(27, 10, 4.5, p.rose)]),
    art: { nub: s("steel", 9, 1, "###/###"), neck: s("steel", 7, 3, ".#####./#######"), can: slab("sapphire", 6, 6, 9, 9, 0), label: pane("gold", 6, 9, 9, 3, 4) },
    act: { extra: { m1: d("pink", 5, 1, ".5/55/.4"), m2: d("pink", 2, 0, "5.5/.5./5.4/.4.") }, fx: "", tracks: { all: "0|2 y-1|3 y1|4 y-1|5 y1|6 y-1|7|20", nub: "0|8 y1|14 y1|16|20", m1: "8|9 x-1|10|11 x-1|12|13 x-1|14", m2: "9|10 x-1|11|12 x-1|13|15 l-1|16" } },
  },
  anvil: {
    label: "Anvil",
    draw: (p) => [box(p.red, 24, 14, 24, 10, 3), form(p.slate, "M4 27Q3 23 7 23H54Q60 23 60 28V31Q60 36 54 36H46Q41 36 41 42V46H46Q52 46 52 52V56Q52 58 50 58H20Q18 58 18 56V52Q18 46 24 46H29V43Q29 38 22 37Q8 35 4 27Z", "M10 27H40")],
    score: told(1250, { "a": "@58,2 40 r24 y-6 | 180 r30 y-8 out | 300 r-2 in | 330 r-2 | 480 r28 y-6 out | 620 r-2 in | 660 r-2 | 900 r30 y-10 s0", "0": "@36,24 0 | 290 | 340 h.72 w1.12 | 460 h.88 w1.06 | 610 h.88 w1.06 | 660 h.55 w1.28 | 860 h.55 w1.28 | 1080 bounce", "1": "@32,58 0 | 290 | 330 y1.5 h.97 | 440 | 610 | 650 y2 h.96 | 800", "b": "@36,18 300 z.4 | 400 z1 out | 520 z1.4 s0", "c": "@36,20 620 z.4 | 740 z1.2 out | 900 z1.6 s0" }, (p) => [group("translate(0)", tube(p.gold, "M59 6L42 6", 6), box(p.slate, 28, -2, 15, 16, 4)), rays(p.gold, 36, 18, 14, 21, 7, 190), rays(p.gold, 36, 20, 16, 25, 9, 180)]),
    art: { hot: slab("ruby", 6, 4, 6, 2), top: s("steel", 1, 6, "##############/.#############/..###########."), foot: s("steel", 5, 9, ".####./.####./######/######") },
    act: { extra: { ham: s("copper", 7, -3, "####/####/####"), rod: d("clay", 11, -2, "33333") }, fx: "hit 4 9,4 gold 5 | hit 10 9,4 gold 6", tracks: { "ham rod": "1 y-1|2 y-2|4 y3|5 y3|6 y1|8 y-2|10 y3|11 y3|12 y-1|13", hot: "0|4 !|6 gold|10 !|12 gold|14 ruby|18", "top foot": "0|4 y1|6|10 y1|12|18" } },
  },
  clamp: {
    label: "Clamp",
    draw: (p) => [box(p.gold, 34, 20, 20, 16, 3), group("translate(0)", tube(p.slate, "M44 52V41", 6.5), box(p.slate, 37, 36, 14, 6, 3), tube(p.red, "M35 57H53", 6)), form(p.blue, "M50 20V14Q50 5 41 5H19Q8 5 8 16V40Q8 51 19 51H51V42H21Q17 42 17 38V18Q17 14 21 14H39V20Z")],
    score: told(1250, { "1": "@44,57 0 | 130 y6 | 220 y6 w.4 | 300 y4 w1 | 380 y3 w.4 | 460 y2 w1 | 540 y1 w.4 | 640 y-1 w1 | 760 y-1 | 960 bounce", "0": "@44,20 0 | 110 x-2 y3 | 560 x-2 y3 | 650 h.84 w1.06 | 760 h.84 w1.06 | 980 bounce", "2": "@20,30 0 | 600 | 670 r-2.5 | 760 r-2.5 | 980 bounce" }),
    art: { frame: s("sapphire", 2, 1, "##########/##########/##......../##......../##......../##......../##......../##......../##......../##########/##########"), wood: slab("copper", 7, 4, 6, 4), screw: d("steel", 9, 8, "44/33/44/33/44/33"), foot: s("steel", 8, 8, "####"), grip: s("ruby", 7, 14, "######") },
    act: { fx: "hit 12 10,7 gold 4", tracks: { "screw foot grip": "0|2 y1|8 y1|12|18", grip: "@c 0|2 w.4 cut|4 w1 cut|6 w.4 cut|8 w1 cut|10 w.4 cut|12 cut|18", wood: "0|12 !|14|18", foot: "0|12 !|14|18" } },
  },
  utilityknife: {
    label: "Utility knife",
    draw: (p) => [form(p.paper, "M34 24H51L60 40H34Z"), line("M45 25L51.5 38.5", p.paper.line, 2.4), form(p.gold, "M8 22H40Q42 22 42 24V42H10Q3 42 4 35L6 24Q6.4 22 8 22Z", "M10 26H34"), box(p.slate, 17, 27.5, 14, 9, 3)],
    score: told(1250, { "0 1": "0 | 120 x-19 in | 260 x-19 | 330 x-12 out | 430 x-12 | 500 x-5 out | 600 x-5 | 680 x1.5 out | 900 bounce", "3": "0 | 120 x-6 in | 260 x-6 | 330 x-4 out | 430 x-4 | 500 x-2 out | 600 x-2 | 680 x1 out | 900 bounce", "2": "0 | 330 | 370 x1.5 | 430 | 500 | 540 x1.5 | 600 | 680 | 720 x2 | 900 bounce" }),
    art: { blade: s("steel", 8, 6, "####./#####/######"), scores: d("coal", 11, 6, "2/2"), body: s("gold", 1, 5, "#########/#########/#########/########./########."), knob: pane("coal", 3, 6, 4, 2, 1) },
    act: { fx: "twinkle 12 14,7 3", tracks: { "blade scores": "0|2 x-5|4 x-5|6 x-3|8 x-2|10|12 !|14|18", knob: "0|2 x-1|4 x-1|6|8|10 x1|12|18", body: "0|6 x1|7|8 x1|9|10 x1|11|18" } },
  },
  glue: {
    label: "Glue",
    draw: (p) => [form(p.gold, "M28 17L30 5Q30.3 3 32 3Q33.7 3 34 5L36 17Z"), box(p.gold, 24, 15, 16, 8, 3), form(p.paper, "M17 32Q17 22 27 22H37Q47 22 47 32V54Q47 60 41 60H23Q17 60 17 54Z", "M22 33Q22 27 28 27"), box(p.blue, 17.6, 36, 28.8, 14, 1)],
    score: told(1350, { "2 3": "@32,60 0 | 150 w.8 h1.03 | 420 w.76 h1.04 | 560 w1.06 h.97 | 780 bounce", "0 1": "@32,60 0 | 150 y-1.5 | 420 y-2 | 560 y1 | 780 bounce", "a": "@32,4 120 z.1 y4 | 420 z1.1 y0 out | 520 z1 x3 y1 | 700 x12 y20 in | 900 x14 y44 in | 960 x14 y46 h.3 w1.5 | 1200 x14 y46 h.1 w1.7 s0" }, (p) => [drop(p.sky, 32, 2, 0.95)]),
    art: { tip: s("gold", 7, 1, "##/##"), cap: s("gold", 6, 3, "####"), body: slab("paper", 4, 5, 8, 10), label: pane("sapphire", 4, 8, 8, 4, 3), sign: d("paper", 6, 9, "5555/5555") },
    act: { extra: { blob: s("gem", 7, -1, "##/##") }, fx: "dust 10 12,15 gem 4", tracks: { blob: "2 y1|4|6 x2|8 x4 y6|10 x5 y14|11", body: "@b 0|2 w.8 cut|6 cut|18", label: "@b 0|2 w.8 cut|6 cut|18" } },
  },
  hardhat: {
    label: "Hard hat",
    draw: (p) => [form(p.gold, "M9 44Q8 15 32 14Q56 15 55 44Z", "M15 36Q16 25 24 21"), form(p.gold, "M26 16Q26 10 32 10Q38 10 38 16V36Q38 38 36 38H28Q26 38 26 36Z"), box(p.gold, 3, 41, 58, 10, 5)],
    score: told(1250, { "a": "@32,-4 60 y-6 | 300 y5 in | 340 y5 | 500 x13 y-6 r150 out | 760 x24 y34 r320 in | 800 x25 y36 s0", "0 1 2": "@32,51 0 | 290 | 350 h.86 w1.05 | 460 h1.05 y-2 | 640 r3 | 800 r-2 | 980 bounce" }, (p) => [group("translate(0)", box(p.slate, 26, -4, 12, 6, 2), box(p.slate, 29.5, 1, 5, 7, 1))]),
    art: { dome: s("gold", 3, 3, "..######../.########./##########/##########/##########/##########"), ridge: d("copper", 7, 3, "44/44/44/44/44"), brim: slab("gold", 1, 9, 14, 3, 0) },
    act: { extra: { bolt: s("steel", 6, -3, "####/.##.") }, fx: "hit 6 8,2 5", tracks: { bolt: "2|4 y2|6 y3|8 x4 y1|10 x7 y6|12 x8 y12|13", "dome ridge brim": "0|6 y1|8 y-1|10|18", dome: "0|6 !|8|18" } },
  },
  pickaxe: {
    label: "Pickaxe",
    draw: (p) => [tube(p.gold, "M32 10V59", 9), form(p.slate, "M4 27Q12 5 32 5Q52 5 60 27Q60.5 29 58.5 28Q46 17 32 17Q18 17 5.5 28Q3.5 29 4 27Z", "M14 17Q22 9 32 9")],
    score: told(1200, { "all": "@32,60 0 | 220 r26 out | 290 r28 | 410 r-22 in | 450 r-19 | 500 r-22 | 620 r-21 | 900 bounce", "a": "@2,44 390 z.4 | 500 z1.1 out | 640 z1.3 s0", "b": "@4,46 400 z.4 | 560 z1 x-3 y-10 | 720 z.6 x-6 y4 s0", "c": "@6,46 400 z.4 | 580 z1 x8 y-9 | 740 z.6 x13 y4 s0" }, (p) => [rays(p.gold, -1, 44, 5, 11, 6, 210), pearl(3, 45, 2.6, p.sky), pearl(6, 46, 2.4, p.sky)]),
    art: { haft: s("copper", 7, 2, "##/##/##/##/##/##/##/##/##/##/##/##/##"), head: s("steel", 1, 1, "....######..../..##########../.####....####./##..........##/#............#") },
    act: { fx: "hit 8 0,8 gem 5 | bits 8 1,9 gem 5", tracks: { "haft head": "@8,15 0|2 r15 cut|4 r25 cut|6 r25|8 r-25 cut|10 r-20 cut|12 r-25 cut|14 cut|18" } },
  },
};
