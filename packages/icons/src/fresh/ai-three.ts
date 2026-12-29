import { inTone } from "../illustrated/drawing";
import { box, dot, form, group, line, path, pearl, rect, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s, x } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const aiThree: FreshSet = {
  voiceclone: {
    label: "Voice clone",
    draw: (p) => [...[10, 20, 26, 14, 20, 9].map((h, i) => box(p.blue, 4 + 10 * i, 18 - h / 2, 6.6, h, 3.2)), ...[10, 20, 26, 14, 20, 9].map((h, i) => box(p.rose, 4 + 10 * i, 47 - h / 2, 6.6, h, 3.2))],
    score: told(1450, { ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i), `@${7.3 + 10 * i},18 0 | ${60 + 50 * i} | ${150 + 50 * i} h.4 | ${260 + 50 * i} h1.16 out | ${400 + 50 * i} bounce`])), ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i + 6), `@${7.3 + 10 * i},47 0 | 110 y-29 s0 in | ${470 + 50 * i} y-29 s0 | ${480 + 50 * i} y-29 s1 | ${640 + 50 * i} y1 h1.1 out | ${720 + 50 * i} h.7 | ${900 + 50 * i} bounce`])) }),
    art: { ...Object.fromEntries([2, 5, 7, 3, 5, 2].map((h, i) => [`a${i}`, pane("sapphire", 1 + 2 * i + (i > 2 ? 2 : 1), 4 - Math.floor(h / 2), 1, h, 4)])), ...Object.fromEntries([2, 5, 7, 3, 5, 2].map((h, i) => [`b${i}`, pane("pink", 1 + 2 * i + (i > 2 ? 2 : 1), 12 - Math.floor(h / 2), 1, h, 4)])) },
    act: { fx: "", tracks: { ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`a${i}`, `0|${1 + i} !|${3 + i}|22`])), ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`b${i}`, `0|2 y-8 s0|${7 + i} y-4 s1 sapphire|${9 + i} !|${11 + i}|22`])) } },
  },
  aiavatar: {
    label: "AI avatar",
    draw: (p) => [box(p.violet, 7, 7, 50, 50, 14), path("M14 57C15 43 23 41 32 41C41 41 49 43 50 57Z", p.blue.base, p.blue.line, 2.6), inTone({ tint: 0, gap: true }, pearl(32, 28, 12, p.gold)), inTone({ tint: 1, gap: false }, path("M19.4 28C17 12 27 10 34 11C44 12 47 19 44.6 28C42 23 38 21 34 21C28 21 22 22 19.4 28Z", p.rose.base, p.rose.line, 2.4)), inTone({ tint: 1 }, dot(27.6, 29, 1.9, p.gold.line)), inTone({ tint: 1 }, dot(36.4, 29, 1.9, p.gold.line))],
    score: told(1500, { "3": "@32,28 0 | 120 y-6 s0 in | 760 y-10 s0 | 900 y1 s1 in | 1060 bounce", "1": "@32,57 0 | 120 y12 s0 in | 600 y14 s0 | 760 y-1 s1 out | 920 bounce", "2": "@32,28 0 | 160 z.9 | 860 z.9 | 1060 bounce", "4 5": "@32,29 0 | 400 | 440 h.1 | 500 | 1060 | 1100 h.1 | 1160", "a": "@32,20 140 y-4 s0 | 220 s1 | 380 y0 | 470 s1 | 540 y-7 s0", "b": "@32,20 460 y-8 s0 | 540 s1 | 620 y0 | 700 s1 | 770 y-7 s0" }, (p) => [path("M19 26C18 12 27 10 32 10C37 10 46 12 45 26C39 18 25 18 19 26Z", p.green.base, p.green.line, 2.4), path("M19 25L23 12L28 16L32 9L36 16L41 12L45 25C39 19 25 19 19 25Z", p.sky.base, p.sky.line, 2.4)]),
    art: { frame: slab("amethyst", 0, 0, 16, 16), body: s("sapphire", 3, 11, "..######../.########./##########/##########"), face: disc("gold", 5, 4, 7), hair: s("pink", 4, 2, "..#####../.#######./#########/##.....##/#.......#"), eyes: d("clay", 6, 8, "1..1".replace("1..1", "1...1")) },
    act: { fx: "twinkle 14 12,3 gold 4", tracks: { hair: "0|2 leaf !|4 leaf|7 sapphire !|9 sapphire|12 !|14|20", body: "0|4 ruby !|6 ruby|9 leaf !|11 leaf|14 !|16|20", eyes: "0|16 s0|17|20" } },
  },
  lipsync: {
    label: "Lip sync",
    draw: (p) => [path("M10 28Q32 22 54 28Q50 50 32 50Q14 50 10 28Z", p.slate.line), path("M18 30H46V36Q32 39 18 36Z", p.paper.light), path("M20 45Q32 36 44 45Q38 50 32 50Q26 50 20 45Z", p.rose.base), form(p.red, "M4 29Q14 13 24 12Q29 12 32 16Q35 12 40 12Q50 13 60 29Q46 25 32 27Q18 25 4 29Z", "M16 20Q20 16 25 16.5"), form(p.red, "M4 29Q12 60 32 60Q52 60 60 29Q50 47 32 47Q14 47 4 29Z", "M22 53Q30 55.6 38 54")],
    score: told(1500, { "4": "@32,29 0 | 120 y-11 h.62 | 260 y-1 | 380 y-9 h.7 | 500 y1 h1.05 | 640 y-12 h.58 | 800 y-4 h.85 | 920 y-11 h.62 | 1080 y1 h1.04 | 1260 bounce", "3": "@32,29 0 | 120 y3 | 260 y0 h1.06 | 380 y2 | 500 y-1 h1.05 | 640 y3 | 800 y1 | 920 y3 | 1080 y0 h1.05 | 1260", "0 1 2": "@32,28 0 | 120 h.5 | 260 h.95 | 380 h.55 | 500 h1.04 | 640 h.46 | 800 h.8 | 920 h.5 | 1080 h1.03 | 1260" }),
    art: { dark: pane("coal", 3, 6, 10, 6, 1), teeth: pane("paper", 4, 6, 8, 2, 5), up: s("ruby", 1, 3, "...###..###.../.############./##############/###........###"), low: s("ruby", 1, 9, "##..........##/###........###/.############./..##########../....######....") },
    act: { fx: "", tracks: { low: "0|2 y-3|4|6 y-2|8|10 y-3|12 y-1|14 y-3|16|20", dark: "@t 0|2 b.5 cut|4 b1 cut|6 b.7 cut|8 b1 cut|10 b.5 cut|12 b.8 cut|14 b.5 cut|16 b1 cut|20", up: "0|2 y1|4|10 y1|12|14 y1|16|20", teeth: "0|2 y1|4|10 y1|12|14 y1|16|20" } },
  },
  styletransfer: {
    label: "Style transfer",
    draw: (p) => [box(p.sky, 5, 9, 54, 46, 5), path("M8 52V42L19 28L31 42L44 27L56 40V52Z", p.blue.base, p.blue.line, 2), dot(20, 20, 4.4, p.gold.base), box(p.rose, 32, 9, 27, 46, 5), line("M36 48Q41 34 47 41Q52 47 56 34M36 38Q40 27 46 32", p.gold.light, 4), line("M41 20Q45 13 49 18Q51 23 46 24", p.gold.light, 3.6), tube(p.paper, "M32 5V59", 5), pearl(32, 32, 7, p.paper)],
    score: told(1500, { "3": "@59,32 0 | 130 w1.05 | 380 w.16 in | 520 w.16 | 840 w1.9 | 960 w1.9 | 1200 w1", "4 5": "@59,32 0 | 130 | 380 w.16 s0 | 520 w.16 s0 | 840 w1.5 s1 | 960 w1.5 | 1200", "6 7": "0 | 130 x-1.4 | 380 x22.6 | 520 x22.6 | 840 x-24 | 960 x-24 | 1200 x0" }),
    art: { a: slab("gem", 0, 1, 16, 14), hill: d("sapphire", 1, 8, "...2......2.../..222....222../.22222..22222./22222222222222/22222222222222"), sun: pane("gold", 3, 4, 2, 2, 5), b: slab("pink", 8, 1, 8, 14), paint: d("gold", 9, 3, "..55../.5..5./....5./...5../....../.5..5./5.55.5/....../.55..5/5..55."), bar: pane("paper", 7, 0, 2, 16, 5), knob: disc("paper", 5, 6, 6) },
    act: { fx: "", tracks: { "bar knob": "0|2 x2|4 x5|6 x5|8 x0|10 x-5|12 x-5|14 x-2|16|20", b: "@r 0|2 a.75 cut|4 a.4 cut|6 a.4|8 a1 cut|10 a1.6 cut|12 a1.6|14 a1.25 cut|16 a1 cut|20", paint: "0|2 s0|8 s1|20" } },
  },
  imagetovideo: {
    label: "Image to video",
    draw: (p) => [box(p.slate, 4, 9, 56, 46, 6), ...[13.5, 21.5, 29.5, 37.5, 45.5].map((x) => rect(x, 12.4, 5, 4.4, 1.6, p.slate.shine)), ...[13.5, 21.5, 29.5, 37.5, 45.5].map((x) => rect(x, 47.4, 5, 4.4, 1.6, p.slate.shine)), rect(8, 20, 48, 24, 3, p.sky.base), dot(20, 28, 4, p.gold.base), path("M8 44V40L20 31L29 39L38 28L56 42V44Z", p.blue.base), pearl(32, 32, 9, p.red), path("M29.4 27.6V36.4L37 32Z", p.paper.shine)],
    score: told(1500, { "14 15": "@32,32 0 | 110 z.8 | 230 z1.3 s1 out | 360 z1.4 s0 | 1080 z.6 s0 | 1250 bounce", ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => [String(i), "0 | 300 | 420 x-4 even | 421 x4 cut | 620 x-4 even | 621 x4 cut | 820 x-4 even | 821 x4 cut | 1020 x-4 even | 1021 x4 cut | 1160"])), "12": "0 | 300 | 660 x14 y-4 | 1020 x28 y2 | 1021 x-8 y4 s0 cut | 1100 x-8 y4 s0 | 1280 s1", "13": "@32,44 0 | 300 | 480 h1.1 | 660 h.92 | 840 h1.08 | 1020 h1 | 1200" }),
    art: { film: slab("coal", 0, 2, 16, 12), ht: d("steel", 1, 3, "4.4.4.4.4.4.4."), hb: d("steel", 1, 12, "4.4.4.4.4.4.4."), pic: pane("gem", 1, 5, 14, 6, 3), sun: pane("gold", 3, 6, 2, 2, 5), hill: d("sapphire", 1, 8, "....2....2..../..222..222.../.2222222222222".replace(".2222222222222", "22222222222222")), play: disc("ruby", 5, 5, 6), tip: d("paper", 7, 6, "5../55./55./5..") },
    act: { fx: "ring 2 8,8 ruby 6", tracks: { "play tip": "0|2 !|4 s0|18 !|20|22", "ht hb": "0|4|5 x-1|6|7 x-1|8|9 x-1|10|11 x-1|12|13 x-1|14|15 x-1|16|22", sun: "0|4|6 x2 y-1|8 x4 y-1|10 x6 y-1|12 x8|14 x10 y1|16 s0|20|22" } },
  },
  textto3d: {
    label: "Text to 3D",
    draw: (p) => [line("M5 12H26M5 21H19M5 30H23", p.slate.line, 5), group("translate(0)", form(p.sky, "M41 19L59 28L41 37L23 28Z"), form(p.blue, "M23 28L41 37V59L23 50Z"), form(p.violet, "M59 28L41 37V59L59 50Z"))],
    score: told(1400, { "0": "@15,21 0 | 60 d0 cut | 120 d0 | 400 d1 | 480 | 560 x6 y6 z.7 s.2 in | 680 | 900 z1", "1": "@41,40 0 | 60 z0 cut | 520 z0 | 700 z1.14 out | 800 w.14 | 900 w1.05 | 980 w.14 | 1080 w1.04 | 1220 bounce" }),
    art: { txt: d("steel", 0, 1, "333333/....../3333../....../33333."), top: d("gem", 5, 5, "....##..../..######../##########/..######../....##....".replace(/#/g, "4")), left: d("sapphire", 5, 8, "3..../333../33333/33333/33333/33333/..333/....3"), right: d("amethyst", 10, 8, "....2/..222/22222/22222/22222/22222/222../2....") },
    act: { fx: "bits 6 8,10 paper 6 | twinkle 16 13,6 gem 4", tracks: { txt: "@l 0|2 a0 cut|3 a.5 cut|5 a1 cut|7 x2 y2|8|20", "top left right": "0|2 s0|8 y1 s1|10 y-1|12|20", top: "0|2 s0|14 !|16|20", left: "0|8 !|10|20", right: "0|2 s0|10 !|12|20" } },
  },
  depthmap: {
    label: "Depth map",
    draw: (p) => [box(p.slate, 5, 6, 54, 52, 7), path("M9 54V30L20 18L31 32L41 21L55 36V54Z", p.violet.shade, p.violet.line, 2.2), path("M9 54V42Q18 32 28 41Q38 49 55 40V54Z", p.violet.base, p.violet.line, 2.2), group("translate(0)", path("M24 55C24 45 29 43 34 43C39 43 44 45 44 55Z", p.violet.shine, p.violet.line, 2.2), dot(34, 35, 6.6, p.violet.shine))],
    score: told(1400, { "3": "0 | 230 x-9 | 560 x9 | 840 x-5 | 1080 x0", "2": "0 | 230 x-3 | 560 x3 | 840 x-2 | 1080 x0", "1": "0 | 230 x1.5 | 560 x-1.5 | 840 x1 | 1080 x0", "0": "0 | 1300" }),
    art: { back: slab("coal", 0, 1, 16, 14), far: d("amethyst", 1, 5, "...1......1.../..111....111../.11111..11111./11111111111111/11111111111111/11111111111111/11111111111111"), mid: d("amethyst", 1, 9, "..333......33./.33333..333333/33333333333333/33333333333333"), near: d("amethyst", 6, 5, ".66./6666/6666/.66./6666/6666/6666/6666".replace(/6/g, "5")) },
    act: { fx: "", tracks: { near: "0|2 x-1|4 x-3|8 x-3|10 x0|12 x3|16 x3|18 x1|20|22", mid: "0|4 l1|6|12 l1|14|22", far: "0|6 l1|8|14 l1|16|22" } },
  },
  poseestimation: {
    label: "Pose estimation",
    draw: (p) => [line("M32 22V38", p.blue.base, 5), group("translate(0)", line("M32 24L20 29L13 20", p.blue.base, 5), dot(20, 29, 3.4, p.gold.base), dot(13, 19, 3.8, p.gold.base)), group("translate(0)", line("M32 24L44 29L51 20", p.blue.base, 5), dot(44, 29, 3.4, p.gold.base), dot(51, 19, 3.8, p.gold.base)), line("M32 38L23 48L20 58M32 38L41 48L44 58", p.blue.base, 5), pearl(32, 11, 7.4, p.blue), dot(32, 24, 3.6, p.gold.base), dot(32, 38, 3.6, p.gold.base), dot(23, 48, 3.4, p.gold.base), dot(41, 48, 3.4, p.gold.base), dot(20, 58, 3.6, p.gold.base), dot(44, 58, 3.6, p.gold.base)],
    score: told(1500, { "1": "@32,24 0 | 180 r-38 out | 400 r24 | 620 r-38 | 840 r14 | 1060 bounce", "2": "@32,24 0 | 180 r38 out | 400 r-24 | 620 r38 | 840 r-14 | 1060 bounce", "0 4 5": "@32,58 0 | 180 y1.6 | 400 y-1 | 620 y1.6 | 840 | 1060", "6": "0 | 180 y1.6 | 400 y-1 | 620 y1.6 | 840 | 1060", "3 7 8": "@32,58 0 | 180 h.95 w1.06 | 400 h1.02 | 620 h.95 w1.06 | 840 | 1060" }),
    art: { head: disc("sapphire", 6, 0, 4), spine: pane("sapphire", 7, 4, 2, 6, 4), arms: d("sapphire", 2, 3, "4..........4/.4........4./..44....44../....4444...."), legs: d("sapphire", 4, 10, "..4..4../.4....4./.4....4./4......4/4......4"), jl: pane("gold", 1, 2, 2, 2, 5), jr: pane("gold", 13, 2, 2, 2, 5), hip: pane("gold", 7, 9, 2, 1, 5), kl: pane("gold", 5, 12, 1, 1, 5), kr: pane("gold", 10, 12, 1, 1, 5), fl: pane("gold", 3, 14, 2, 1, 5), fr: pane("gold", 11, 14, 2, 1, 5) },
    act: { fx: "twinkle 4 1,2 gold 3 | twinkle 12 14,2 gold 3", tracks: { arms: "@8,6 0|4 h-1 cut|8 h1 cut|12 h-1 cut|16 h1 cut|22", "jl jr": "0|4 y6 cut|8 cut !|12 y6 cut|16 cut !|18|22", "head spine": "0|4 y1|8|12 y1|16|22", hip: "0|4 !|6|12 !|14|22" } },
  },
  segmentation: {
    label: "Segmentation",
    draw: (p) => [box(p.paper, 5, 6, 54, 52, 7), path("M10 53V37Q22 27 33 39Q44 49 54 43V53Z", p.green.base, p.green.line, 2.6), form(p.rose, "M34 41V25L44 15L54 25V46Q43 47 34 41Z"), pearl(20, 22, 8, p.gold)],
    score: told(1450, { "3": "@20,22 0 | 110 s.15 | 220 s.15 | 360 z1.24 s1 out | 540 bounce", "2": "@44,30 0 | 110 s.15 | 470 s.15 | 610 z1.16 s1 out | 790 bounce", "1": "@32,48 0 | 110 s.15 | 720 s.15 | 860 z1.08 s1 out | 1040 bounce", "a": "@20,22 160 z1.6 s0 | 280 z1.1 s1 | 480 z1.1 s1 | 560 s0", "b": "@44,30 410 z1.5 s0 | 530 z1.1 s1 | 730 z1.1 s1 | 810 s0", "c": "@32,47 660 z1.3 s0 | 780 z1.02 s1 | 980 z1.02 s1 | 1060 s0" }, (p) => [rect(10, 12, 20, 20, 4, "none", p.blue.base, 3.4), rect(33, 13, 22, 33, 4, "none", p.blue.base, 3.4), rect(9, 32, 46, 22, 4, "none", p.blue.base, 3.4)]),
    art: { pic: slab("paper", 0, 1, 16, 14), hill: d("leaf", 1, 9, "..333.......3./33333333333333/33333333333333/33333333333333/33333333333333"), house: d("pink", 8, 4, "..44../.4444./444444/444444/444444/444444/444444"), sun: disc("gold", 2, 3, 5) },
    act: { fx: "ring 4 4,5 gold 4 | ring 8 11,7 pink 5 | ring 12 7,11 leaf 7", tracks: { sun: "0|2 steel|4 !|6|20", house: "0|2 steel|8 !|10|20", hill: "0|2 steel|12 !|14|20" } },
  },
  outpaint: {
    label: "Outpaint",
    draw: (p) => [box(p.sky, 3, 12, 58, 40, 6), path("M7 48V40L16 30L26 40L36 26L48 40L52 36L57 42V48Z", p.blue.base, p.blue.line, 2), dot(50, 21, 4.4, p.gold.base), rect(20, 17, 24, 30, 3, "none", p.paper.shine, 3.6), line("M13 28L8 32L13 36M51 28L56 32L51 36", p.paper.shine, 3.8)],
    score: told(1350, { "0 1 2": "@32,32 0 | 130 w.36 h.72 in | 330 w.36 h.72 | 540 w1.05 h1.04 out | 720 bounce", "3": "@32,32 0 | 120 z1.04 | 330 z1.04 | 450 z.94 | 640 bounce", "4": "0 | 90 s0 | 560 s0 | 660 s1 | 760 w1.12 | 900 | 1000 w1.12 | 1180" }),
    art: { wide: slab("gem", 0, 3, 16, 10), hill: d("sapphire", 1, 7, "...2......2.../..222....222../.22222..22222./22222222222222/22222222222222"), sun: pane("gold", 12, 5, 2, 2, 5), mid: d("paper", 4, 3, "55555555/5......5/5......5/5......5/5......5/5......5/5......5/5......5/5......5/55555555"), al: d("paper", 1, 7, ".5/5./.5"), ar: d("paper", 13, 7, "5./.5/5.") },
    act: { fx: "", tracks: { wide: "@c 0|2 w.5 cut|6 w.7 cut|8 w.85 cut|10 w1 cut !|12|20", hill: "@c 0|2 w.45 cut|6 w.65 cut|8 w.8 cut|10 w1 cut|20", "sun al ar": "0|2 s0|10|20", al: "0|12 x-1|14|16 x-1|18|20", ar: "0|12 x1|14|16 x1|18|20" } },
  },
};
