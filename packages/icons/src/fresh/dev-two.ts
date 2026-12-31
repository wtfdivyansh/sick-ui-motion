import { BACK, RING, arrow, whole } from "../illustrated/loops";
import { badge, box, dot, form, group, line, oval, path, pearl, tube } from "../illustrated/parts";
import { behind, note } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, geoPart, hoop, pane, s, x } from "../pixel/art/kit";
import type { Paint } from "../illustrated/ink";
import type { FreshSet } from "./kind";

/** A drum of data. */
const drum = (c: Paint, x: number, y: number, w: number, h: number) => group("translate(0)", path(`M${x} ${y + 5}V${y + h - 5}Q${x + w / 2} ${y + h + 5} ${x + w} ${y + h - 5}V${y + 5}Z`, c.base, c.line, 2.6), oval(x + w / 2, y + 5, w / 2, 5, c.light, c.line, 2.6), line(`M${x} ${y + h / 2 + 1}Q${x + w / 2} ${y + h / 2 + 9} ${x + w} ${y + h / 2 + 1}`, c.line, 2.4));

export const devTwo: FreshSet = {
  minify: {
    label: "Minify",
    draw: (p) => [box(p.paper, 21, 9, 22, 46, 5), line("M27 19H37M27 28H34M27 37H37M27 46H32", p.paper.line, 3.4), form(p.blue, "M2 27Q2 25 4 25H8V20.5Q8 18 10 19.6L18 30Q19.4 32 18 34L10 44.4Q8 46 8 43.5V39H4Q2 39 2 37Z"), form(p.blue, "M62 27Q62 25 60 25H56V20.5Q56 18 54 19.6L46 30Q44.6 32 46 34L54 44.4Q56 46 56 43.5V39H60Q62 39 62 37Z")],
    score: told(1150, { "2": "0 | 160 x-2 | 330 x8 in | 470 x8 | 780 bounce", "3": "0 | 160 x2 | 330 x-8 in | 470 x-8 | 780 bounce", "0": "@32,32 0 | 160 w1.05 | 330 w.36 h1.1 in | 470 w.36 h1.1 | 780 bounce", "1": "@32,32 0 | 200 | 330 w.1 s0 in | 470 w.1 s0 | 780 bounce" }),
    art: { page: slab("paper", 4, 1, 8, 14), rows: d("steel", 6, 4, "2222/..../222./..../2222/..../22../..../222."), l: d("sapphire", 0, 5, "4../44./444/444/44./4.."), r: d("sapphire", 13, 5, "..4/.44/444/444/.44/..4") },
    act: { fx: "hit 6 8,8 5", tracks: { page: "@c 0|2 w.75 cut|4 w.5 cut|6 w.4 cut !|8 w.4 cut|10 w.75 cut|12 cut|18", rows: "0|2 s0|12|18", l: "0|2 x1|4 x2|6 x3|10 x1|12 x-1|14|18", r: "0|2 x-1|4 x-2|6 x-3|10 x-1|12 x1|14|18" } },
  },
  bundle: {
    label: "Bundle",
    draw: (p) => [box(p.blue, 6, 32, 25, 25, 5), box(p.violet, 33, 32, 25, 25, 5), box(p.rose, 19, 7, 26, 25, 5), line("M5 45H59", p.gold.base, 5), form(p.gold, "M32 45Q21 32 21 43Q21 50 32 45Q43 50 43 43Q43 32 32 45Z")],
    score: told(1250, { "0": "@18,57 0 | 130 x-9 s0 in | 180 x-12 s0 | 330 x1 in | 500 bounce", "1": "@45,57 0 | 130 x9 s0 in | 240 x12 s0 | 390 x-1 in | 560 bounce", "2": "@32,32 0 | 130 y-9 s0 in | 300 y-12 s0 | 460 y1 in | 520 h.85 w1.08 | 700 bounce", "3": "@5,45 0 | 60 w0 cut | 540 w0 | 700 w1 out | 1000", "4": "@32,45 0 | 60 z0 cut | 680 z0 | 820 z1.35 out | 1000 bounce" }),
    art: { a: slab("sapphire", 1, 8, 6, 6), b: slab("amethyst", 9, 8, 6, 6), c: slab("pink", 5, 1, 6, 6), tie: pane("gold", 1, 11, 14, 1, 5), bow: d("gold", 5, 9, "55..55/545545/.4554./55..55".replace("/55..55", "")) },
    act: { fx: "dust 8 8,15 7", tracks: { a: "0|2 x-3 s0|4 x-2|6 !|8|18", b: "0|2 x3 s0|4 x2|6 !|8|18", c: "0|2 y-3 s0|6 y-3|8 y1 !|10|18", tie: "@l 0|2 s0|10 a.5 cut|12 a1 cut !|14|18", bow: "0|2 s0|12 !|14|18" } },
  },
  dependencygraph: {
    label: "Dependency graph",
    draw: (p) => [line("M32 14L14 34M32 14L50 34M14 34L23 53M50 34L41 53M50 34V34", p.slate.line, 4), box(p.violet, 23, 4, 18, 18, 6), pearl(14, 34, 8, p.blue), pearl(50, 34, 8, p.blue), pearl(23, 54, 6, p.green), pearl(41, 54, 6, p.green)],
    score: told(1250, { "1": "@32,13 0 | 90 z.75 | 220 z1.18 out | 400 bounce", "0": "@32,14 0 | 60 d0 cut | 170 d0 | 520 d1 even | 900", "2": "@14,34 0 | 90 z0 in | 270 z0 | 390 z1.25 out | 560 bounce", "3": "@50,34 0 | 90 z0 in | 340 z0 | 460 z1.25 out | 630 bounce", "4": "@23,54 0 | 90 z0 in | 450 z0 | 570 z1.3 out | 740 bounce", "5": "@41,54 0 | 90 z0 in | 520 z0 | 640 z1.3 out | 810 bounce" }),
    art: { wires: d("steel", 3, 4, "....33....../..33..33..../.3......3../3........3./............/............/.3......3.../..3....3..../..3....3....".replace(/$/, "")), root: slab("amethyst", 6, 1, 4, 4), a: disc("sapphire", 1, 6, 5), b: disc("sapphire", 10, 6, 5), c: disc("leaf", 4, 11, 4), e: disc("leaf", 9, 11, 4) },
    act: { fx: "hit 4 8,3 amethyst 4", tracks: { root: "0|2 !|4|18", wires: "@t 0|2 s0|4 b.45 cut|8 b1 cut|18", a: "0|2 s0|6 !|8|18", b: "0|2 s0|6 !|8|18", c: "0|2 s0|10 !|12|18", e: "0|2 s0|10 !|12|18" } },
  },
  monorepo: {
    label: "Monorepo",
    draw: (p) => [path("M9 35L14 26H50L55 35Z", p.gold.shade, p.gold.line, 2.6), box(p.blue, 11, 10, 13, 34, 4), box(p.rose, 25.5, 6, 13, 38, 4), box(p.green, 40, 12, 13, 32, 4), box(p.gold, 6, 33, 52, 25, 6), line("M24 45H40", p.gold.line, 4)],
    score: told(1300, { "1": "@17,44 0 | 100 y10 in | 200 y10 | 340 y-8 r-7 out | 480 y2 in | 640 bounce", "2": "@32,44 0 | 100 y12 in | 320 y12 | 460 y-6 r4 out | 600 y2 in | 760 bounce", "3": "@46,44 0 | 100 y9 in | 440 y9 | 580 y-8 r8 out | 720 y2 in | 880 bounce", "4 5": "@32,58 0 | 120 h.93 w1.02 | 260 | 480 h.96 | 560 | 600 h.96 | 680 | 720 h.94 w1.02 | 920 bounce" }),
    art: { a: s("sapphire", 2, 2, "###/###/###/###/###/###/###"), b: s("pink", 6, 1, "####/####/####/####/####/####/####/####"), c: s("leaf", 11, 3, "###/###/###/###/###/###"), crate: slab("copper", 1, 8, 14, 6), grip: pane("clay", 6, 10, 4, 1, 1) },
    act: { fx: "dust 14 8,15 7", tracks: { a: "0|2 y4|4 y-1|6|18", b: "0|2 y5|6 y5|8 y-1|10|18", c: "0|2 y4|10 y4|12 y-1|14|18", "crate grip": "0|2 y1|4|8 y1|9|12 y1|14|18" } },
  },
  migration: {
    label: "Data migration",
    draw: (p) => [drum(p.blue, 4, 25, 23, 32), drum(p.green, 37, 25, 23, 32), line("M17 14Q32 3 45 13", p.slate.line, 4.4), line("M46.5 5V14.5H37", p.slate.line, 4.4)],
    score: told(1400, { "a": "@15,29 120 z1 | 240 y-9 | 460 x33 y-9 hop8 | 560 x33 y0 in | 600 x33 s0", "b": "@15,29 420 z1 | 540 y-9 | 760 x33 y-9 hop8 | 860 x33 y0 in | 900 x33 s0", "0": "@15,57 0 | 120 | 240 h.93 | 420 | 540 h.9 | 860 | 1300", "1": "@48,57 0 | 550 | 610 h.92 w1.05 | 760 | 850 | 910 h.9 w1.06 | 1120 bounce", "2": "0 | 60 d0 cut | 160 d0 | 420 d1 | 1300", "3": "@46,14 0 | 60 z0 cut | 380 z0 | 480 z1.3 out | 640 bounce" }, (p) => [oval(15.5, 30, 10, 4.2, p.sky.base, p.blue.line, 2.4), oval(15.5, 30, 10, 4.2, p.sky.base, p.blue.line, 2.4)]),
    art: { a: s("sapphire", 1, 6, ".####./######/######/######/######/######/######/.####."), at: pane("sapphire", 2, 8, 4, 1, 2), b: s("leaf", 9, 6, ".####./######/######/######/######/######/######/.####."), bt: pane("leaf", 10, 8, 4, 1, 2), arc: d("steel", 4, 1, "..333.../.3...3.3/3.....33/.....333") },
    act: { extra: { slice: s("gem", 2, 6, "####") }, fx: "hit 10 12,6 leaf 4", tracks: { slice: "1|2 y-1|4 x2 y-4|6 x5 y-5|8 x8 y-3|10 x8 y1|11", b: "0|10 !|12|18", bt: "0|10 y1|12|18", arc: "@l 0|2 s0|4 a.4 cut|6 a1 cut|18", a: "0|2 y1|4|18" } },
  },
  rollback: {
    label: "Rollback",
    draw: (p) => [group("translate(0)", whole(arrow(p.gold, BACK, RING))), box(p.blue, 24, 25, 16, 16, 4.2), line("M29 33H35", p.blue.line, 3)],
    score: told(1300, { "0": "@32,33 0 | 140 r14 | 620 r-372 | 820 r-360 | 1200 r-360", "1 2": "@32,33 0 | 240 w.05 in | 300 w1 out | 420 w.05 in | 500 w1 out | 620 z1.16 | 820 bounce", "a": "@32,33 240 w.05 | 300 w1 | 380 w1 | 420 w.05 in" }, (p) => [box(p.rose, 24, 25, 16, 16, 4.2)]),
    art: { ring: geoPart("gold", hoop(300, -20, { r: 6, thick: 2, head: 3 })), cube: slab("sapphire", 6, 6, 4, 4) },
    act: { fx: "hit 12 8,8 sapphire 4", tracks: { ring: "@8,8 0|2 r-60 cut|4 r-120 cut|6 r-180 cut|8 r-240 cut|10 r-300 cut|12 cut|18", cube: "0|4 ruby|6 ruby|8 gold|10 gold|12 sapphire !|14|18" } },
  },
  bluegreen: {
    label: "Blue-green deploy",
    draw: (p) => [box(p.blue, 5, 6, 25, 31, 6), line("M12 15H23M12 23H19", p.blue.line, 3.4), box(p.green, 34, 6, 25, 31, 6), line("M41 15H52M41 23H48", p.green.line, 3.4), box(p.slate, 10, 43, 44, 16, 8), pearl(45.5, 51, 6.6, p.paper)],
    score: told(1250, { "5": "@45.5,51 0 | 130 x2 | 330 x-27.5 | 560 x-27.5 | 780 x2 | 960 bounce", "0 1": "@17.5,37 0 | 290 z.94 | 400 z1.09 out | 560 | 700 z.94 | 900", "2 3": "@46.5,37 0 | 300 z.94 | 600 z.94 | 760 z.94 | 880 z1.1 out | 1060 bounce" }),
    art: { a: slab("sapphire", 1, 1, 6, 8), al: d("coal", 2, 3, "111/.../11."), b: slab("leaf", 9, 1, 6, 8), bl: d("coal", 10, 3, "111/.../11."), rail: slab("steel", 2, 11, 12, 4), knob: disc("paper", 10, 11, 4) },
    act: { fx: "hit 6 4,5 sapphire 4 | hit 14 12,5 leaf 5", tracks: { knob: "0|2 x-3|4 x-8|8 x-8|10 x-5|12|18", a: "0|4 !|6 l1|10 l-1|14|18", b: "0|2 l-1|10 l-1|12 !|14|18" } },
  },
  canary: {
    label: "Canary release",
    draw: (p) => [tube(p.slate, "M8 54H56", 7), line("M28 45V53M36 45V53", p.gold.line, 4), group("translate(0)", form(p.gold, "M22 34Q8 40 4 34Q12 31 17 24Z"), form(p.gold, "M15 30Q14 10 34 9Q50 9 51 25Q52 47 34 47Q18 47 15 30Z", "M23 17Q27 13 33 13"), form(p.sun, "M20 28Q30 24 36 31Q32 42 24 39Q20 35 20 28Z"), form(p.red, "M50 19L60 24Q61 25 60 26L50 29Z"), dot(42, 21, 3.2, p.slate.line))],
    score: told(1350, { "2": "@32,50 0 | 140 h.9 w1.06 | 260 r-7 | 480 r-7 h1.05 | 560 r5 h.92 | 760 r5 h1.05 | 840 h.92 | 1060 bounce", "2.3": "@51,24 0 | 240 | 300 h1.7 | 380 h.7 | 440 h1.7 | 520 | 600 h1.7 | 680 h.7 | 760 h1.7 | 860", "2.0": "@19,30 0 | 260 r10 | 480 r-8 | 700 r10 | 900 r-5 | 1080", "a": "240 x-4 y6 s0 | 260 x-4 y6 s0 | 420 s1 | 640 x3 y-3 | 760 x5 y-6 s0", "b": "540 x-4 y6 s0 | 560 x-4 y6 s0 | 720 s1 | 940 x2 y-4 | 1080 x3 y-7 s0" }, (p) => [note(p.rose, 54, 12), note(p.violet, 57, 10)]),
    art: { perch: pane("clay", 1, 14, 14, 1, 3), feet: d("copper", 6, 12, "3..3/3..3"), tail: s("gold", 0, 8, "###/##."), body: s("gold", 3, 2, "...#####./..#######/..#######/.########/#########/#########/#########/########./.######../..####..."), wing: d("trim", 5, 7, "444./3444/.333"), beak: s("ruby", 12, 5, "##/#."), eye: pane("coal", 9, 4, 1, 2, 1) },
    act: { extra: { n1: d("pink", 12, 0, "444/4.4/4.4"), n2: d("amethyst", 13, 1, "444/4.4/4.4") }, tracks: { "body wing eye beak tail": "0|2 y1|4|10 y1|12|18", beak: "@l 0|4 h1.5|5|6 h1.5|8|12 h1.5|13|14 h1.5|16|18", tail: "0|4 y-1|6|12 y-1|14|18", n1: "3|4|6 y-1|8 y-2|9", n2: "11|12|14 y-1|16 y-2|17", wing: "0|4 y-1|6|12 y-1|14|18" } },
  },
  featureflag: {
    label: "Feature flag",
    draw: (p) => [tube(p.slate, "M16 6V40", 7), form(p.rose, "M19 7Q27 3 35 7T53 7Q55 6.5 55 9V27Q55 29 53 29Q44 32 35 28T19 28Z", "M24 11Q29 9 33 11"), box(p.green, 8, 40, 48, 20, 10), pearl(45.5, 50, 7.4, p.paper)],
    score: told(1300, { "3": "@45.5,50 0 | 130 x-27 | 280 x-27 | 440 x2 | 620 bounce", "1": "@17,28 0 | 130 y20 h.3 w.7 s0 in | 420 y18 h.3 w.7 s0 | 640 y-2 h1 out | 720 y0 k-5 | 880 k5 | 1040 k-2 | 1200", "a": "60 s1 | 280 s1 | 420 s0" }, (p) => [behind(3, box(p.slate, 8, 40, 48, 20, 10))]),
    art: { pole: pane("steel", 3, 1, 2, 9, 3), flag: s("pink", 5, 1, "##...####/#########/#########/#########/#########/.####...."), rail: slab("leaf", 1, 10, 14, 5), knob: disc("paper", 10, 10, 5) },
    act: { fx: "hit 6 12,12 leaf 4", tracks: { knob: "0|2 x-8|4 x-8|6 x-3|7|18", rail: "0|2 steel|4 steel|6 leaf !|8|18", flag: "0|2 s0|8 y4|10 y2|12 y-1|14|15 k1|17|18" } },
  },
  abtest: {
    label: "A/B test",
    draw: (p) => [box(p.sky, 4, 8, 27, 36, 6), box(p.sky, 9, 14, 17, 11, 3), line("M10 32H25M10 38H19", p.sky.line, 3.2), group("translate(0)", box(p.violet, 33, 8, 27, 36, 6), box(p.violet, 38, 28, 17, 11, 3), line("M39 15H54M39 21H48", p.violet.line, 3.2)), badge(p.green, 46.5, 48, "M-5 0.5L-1.5 4L5 -4")],
    score: told(1400, { "0 1 2": "@17,44 0 | 180 y-5 r-3 out | 330 y0 in | 700 | 860 z.9 out | 1120 z.9 | 1340", "3": "@46,44 0 | 300 | 460 y-5 r3 out | 610 y0 in | 700 | 860 z1.08 out | 1120 bounce", "4": "@46.5,48 0 | 90 z0 in | 760 z0 | 900 z1.35 r-12 out | 1080 bounce" }),
    art: { a: slab("gem", 1, 1, 6, 11), ai: pane("sapphire", 2, 3, 4, 3, 3), al: pane("coal", 2, 8, 3, 1, 1), b: slab("amethyst", 9, 1, 6, 11), bi: pane("paper", 10, 7, 4, 3, 5), bl: pane("coal", 10, 3, 3, 1, 1), ok: disc("leaf", 8, 9, 7), tick: d("paper", 9, 11, "....5/5..5./.55..") },
    act: { fx: "hit 12 11,12 leaf 6", tracks: { "a ai al": "0|2 y-1|4|10 l-1|14 l-1|16|20", "b bi bl": "0|6 y-1|8|20", "ok tick": "0|2 s0|10 y-2|12 y1|14|20", ok: "0|12 !|14|20" } },
  },
};
