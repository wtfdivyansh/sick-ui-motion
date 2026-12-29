import type { Material } from "../pixel/types";
import { box, burst, bust, form, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s, x } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

/** The four pointed AI spark, in pixels. */
const spark = (m: Material, x: number, y: number) => d(m, x, y, "..5../..5../55555/..5../..5..");

export const aiFour: FreshSet = {
  aimail: {
    label: "AI mail",
    draw: (p) => [box(p.blue, 5, 24, 46, 34, 6), box(p.paper, 11, 8, 34, 36, 4), line("M17 16H34M17 24H28", p.slate.line, 3.6), form(p.blue, "M5 31L28 46L51 31V52Q51 58 45 58H11Q5 58 5 52Z", "M10 52V41"), burst(50, 15, 11, p.gold)],
    score: told(1400, { "1": "@28,58 0 | 130 y13 in | 300 y13 | 480 y-3 out | 640 bounce", "2": "0 | 90 d0 s0 cut | 520 d0 s0 | 521 d0 s1 cut | 860 d1 | 1300", "4": "@50,15 0 | 120 z0 in | 440 z0 | 540 x-18 y1 z.8 | 680 x-8 y1 z.8 | 720 x-20 y9 z.8 | 860 x-12 y9 z.8 | 1040 z1.2 r45 out | 1220 bounce", "0 3": "@28,58 0 | 310 | 370 h.94 | 520 bounce" }),
    art: { back: slab("sapphire", 0, 6, 13, 10), letter: slab("paper", 2, 1, 9, 10), t: d("steel", 4, 3, "33333/...../333.."), front: s("sapphire", 0, 8, "#...........#/###.......###/#####...#####/#############/#############/#############/#############/#############"), star: spark("gold", 11, 0) },
    act: { fx: "twinkle 14 13,2 gold 4", tracks: { "letter t": "0|2 y4|4 y4|6 y2|8 y-1|9|20", t: "@l 0|2 s0|10 a.4 b.4 cut|12 a1 cut|20", star: "0|2 s0|10 x-5 y1 s1|12 x-3 y2|14 !|16|20" } },
  },
  ainotes: {
    label: "AI notes",
    draw: (p) => [box(p.gold, 7, 9, 44, 50, 7), tube(p.slate, "M17 7V14M29 7V14M41 7V14", 7), line("M15 24H36M15 34H42M15 44H31", p.gold.line, 4.4), burst(47, 47, 13, p.violet)],
    score: told(1550, { "2": "0 | 80 d0 cut | 180 d0 | 860 d1 even | 1500", "3": "@47,47 0 | 160 x-32 y-23 z.6 | 340 x-11 y-23 z.6 | 400 x-32 y-13 z.6 | 620 x-5 y-13 z.6 | 680 x-32 y-3 z.6 | 860 x-16 y-3 z.6 | 1060 z1.2 r45 out | 1240 bounce", "0 1": "@29,59 0 | 1020 | 1080 h.96 | 1240 bounce" }),
    art: { pad: slab("gold", 1, 1, 12, 15), rings: d("coal", 3, 0, "2..2..2/2..2..2"), t: d("clay", 3, 5, "2222..././22222../......./2222...".replace("2222..././22222..", "22222../......./2222222")), star: spark("amethyst", 10, 10) },
    act: { fx: "twinkle 18 12,12 amethyst 5", tracks: { star: "0|2 x-8 y-7|4 x-5 y-7|6 x-3 y-7|8 x-8 y-5|10 x-4 y-5|12 x-2 y-5|14 x-8 y-3|16 x-5 y-3|18 !|20|22", t: "@t 0|2 s0|6 b.2 cut|12 b.6 cut|16 b1 cut|22" } },
  },
  aimeeting: {
    label: "AI meeting notes",
    draw: (p) => [bust(p.blue, 17, 44, 0.72), bust(p.rose, 47, 44, 0.72), form(p.gold, "M22 4H42Q47 4 47 9V17Q47 22 42 22H36L32 27L28 22H22Q17 22 17 17V9Q17 4 22 4Z"), line("M24 13H40", p.gold.line, 4)],
    score: told(1550, { "0": "@17,56 0 | 140 y-3 h1.05 out | 260 h.95 | 380 y-2 out | 520 | 1100 | 1500", "1": "@47,56 0 | 560 | 700 y-3 h1.05 out | 820 h.95 | 940 y-2 out | 1080 | 1500", "2": "@32,27 0 | 90 | 200 r-9 | 460 r-9 | 700 r9 | 1000 r9 | 1200 bounce", "3": "@24,13 0 | 90 w.1 | 460 w1 r-0 even | 600 w.1 | 1000 w1 even | 1500" }),
    art: { a: s("sapphire", 0, 7, "..###../.#####./.#####./..###../.#####./#######/#######/#######"), b: s("pink", 9, 7, "..###../.#####./.#####./..###../.#####./#######/#######/#######"), bubble: s("gold", 3, 0, ".########./##########/##########/##########/.########./....##...."), t: pane("clay", 5, 2, 6, 1, 1) },
    act: { fx: "", tracks: { a: "0|2 y-1|4|6 y-1|8|22", b: "0|10 y-1|12|14 y-1|16|22", bubble: "0|2 x-1|9 x1|17 x0|22", t: "@l 0|2 x-1 a.3 cut|4 x-1 a.6 cut|6 x-1 a1 cut|9 x1 a.3 cut|11 x1 a.6 cut|13 x1 a1 cut|17 x0|22" } },
  },
  aisheet: {
    label: "AI spreadsheet",
    draw: (p) => [box(p.green, 5, 7, 48, 48, 7), ...[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => rect(10 + 13.4 * c, 12 + 13.4 * r, 11.4, 11.4, 2.6, [p.mint, p.lime, p.mint][(r + c) % 3].shine, p.green.line, 1.8))), burst(51, 50, 12, p.gold)],
    score: told(1400, { ...Object.fromEntries([0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [String(1 + 3 * r + c), `@${15.7 + 13.4 * c},${17.7 + 13.4 * r} 0 | 100 z.2 s0 in | ${290 + 130 * (r + c)} z.2 s0 | ${410 + 130 * (r + c)} z1.16 s1 out | ${580 + 130 * (r + c)} bounce`]))), "10": "@51,50 0 | 180 x-40 y-38 z.7 | 260 x-40 y-38 z.7 | 780 x-6 y-5 z.8 even | 940 z1.25 r45 out | 1120 bounce" }),
    art: { page: slab("leaf", 0, 1, 13, 13), ...Object.fromEntries([0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [`c${r}${c}`, pane("paper", 1 + 4 * c, 2 + 4 * r, 3, 3, 5)]))), star: spark("gold", 11, 11) },
    act: { fx: "twinkle 14 13,13 gold 4", tracks: { ...Object.fromEntries([0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [`c${r}${c}`, `0|2 s0|${4 + 2 * (r + c)} gold|${6 + 2 * (r + c)}|22`]))), star: "0|2 x-11 y-11|4 x-9 y-9|6 x-7 y-7|8 x-5 y-5|10 x-3 y-3|12 x-1 y-1|14 !|16|22" } },
  },
  aichart: {
    label: "AI chart",
    draw: (p) => [box(p.blue, 6, 38, 13, 20, 4), box(p.violet, 24, 28, 13, 30, 4), box(p.rose, 42, 33, 13, 25, 4), burst(48, 15, 12, p.gold)],
    score: told(1450, { "3": "@48,15 0 | 150 x-36 y14 z.7 | 260 x-36 y17 z.7 | 440 x-18 y6 z.7 hop14 | 620 x0 y11 z.7 hop12 | 860 y-1 z1.25 r45 out | 1040 bounce", "0": "@12,58 0 | 110 h.2 in | 250 h.2 | 390 h1.18 out | 560 bounce", "1": "@30,58 0 | 110 h.15 in | 430 h.15 | 570 h1.14 out | 740 bounce", "2": "@48,58 0 | 110 h.18 in | 610 h.18 | 750 h1.16 out | 920 bounce" }),
    art: { a: slab("sapphire", 0, 10, 4, 6), b: slab("amethyst", 5, 7, 4, 9), c: slab("pink", 10, 9, 4, 7), star: spark("gold", 10, 1) },
    act: { fx: "twinkle 14 12,3 gold 4", tracks: { star: "0|2 x-10 y6|4 x-10 y3|6 x-8|8 x-5 y3|10 x-3|12 x0 y3|14 !|16|20", a: "@b 0|2 b.3 cut|4 b1 cut !|6|20", b: "@b 0|2 b.2 cut|8 b1 cut !|10|20", c: "@b 0|2 b.3 cut|12 b1 cut !|14|20" } },
  },
  aislides: {
    label: "AI slides",
    draw: (p) => [tube(p.slate, "M27 48L20 58M37 48L44 58", 7), box(p.paper, 5, 8, 54, 41, 6), box(p.blue, 11, 14, 19, 17, 4), box(p.rose, 34, 14, 19, 7, 3), box(p.gold, 34, 24, 19, 7, 3), box(p.violet, 11, 35, 28, 8, 3), burst(54, 45, 11, p.gold)],
    score: told(1550, { "2": "@20,22 0 | 180 x23 y0 | 520 x23 y0 | 740 x-1 | 900", "3": "@43,17 0 | 180 x-23 y0 | 520 x-23 y0 | 740 x1 | 900", "4": "@43,27 0 | 180 x-23 y0 | 520 x-23 y0 | 780 x1 | 940", "5": "@25,39 0 | 180 x14 | 520 x14 | 800 x-1 | 960", "6": "@54,45 0 | 340 z.7 r-20 | 560 z1.3 r45 out | 760 | 1300" }),
    art: { legs: d("coal", 4, 13, ".2....2./2......2/2......2"), page: slab("paper", 0, 0, 16, 12), a: pane("sapphire", 2, 2, 5, 5, 3), b: pane("pink", 9, 2, 5, 2, 4), c: pane("gold", 9, 5, 5, 2, 4), e: pane("amethyst", 2, 8, 8, 2, 3), star: spark("gold", 11, 9) },
    act: { fx: "twinkle 8 13,11 gold 5", tracks: { a: "0|2 x4|4 x7|10 x7|12 x3|14|20", "b c": "0|2 x-4|4 x-7|10 x-7|12 x-3|14|20", e: "0|2 x2|4 x4|10 x4|12 x2|14|20", star: "0|8 !|10|20" } },
  },
  aicall: {
    label: "AI call",
    draw: (p) => [form(p.green, "M13 9L20 8Q23 8 24 11L27 20Q28 23 25.5 25L21 28.6Q25 38 35 43L38.8 38.4Q41 36 44 37L53 40.4Q56 41.6 56 45L55 51Q54 57 47 56.6Q15 54 7.6 17Q7 10 13 9Z", "M12 18Q13 14 17 13"), burst(46, 18, 14, p.gold)],
    score: told(1450, { "0": "@31,33 0 | 90 r-9 | 160 r9 | 230 r-9 | 300 r9 | 370 r-7 | 480 r-14 out | 620 bounce", "1": "@46,18 0 | 90 z.3 r-45 in | 420 z.3 r-45 | 560 z1.25 r20 out | 700 z.82 | 820 z1.12 | 940 z.88 | 1060 z1.08 | 1220" }),
    art: { phone: s("leaf", 0, 2, ".###........../#####........./#####........./#####........./.####........./..###........./..####......../...####..#.../....########../.....########./......#######./.......#####..".replace(/x/g, "")), star: spark("gold", 9, 1) },
    act: { fx: "ring 8 11,3 gold 6 | twinkle 14 13,1 gold 3", tracks: { phone: "0|1 x-1|2 x1|3 x-1|4 x1|5 x-1|6|20", star: "0|1 s0|8 !|10|12 l1|13|16 l1|17|20" } },
  },
  aimusic: {
    label: "AI music",
    draw: (p) => [line("M20 47V15L47 9V41", p.violet.base, 6.4), path("M17 13L50 6V17L17 24Z", p.violet.base, p.violet.line, 2.4), pearl(14, 48, 8, p.violet), pearl(41, 42, 8, p.violet), burst(53, 53, 9, p.gold), burst(8, 20, 6, p.gold)],
    score: told(1500, { "0 1": "@31,48 0 | 150 y3 h.94 | 320 y-3 r-3 out | 480 y2 h.95 | 640 y-3 r3 out | 800 y1 | 960 bounce", "2": "@14,48 0 | 150 y3 w1.1 h.85 | 320 y-3 x-1 out | 480 y2 w1.1 h.88 | 640 y-2 out | 800 y1 | 960 bounce", "3": "@41,42 0 | 150 y3 w1.1 h.85 | 320 y-4 out | 480 y2 w1.1 h.88 | 640 y-1 out | 800 y1 | 960 bounce", "4": "@53,53 0 | 120 z0 in | 260 z0 | 400 z1.4 r45 out | 640 z.7 r45 | 780 z1.2 r90 out | 960 z1 r90", "5": "@8,20 0 | 120 z0 in | 480 z0 | 620 z1.5 r45 out | 800 z.8 r45 | 960 z1 r90" }),
    art: { beam: d("amethyst", 4, 1, "....#####/#########/#########/#####....".replace(/#/g, "4")), stems: d("amethyst", 4, 4, "44.....44/44.....44/44.....44/44.....44/44.....44/44.....44/44.....44"), a: disc("amethyst", 1, 10, 5), b: disc("amethyst", 8, 9, 5), star: d("gold", 13, 12, ".5./555/.5."), dot: d("gold", 0, 3, ".5./555/.5.") },
    act: { fx: "twinkle 6 14,13 gold 3 | twinkle 12 1,4 gold 3", tracks: { "beam stems a b": "0|2 y1|4 y-1|8 y1|10 y-1|14|20", star: "0|2 s0|6 !|8|20", dot: "0|2 s0|12 !|14|20" } },
  },
  aisearch: {
    label: "AI search",
    draw: (p) => [tube(p.slate, "M42 42L54.5 54.5", 11), oval(27, 27, 20, 20, p.sky.light, p.blue.line, 6), burst(27, 27, 13, p.gold)],
    score: told(1400, { "0 1": "0 | 220 x5 y-3 | 440 x7 y5 | 660 x-2 y6 | 860 bounce", "2": "@27,27 0 | 120 z0 r-60 in | 220 z0 r-60 | 440 x7 y5 z.35 r-30 | 660 x-2 y6 z.6 | 820 z1.25 r45 out | 1020 z1 r90 bounce" }),
    art: { grip: d("coal", 10, 10, "22..../222.../.222../..222./...222/....22"), rim: disc("sapphire", 0, 0, 12), lens: disc("paper", 2, 2, 8), star: spark("gold", 3, 3) },
    act: { fx: "twinkle 12 6,6 gold 6", tracks: { "grip rim lens star": "0|2 x1|4 x2 y1|6 x2 y3|8 x1 y3|10 y1|12|20", star: "0|2 s0|12 !|14|20" } },
  },
  aicalendar: {
    label: "AI calendar",
    draw: (p) => [box(p.paper, 5, 10, 50, 48, 7), path("M5 22V17Q5 10 12 10H48Q55 10 55 17V22Z", p.red.base, p.red.line, 2.6), tube(p.slate, "M18 7V14.5M42 7V14.5", 7.2), box(p.blue, 11, 28, 16, 11, 3.4), box(p.green, 31, 28, 18, 11, 3.4), box(p.violet, 11, 43, 24, 10, 3.4), burst(52, 50, 12, p.gold)],
    score: told(1500, { "3": "@19,33 0 | 100 s0 in | 240 y-20 s0 | 260 y-20 s1 | 420 y2 in | 480 y1 h.85 | 640 bounce", "4": "@40,33 0 | 100 s0 in | 420 y-20 s0 | 440 y-20 s1 | 600 y2 in | 660 y1 h.85 | 820 bounce", "5": "@23,48 0 | 100 s0 in | 600 y-22 s0 | 620 y-22 s1 | 800 y2 in | 860 y1 h.85 | 1020 bounce", "6": "@52,50 0 | 140 z.6 r-30 | 800 z.6 r-30 | 960 z1.25 r45 out | 1140 bounce" }),
    art: { page: slab("paper", 0, 2, 14, 14), top: pane("ruby", 0, 2, 14, 3, 3), rings: d("coal", 3, 0, "2......2/2......2/2......2"), a: pane("sapphire", 2, 7, 4, 3, 3), b: pane("leaf", 7, 7, 5, 3, 3), c: pane("amethyst", 2, 11, 7, 3, 3), star: spark("gold", 11, 11) },
    act: { fx: "twinkle 14 13,13 gold 5", tracks: { a: "0|2 s0|3 y-3 s1|5 !|7|20", b: "0|2 s0|7 y-3 s1|9 !|11|20", c: "0|2 s0|11 y-3 s1|13 !|15|20", star: "0|14 !|16|20" } },
  },
};
