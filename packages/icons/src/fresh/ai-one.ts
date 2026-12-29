import { box, bust, dot, form, group, line, path, pearl, tube } from "../illustrated/parts";
import { drop, rays } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const aiOne: FreshSet = {
  neuralnetwork: {
    label: "Neural network",
    draw: (p) => [line("M12 20L32 10M12 20L32 32M12 20L32 54M12 44L32 10M12 44L32 32M12 44L32 54", p.slate.line, 2.8), line("M32 10L53 32M32 32H53M32 54L53 32", p.slate.line, 2.8), pearl(11, 20, 7, p.blue), pearl(11, 44, 7, p.blue), pearl(32, 10, 7, p.violet), pearl(32, 32, 7, p.violet), pearl(32, 54, 7, p.violet), pearl(53, 32, 8.4, p.gold)],
    score: told(1250, { "2 3": "@11,32 0 | 90 z.86 | 220 z1.16 out | 420 bounce", "0": "0 | 60 d0 cut | 180 d0 | 390 d1 | 1100", "4": "@32,10 0 | 340 z.8 | 460 z1.28 out | 640 bounce", "5": "@32,32 0 | 380 z.8 | 500 z1.28 out | 680 bounce", "6": "@32,54 0 | 420 z.8 | 540 z1.28 out | 720 bounce", "1": "0 | 60 d0 cut | 470 d0 | 680 d1 | 1100", "7": "@53,32 0 | 120 z.6 | 640 z.6 | 780 z1.35 out | 980 bounce" }),
    art: { web: d("steel", 2, 2, "......22...../....22...2../..22......2./.2.2......2/...2......./22222222222/...2......./.2.2......2/..22......2./....22...2../......22.....".replace("22222222222", "2222222222222")), a: disc("sapphire", 0, 2, 4), b: disc("sapphire", 0, 10, 4), c: disc("amethyst", 6, 0, 4), e: disc("amethyst", 6, 6, 4), f: disc("amethyst", 6, 12, 4), out: disc("gold", 11, 5, 5) },
    act: { fx: "ring 12 13,7 gold 6", tracks: { "a b": "0|2 !|4 l1|6|18", "c e f": "0|6 !|8 l1|10|18", out: "0|2 l-2|10 l-2|11 !|13|18" } },
  },
  attention: {
    label: "Attention",
    draw: (p) => [line("M52 38C48 6 16 6 11 38", p.gold.base, 7), line("M52 38C48 20 28 20 24.5 38", p.gold.base, 2.6), line("M52 38C50 28 40 28 38 38", p.gold.base, 4.4), box(p.violet, 4, 40, 13, 16, 4.4), box(p.blue, 18, 40, 13, 16, 4.4), box(p.blue, 32, 40, 13, 16, 4.4), box(p.rose, 46, 40, 14, 16, 4.4)],
    score: told(1350, { "6": "@53,56 0 | 100 h.86 | 240 h1.12 out | 420 bounce", "2": "0 | 60 d0 cut | 220 d0 | 340 d-1 | 341 d1 cut | 1200", "1": "0 | 60 d0 cut | 340 d0 | 480 d1 | 1200", "0": "0 | 60 d0 cut | 480 d0 | 700 d1 | 1200", "5": "@38.5,56 0 | 330 | 420 h1.05 | 560", "4": "@24.5,56 0 | 470 | 560 h1.03 | 680", "3": "@10.5,56 0 | 660 | 730 h.84 w1.08 | 860 y-5 h1.1 out | 980 h.92 in | 1140 bounce" }),
    art: { big: d("gold", 1, 2, "...5555555..../..55555555.../.55......55../55........55./55.........55".replace(/$/, "")), small: pane("gold", 9, 6, 4, 1, 3), t0: slab("amethyst", 0, 8, 4, 6), t1: slab("sapphire", 4, 9, 4, 5), t2: slab("sapphire", 8, 9, 4, 5), t3: slab("pink", 12, 8, 4, 6) },
    act: { fx: "hit 12 2,10 amethyst 5", tracks: { t3: "0|2 !|4|18", small: "0|2 s0|4|18", big: "@r 0|2 s0|6 a.4 cut|8 a.7 cut|10 a1 cut !|12|18", t2: "0|4 l1|6|18", t1: "0|6 l1|8|18", t0: "0|10 y-1 !|12|18" } },
  },
  chainofthought: {
    label: "Chain of thought",
    draw: (p) => [line("M11 53L23 44L33 36L42 27", p.slate.line, 4.4), pearl(10, 53, 6, p.blue), pearl(22, 44, 6, p.sky), pearl(33, 35, 6, p.violet), group("translate(0)", form(p.gold, "M47 5Q61 5 61 18Q61 25 55.5 29V33H38.5V29Q33 25 33 18Q33 5 47 5Z", "M39 15Q41 10 46 10"), line("M41 38H53", p.slate.line, 4.6))],
    score: told(1300, { "0": "0 | 60 d0 cut | 180 d0 | 620 d1 | 1200", "1": "@10,53 0 | 90 z.6 | 220 z1.25 out | 400 bounce", "2": "@22,44 0 | 90 z0 | 300 z0 | 420 z1.25 out | 600 bounce", "3": "@33,35 0 | 90 z0 | 440 z0 | 560 z1.25 out | 740 bounce", "4": "@47,33 0 | 100 z.6 s.3 | 580 z.6 s.3 | 740 z1.14 s1 out | 920 bounce", "a": "@47,18 700 s0 z.9 | 760 z1 s1 | 940 z1.15 s0" }, (p) => [rays(p.gold, 47, 18, 16, 20, 7)]),
    art: { way: d("steel", 1, 6, "......22/.....22./....2.../..22..../.2....../2......."), a: disc("sapphire", 0, 12, 4), b: disc("gem", 3, 8, 4), c: disc("amethyst", 6, 5, 4), bulb: disc("gold", 8, 0, 8), cap: pane("steel", 10, 8, 4, 2, 3) },
    act: { fx: "ring 10 12,4 gold 7", tracks: { a: "0|2 !|4|18", b: "0|2 s0|4 !|6|18", c: "0|2 s0|6 !|8|18", way: "0|2 s0|8|18", "bulb cap": "0|2 l-2|10 l0", bulb: "0|2 l-2|10 !|12|18" } },
  },
  mixtureofexperts: {
    label: "Mixture of experts",
    draw: (p) => [line("M32 13L12 30M32 13V28M32 13L52 30", p.slate.line, 3.4), box(p.slate, 23, 3, 18, 14, 5), bust(p.blue, 12, 46, 0.5), bust(p.gold, 32, 46, 0.5), bust(p.green, 52, 46, 0.5), dot(32, 10, 3, p.lime.light)],
    score: told(1500, { "1 5": "@32,10 0 | 80 h.86 | 200 bounce", "a": "@32,13 160 z.8 | 360 x-20 y17 in | 400 s0", "b": "@32,13 520 z.8 | 720 x20 y17 in | 760 s0", "2": "@12,56 0 | 360 | 420 h.86 w1.08 | 560 y-7 h1.1 out | 680 h.9 in | 860 bounce", "4": "@52,56 0 | 720 | 780 h.86 w1.08 | 920 y-7 h1.1 out | 1040 h.9 in | 1220 bounce", "3": "@32,56 0 | 400 | 520 r-4 | 800 r-4 | 920 r4 | 1200 r4 | 1360" }, (p) => [pearl(32, 13, 4, p.rose), pearl(32, 13, 4, p.rose)]),
    art: { hub: slab("steel", 5, 0, 6, 4), lines: d("steel", 2, 4, "....1..1..../..11.11.11../.1...11...1.".replace("....1..1....", "...11111....").replace("...11111....", "...111111...")), a: s("sapphire", 0, 7, ".##./####/.##./####/####/####"), b: s("gold", 6, 7, ".##./####/.##./####/####/####"), c: s("leaf", 12, 7, ".##./####/.##./####/####/####") },
    act: { extra: { m: pane("ruby", 7, 3, 2, 2, 5), n: pane("ruby", 7, 3, 2, 2, 5) }, fx: "hit 6 2,9 sapphire 4 | hit 14 14,9 leaf 4", tracks: { m: "1|2 x-1 y1|4 x-4 y2|6 x-6 y4|7", n: "9|10 x1 y1|12 x4 y2|14 x6 y4|15", hub: "0|2 l1|4|10 l1|12|20", a: "0|6 !|8 y-1|10|20", c: "0|14 !|16 y-1|18|20", b: "0|6 l-1|18|20" } },
  },
  quantisation: {
    label: "Quantisation",
    draw: (p) => [...[14, 26, 38, 30, 18].map((h, i) => box([p.sky, p.blue, p.violet, p.blue, p.sky][i], 4 + 11.4 * i, 57 - h, 10.4, h, 3)), line("M5 37C16 30 22 9 32 9C42 9 48 30 59 36", p.rose.base, 4.6)],
    score: told(1350, { ...Object.fromEntries([14, 26, 38, 30, 18].map((_, i) => [String(i), `@${9 + 11.4 * i},57 0 | 90 h0 s0 in | ${430 + 80 * i} h0 s0 | ${540 + 80 * i} h1.14 s1 out | ${720 + 80 * i} bounce`])), "5": "@32,30 0 | 60 d0 cut | 130 d0 | 420 d1 even | 1000" }),
    art: { ...Object.fromEntries([4, 7, 9, 7, 4].map((h, i) => [`b${i}`, pane((["gem", "sapphire", "amethyst", "sapphire", "gem"] as const)[i], 1 + 3 * i, 15 - h, 2, h, 4)])), curve: d("pink", 0, 2, "......4444....../.....4....4...../....4......4..../...4........4.../..4..........4../44............44") },
    act: { fx: "", tracks: { curve: "@l 0|2 s0|4 a.4 cut|6 a1 cut|20", ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`b${i}`, `@b 0|2 s0|${8 + i} b.5 cut|${9 + i} b1 cut !|${11 + i}|20`])) } },
  },
  distillation: {
    label: "Distillation",
    draw: (p) => [tube(p.slate, "M27 13H42Q50 13 50 21V29", 7.4), form(p.violet, "M15 6H29V21L38.6 42Q41 49 34 49H10Q3 49 5.4 42L15 21Z", "M12 38L19 23"), path("M10.4 35H33.6L36.6 42Q37.6 46 34 46H10Q6.4 46 7.4 42Z", p.violet.light), form(p.gold, "M45 34H55V41Q60 44 60 50Q60 58 50 58Q40 58 40 50Q40 44 45 41Z", "M45 49Q45 45 48 44")],
    score: told(1500, { "1 2": "@22,49 0 | 120 h.95 | 240 h1.03 | 360 h.95 | 480 h1.03 | 640", "a": "@17,41 60 z.3 | 300 y-8 z1 | 400 y-11 s0", "b": "@27,42 240 z.3 | 480 y-8 z1 | 580 y-11 s0", "c": "@50,30 420 z.2 | 560 z1 | 700 y12 in | 730 y14 s0", "d": "@50,30 720 z.2 | 860 z1 | 1000 y12 in | 1030 y14 s0", "3": "@50,58 0 | 700 | 760 h.92 w1.05 | 900 | 1000 | 1060 h.88 w1.1 | 1260 bounce" }, (p) => [dot(17, 42, 2.6, p.violet.shine), dot(28, 42, 2.2, p.violet.shine), drop(p.gold, 50, 31, 0.7), drop(p.gold, 50, 31, 0.7)]),
    art: { big: s("amethyst", 0, 1, "...###..../...###..../...###..../..#####.../..#####.../.#######../.#######../#########./#########./#########."), pipe: d("steel", 6, 2, "3333333/......3/......3/......3"), little: s("gold", 9, 9, "..###../..###../.#####./#######/#######/.#####."), brew: d("amethyst", 1, 7, ".55555./5555555".replace(".55555.", ".5.555.")) },
    act: { extra: { m: pane("gold", 12, 6, 1, 2, 5) }, fx: "hit 9 12,11 gold 4 | bits 15 12,10 gold 3", tracks: { brew: "0|2 y-1|4|6 y-1|8|18", m: "3|4|6 y1|8 y4|9 s0|11 s1 y0|12 y1|14 y4|15", little: "0|8 !|10|14 !|16|18" } },
  },
  knowledgegraph: {
    label: "Knowledge graph",
    draw: (p) => [line("M31 32L13 15M31 32L52 17M31 32L16 52M31 32L50 50", p.slate.line, 3.6), line("M13 15L52 17M52 17L50 50", p.sky.base, 2.8), pearl(31, 32, 10, p.gold), box(p.violet, 5, 7, 16, 16, 4.4), pearl(52, 16, 8, p.rose), form(p.green, "M15 42L24.6 57H5.4Z"), form(p.blue, "M50 40L60 50L50 60L40 50Z")],
    score: told(1350, { "2": "@31,32 0 | 100 z.8 | 240 z1.2 out | 420 bounce", "0": "0 | 60 d0 cut | 180 d0 | 400 d1 | 1200", "3": "@13,15 0 | 90 x18 y17 z0 | 240 x18 y17 z0 | 400 x-1 y-1 z1.1 out | 560 bounce", "4": "@52,16 0 | 90 x-21 y16 z0 | 280 x-21 y16 z0 | 440 x1 y-1 z1.1 out | 600 bounce", "5": "@15,51 0 | 90 x16 y-19 z0 | 320 x16 y-19 z0 | 480 x-1 y1 z1.1 out | 640 bounce", "6": "@50,50 0 | 90 x-19 y-18 z0 | 360 x-19 y-18 z0 | 520 x1 y1 z1.1 out | 680 bounce", "1": "0 | 60 d0 cut | 660 d0 | 980 d1 | 1250" }),
    art: { web: d("steel", 2, 2, "2..........2/.2........2./..2......2../...2....2.../....2..2..../.....22...../.....22...../....2..2..../...2....2.../..2......2../.2........2./2..........2"), hub: disc("gold", 5, 5, 6), a: slab("amethyst", 0, 0, 5, 5), b: disc("pink", 11, 0, 5), c: s("leaf", 0, 11, "..#../..#../.###./.###./#####"), e: s("sapphire", 11, 11, "..#../.###./#####/.###./..#..") },
    act: { fx: "ring 4 8,8 gold 8", tracks: { hub: "0|2 !|4|18", web: "0|2 s0|6|18", a: "0|2 x5 y5 s0|4 x3 y3 s1|6 x1 y1|8 !|10|18", b: "0|2 x-5 y5 s0|4 x-3 y3 s1|6 x-1 y1|8 !|10|18", c: "0|2 x5 y-5 s0|4 x3 y-3 s1|6 x1 y-1|8 !|10|18", e: "0|2 x-5 y-5 s0|4 x-3 y-3 s1|6 x-1 y-1|8 !|10|18" } },
  },
  chunking: {
    label: "Chunking",
    draw: (p) => [box(p.paper, 5, 5, 25, 54, 5), line("M11 13H23M11 21H20", p.slate.line, 3.2), line("M11 29H23M11 37H20", p.slate.line, 3.2), line("M11 45H23M11 52H20", p.slate.line, 3.2), box(p.blue, 37, 5, 22, 15, 4.4), box(p.violet, 37, 24.5, 22, 15, 4.4), box(p.rose, 37, 44, 22, 15, 4.4), line("M43 12.5H53", p.blue.line, 3), line("M43 32H53", p.violet.line, 3), line("M43 51.5H53", p.rose.line, 3)],
    score: told(1400, { "4 7": "@48,12.5 0 | 100 x-32 s0 in | 200 x-32 s0 | 240 x-32 s1 | 440 x2 out | 580 bounce", "5 8": "@48,32 0 | 100 x-32 s0 in | 420 x-32 s0 | 460 x-32 s1 | 660 x2 out | 800 bounce", "6 9": "@48,51 0 | 100 x-32 s0 in | 640 x-32 s0 | 680 x-32 s1 | 880 x2 out | 1020 bounce", "1": "0 | 180 | 260 x3 s.2 | 520 s.2 | 700", "2": "0 | 400 | 480 x3 s.2 | 740 s.2 | 920", "3": "0 | 620 | 700 x3 s.2 | 960 s.2 | 1140", "0": "@17,59 0 | 230 | 290 x1.5 | 400 | 450 | 510 x1.5 | 620 | 670 | 730 x1.5 | 880" }),
    art: { page: slab("paper", 1, 0, 7, 16), t: d("steel", 3, 2, "111/.../11./.../.../111/.../11./.../.../111/.../11."), a: slab("sapphire", 10, 0, 6, 4), b: slab("amethyst", 10, 6, 6, 4), c: slab("pink", 10, 12, 6, 4) },
    act: { fx: "dust 6 13,4 4 | dust 10 13,10 4 | dust 14 13,16 4", tracks: { a: "0|2 x-8 s0|4 x-6 s1 !|6|18", b: "0|2 x-8 s0|8 x-6 s1 !|10|18", c: "0|2 x-8 s0|12 x-6 s1 !|14|18", page: "0|4 x-1|6|8 x-1|10|12 x-1|14|18" } },
  },
  reranking: {
    label: "Reranking",
    draw: (p) => [box(p.sky, 5, 8, 38, 13, 5), box(p.sky, 5, 26, 38, 13, 5), box(p.gold, 5, 44, 38, 13, 5), tube(p.slate, "M52.5 55V11M45.5 18L52.5 10L59.5 18", 7.4)],
    score: told(1500, { "2": "@24,50 0 | 120 x3 z1.05 | 420 x5 y-36 z1.08 | 540 y-36 in | 600 y-35 h.9 | 900 y-36 | 1180 y-36 | 1380 y0 even", "0": "@24,14 0 | 180 | 360 y18 out | 480 y18 | 1180 y18 | 1360 even", "1": "@24,32 0 | 140 | 320 y18 out | 480 y18 | 1180 y18 | 1380 even", "3": "0 | 120 y3 | 360 y-5 out | 560 bounce" }),
    art: { a: slab("gem", 0, 1, 10, 4), b: slab("gem", 0, 6, 10, 4), c: slab("gold", 0, 11, 10, 4), up: d("steel", 11, 2, "..4../.444./4.4.4/..4../..4../..4../..4../..4../..4../..4../..4../..4..") },
    act: { fx: "hit 8 5,3 gold 5", tracks: { c: "0|2 x1|4 x1 y-5|6 x1 y-10|8 x0 y-10 !|10 y-10|18 y-10|20 y-5|22|24", b: "0|2|4 y5|18 y5|20|24", a: "0|4|6 y5|18 y5|20|24", up: "0|2 y1|4 y-1|6 y-2|8|24" } },
  },
  labelling: {
    label: "Data labelling",
    draw: (p) => [box(p.sky, 5, 5, 42, 42, 7), path("M9 40L20 25L28 34L33 29L43 40V43H9Z", p.blue.base, p.blue.line, 2), dot(34, 17, 4.6, p.gold.base), group("translate(0)", form(p.rose, "M25 45L34 36Q35 35 37 35H56Q59 35 59 38V52Q59 55 56 55H37Q35 55 34 54Z"), dot(35, 45, 2.6, p.rose.line), line("M42 42H52M42 48.5H48", p.rose.line, 3.2))],
    score: told(1300, { "3": "@35,45 0 | 130 x7 y8 r14 s0 in | 260 x7 y8 r14 s0 | 420 x-1 y-1 r-6 s1 out | 500 y0 z.92 | 660 r7 | 820 r-4 | 980 r1.5 | 1120", "0 1 2": "@26,26 0 | 430 | 490 z.96 | 640 bounce" }),
    art: { pic: slab("gem", 0, 0, 12, 12), hills: d("sapphire", 2, 5, "..2...../.222..2./22222222/22222222"), sun: pane("gold", 8, 2, 2, 2, 5), tag: s("pink", 5, 9, "..#########/.##########/###########/###########/.##########/..#########"), hole: pane("coal", 7, 11, 1, 2, 1), txt: d("coal", 10, 11, "1111/..../11..") },
    act: { fx: "hit 8 7,12 pink 5", tracks: { "tag hole txt": "0|2 s0|4 x2 y2 s1|6 x1 y1|8 !|10|18", hole: "0|2 s0|10|18", txt: "0|2 s0|12|18", "pic hills sun": "0|8 x-1 y-1|10|18" } },
  },
};
