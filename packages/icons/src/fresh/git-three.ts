import { arrow } from "../illustrated/loops";
import { badge, box, burst, dot, form, group, line, oval, path, pearl, star, tube } from "../illustrated/parts";
import { inTone } from "../illustrated/drawing";
import type { Paint } from "../illustrated/ink";
import { told } from "../illustrated/told";
import { box as slab, d, disc, geo, geoPart, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const folder = (c: Paint, x: number, y: number) => group("translate(0)", form(c, `M${x} ${y + 5}Q${x} ${y} ${x + 5} ${y}H${x + 12}Q${x + 14} ${y} ${x + 15.5} ${y + 1.8}L${x + 18} ${y + 5}H${x + 33}Q${x + 38} ${y + 5} ${x + 38} ${y + 10}V${y + 24}H${x}Z`), box(c, x, y + 9, 38, 27, 6));

export const gitThree: FreshSet = {
  releasetag: {
    label: "Release",
    draw: (p) => [form(p.violet, "M31 6H51Q58 6 58 13V33Q58 36 56 38L36 57Q32 60.5 28 57L7 36Q3.5 32 7 28L26 8Q28 6 31 6Z", "M31 11L14 29"), dot(47, 17, 4, p.violet.line), star(29, 34, 13, p.gold)],
    score: told(1250, { "0 1": "@47,17 0 | 130 r-9 | 330 r16 | 520 r-10 | 740 bounce", "2": "@29,34 0 | 110 z.6 | 330 z1.35 r72 y-3 out | 560 z1 r72 in | 720 z1.1 r72 | 860 r72", "a": "@12,12 240 z0 | 380 z1 x-3 y-3 out | 620 z0 x-6 y-6 in", "b": "@52,52 280 z0 | 420 z1 x2 y2 out | 660 z0 x5 y5 in" }, (p) => [burst(11, 13, 6, p.gold), burst(53, 52, 6, p.rose)]),
    art: { tag: s("amethyst", 2, 2, "......######/.....#######/....########/...#########/..##########/.###########/############/###########./.#########../..#######.../...#####..../....###....."), hole: pane("coal", 11, 4, 2, 2, 1), star: d("gold", 5, 5, "..5../..5../55655/.555./.5.5.") },
    act: { fx: "bits 6 7,7 gold 6", tracks: { "tag hole star": "0|2 y1|4 y-2|6 y-1|8 y1|10|18", star: "0|4 !|6 l1|8 !|10|18" } },
  },
  revertcommit: {
    label: "Revert commit",
    draw: (p) => [tube(p.slate, "M5 45H59", 6.4), pearl(40, 45, 9.5, p.blue), arrow(p.gold, "M47 26Q43 12 29.5 12Q19 12 13 21.5", 5.8), arrow(p.gold, "M12 10.5V22.5H24", 5.8)],
    score: told(1200, { "1": "@40,45 0 | 130 x3 | 420 x-24 out | 600 x-22 | 860 x2 | 1040", "2": "0 | 60 d0 cut | 180 d0 | 400 d1 out | 900", "3": "@28,24 0 | 60 r60 x20 y-6 s0 cut | 180 r60 x14 y-8 s0 | 400 r-10 s1 out | 620 bounce" }),
    art: { rail: pane("steel", 1, 11, 14, 2, 3), ball: disc("sapphire", 8, 9, 6), arc: d("gold", 5, 2, ".5555../5....5./......5"), tip: d("gold", 3, 3, "5..../55.../55555/555../5....") },
    act: { fx: "windleft 4 13,12 sapphire", tracks: { ball: "0|2 x1|4 x-3|6 x-6|10 x-6|12 x-2|14|18", arc: "@r 0|2 s0|4 a-.5 cut|6 a1 cut|18", tip: "0|2 s0|6 !|8|18" } },
  },
  // Two of the folder that `repository` is. The second comes out of the first
  clonerepo: {
    label: "Clone repository",
    draw: (p) => [folder(p.sky, 21, 4), group("translate(0)", folder(p.violet, 5, 23), ...[line("M12.5 45.5H35.5", p.paper.base, 3.6), dot(24, 45.5, 5, p.paper.base)].map((mark) => inTone({ tint: 0, gap: false, join: true }, mark)))],
    score: told(1100, { "0": "@32,32 0 | 170 x-16 y19 in | 330 x-16 y19 | 520 x4 y-3 out | 760 bounce", "1": "@24,59 0 | 160 | 250 h.93 w1.05 | 340 h.93 w1.05 | 520 h1.05 | 760 bounce" }),
    art: { b: s("gem", 6, 1, "####....../##########/##########/##########/##########/##########/##########/##########"), a: s("amethyst", 0, 6, "#####....../###########/###########/###########/###########/###########/###########/###########/###########"), al: d("paper", 1, 10, "...555.../555555555/...555...") },
    act: { fx: "hit 8 11,4 gem 5", tracks: { b: "0|2 x-5 y5|6 x-5 y5|8 x1 y-1 !|10|18", "a al": "0|2 y1|4 l1|6 x-1|8|18" } },
  },
  submodule: {
    label: "Submodule",
    draw: (p) => [form(p.gold, "M5 16Q5 10 11 10H22Q24.5 10 26 12L30 17H53Q59 17 59 23V49Q59 55 53 55H11Q5 55 5 49Z", "M10 16Q10 15 11 15H22"), form(p.blue, "M20 31Q20 27.5 23.5 27.5H29L32 31H41.5Q45 31 45 34.5V43.5Q45 47 41.5 47H23.5Q20 47 20 43.5Z", "M24 32H28")],
    score: told(1150, { "1": "@32,47 0 | 130 y-26 s0 | 240 y-30 s0 | 250 y-30 cut | 440 y2 in | 500 y2 h.75 w1.15 | 640 y-4 h1.1 out | 760 y0 in | 820 h.93 | 960", "0": "@32,55 0 | 430 | 510 h.93 w1.03 | 760 bounce" }),
    art: { big: s("gold", 1, 2, "#####........./##############/##############/##############/##############/##############/##############/##############/##############/##############/##############"), small: s("sapphire", 5, 6, "##..../######/######/######/######") },
    act: { fx: "dust 6 8,14 gold 6", tracks: { small: "0|2 y-7 s0|4 y-5|6 y1 !|8 y-1|10|18", big: "0|6 y1|8|18" } },
  },
  gitignore: {
    label: "Ignored file",
    draw: (p) => [form(p.paper, "M11 10Q11 4 17 4H37L53 20V54Q53 60 47 60H17Q11 60 11 54Z"), form(p.slate, "M37 4V15Q37 20 42 20H53Z"), line("M20 36Q32 47 44 36M23.5 40.5L20 45M32 42.5V48M40.5 40.5L44 45", p.slate.line, 3.6)],
    score: told(1350, { "2": "@32,36 0 | 80 h.2 s0 | 700 h.2 s0 | 780 h1.3 out | 940 bounce", "a": "@32,37 60 h.1 | 220 h1.15 out | 300 h1 | 640 h1 | 730 h.05 in", "b": "@32,37 90 h.1 | 220 h1.15 out | 270 h1 | 360 x-4 | 470 x-4 | 570 x4 | 660 x4 | 725 x4 h.05 in", "0 1": "@32,60 0 | 720 | 790 h.95 w1.02 | 960 bounce" }, (p) => [path("M19 37Q32 24 45 37Q32 50 19 37Z", p.paper.shine, p.paper.line, 3), pearl(32, 37, 4.6, p.blue)]),
    art: { sheet: s("paper", 3, 1, "#######.../########../#########./##########/##########/##########/##########/##########/##########/##########/##########/##########/##########"), fold: pane("steel", 10, 1, 1, 3, 2), lid: d("coal", 4, 8, "1......1/.111111./.1.11.1.") },
    act: { extra: { eye: d("paper", 4, 7, ".111111./16666661/16666661/.111111."), iris: pane("sapphire", 7, 8, 2, 2, 2) }, tracks: { lid: "0|2 s0|14 !|16|20", eye: "2|14", iris: "2|4 x-2|6 x-2|8 x2|10 x2|12|14" } },
  },
  protectedbranch: {
    label: "Protected branch",
    draw: (p) => [tube(p.slate, "M13 13V51", 7.5), tube(p.slate, "M13 34Q32 34 32 19V13", 7.5), pearl(13, 12, 7.2, p.blue), pearl(13, 52, 7.2, p.blue), pearl(32, 12, 7.2, p.blue), tube(p.slate, "M38 42V36Q38 28 46 28Q54 28 54 36V42", 7.4), box(p.gold, 32, 39, 28, 21, 6), line("M46 47V51.5", p.gold.line, 4.4)],
    score: told(1200, { "5": "@54,42 0 | 130 y-6 out | 300 y-6 r9 | 430 y-6 | 560 y1.5 in | 760 bounce", "6 7": "@46,60 0 | 140 y2 | 430 y2 | 560 | 620 h.88 w1.06 | 820 bounce", "0 1 2 3 4": "0 | 550 | 610 x-2 | 670 x1.5 | 730 x-1 | 800" }),
    art: { trunk: pane("steel", 2, 4, 2, 8, 3), arm: d("steel", 4, 4, "....33/....33/...33./3333../333..."), a: disc("sapphire", 1, 0, 4), b: disc("sapphire", 1, 11, 4), c: disc("sapphire", 7, 0, 4), loop: d("steel", 9, 6, ".333./3...3/3...3"), lock: slab("gold", 8, 9, 7, 6), hole: pane("coal", 11, 11, 1, 2, 1) },
    act: { fx: "hit 8 11,11 gold 5", tracks: { loop: "0|2 y-2|6 y-2|8 !|10|18", "lock hole": "0|8 y1|10|18", "trunk arm a b c": "0|8 x-1|9 x1|10|18" } },
  },
  deletebranch: {
    label: "Delete branch",
    draw: (p) => [tube(p.slate, "M16 13V51", 7.5), tube(p.slate, "M16 38Q42 38 42 24V16", 7.5), pearl(16, 12, 7.4, p.blue), pearl(16, 52, 7.4, p.blue), pearl(42, 13, 7.4, p.violet), badge(p.red, 47, 47, "M-5.5 0H5.5")],
    score: told(1250, { "5": "@47,47 0 | 120 z.8 | 260 z1.2 out | 420 | 1250", "4": "@42,13 0 | 210 | 250 x2 | 290 x-2 | 330 x2 | 370 | 560 z0 in | 780 z0 | 920 z1.25 out | 1080 bounce", "1": "0 | 300 d1 | 540 d0 in | 700 d0 | 880 d1 out | 1000" }),
    art: { trunk: pane("steel", 3, 4, 2, 8, 3), arm: d("steel", 5, 4, "....33/....33/...333/33333./3333.."), a: disc("sapphire", 2, 0, 4), b: disc("sapphire", 2, 11, 4), c: disc("amethyst", 8, 0, 4), off: disc("ruby", 8, 8, 7), bar: pane("paper", 10, 11, 3, 1, 6) },
    act: { fx: "puff 8 10,2 amethyst 4", tracks: { "off bar": "0|2 y1|4 y-1|6|18", off: "0|4 !|6|18", c: "0|4 x1|5 x-1|6 !|8 s0|14 !|16|18", arm: "@l 0|8 a.6 cut|9 a.3 cut|10 s0|12 a.5 cut|14 cut|18" } },
  },
  goodfirstissue: {
    label: "Good first issue",
    draw: (p) => [tube(p.green, "M32 7C45.8 7 57 18.2 57 32C57 45.8 45.8 57 32 57C18.2 57 7 45.8 7 32C7 18.2 18.2 7 32 7Z", 8.5), line("M32 47V29", p.lime.line, 4.4), form(p.lime, "M31.5 31Q17 32 17 18.5Q31 17.5 31.5 31Z", "M21 21L25 24"), form(p.lime, "M32.5 34Q32.5 23 46 23.5Q46 35.5 32.5 34Z")],
    score: told(1250, { "1": "@32,47 0 | 120 h0 in | 260 h0 | 470 h1.1 out | 600", "2": "@31.5,31 0 | 100 z0 in | 440 z0 | 620 z1.2 r-8 out | 820 bounce", "3": "@32.5,34 0 | 100 z0 in | 540 z0 | 720 z1.25 r8 out | 920 bounce", "0": "@32,32 0 | 130 z.95 | 300 | 620 z1.03 | 800 bounce" }),
    art: { rim: { ...geoPart("leaf", geo(0, (u, v) => Math.abs(Math.hypot(u, v) - 6.2) < 1, 8, 8)) }, stem: pane("land", 8, 7, 1, 5, 3), l: d("leaf", 5, 5, "55./555/.55"), r: d("leaf", 9, 6, ".55/555/5..") },
    act: { fx: "twinkle 12 11,5 leaf 2", tracks: { stem: "@b 0|2 s0|4 h.3 cut|6 h.7 cut|8 cut|18", l: "0|2 s0|8 x1 y1|10 !|12|18", r: "0|2 s0|10 x-1 y1|12 !|14|18" } },
  },
  readme: {
    label: "Read me",
    draw: (p) => [box(p.paper, 10, 4, 44, 56, 7), line("M19 15H37M19 49H45", p.paper.line, 4), line("M19 41H39", p.paper.line, 4), group("translate(0)", line("M30 27Q32 25 34 27M13.5 26L8 23M50.5 26L56 23", p.blue.line, 3.4), oval(21.5, 28.5, 8.4, 8, p.sky.light, p.blue.line, 4), oval(42.5, 28.5, 8.4, 8, p.sky.light, p.blue.line, 4))],
    score: told(1450, { "3": "@32,28 0 | 160 y-12 x-3 | 380 y-12 x4 | 520 y12 x-4 | 740 y12 x4 | 880 y20 x-4 | 1050 y20 x3 | 1240 y-1 out | 1400", "1": "0 | 160 | 170 | 260 y1 | 400", "2": "0 | 500 | 600 y1 | 760" }),
    art: { sheet: slab("paper", 2, 1, 12, 14), rows: d("steel", 4, 3, "22222/....../....../....../....../....../2222222/......./22222".replace(/\.{6}/g, ".......")), l: d("sapphire", 2, 5, ".333./36663/36663/.333."), r: d("sapphire", 9, 5, ".333./36663/36663/.333."), nose: pane("sapphire", 7, 6, 2, 1, 3) },
    act: { tracks: { "l r nose": "0|2 y-3|4 y-3 x1|6 y-3 x-1|8 y3 x-1|10 y3 x1|12 y5 x-1|14 y5 x1|16|22", "l+ r+": "0|16 !|18|22" } },
  },
  gitgraph: {
    label: "Commit graph",
    draw: (p) => [tube(p.blue, "M14 56V8", 7), tube(p.green, "M14 50Q32 48 32 38V28Q32 18 14 16", 7), tube(p.rose, "M32 40Q51 38 51 26V12", 7), pearl(14, 50, 6.4, p.blue), pearl(32, 33, 6.4, p.green), pearl(14, 14, 6.4, p.blue), pearl(51, 13, 6.4, p.rose)],
    score: told(1350, { "0": "0 | 40 d0 cut | 420 d1 | 1000", "1": "0 | 40 d0 cut | 180 d0 | 640 d1 | 1000", "2": "0 | 40 d0 cut | 380 d0 | 740 d1 | 1000", "3": "@14,50 0 | 40 z0 cut | 60 z0 | 200 z1.3 out | 360 bounce", "4": "@32,33 0 | 40 z0 cut | 380 z0 | 510 z1.35 out | 690 bounce", "5": "@14,14 0 | 40 z0 cut | 560 z0 | 690 z1.35 out | 870 bounce", "6": "@51,13 0 | 40 z0 cut | 680 z0 | 810 z1.35 out | 990 bounce" }),
    art: { blue: pane("sapphire", 3, 1, 2, 14, 3), green: d("leaf", 5, 3, "33../.33./..33/..33/..33/..33/..33/.33./33.."), pink: d("pink", 9, 2, "...33/...33/...33/...33/..33./3333./33..."), a: disc("sapphire", 2, 11, 4), b: disc("leaf", 6, 6, 4), c: disc("sapphire", 2, 1, 4), e: disc("pink", 11, 0, 4) },
    act: { fx: "twinkle 14 13,2 pink 2", tracks: { blue: "@b 0|2 b-.2 cut|4 b-.6 cut|6 b1 cut|18", green: "@b 0|2 s0|4 b-.3 cut|6 b-.6 cut|8 b1 cut|18", pink: "@b 0|2 s0|8 b-.4 cut|10 b1 cut|18", a: "0|2 !|4|18", b: "0|2 s0|6 !|8|18", c: "0|2 s0|8 !|10|18", e: "0|2 s0|10 !|12|18" } },
  },
};
