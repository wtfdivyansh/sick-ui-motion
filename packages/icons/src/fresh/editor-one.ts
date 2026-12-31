import { inTone } from "../illustrated/drawing";
import { HALF, arrow, whole } from "../illustrated/loops";
import { box, dot, form, group, line, path, pearl, pencil, rect, rotate, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, geoPart, hoop, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const editorOne: FreshSet = {
  regex: {
    label: "Regex",
    draw: (p) => [group("translate(0)", tube(p.violet, "M38 5V29M27.6 11L48.4 23M48.4 11L27.6 23", 7)), pearl(17, 26, 5, p.violet), ...[0, 1, 2, 3, 4].map((i) => box(i === 1 || i === 3 ? p.gold : p.slate, 3 + 12 * i, 41, 10, 15, 3.6))],
    score: told(1250, { "0": "@38,17 0 | 130 r-14 | 620 r240 out | 1100 r240", "1": "@17,26 0 | 130 | 260 y-9 out | 400 y1 in | 560 bounce", ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i + 2), i % 2 ? `@${8 + 12 * i},56 0 | ${200 + 130 * i} | ${320 + 130 * i} y-7 h1.12 out | ${440 + 130 * i} h.88 in | ${620 + 130 * i} bounce` : `@${8 + 12 * i},56 0 | ${200 + 130 * i} | ${280 + 130 * i} h.9 | ${420 + 130 * i}`])) }),
    art: { star: d("amethyst", 6, 0, "...5.../5..5..5/.55455./..444../.44444./4..3..4/...3..."), dot: pane("amethyst", 2, 6, 2, 2, 5), ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`c${i}`, pane(i % 2 ? "gold" : "steel", 1 + 3 * i, 10, 2, 4, i % 2 ? 5 : 3)])), rail: pane("steel", 1, 15, 14, 1, 2) },
    act: { fx: "hit 6 5,11 gold 4 | hit 12 11,11 gold 4", tracks: { star: "@c 0|2 r30 cut|4 cut|6 r30 cut|8 cut|10 r30 cut|12 cut|18", c0: "0|2 l1|4|18", c1: "0|4 y-1|6 y-1 !|8|18", c2: "0|8 l1|10|18", c3: "0|10 y-1|12 y-1 !|14|18", c4: "0|14 l1|16|18" } },
  },
  codecomment: {
    label: "Code comment",
    draw: (p) => [form(p.green, "M14 8H50Q58 8 58 16V36Q58 44 50 44H33L21 55Q17 58 17 53V44H14Q6 44 6 36V16Q6 8 14 8Z", "M15 13H49"), line("M22 35L30 18", p.green.line, 5), line("M34 35L42 18", p.green.line, 5)],
    score: told(1100, { "0": "@18,54 0 | 100 z.94 | 240 z1.05 r-3 out | 420 bounce", "1": "0 | 60 d0 cut | 220 d0 | 340 d1 in | 1000", "2": "0 | 60 d0 cut | 380 d0 | 500 d1 in | 1000", "all": "@32,32 0 | 340 | 380 y1.5 | 460 | 500 y1.5 | 620" }),
    art: { bubble: s("leaf", 1, 1, ".############./##############/##############/##############/##############/##############/##############/##############/##############/.############./..###........./..##........../..#..........."), a: d("coal", 4, 3, "...1/...1/..1./..1./.1../.1../1..."), b: d("coal", 8, 3, "...1/...1/..1./..1./.1../.1../1...") },
    act: { fx: "bits 6 5,10 leaf 4 | bits 10 9,10 leaf 4", tracks: { a: "@t 0|2 s0|4 b.5 cut !|6 b1 cut|18", b: "@t 0|2 s0|8 b.5 cut !|10 b1 cut|18", bubble: "0|6 y1|8|10 y1|12|18" } },
  },
  minimap: {
    label: "Minimap",
    draw: (p) => [box(p.slate, 4, 7, 56, 50, 7), line("M12 18H28M16 27H33M16 36H26M12 45H30", p.slate.light, 4), rect(42, 10, 14, 44, 4, p.slate.line), line("M46 15H52M46 20H50M46 25H52M46 30H49M46 35H52M46 40H50M46 45H52M46 49H49", p.sky.base, 2), rect(42.5, 13, 13, 15, 3.6, "none", p.gold.base, 3.4)],
    score: told(1400, { "4": "0 | 110 y-1.5 | 480 y23 | 700 y23 | 1000 y-1 | 1160", "1": "0 | 110 y1 | 300 y-9 s0 in | 301 y9 s0 cut | 480 y0 s1 out | 700 | 850 y9 s0 in | 851 y-9 s0 cut | 1010 s1 out | 1200" }),
    art: { win: slab("coal", 0, 1, 16, 14), rows: d("steel", 2, 4, "4444.../......./.4444../......./.33..../......./44444../......./333...."), rail: d("sapphire", 11, 3, "444/.../44./.../444/.../4../.../444/.../44."), view: d("gold", 10, 2, "55555/5...5/5...5/5...5/55555") },
    act: { fx: "", tracks: { view: "0|2 y2|4 y4|6 y7|10 y7|12 y4|14 y2|16|20", rows: "0|2 y1 l-1|4 y-1 l1|6|10|12 y-1 l-1|14 y1 l1|16|20" } },
  },
  multicursor: {
    label: "Multiple cursors",
    draw: (p) => [box(p.paper, 5, 7, 54, 50, 7), line("M13 19H25", p.slate.line, 4.6), line("M13 32H34", p.slate.line, 4.6), line("M13 45H29", p.slate.line, 4.6), line("M32 13V25", p.blue.base, 4.4), line("M41 26V38", p.rose.base, 4.4), line("M36 39V51", p.green.base, 4.4)],
    score: told(1500, { "1": "@13,19 0 | 220 w.1 in | 300 w.1 | 700 w1.05 | 900", "2": "@13,32 0 | 220 w.3 in | 300 w.3 | 700 w1.03 | 900", "3": "@13,45 0 | 220 w.2 in | 300 w.2 | 700 w1.04 | 900", "4": "0 | 220 x-11 in | 300 x-11 | 700 x.6 | 760 | 900 | 901 s0 cut | 1030 s0 | 1031 cut | 1160 | 1161 s0 cut | 1290 s0 | 1291 cut | 1450", "5": "0 | 220 x-14.6 in | 300 x-14.6 | 700 x.6 | 760 | 900 | 901 s0 cut | 1030 s0 | 1031 cut | 1160 | 1161 s0 cut | 1290 s0 | 1291 cut | 1450", "6": "0 | 220 x-12.8 in | 300 x-12.8 | 700 x.6 | 760 | 900 | 901 s0 cut | 1030 s0 | 1031 cut | 1160 | 1161 s0 cut | 1290 s0 | 1291 cut | 1450" }),
    art: { page: slab("paper", 0, 1, 16, 14), a: pane("steel", 2, 4, 4, 1, 2), b: pane("steel", 2, 8, 7, 1, 2), c: pane("steel", 2, 12, 5, 1, 2), ca: pane("sapphire", 7, 3, 1, 3, 4), cb: pane("ruby", 10, 7, 1, 3, 4), cc: pane("leaf", 8, 11, 1, 3, 4) },
    act: { fx: "", tracks: { a: "@l 0|2 a.25 cut|6 a.5 cut|8 a.75 cut|10 a1 cut|22", b: "@l 0|2 a.57 cut|6 a.71 cut|8 a.86 cut|10 a1 cut|22", c: "@l 0|2 a.4 cut|6 a.6 cut|8 a.8 cut|10 a1 cut|22", "ca cb cc": "0|2 x-3|4 x-3 s0|5 x-3 s1|6 x-2|8 x-1|10|13 s0|15|17 s0|19|22" } },
  },
  codefolding: {
    label: "Code folding",
    draw: (p) => [box(p.slate, 5, 6, 54, 52, 7), line("M12 14.5L16.5 19.5L21 14.5", p.gold.base, 4.6), line("M28 17H49", p.slate.light, 4.6), line("M30 27H46", p.sky.base, 4.4), line("M30 36H42", p.sky.base, 4.4), line("M28 47H49", p.slate.light, 4.6), line("M16.5 26V40", p.slate.light, 2.8)],
    score: told(1450, { "1": "@16.5,17 0 | 100 | 260 r-98 out | 360 r-90 | 780 r-90 | 940 r8 out | 1060", "3": "@38,17 0 | 120 | 290 y-9 s0 in | 800 y-9 s0 | 960 y1.5 s1 out | 1080", "4": "@36,17 0 | 100 | 250 y-17 s0 in | 850 y-17 s0 | 1020 y1.5 s1 out | 1140", "6": "@16.5,24 0 | 90 | 250 h0 in | 800 h0 | 980 h1 out | 1100", "5": "0 | 130 | 320 y-21 in | 420 y-19 | 780 y-19 | 960 y2 out | 1120 bounce" }),
    art: { win: slab("coal", 0, 1, 16, 14), tip: d("gold", 2, 4, "5.5/.5."), top: pane("steel", 7, 4, 6, 1, 4), a: pane("sapphire", 8, 7, 4, 1, 5), b: pane("sapphire", 8, 9, 3, 1, 5), end: pane("steel", 7, 12, 6, 1, 4), rail: pane("steel", 3, 7, 1, 5, 2) },
    act: { fx: "", tracks: { tip: "@3,5 0|2 r-90 cut|12 cut !|14|20", b: "0|2 y-1|4 s0|14 y-1|16|20", a: "0|2|4 y-1|6 s0|12 y-1|14|20", end: "0|2 y-2|4 y-4|6 y-5 !|8 y-5|12 y-3|14 y-1|16|20", rail: "@t 0|2 b.6 cut|4 s0|14 b.6 cut|16 b1 cut|20" } },
  },
  jumpto: {
    label: "Go to definition",
    draw: (p) => [box(p.blue, 4, 36, 24, 20, 5), line("M10 46H22", p.blue.line, 4), box(p.gold, 34, 30, 26, 26, 6), line("M41 40H53M41 47H48", p.gold.line, 3.6), line("M15 29Q18 8 44 13", p.slate.line, 4.6), line("M38 5L47 14L39 22", p.slate.line, 4.6)],
    score: told(1300, { "0 1": "@16,56 0 | 100 h.86 w1.06 | 260 bounce", "4": "0 | 60 d0 cut | 160 d0 | 440 d1 in | 1200", "5": "@45,14 0 | 60 z0 cut | 390 z0 | 500 z1.3 out | 660 bounce", "2 3": "@47,56 0 | 500 | 560 h.94 | 700 y-5 h1.06 out | 820 h.9 w1.05 in | 1000 bounce", "a": "@15,42 160 z.8 | 440 x28 y-28 r120 hop4 | 560 x32 y-4 r200 in | 600 x32 y0 s0" }, (p) => [pearl(15, 42, 4.4, p.rose)]),
    art: { a: slab("sapphire", 0, 9, 7, 6), al: pane("paper", 2, 12, 3, 1, 5), b: slab("gold", 8, 8, 8, 8), bl: d("clay", 10, 10, "2222/..../222."), arc: d("steel", 3, 1, "..4444..../.4......../4........./4........./4........./4........."), tip: d("steel", 9, 0, "4../.4./..4/.4./4..".replace("4../.4./..4/.4./4..", "4../44./444/44./4..")) },
    act: { extra: { m: pane("ruby", 3, 8, 2, 2, 5) }, fx: "hit 10 12,11 gold 7", tracks: { m: "1|2 y-3|4 x1 y-6|6 x5 y-7|8 x8 y-4|10 x8 y1|11", a: "0|2 !|4|20", arc: "@l 0|2 s0|4 a.3 cut|6 a1 cut|20", tip: "0|2 s0|6|20", "b bl": "0|10 y1|12|20", b: "0|10 !|12|20" } },
  },
  renamesymbol: {
    label: "Rename symbol",
    draw: (p) => [box(p.violet, 4, 7, 35, 19, 6), line("M11 16.5H25", p.violet.shine, 4.4), line("M31 11V22", p.paper.shine, 3.8), box(p.sky, 16, 32, 25, 11, 5), box(p.sky, 16, 47, 25, 11, 5), inTone({ join: true, gap: false }, line("M9 27V52.5H16M9 37.5H16", p.slate.line, 3.6)), pencil(p)],
    score: told(1500, { "1": "@11,16.5 0 | 180 w0 in | 330 w0 | 640 w1 | 1400", "2": "0 | 180 x-15 in | 330 x-15 | 640 | 800 | 801 s0 cut | 900 s0 | 901 cut | 1400", "6": "@43,42 0 | 180 x-7 y-7 | 330 x-8 y-9 r-6 | 430 x-6 y-9 r6 | 530 x-4 y-9 r-6 | 640 x-2 y-9 r4 | 820 bounce", "3": "@28,37.5 0 | 700 | 790 z.86 | 930 z1.12 out | 1090 bounce", "4": "@28,52.5 0 | 820 | 910 z.86 | 1050 z1.12 out | 1210 bounce", "5": "0 | 60 d0 cut | 620 d0 | 860 d1 | 1400" }),
    art: { a: slab("amethyst", 0, 1, 10, 5), al: pane("paper", 2, 3, 4, 1, 6), cur: pane("paper", 7, 2, 1, 3, 6), rail: d("steel", 1, 7, "3../333/3../3../3../333"), b: slab("gem", 4, 7, 7, 3), c: slab("gem", 4, 11, 7, 3), pen: d("gold", 10, 5, "...44/..554/.5544/.554./255../22...") },
    act: { fx: "hit 12 7,8 gem 4 | hit 14 7,12 gem 4", tracks: { al: "@l 0|2 s0|4 a.25 cut|6 a.5 cut|8 a.75 cut|10 a1 cut|20", cur: "0|2 x-4|4 x-3|6 x-2|8 x-1|10|14 s0|16|20", pen: "0|2 x-3 y-3|4 x-2 y-2|6 x-2 y-3|8 x-1 y-2|10 x-1 y-3|12|20", b: "0|10 amethyst|12 !|14|20", c: "0|12 amethyst|14 !|16|20" } },
  },
  commandpalette: {
    label: "Command palette",
    draw: (p) => [box(p.slate, 5, 7, 54, 50, 8), box(p.paper, 11, 13, 42, 10, 5), line("M17 18H27", p.slate.line, 3.4), rect(11, 28, 42, 9, 4, p.blue.base), dot(17, 32.5, 2.4, p.paper.shine), line("M24 32.5H42", p.paper.shine, 3.6), dot(17, 42, 2.4, p.slate.light), dot(17, 50, 2.4, p.slate.light), line("M24 42H37M24 50H41", p.slate.light, 3.6)],
    score: told(1450, { "2": "@17,18 0 | 80 w0 cut | 180 w0 | 400 w1 | 1300", "3": "@32,32.5 0 | 460 | 530 y9.3 out | 640 y9.3 | 710 y17.6 out | 820 y17.6 w.95 h.85 | 920 y17.6 w1.02 | 1040 y17.6 | 1160 y-1 out | 1300", "0 1": "@32,32 0 | 820 | 860 z.98 | 980" }),
    art: { win: slab("coal", 0, 1, 16, 14), field: pane("paper", 2, 3, 12, 3, 5), q: pane("steel", 3, 4, 4, 1, 1), bar: pane("sapphire", 2, 7, 12, 2, 3), a: d("paper", 3, 7, "5.55555"), b: d("steel", 3, 10, "4.4444"), c: d("steel", 3, 13, "4.44444") },
    act: { fx: "hit 11 8,13 sapphire 6", tracks: { q: "@l 0|2 s0|3 a.5 cut|5 a1 cut|20", bar: "0|6 y3|8 y5|11 y5 !|13 y5|15|20" } },
  },
  hotreload: {
    label: "Hot reload",
    draw: (p) => [group("translate(0)", whole(arrow(p.blue, HALF, 5.4)), whole(rotate(180, arrow(p.blue, HALF, 5.4)))), group("translate(9.2 8.6) scale(.72)", form(p.red, "M33 15Q34 23 40 28Q45 33 42 40Q39 47 32 47Q23 47 21 39Q20 33 25 28Q26 32 29 32Q27 22 33 15Z")), group("translate(9.2 8.6) scale(.72)", path("M32 33Q38 37 36.5 41.5Q35 45 31.5 45Q27.5 44.6 27.5 40.6Q28 37 32 33Z", p.gold.light, p.gold.line, 1.6))],
    score: told(1300, { "0": "@32,32 0 | 120 r-16 | 560 r372 out | 720 r360 | 1200 r360", "1": "@32,47 0 | 120 h.8 w1.08 | 300 h1.18 w.94 out | 430 h.92 k5 | 560 h1.12 k-5 | 700 h.95 k3 | 860 h1.05 | 1020", "2": "@32,46 0 | 120 z.7 | 300 z1.25 out | 430 z.85 | 560 z1.2 | 700 z.92 | 900" }),
    art: { a: geoPart("sapphire", hoop(200, 340, { r: 6.4, thick: 2, head: 2.6 })), b: geoPart("sapphire", hoop(20, 160, { r: 6.4, thick: 2, head: 2.6 })), fire: s("ruby", 5, 2, "...#../..##../..##../.####./#####./######/######/######/######/.####."), heart: d("gold", 6, 8, ".5../.55./5555/.55.") },
    act: { fx: "rise 4 8,3 gold 5", tracks: { "a b": "@8,8 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|20 r180", fire: "@b 0|2 h.8 cut|4 h1.1 cut !|6 cut|8 k1|10|12 k-1|14|20", heart: "0|4 y-1|6|8 l1|10|12 y-1|14|20" } },
  },
  inspectelement: {
    label: "Inspect element",
    draw: (p) => [line("M8 18V8H18M26 8H36M44 8H54V18M54 26V32M8 26V36M8 44V54H18M26 54H32", p.slate.line, 4), box(p.sky, 16, 16, 30, 27, 5), form(p.violet, "M31 29.5Q29.6 26.6 32.6 27.8L57 37.4Q60 38.8 57 40.2L47 44.4L42.6 55Q41.2 58 40 55Z", "M35 32L50 38")],
    score: told(1300, { "2": "@31,28 0 | 150 x9 y9 | 330 x-3 y-3 out | 420 x-2 y-2 z.84 | 540 x-2 y-2 z1.05 out | 720 bounce", "1": "@31,29.5 0 | 110 z.94 | 410 z.94 | 540 z1.09 out | 720 bounce", "0": "@31,31 0 | 90 z.8 s0 in | 430 z.75 s0 | 580 z1.08 s1 out | 760 bounce" }),
    art: { dash: d("steel", 0, 0, "33.33.33.33.33/3............3/............../3............3/3............3/............../3............3/3............./............../3............./3............./............../3............./33.33.33......"), el: s("gem", 3, 3, "########/########/########/########/########/########/########/########"), cur: s("amethyst", 7, 7, "##......./####...../######.../########./#######../######.../#######../###.###../#...##...") },
    act: { fx: "hit 6 7,7 gem 6", tracks: { cur: "0|2 x2 y2|4 x1 y1|6 x-1 y-1 !|8|18", el: "0|2 l-1|6 !|8|18", dash: "0|2 s0|8|10 s0|12|18" } },
  },
};
