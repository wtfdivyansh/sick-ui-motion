import { badge, box, bust, cloud, dot, form, group, heart, line, path, pearl, rect, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { at, box as slab, cloud as puffy, d, disc, pane, s } from "../pixel/art/kit";
import { say, user as person } from "../pixel/acts/shapes";
import type { FreshSet } from "./kind";

export const gitTwo: FreshSet = {
  codespace: {
    label: "Cloud workspace",
    draw: (p) => [cloud(p.sky), line("M23 28L16.5 34.5L23 41", p.sky.line, 4.4), line("M41 28L47.5 34.5L41 41", p.sky.line, 4.4), line("M35 26L29 43", p.sky.line, 4.4)],
    score: told(1200, { "1": "0 | 130 x7 s0 in | 300 x7 s0 | 460 x-3 out | 640 bounce", "2": "0 | 130 x-7 s0 in | 300 x-7 s0 | 460 x3 out | 640 bounce", "3": "@32,34 0 | 130 h.1 s0 in | 380 h.1 s0 | 540 h1.2 out | 700 bounce", "0": "@32,47 0 | 160 h.92 w1.04 | 420 h1.06 w.97 | 720 bounce" }),
    art: { sky: puffy("gem", 1, 4), l: d("coal", 3, 6, "..1/.1./1../.1./..1"), r: d("coal", 10, 6, "1../.1./..1/.1./1.."), m: d("coal", 7, 6, ".1/.1/11/1./1.") },
    act: { fx: "dust 4 8,14 gem 6", tracks: { m: "0|2 s0|10 !|12|18", l: "0|2 s0|6 x2|8 x-1|10|18", r: "0|2 s0|6 x-2|8 x1|10|18", sky: "0|2 y1|4 l1|6|18" } },
  },
  actionrun: {
    label: "Workflow run",
    draw: (p) => [tube(p.slate, "M20 32H27Q33 32 33 25V23Q33 16 40 16H44", 7), tube(p.slate, "M20 32H27Q33 32 33 39V41Q33 48 40 48H44", 7), group("translate(0)", pearl(16, 32, 11.5, p.green), path("M12.6 26.8L21 32L12.6 37.2Z", p.green.line, p.green.line, 2)), box(p.blue, 41, 7, 18, 18, 6), box(p.violet, 41, 39, 18, 18, 6)],
    score: told(1250, { "2": "@16,32 0 | 110 z.8 | 280 z1.12 out | 460 bounce", "0": "0 | 40 d0 cut | 220 d0 | 480 d1 | 900", "1": "0 | 40 d0 cut | 220 d0 | 560 d1 | 900", "3": "@50,16 0 | 100 z.7 in | 440 z.7 | 560 z1.2 out | 760 bounce", "4": "@50,48 0 | 100 z.7 in | 520 z.7 | 640 z1.2 out | 840 bounce" }),
    art: { wire: d("steel", 6, 3, "...333/..3.../..3.../..3.../33..../..3.../..3.../..3.../...333"), go: disc("leaf", 0, 4, 7), tri: d("paper", 2, 6, "5../55./5.."), a: slab("sapphire", 11, 1, 4, 4), b: slab("amethyst", 11, 10, 4, 4) },
    act: { fx: "hit 8 13,3 sapphire 4 | hit 10 13,12 amethyst 4", tracks: { "go tri": "0|2 x-1|4|18", tri: "0|2 !|4|18", wire: "@l 0|2 s0|4 a.35 cut|6 a.7 cut|8 a1 cut|18", a: "0|2 l-2|6 l-2|8 !|10|18", b: "0|2 l-2|8 l-2|10 !|12|18" } },
  },
  runner: {
    label: "Build runner",
    draw: (p) => [tube(p.slate, "M25 38V46L20 55H29", 7), tube(p.slate, "M40 38V46L36 55H45", 7), box(p.blue, 12, 6, 40, 34, 8), line("M20 17H36M20 29H30", p.blue.line, 4), pearl(43, 17, 3.4, p.green), pearl(43, 29, 3.4, p.gold)],
    score: told(1300, { "0": "@25,40 0 | 120 r38 h.85 | 260 r-38 | 400 r38 h.85 | 540 r-38 | 680 r38 h.85 | 820 r-20 | 1000 bounce", "1": "@40,40 0 | 120 r-38 | 260 r38 h.85 | 400 r-38 | 540 r38 h.85 | 680 r-38 | 820 r12 | 1000 bounce", "2 3 4 5": "@32,40 0 | 120 y-3 r5 | 190 y1 r5 | 260 y-3 r5 | 330 y1 r5 | 400 y-3 r5 | 470 y1 r5 | 540 y-3 r5 | 680 y-2 r-6 | 820 y2 r-6 | 1040 bounce" }),
    art: { la: d("coal", 5, 11, "2./2./2./22"), lb: d("coal", 9, 11, "2./2./2./22"), body: slab("sapphire", 3, 2, 10, 8), rows: d("coal", 5, 4, "111.../....../111..."), g: pane("leaf", 10, 4, 1, 1, 5), y: pane("gold", 10, 6, 1, 1, 5) },
    act: { fx: "dust 4 4,15 3 | dust 8 4,15 3 | windright 2 0,6", tracks: { la: "0|2 x2 y-1|4 x-2|6 x2 y-1|8 x-2|10 x2 y-1|12|18", lb: "0|2 x-2|4 x2 y-1|6 x-2|8 x2 y-1|10 x-2|12|18", "body rows g y": "0|2 y-1|4 x1|6 x1 y-1|8 x1|10 y-1|12 y1|14|18", g: "0|4 !|6|8 !|10|18", y: "0|6 !|8|10 !|12|18" } },
  },
  contributions: {
    label: "Contribution graph",
    draw: (p) => [p.paper, p.lime, p.green, p.lime, p.lime, p.green, p.paper, p.green, p.green, p.paper, p.lime, p.green, p.paper, p.green, p.green, p.lime].map((c, i) => box(c, 5 + 14 * (i % 4), 5 + 14 * Math.floor(i / 4), 12, 12, 4)),
    score: told(1200, Object.fromEntries(Array.from({ length: 16 }, (_, i) => { const at = 60 + 75 * ((i % 4) + Math.floor(i / 4)); return [String(i), `@${11 + 14 * (i % 4)},${11 + 14 * Math.floor(i / 4)} 0 | ${at} | ${at + 110} z.35 in | ${at + 250} z1.25 out | ${at + 420} bounce`]; }))),
    art: Object.fromEntries([0, 1, 2, 3].map((c) => [`c${c}`, d("leaf", 1 + 4 * c, 1, ["22/22/../../55/55/../../33/33/../../22/22", "44/44/../../33/33/../../22/22/../../55/55", "33/33/../../22/22/../../44/44/../../33/33", "55/55/../../44/44/../../33/33/../../44/44"][c].replace(/([1-6.])\1/g, "$1$1$1").split("/").flatMap((row, i, all) => (i % 4 === 1 ? [row, row] : i % 4 === 2 ? [] : [row]) ).join("/"))])),
    act: { fx: "twinkle 12 14,2 leaf 3", tracks: { c0: "@t 0|2 b.25 cut|4 b.5 cut|6 b1 cut !|8|18", c1: "@t 0|2 s0|4 b.25 cut|6 b.5 cut|8 b1 cut !|10|18", c2: "@t 0|2 s0|6 b.25 cut|8 b.5 cut|10 b1 cut !|12|18", c3: "@t 0|2 s0|8 b.25 cut|10 b.5 cut|12 b1 cut !|14|18" } },
  },
  dependabot: {
    label: "Dependency bot",
    draw: (p) => [tube(p.slate, "M29 8V18", 6), pearl(29, 8, 4.6, p.gold), box(p.blue, 6, 16, 46, 36, 11), rect(13, 24, 32, 17, 7, p.slate.line), dot(22, 32.5, 3.6, p.sky.light), dot(36, 32.5, 3.6, p.sky.light), badge(p.green, 49, 48, "M0 5.5V-5M-4.5 -0.5L0 -5L4.5 -0.5")],
    score: told(1300, { "4 5": "@29,32 0 | 130 x-4 | 330 x-4 | 460 x5 y1 | 780 x5 y1 | 900 | 960 h.1 | 1030", "6": "@49,48 0 | 90 z0 in | 420 z0 | 580 z1.3 y-5 out | 760 bounce", "0 1 2 3": "@29,52 0 | 480 | 570 r-3 h.95 | 800 bounce", "1": "@29,18 0 | 480 | 560 r14 | 860 bounce" }),
    art: { ant: d("steel", 7, 1, "2/2"), bulb: d("gold", 6, 0, "555"), head: slab("sapphire", 2, 3, 11, 10), visor: pane("coal", 4, 6, 7, 3, 1), eyes: d("gem", 5, 7, "5...5"), up: disc("leaf", 9, 9, 6), arrow: d("paper", 10, 10, ".55./5555/.55./.55.") },
    act: { fx: "windup 10 12,15 leaf", tracks: { eyes: "0|2 x-1|6 x1|10 !|12|18", "up arrow": "0|2 s0|8 y3|10 y-1|12|18", arrow: "0|10 !|12|18", bulb: "0|2 ruby|4|6 ruby|8|18", "head visor eyes+ ant bulb+": "0|10 y1|12|18" } },
  },
  gist: {
    label: "Code snippet",
    draw: (p) => [form(p.paper, "M11 9Q11 5 15 5H49Q53 5 53 9V52L46.2 58L39 52L32 58L25 52L17.8 58L11 52Z"), line("M25 17L17.5 25L25 33", p.violet.line, 4.6), line("M39 17L46.5 25L39 33", p.violet.line, 4.6), line("M20 42H44", p.paper.line, 3.4)],
    score: told(1150, { "0": "@32,5 0 | 150 h.55 in | 380 h1.1 out | 560 bounce", "1": "0 | 100 x6 s0 in | 340 x6 s0 | 480 x-3 out | 660 bounce", "2": "0 | 100 x-6 s0 in | 340 x-6 s0 | 480 x3 out | 660 bounce", "3": "0 | 60 d0 cut | 480 d0 | 760 d1 out | 900" }),
    art: { sheet: s("paper", 2, 1, "############/############/############/############/############/############/############/############/############/############/############/############/#.##.##.##.#"), l: d("amethyst", 4, 4, "..3/.3./3../.3./..3"), r: d("amethyst", 9, 4, "3../.3./..3/.3./3.."), row: pane("steel", 5, 11, 6, 1, 2) },
    act: { fx: "bits 6 8,14 steel 5", tracks: { sheet: "0|2 b.3 cut|4 b.65 cut|6 b1 cut y1|8|18", l: "0|2 s0|8 x2|10 x-1|12|18", r: "0|2 s0|8 x-2|10 x1|12|18", row: "@l 0|2 s0|12 a.5 cut|14 a1 cut|18" } },
  },
  sponsor: {
    label: "Sponsor",
    draw: (p) => [form(p.gold, "M4 44Q4 41 7 41H15Q24 37 32 42H41Q46 42 46 46.5Q46 51 41 51H33L50 45.5Q57 43.5 58.5 48Q59 51 53 54L37 60.5Q34 62 30 61H7Q4 61 4 58Z", "M9 46H15"), group("translate(33 21) scale(.62) translate(-32 -33)", heart(p.rose))],
    score: told(1250, { "1": "@33,36 0 | 130 y5 h.86 w1.1 | 420 y-5 out | 560 y3 in | 620 y4 h.88 w1.1 | 760 z1.16 y-1 | 860 z.96 | 980 z1.1 y-1 | 1120", "0": "@6,60 0 | 130 r4 | 330 r-3 | 560 | 630 r4 | 880 bounce" }),
    art: { palm: s("gold", 1, 10, "..#####...../##########../###########./#########.../########...."), love: s("pink", 4, 1, "##...##/#######/#######/.#####./..###../...#...") },
    act: { fx: "rise 8 8,3 pink 4", tracks: { love: "0|2 y1|4 y-1|6 y-1|8 y2 !|10|12 l1 y-1|14|16 l1|18", palm: "0|2 y1|4|8 y1|10|18" } },
  },
  discussion: {
    label: "Discussions",
    draw: (p) => [form(p.blue, "M5 14Q5 6 13 6H37Q45 6 45 14V25Q45 33 37 33H20L11 40Q9 41 9 38V32Q5 30 5 25Z", "M11 14Q11 11 15 11H25"), form(p.green, "M59 32Q59 24 51 24H31Q23 24 23 32V42Q23 50 31 50H45L53 57Q55.5 58.5 55.5 55.5V49Q59 47 59 42Z", "M29 31Q29 29 32 29H40"), line("M33.5 37L39 42.5L49 32.5", p.green.line, 4.6)],
    score: told(1200, { "0": "@9,39 0 | 120 z.9 | 280 z1.05 out | 440 bounce", "1": "@55,57 0 | 100 z0 in | 330 z0 | 500 z1.1 out | 700 bounce", "2": "@41,37 0 | 90 s0 d0 cut | 540 s1 d0 | 740 d1 out | 800 z1.15 | 960 bounce" }),
    art: { a: say("sapphire", 1, 1, 10, 6), b: s("leaf", 5, 6, "##########/##########/##########/##########/##########/##########/......##../.......#.."), tick: d("paper", 7, 7, ".....5/....5./5..5../.55...") },
    act: { fx: "dust 6 12,15 leaf 4", tracks: { a: "0|2 y-1|4|18", "b tick": "0|2 s0|4 y2|6 y-1|8|18", tick: "@l 0|2 s0|10 a.5 cut|12 a1 cut !|14|18" } },
  },
  codeowner: {
    label: "Code owner",
    draw: (p) => [bust(p.blue, 32, 37, 1), line("M27.5 46L23.5 50L27.5 54M36.5 46L40.5 50L36.5 54", p.blue.line, 3.4), form(p.gold, "M21 20L18.5 8Q18.3 6 20 7L26 12L30.6 5Q32 3 33.4 5L38 12L44 7Q45.7 6 45.5 8L43 20Q32 24 21 20Z", "M24 16L23 12")],
    score: told(1200, { "2": "@32,20 0 | 130 y-14 s0 | 260 y-16 r-12 s0 | 270 y-16 r-12 cut | 470 y2.5 in | 530 y3 h.85 w1.08 | 760 bounce", "0": "@32,60 0 | 460 | 540 h.92 w1.04 | 780 bounce", "1": "@32,50 0 | 480 | 560 y3 | 700 w1.25 | 920 bounce" }),
    art: { ...person("sapphire", 2, 3), tag: d("paper", 5, 12, ".5..5./5....5"), crown: s("gold", 5, 0, "#.##.#/######/######") },
    act: { fx: "twinkle 8 11,2 gold 3", tracks: { crown: "0|2 y-4 s0|4 y-4|6 y1 !|8|18", "head body tag": "0|6 y1|8|18", tag: "0|10 !|12|18" } },
  },
  blame: {
    label: "Line history",
    draw: (p) => [box(p.paper, 6, 7, 52, 50, 8), ...([[p.rose, 18.5, 48], [p.blue, 32, 42], [p.green, 45.5, 50]] as const).map(([c, y, to]) => group("translate(0)", pearl(17, y, 4.6, c), line(`M27 ${y}H${to}`, c.line, 4)))],
    score: told(1150, { "1": "@17,18.5 0 | 100 x-6 s0 in | 220 x-10 s0 | 380 x2 out | 560 bounce", "2": "@17,32 0 | 100 x-6 s0 in | 330 x-10 s0 | 490 x2 out | 670 bounce", "3": "@17,45.5 0 | 100 x-6 s0 in | 440 x-10 s0 | 600 x2 out | 780 bounce", "0": "@32,57 0 | 380 x1 | 490 | 600 x1.4 | 800 bounce" }),
    art: { card: slab("paper", 1, 2, 14, 12), a: d("pink", 3, 4, "44.22222/44......"), b: d("sapphire", 3, 7, "44.222/44...."), c: d("leaf", 3, 10, "44.2222222/44........") },
    act: { fx: "twinkle 12 4,11 leaf 2", tracks: { a: "@l 0|2 a.25 cut|4 a.6 cut !|6 a1 cut|18", b: "@l 0|2 s0|4 a.3 cut|6 a.7 cut !|8 a1 cut|18", c: "@l 0|2 s0|6 a.25 cut|8 a.6 cut !|10 a1 cut|18" } },
  },
};
