import { inTone } from "../illustrated/drawing";
import { box, burst, dot, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { ring } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s, x } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const dataOne: FreshSet = {
  pipeline: {
    label: "Data pipeline",
    draw: (p) => [inTone({ none: true }, pearl(9, 20, 5, p.gold)), inTone({ tint: 0, join: true }, tube(p.blue, "M13 20H25Q32 20 32 27V37Q32 44 39 44H51", 11)), inTone({ tint: 1, gap: false }, box(p.blue, 10, 11, 7, 18, 3)), inTone({ tint: 1, gap: false }, box(p.blue, 47, 35, 7, 18, 3)), inTone({ tint: 1, gap: false }, group("translate(0)", tube(p.slate, "M32 32V14", 7), tube(p.red, "M24 14H40", 6), pearl(32, 32, 6.4, p.red)))],
    score: told(1500, { "4": "@32,14 0 | 150 r0 w.2 | 300 w-1 | 450 w.2 | 600 w1 | 1300", "0": "0 | 100 | 260 x8 s0 in | 860 x8 s0 | 861 x44 y24 s0 cut | 880 x44 y24 s1 | 1040 x50 y24 out | 1120 x54 y30 s0 in | 1121 x-8 s0 cut | 1200 x-8 s0 | 1360 bounce", "1": "@32,32 0 | 280 | 380 z1.04 | 480 | 600 z1.04 | 720 | 1300", "3": "@50,44 0 | 780 | 860 h1.16 | 1040 bounce", "2": "@13,20 0 | 220 | 290 h1.16 | 460 bounce" }),
    art: { a: slab("sapphire", 2, 3, 7, 4), down: slab("sapphire", 6, 4, 4, 9), b: slab("sapphire", 7, 10, 7, 4), ca: slab("steel", 1, 2, 2, 6), cb: slab("steel", 13, 9, 2, 6), stem: pane("coal", 8, 1, 1, 3, 2), wheel: pane("ruby", 6, 0, 5, 1, 4), ball: pane("gold", 0, 4, 1, 2, 5) },
    act: { extra: { m: pane("gold", 7, 4, 2, 2, 5) }, fx: "bits 10 15,12 gold 3", tracks: { ball: "0|2 x1 s0|14 s0|16|20", wheel: "0|2 w.4 cut|4 w1 cut|6 w.4 cut|8 w1 cut|20", m: "2 x-4|4|6 y3|8 y7|10 x5 y7|11 s0", "a ca": "0|2 l1|4|20", down: "0|5 l1|7|20", "b cb": "0|8 l1|10|20" } },
  },
  datalake: {
    label: "Data lake",
    draw: (p) => [box(p.gold, 13, 14, 13, 13, 3.6), box(p.rose, 37, 8, 13, 13, 3.6), oval(32, 45, 29, 14, p.gold.shade, p.gold.line, 2.8), oval(32, 43, 25, 10.6, p.blue.base, p.blue.line, 2.4), line("M17 42Q21 39 25 42T33 42M31 48Q35 45 39 48T47 48", p.blue.shine, 3)],
    score: told(1550, { "0": "@19,20 0 | 130 y-5 | 330 y20 in | 370 y22 h.4 s0 | 620 y-14 s0 | 860 y1 s1 | 1020 bounce", "1": "@43,14 0 | 260 y-3 | 520 y27 in | 560 y29 h.4 s0 | 860 y-8 s0 | 1100 y1 s1 | 1260 bounce", "3": "@32,43 0 | 330 | 400 h.86 | 520 h1.08 | 620 h.9 | 760 h1.04 | 960", "4": "0 | 330 | 400 y3 | 520 y-2 | 620 y2 | 760 y-1 | 960", "a": "@20,42 340 z.4 s1 | 720 z1.3 s0", "b": "@43,43 530 z.4 s1 | 900 z1.2 s0" }, (p) => [ring(p.sky, 20, 42, 10, 4.4, 3), ring(p.sky, 43, 43, 10, 4.4, 3)]),
    art: { sand: s("copper", 0, 9, "...##########.../.##############./################/.##############./...##########..."), water: d("sapphire", 2, 10, "..33333333../333333333333/..33333333.."), foam: d("gem", 4, 11, "44..4.44"), a: slab("gold", 3, 3, 4, 4), b: slab("pink", 9, 1, 4, 4) },
    act: { fx: "bits 6 5,10 gem 5 | bits 12 11,10 gem 5", tracks: { a: "0|2 y-1|4 y3|6 y7|7 s0|14 y-3 s0|15 y-2 s1|17|22", b: "0|6 y-1|8 y3|10 y7|12 y9|13 s0|16 y-3 s0|17 y-1 s1|19|22", foam: "0|6 x1|8 x-1|10 x1|12 x-1|14|22" } },
  },
  warehouse: {
    label: "Data warehouse",
    draw: (p) => [path("M6 24L30 8Q32 6.6 34 8L58 24V54Q58 58 54 58H10Q6 58 6 54Z", p.blue.base, p.blue.line, 2.8), rect(14, 31, 36, 27, 3, p.slate.line), box(p.gold, 17, 44, 13, 13, 3), box(p.gold, 33, 44, 13, 13, 3), box(p.gold, 25, 32.6, 13, 12, 3), form(p.slate, "M14 34Q14 31 17 31H47Q50 31 50 34V57H14Z"), line("M17 38H47M17 45H47M17 52H47", p.slate.light, 2.4), pearl(32, 20, 4.4, p.gold)],
    score: told(1650, { "5": "@32,31 0 | 120 h1.02 | 420 h.12 | 1050 h.12 | 1300 h1.03 in | 1440 bounce", "6": "0 | 120 | 260 y-8 s0 | 1180 y-8 s0 | 1340", "4": "@31,44 0 | 440 | 560 y-3 | 680 y0 in | 1300", "2 3": "@32,57 0 | 660 | 710 h.88 | 860 bounce | 1500", "7": "@32,20 0 | 380 z1.3 | 560 | 1500" }),
    art: { house: s("sapphire", 0, 1, ".......##......./.....######...../...##########.../.##############./################/################/################/################/################/################/################/################/################/################"), dark: pane("coal", 3, 7, 10, 8, 1), a: slab("gold", 4, 11, 4, 4), b: slab("gold", 8, 11, 4, 4), c: slab("gold", 6, 7, 4, 4), door: d("steel", 3, 7, "4444444444/3333333333/4444444444/3333333333/4444444444/3333333333/4444444444/3333333333"), lamp: pane("gold", 7, 4, 2, 1, 5) },
    act: { fx: "dust 20 8,15 7", tracks: { door: "@t 0|2 b.75 cut|4 b.5 cut|6 b.25 cut|8 b.12 cut|16 b.4 cut|18 b.7 cut|20 b1 cut|24", c: "0|8 y-1|10|24", lamp: "0|2 l-2|4|6 l-2|8|24" } },
  },
  datacleaning: {
    label: "Data cleaning",
    draw: (p) => [box(p.paper, 5, 8, 45, 48, 6), line("M12 19H43M12 29H43M12 39H43M12 48H30", p.blue.base, 4.6), dot(20, 24, 2.6, p.slate.base), dot(33, 34, 3, p.slate.base), dot(17, 43.6, 2.4, p.slate.base), group("translate(0)", box(p.gold, 33, 37, 27, 14, 5), line("M37 56H56", p.mint.line, 0.1), box(p.green, 33, 47, 27, 9, 4))],
    score: told(1600, { "5": "@46,47 0 | 130 y-4 r-6 | 300 x-28 y-31 | 500 x-3 y-28 even | 640 x-28 y-17 | 860 x-2 y-15 even | 1000 x-28 y-3 | 1180 x-3 y-2 even | 1360 bounce", "2": "0 | 390 | 440 s0 cut | 1320 s0 | 1560 s1", "3": "0 | 760 | 810 s0 cut | 1360 s0 | 1580 s1", "4": "0 | 1020 | 1060 s0 cut | 1400 s0 | 1590 s1", "a": "@36,18 480 z.2 | 640 z1 | 860 z1.2 s0", "b": "@18,40 1160 z.2 | 1300 z1 | 1480 z1.2 s0" }, (p) => [burst(36, 17, 6, p.sky), burst(18, 40, 6, p.sky)]),
    art: { page: slab("paper", 0, 1, 13, 14), t: d("sapphire", 2, 3, "333333333/........./333333333/........./333333333/........./33333...."), m1: d("coal", 3, 4, "11"), m2: d("coal", 8, 6, "11/1."), m3: d("coal", 4, 8, "11"), top: slab("gold", 8, 9, 8, 3), low: slab("leaf", 8, 12, 8, 3) },
    act: { fx: "twinkle 8 11,4 gem 3 | twinkle 18 3,10 gem 3", tracks: { "top low": "0|2 x-7 y-8|4 x-4 y-8|6 x-1 y-8|8 x-7 y-5|10 x-4 y-5|12 x-1 y-5|14 x-7 y-2|16 x-3 y-2|18|24", m1: "0|4 s0|21 s0|22|24", m2: "0|10 s0|21 s0|22|24", m3: "0|14 s0|21 s0|22|24" } },
  },
  heatmap: {
    label: "Heatmap",
    draw: (p) => { const c = [p.sky, p.blue, p.violet, p.rose, p.red]; return [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((k) => box(c[Math.max(0, 4 - Math.round(Math.hypot(r - 1.2, k - 1.8) * 1.5))], 5 + 13.8 * k, 5 + 13.8 * r, 12.4, 12.4, 3.4))); },
    score: told(1350, Object.fromEntries([0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((k) => { const far = Math.hypot(r - 1.2, k - 1.8); const t = Math.round(180 + 190 * far); return [String(4 * r + k), `@${11.2 + 13.8 * k},${11.2 + 13.8 * r} 0 | 100 z.3 s.2 in | ${t} z.3 s.2 | ${t + 130} z1.14 s1 out | ${t + 310} bounce`]; })))),
    art: Object.fromEntries([0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((k) => [`c${r}${k}`, pane((["gem", "sapphire", "amethyst", "pink", "ruby"] as const)[Math.max(0, 4 - Math.round(Math.hypot(r - 1.2, k - 1.8) * 1.5))], 4 * k, 4 * r, 4, 4, 3 + ((r + k) % 2))]))),
    act: { fx: "", tracks: Object.fromEntries([0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((k) => { const t = 4 + 2 * Math.round(Math.hypot(r - 1.2, k - 1.8) * 1.6); return [`c${r}${k}`, `0|2 sapphire l-2|${t} gold !|${t + 2} l1|${t + 4}|22`]; }))) },
  },
  scatterplot: {
    label: "Scatter plot",
    draw: (p) => [line("M7 7V52Q7 57 12 57H58", p.slate.line, 5), line("M14 48L56 13", p.rose.base, 4), ...([[18, 40], [23, 49], [29, 30], [34, 41], [42, 32], [41, 17], [52, 24]] as const).map(([x, y], i) => pearl(x, y, 4.4, i % 2 ? p.sky : p.blue))],
    score: told(1400, { ...Object.fromEntries(([[18, 40], [23, 49], [29, 30], [34, 41], [42, 32], [41, 17], [52, 24]] as const).map(([x, y], i) => [String(i + 2), `@${x},${y} 0 | 100 z0 in | ${170 + 60 * i} z0 | ${290 + 60 * i} z1.4 out | ${460 + 60 * i} bounce`])), "1": "0 | 60 d0 cut | 700 d0 | 940 d1 out | 1350" }),
    art: { axis: d("steel", 0, 1, "3............../3............../3............../3............../3............../3............../3............../3............../3............../3............../3............../3............../3............../333333333333333"), fit: d("pink", 2, 2, "...........44/..........4../.........4.../.......44..../......4....../.....4......./...44......../..4........../.4.........../4............"), a: pane("sapphire", 3, 7, 2, 2, 4), b: pane("gem", 6, 11, 2, 2, 4), c: pane("sapphire", 6, 4, 2, 2, 4), e: pane("gem", 10, 8, 2, 2, 4), f: pane("sapphire", 9, 1, 2, 2, 4), g: pane("gem", 13, 5, 2, 2, 4) },
    act: { fx: "", tracks: { ...Object.fromEntries(["a", "b", "c", "e", "f", "g"].map((k, i) => [k, `0|2 s0|${3 + i} !|${5 + i}|22`])), fit: "@l 0|2 s0|12 a.3 cut|14 a.7 cut|16 a1 cut !|18|22" } },
  },
  funnelchart: {
    label: "Funnel chart",
    draw: (p) => [form(p.blue, "M7 6H57Q60 6 59 9L55.6 17Q55 18.6 53 18.6H11Q9 18.6 8.4 17L5 9Q4 6 7 6Z"), form(p.violet, "M12.6 22H51.4Q54 22 53 24.4L49.6 32Q49 33.6 47 33.6H17Q15 33.6 14.4 32L11 24.4Q10 22 12.6 22Z"), form(p.rose, "M19 37H45Q47.6 37 46.6 39.4L43.4 46.4Q42.6 48 41 48H23Q21.4 48 20.6 46.4L17.4 39.4Q16.4 37 19 37Z"), pearl(32, 56, 4.6, p.gold)],
    score: told(1450, { "0": "@32,12 0 | 90 w.2 s0 in | 180 w.2 s0 | 330 w1.08 s1 out | 490 bounce", "1": "@32,28 0 | 90 w.2 s0 in | 320 w.2 s0 | 470 w1.1 s1 out | 630 bounce", "2": "@32,42 0 | 90 w.2 s0 in | 460 w.2 s0 | 610 w1.14 s1 out | 770 bounce", "3": "@32,56 0 | 90 z0 in | 720 y-9 z0 | 860 y1 z1.2 in | 1040 bounce" }),
    art: { a: s("sapphire", 0, 1, "################/.##############./..############.".replace("################/.##############./..############.", "################/################/.##############.")), b: s("amethyst", 2, 5, "############/############/.##########."), c: s("pink", 4, 9, "########/########/.######."), drip: disc("gold", 6, 12, 4) },
    act: { fx: "hit 14 8,14 gold 5", tracks: { a: "@c 0|2 s0|3 a.4 cut|5 a1 cut !|7|20", b: "@c 0|2 s0|7 a.4 cut|9 a1 cut !|11|20", c: "@c 0|2 s0|10 a.4 cut|12 a1 cut !|13|20", drip: "0|2 s0|13 y-2|14 !|16|20" } },
  },
  histogram: {
    label: "Histogram",
    draw: (p) => [...[9, 20, 34, 44, 30, 16, 7].map((h, i) => box([p.sky, p.sky, p.blue, p.violet, p.blue, p.sky, p.sky][i], 4 + 8 * i, 53 - h, 8, h, 1.6)), line("M4 57H60", p.slate.line, 4.4)],
    score: told(1300, Object.fromEntries([9, 20, 34, 44, 30, 16, 7].map((_, i) => { const t = 190 + 85 * Math.abs(i - 3); return [String(i), `@${8 + 8 * i},53 0 | 100 h0 in | ${t} h0 | ${t + 150} h${(1.2 - 0.03 * (3 - Math.abs(i - 3))).toFixed(2)} out | ${t + 330} bounce`]; }))),
    art: { ...Object.fromEntries([2, 5, 9, 12, 8, 4, 2].map((h, i) => [`b${i}`, pane((["gem", "gem", "sapphire", "amethyst", "sapphire", "gem", "gem"] as const)[i], 1 + 2 * i, 14 - h, 2, h, 4 - (i % 2))])), base: pane("steel", 0, 14, 16, 1, 2) },
    act: { fx: "", tracks: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => { const t = 4 + 2 * Math.abs(i - 3); return [`b${i}`, `@b 0|2 s0|${t} b.4 cut|${t + 2} b.8 cut|${t + 4} b1 cut !|${t + 6}|20`]; })) },
  },
  radarchart: {
    label: "Radar chart",
    draw: (p) => [path("M32 5L58 24L48 55H16L6 24Z", p.paper.light, p.slate.line, 3.4), path("M32 19L45 28.6L40 44H24L19 28.6Z", "none", p.slate.light, 2.4), line("M32 33V6M32 33L57 24.4M32 33L47.6 54M32 33L16.4 54M32 33L7 24.4", p.slate.light, 2.2), path("M32 11L49 27L41 45L22 47L17 28Z", p.violet.base, p.violet.line, 3), pearl(32, 11, 3.6, p.gold), pearl(49, 27, 3.6, p.gold), pearl(41, 45, 3.6, p.gold), pearl(22, 47, 3.6, p.gold), pearl(17, 28, 3.6, p.gold)],
    score: told(1300, { "3": "@32,33 0 | 110 z0 in | 220 z0 | 420 z1.1 out | 620 bounce", "4": "@32,11 0 | 110 y22 z0 in | 220 y22 z0 | 420 y-2 z1.2 out | 620 bounce", "5": "@49,27 0 | 110 x-17 y6 z0 in | 260 x-17 y6 z0 | 450 x2 y-1 z1.2 out | 650 bounce", "6": "@41,45 0 | 110 x-9 y-12 z0 in | 300 x-9 y-12 z0 | 480 x1 y1 z1.2 out | 680 bounce", "7": "@22,47 0 | 110 x10 y-14 z0 in | 340 x10 y-14 z0 | 510 x-1 y1 z1.2 out | 710 bounce", "8": "@17,28 0 | 110 x15 y5 z0 in | 380 x15 y5 z0 | 540 x-2 y-1 z1.2 out | 740 bounce" }),
    art: { web: s("paper", 0, 0, ".......##......./.....######...../...##########.../.##############./################/################/.##############./.##############./.##############./..############../..############../..############../...##########.../...##########..."), fill: d("amethyst", 3, 3, "....33..../..333333../3333333333/3333333333/.33333333./.33333333./.3333333../..33333.../..333....."), a: pane("gold", 7, 2, 2, 2, 5), b: pane("gold", 12, 5, 2, 2, 5), c: pane("gold", 10, 10, 2, 2, 5), e: pane("gold", 4, 11, 2, 2, 5), f: pane("gold", 2, 5, 2, 2, 5) },
    act: { fx: "ring 8 8,7 amethyst 8", tracks: { fill: "@c 0|2 s0|4 w.4 h.4 cut|6 w.7 h.7 cut|8 cut !|10|20", a: "0|2 y5 s0|4 y3 s1|6 y1|8|20", b: "0|2 x-5 y2 s0|4 x-3 y1 s1|6 x-1|8|20", c: "0|2 x-3 y-3 s0|4 x-2 y-2 s1|6 x-1 y-1|8|20", e: "0|2 x3 y-4 s0|4 x2 y-2 s1|6 x1 y-1|8|20", f: "0|2 x5 y2 s0|4 x3 y1 s1|6 x1|8|20" } },
  },
  timeseries: {
    label: "Time series",
    draw: (p) => [box(p.slate, 4, 8, 56, 48, 7), line("M11 24H53M11 36H53M11 48H53", p.slate.light, 1.4), line("M11 42L19 33L26 38L34 22L42 31L50 17", p.lime.base, 4.6), pearl(50, 17, 5, p.gold)],
    score: told(1500, { "2": "0 | 60 d0 cut | 180 d0 | 900 d1 even | 1450", "3": "@50,17 0 | 60 x-39 y25 z.7 cut | 180 x-39 y25 z.7 | 332 x-31 y16 z.7 even | 440 x-24 y21 z.7 even | 660 x-16 y5 z.7 even | 760 x-8 y14 z.7 even | 900 z.7 even | 1040 z1.5 out | 1220 bounce" }),
    art: { win: slab("coal", 0, 1, 16, 14), grid: d("coal", 1, 5, "22222222222222/............../............../22222222222222/............../............../22222222222222".replace(/2/g, "3")), run: d("leaf", 2, 4, "...........5/..........5./.....5...5../.....55..5../..5.5..55.../.5.55..5..../.5..5......./5.........../5..........."), tip: pane("gold", 12, 3, 2, 2, 5) },
    act: { fx: "ring 16 13,4 gold 5", tracks: { run: "@l 0|2 s0|4 a.2 cut|6 a.35 cut|8 a.5 cut|10 a.65 cut|12 a.8 cut|14 a1 cut|22", tip: "0|2 x-11 y8|4 x-9 y5|6 x-7 y6|8 x-6 y2|10 x-4 y4|12 x-2 y2|14|16 !|18|22" } },
  },
};
