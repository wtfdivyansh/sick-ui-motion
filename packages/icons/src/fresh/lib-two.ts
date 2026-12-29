import { box, dot, line, star, rect, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const libTwo: FreshSet = {
  libcopy: {
    label: "Library copy",
    draw: (p) => [box(p.slate, 7, 7, 34, 36, 7), box(p.blue, 23, 21, 34, 36, 7), line("M32 33H48M32 43H42", p.blue.shine, 4.4)],
    score: told(1050, { "1 2": "0 | 190 x-16 y-14 in | 290 x-16 y-14 | 600 x2 y2 out | 820 bounce", "0": "@24,25 0 | 170 | 240 z.95 | 460 bounce" }),
    art: { a: slab("steel", 1, 1, 9, 10), b: slab("sapphire", 6, 5, 9, 10), t: d("sapphire", 8, 8, "55555/...../555..") },
    act: { fx: "", tracks: { "b t": "0|2 x-3 y-2|3 x-5 y-4|6 x-5 y-4|8 x-3 y-2|9 x-1 y-1|10 x0 y0|18", a: "0|3 !|5|18" } },
  },
  libcheck: {
    label: "Library done",
    draw: (p) => [line("M10 34L25 49L54 17", p.green.base, 11)],
    score: told(1100, { "0": "@25,49 0 | 60 d0 s0 cut | 120 d0 s1 | 260 d.4 in | 500 d1 out | 580 z1.1 | 740 z.97 | 880 bounce" }),
    art: { t: s("leaf", 1, 3, "............##/...........###/..........###./.........###../##......###.../###....###..../.###..###...../..######....../...####......./....##........") },
    act: { fx: "ring 9 8,8 leaf 8 | twinkle 11 14,3 leaf 4", tracks: { t: "@l 0|1 s0|3 a.25 s1 cut|5 a.45 cut|7 a.75 cut|9 a1 cut !|11|20" } },
  },
  libclose: {
    label: "Library close",
    draw: (p) => [line("M14 14L50 50", p.rose.base, 10.4), line("M50 14L14 50", p.rose.base, 10.4)],
    score: told(1150, { "0": "@32,32 0 | 130 z1.1 | 340 r-45 z.9 in | 480 r-45 h1 z.5 | 640 r-45 z.9 | 820 r4 out | 980 bounce", "1": "@32,32 0 | 130 z1.1 | 340 r45 z.9 in | 480 r45 z.5 | 640 r45 z.9 | 820 r-4 out | 980 bounce" }),
    art: { a: s("ruby", 2, 2, "##........../###........./.###......../..###......./...###....../....###...../.....###..../......###.../.......###../........###./.........###/..........##"), b: s("ruby", 2, 2, "..........##/.........###/........###./.......###../......###.../.....###..../....###...../...###....../..###......./.###......../###........./##..........") },
    act: { fx: "hit 7 8,8 ruby 4", tracks: { "a b": "@8,8 0|2 w.8 h.8 cut|4 w.6 h.6 cut|6 w.3 h.3 cut|7 s0|15 w.6 h.6 s1 cut|17 w1 h1 cut !|19|23" } },
  },
  libchevron: {
    label: "Open the list",
    draw: (p) => [line("M12 22L32 42L52 22", p.blue.base, 10.4)],
    score: told(1100, { "0": "@32,32 0 | 130 y-4 | 300 y8 h.8 in | 460 y-3 h1.12 out | 620 y5 | 780 bounce" }),
    art: { v: s("sapphire", 1, 4, "##..........##/###........###/.###......###./..###....###../...###..###.../....######..../.....####...../......##......") },
    act: { fx: "", tracks: { v: "0|2 y-2|4 y1|5 y3 !|7 y3|9 y0|11 y2|13 y0|20" } },
  },
  libarrow: {
    label: "Go there",
    draw: (p) => [line("M8 32H50", p.blue.base, 9), line("M36 14L54 32L36 50", p.blue.base, 9)],
    score: told(1150, { "0": "@54,32 0 | 140 x-5 w.8 in | 320 x4 w1.06 out | 480 | 1150", "1": "0 | 140 x-7 in | 320 x4 out | 480 x-1.6 | 640 bounce" }),
    art: { bar: s("sapphire", 1, 7, "############/############"), tip: s("sapphire", 8, 2, "##..../###.../.###../..###./...###/...###/..###./.###../###.../##....") },
    act: { fx: "windleft 5 3,8 gem 5", tracks: { "bar tip": "0|2 x-1|4 x1 !|6 x1|8 x0|10 x1|12 x0|18" } },
  },
  libfilter: {
    label: "Library filter",
    draw: (p) => [line("M8 16H56", p.blue.base, 8), line("M16 32H48", p.violet.base, 8), line("M25 48H39", p.rose.base, 8)],
    score: told(1400, { "0": "@32,16 0 | 120 w1.05 | 360 w.32 in | 620 w.32 | 840 w1.05 out | 1000 bounce", "1": "@32,32 0 | 170 | 400 w1.42 out | 620 w1.42 | 880 w.94 in | 1040 bounce", "2": "@32,48 0 | 220 | 450 w2.3 out | 620 w2.3 | 920 w.86 in | 1080 bounce" }),
    art: { a: pane("sapphire", 1, 3, 14, 2, 3), b: pane("amethyst", 3, 7, 10, 2, 3), c: pane("ruby", 6, 11, 4, 2, 3) },
    act: { fx: "", tracks: { a: "0|2 w.86 cut|4 w.57 cut|6 w.29 cut !|8|14 w.57 cut|16 w1 cut|22", b: "0|6 w1.2 cut|14 w1 cut|22", c: "0|2 w1.5 cut|4 w2.5 cut|6 w3.5 cut !|8|14 w2 cut|16 w1 cut|22" } },
  },
  libplus: {
    label: "Library add",
    draw: (p) => [rect(28, 10, 8, 44, 4, p.green.base), rect(10, 28, 44, 8, 4, p.green.base)],
    score: told(1100, { "0": "@32,32 0 | 60 h0 s0 cut | 300 h0 s0 | 310 h.1 s1 | 480 h1.14 out | 640 h.95 | 780 bounce", "1": "@32,32 0 | 140 w1.08 | 280 w.8 in | 460 w1.12 out | 640 w.96 | 780 bounce" }),
    art: { v: s("leaf", 1, 1, ".....####...../.....####...../.....####...../.....####...../.....####...../##############/##############/##############/##############/.....####...../.....####...../.....####...../.....####...../.....####.....") },
    act: { fx: "ring 9 8,8 leaf 8", tracks: { v: "@c 0|2 h.28 cut|5 h.5 cut|7 h.75 cut|9 h1 cut !|11|18" } },
  },
  libminus: {
    label: "Library remove",
    draw: (p) => [rect(10, 28, 44, 8, 4, p.rose.base)],
    score: told(1050, { "0": "@32,32 0 | 280 | 360 y1 w1.08 | 480 w.7 in | 640 w1.06 out | 800 bounce", "a": "@32,32 40 h1 s1 | 260 h.15 in | 280 h0 s0" }, (p) => [rect(28, 10, 8, 44, 4, p.rose.base)]),
    art: { h: s("ruby", 1, 6, "##############/##############/##############/##############") },
    act: { extra: { v: s("ruby", 1, 1, ".....####...../.....####...../.....####...../.....####...../.....####...../##############/##############/##############/##############/.....####...../.....####...../.....####...../.....####...../.....####.....") }, fx: "", tracks: { v: "@c 0|2|4 h.6 cut|6 h.32 cut", h: "0|6 s0|7 !|9 w.86 cut|11 w1 cut|18" } },
  },
  liblock: {
    label: "Pro lock",
    draw: (p) => [tube(p.slate, "M20 30V20A12 12 0 0 1 44 20V30", 9.4), box(p.gold, 9, 27, 46, 32, 9), dot(32, 40, 4.6, p.gold.line), line("M32 41V49", p.gold.line, 5)],
    score: told(1450, { "0": "@32,28 0 | 140 y2 h.92 | 320 y-7 out | 560 y-6 | 640 y-7 | 760 y1.6 in | 900 bounce", "1": "@32,59 0 | 140 h.95 | 320 h1.03 | 480 | 740 | 800 h.92 w1.03 | 960 bounce", "2 3": "@32,43 0 | 740 | 800 y1.6 | 960 bounce" }),
    art: { loop: d("steel", 4, 0, ".333333./33....33/3......3/3......3/3......3/3......3/3......3"), body: slab("gold", 2, 6, 12, 10), hole: d("clay", 7, 9, "11/11/11/11") },
    act: { fx: "hit 13 8,6 steel 6", tracks: { loop: "0|2 y1|4 y-1|5 y-2|10 y-2|12 y0|22", "body hole": "0|12 y0 !|14|22" } },
  },
  libpro: {
    label: "Library Pro",
    draw: (p) => [star(32, 33, 27, p.gold)],
    score: told(1400, { "0": "@32,33 0 | 140 z.84 in | 360 z1.1 out | 520 z.97 | 660 bounce", "a": "@32,6 330 z.2 s1 | 520 z1 | 700 z.2 s0", "b": "@57,25 420 z.2 s1 | 610 z1 | 790 z.2 s0", "c": "@48,54 510 z.2 s1 | 700 z1 | 880 z.2 s0", "d": "@16,54 600 z.2 s1 | 790 z1 | 970 z.2 s0", "e": "@7,25 690 z.2 s1 | 880 z1 | 1060 z.2 s0" }, (p) => [dot(32, 7, 4.4, p.paper.shine), dot(56, 25, 4.4, p.paper.shine), dot(47, 53, 4.4, p.paper.shine), dot(17, 53, 4.4, p.paper.shine), dot(8, 25, 4.4, p.paper.shine)]),
    art: { st: s("gold", 0, 0, ".......##......./.......##......./......####....../......####....../.....######...../################/.##############./..############../...##########.../...##########.../...##########.../..############../..#####..#####../.####......####./.##..........##.") },
    act: { fx: "charge 1 8,7 gold 7 | ring 9 8,7 gold 8 | twinkle 13 13,3 gold 4 | twinkle 16 3,12 gold 4", tracks: { st: "0|2 l-1|7 l-1|9 !|11|13 l1|15 l0|22" } },
  },
};
