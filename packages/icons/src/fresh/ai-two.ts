import { inTone } from "../illustrated/drawing";
import { AROUND, RING, arrow, whole } from "../illustrated/loops";
import { box, bust, dot, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { behind, rays, ring } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, geoPart, hoop, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const aiTwo: FreshSet = {
  redteam: {
    label: "Red team",
    draw: (p) => [form(p.blue, "M43 8Q51 13 60 14V30Q60 46 43 55Q26 46 26 30V14Q35 13 43 8Z", "M31 19Q38 18 43 14"), group("translate(0)", inTone({ tint: 1 }, box(p.paper, 1, 27, 11, 18, 3)), inTone({ tint: 1, gap: true }, form(p.red, "M10 24Q12 17 22 18Q36 18 37 29Q37.6 42 27 45H14Q9 45 9 40V28Z", "M16 23Q22 22 28 24")), inTone({ tint: 0 }, line("M18 34Q25 33 28 38", p.red.line, 3)))],
    score: told(1300, { "1": "@6,36 0 | 180 x-3 z.86 r-6 | 300 x3 z1.1 in | 360 x2 w.94 | 460 x-3 z.88 r6 | 580 x-3 z.88 | 700 x4 z1.12 in | 770 x3 w.94 | 960 bounce", "0": "@43,55 0 | 300 | 350 x3 r4 | 520 bounce | 690 | 750 x3 r6 | 1000 bounce" }),
    art: { shield: s("sapphire", 6, 1, ".########./##########/##########/##########/##########/##########/##########/##########/.########./..######../...####.../....##...."), cuff: slab("paper", 0, 7, 3, 5), glove: s("ruby", 2, 5, "..#####./.#######/########/########/########/########/#######./.#####..") },
    act: { fx: "hit 6 10,8 ruby 5 | boom 14 10,8 ruby 6", tracks: { "cuff glove": "0|2 x-1|4 x-1|6 x2|8 x-1|10 x-1|12 x-1|14 x2|16|20", shield: "0|6 x1 !|8|14 x1 !|16 x1|18|20" } },
  },
  jailbreak: {
    label: "Jailbreak",
    draw: (p) => [box(p.slate, 6, 7, 52, 50, 6), group("translate(0)", box(p.gold, 19, 22, 26, 22, 7), dot(27, 32, 2.8, p.gold.line), dot(37, 32, 2.8, p.gold.line), line("M32 22V16", p.gold.line, 3)), line("M15 10V54", p.sky.shine, 5), line("M26.5 10V54", p.sky.shine, 5), line("M37.5 10V54", p.sky.shine, 5), line("M49 10V54", p.sky.shine, 5), box(p.slate, 4, 5, 56, 8, 4), box(p.slate, 4, 51, 56, 8, 4)],
    score: told(1500, { "1": "@32,44 0 | 130 y3 | 260 y3 | 460 y-1 z1.18 out | 940 y-1 z1.18 | 1080 y3 z.95 | 1240", "3": "0 | 160 x1 | 220 x-1 | 280 x1 | 430 x-7 out | 920 x-7 | 1060 x1 in | 1240 bounce", "4": "0 | 160 x-1 | 220 x1 | 280 x-1 | 430 x7 out | 920 x7 | 1060 x-1 in | 1240 bounce", "2": "0 | 430 | 480 x-1.5 | 620", "5": "0 | 430 | 480 x1.5 | 620" }),
    art: { back: slab("coal", 1, 1, 14, 14), bot: slab("gold", 5, 5, 6, 6), eyes: d("clay", 6, 7, "1..1/1..1"), a: pane("steel", 3, 1, 1, 14, 4), b: pane("steel", 6, 1, 1, 14, 4), c: pane("steel", 9, 1, 1, 14, 4), e: pane("steel", 12, 1, 1, 14, 4), top: slab("steel", 0, 0, 16, 3), low: slab("steel", 0, 13, 16, 3) },
    act: { fx: "sweat 2 8,3 gem 4 | dust 16 8,15 6", tracks: { b: "0|2 x1|3|4 x1|6 x-2 !|8 x-2|14 x-2|16 !|18|22", c: "0|2 x-1|3|4 x-1|6 x2 !|8 x2|14 x2|16 !|18|22", "bot eyes": "0|2 y1|6|8 y-1|10|12 y-1|14|22" } },
  },
  killswitch: {
    label: "Kill switch",
    draw: (p) => [box(p.slate, 9, 24, 46, 34, 7), dot(46, 33, 3.6, p.red.base), box(p.gold, 17, 40, 7, 11, 3), box(p.gold, 35, 40, 7, 11, 3), group("translate(0)", line("M20.5 44V22M38.5 44V22", p.slate.shine, 5), box(p.red, 15, 11, 29, 12, 6))],
    score: told(1500, { "4": "@29.5,45 0 | 130 h1.05 | 300 h.12 in | 380 h.14 | 900 h.14 | 1100 h1.1 out | 1260 bounce", "1": "0 | 300 | 310 s0 cut | 1080 s0 | 1081 cut | 1400", "0 2 3": "@32,58 0 | 300 | 350 h.94 w1.03 | 500 bounce", "a": "300 s1 | 1080 s1 | 1090 s0" }, (p) => [behind(2, dot(46, 33, 3.6, p.slate.line))]),
    art: { base: slab("coal", 1, 7, 14, 9), lamp: pane("ruby", 12, 9, 2, 2, 5), pins: d("gold", 4, 11, "44...44/44...44/44...44"), arms: d("steel", 4, 4, "5.....5/5.....5/5.....5/5.....5/5.....5/5.....5/5.....5"), bar: slab("ruby", 3, 1, 9, 4) },
    act: { fx: "zap 6 8,9 gold 6", tracks: { bar: "0|2 y-1|4 y4|6 y9 !|8 y9|15 y9|16 y4|18|22", arms: "@b 0|2|4 b.5 cut|6 s0|15 s0|16 s1 b.5 cut|18 b1 cut|22", lamp: "0|6 coal|8 coal|18 !|20|22" } },
  },
  humaninloop: {
    label: "Human in the loop",
    draw: (p) => [group("translate(0)", whole(arrow(p.violet, AROUND, RING))), bust(p.gold, 32, 32.7, 0.52)],
    score: told(1500, { "0": "@32,33 0 | 130 r12 | 420 r-180 | 760 r-180 | 780 r-172 | 1080 r-372 out | 1220 r-360 | 1400 r-360", "1": "@32,45 0 | 420 | 500 h.9 y1 | 600 h1.05 | 690 h.9 y1 | 820 bounce" }),
    art: { ring: geoPart("amethyst", hoop(330, 20, { r: 6.6, thick: 1.8, head: 2.8 })), head: disc("gold", 6, 4, 4), body: s("gold", 5, 8, ".####./######/######") },
    act: { fx: "twinkle 9 12,4 gold 4", tracks: { ring: "@8,8 0|2 r-60 cut|4 r-120 cut|6 r-180 cut|12 r-240 cut|14 r-300 cut|16 cut|20", head: "0|7 y1|9|10 y1|12|20" } },
  },
  benchmark: {
    label: "Benchmark",
    draw: (p) => [box(p.slate, 16, 21, 32, 34, 5), rect(22, 26, 6, 25, 2, p.slate.line), box(p.rose, 19, 42, 12, 7, 2.5), path("M32 2.6L35.6 8.6L42.4 10.1L37.8 15.3L38.5 22.2L32 19.4L25.5 22.2L26.2 15.3L21.6 10.1L28.4 8.6Z", p.gold.base, p.gold.line, 2.6), box(p.blue, 8, 52, 48, 8.5, 4), line("M35 28H42M35 35H42M35 42H42", p.slate.light, 3.4)],
    score: told(1350, { "4": "@32,60 0 | 60 | 130 h.6 in | 300 bounce", "2": "@25,45 0 | 130 | 150 y1 | 400 y-16 out | 470 y-15 | 760 y0 in | 820 y-3 out | 900 in | 1200", "3": "@32,13 0 | 390 | 450 r14 y-1 | 560 r-12 | 670 r9 | 780 r-5 | 900", "a": "@32,13 400 z.8 | 470 z1 | 680 z1.2 s0", "5": "0 | 60 d0 cut | 150 d0 | 400 d-1 | 401 d1 cut | 1200" }, (p) => [rays(p.gold, 32, 13, 13, 17, 8)]),
    art: { bell: disc("gold", 5, 0, 5), post: slab("steel", 5, 4, 5, 10), slot: pane("coal", 7, 5, 1, 8, 1), puck: pane("ruby", 6, 11, 3, 2, 4), pad: slab("sapphire", 2, 13, 11, 3), marks: d("steel", 12, 4, "33./.../333/.../33./.../333") },
    act: { fx: "hit 2 8,14 sapphire 5 | hit 8 7,2 gold 7", tracks: { pad: "0|2 y1 !|4|20", puck: "0|2|4 y-4|6 y-7|8 y-7 !|10 y-5|12 y-2|14|20", bell: "0|8 !|10 x1|12 x-1|14|20", marks: "@b 0|2 s0|4 b.5 cut|6 b1 cut|20" } },
  },
  leaderboard: {
    label: "Leaderboard",
    draw: (p) => [box(p.sky, 4, 39, 19, 19, 4), box(p.rose, 41, 44, 19, 14, 4), box(p.violet, 21, 28, 22, 30, 4), form(p.gold, "M20 9Q20 6 22.4 8L27 13L31 5Q32 3.6 33 5L37 13L41.6 8Q44 6 44 9L42 21Q41.6 23 39.6 23H24.4Q22.4 23 22 21Z"), line("M13.5 46V51M50.5 50V52", p.slate.line, 3.6), line("M32 36V48", p.violet.line, 4)],
    score: told(1350, { "1 4": "@50,58 0 | 90 h0 in | 180 h0 | 320 h1.15 out | 480 bounce", "0": "@13,58 0 | 90 h0 in | 280 h0 | 430 h1.12 out | 590 bounce", "2 5": "@32,58 0 | 90 h0 in | 380 h0 | 560 h1.1 out | 800 bounce", "3": "@32,23 0 | 80 y-4 s0 | 520 y-6 s0 | 580 y-6 s1 | 740 y2 in | 800 y2 h.8 w1.1 | 1000 bounce" }),
    art: { l: slab("gem", 0, 10, 5, 6), r: slab("pink", 11, 11, 5, 5), m: slab("amethyst", 5, 7, 6, 9), one: pane("paper", 7, 10, 2, 3, 5), crown: d("gold", 4, 0, "5...4...3/55.444.33/544444443/544444443/333333333".replace(/.(?=\/|$)/g, "")) },
    act: { fx: "twinkle 14 11,2 gold 5", tracks: { r: "@b 0|2 s0|3 b.5 cut|5 b1 cut !|7|20", l: "@b 0|2 s0|5 b.5 cut|7 b1 cut !|9|20", "m one": "0|2 s0|8 y3 s1|9 y1|10|20", "m+": "0|10 !|12|20", crown: "0|2 s0|10 s0|12 y1 s1 !|14|20" } },
  },
  modelarena: {
    label: "Model arena",
    draw: (p) => [oval(32, 53, 28, 7, p.slate.base, p.slate.line, 2.8), group("translate(0)", box(p.blue, 5, 22, 23, 25, 6), dot(12.6, 33, 2.8, p.blue.line), dot(21, 33, 2.8, p.blue.line), line("M9.6 26.4L15 29M24 26.4L18.6 29", p.slate.line, 2.6)), group("translate(0)", box(p.red, 36, 22, 23, 25, 6), dot(43, 33, 2.8, p.red.line), dot(51.4, 33, 2.8, p.red.line), line("M40 26.4L45.4 29M54.4 26.4L49 29", p.slate.line, 2.6)), path("M33.6 5L25.6 16H31L29 24L38.6 13H33Z", p.gold.base, p.gold.line, 2.2)],
    score: told(1400, { "1": "@16,47 0 | 160 x-4 r-5 | 290 x4 r4 in | 380 x-3 r-6 out | 520 x-2 r0 | 640 x-4 r-5 | 760 x5 r5 in | 860 x-1 y-7 out | 980 y1 in | 1160 bounce", "2": "@48,47 0 | 160 x4 r5 | 290 x-4 r-4 in | 380 x3 r6 out | 520 x2 r0 | 640 x4 r5 | 760 x-3 r-5 in | 880 x5 r12 out | 1100 x1 r-2 | 1260 bounce", "3": "@32,15 0 | 100 z0 | 280 z0 | 340 z1.3 r-10 | 460 z0 | 750 z0 | 810 z1.5 r10 | 980 bounce" }),
    art: { ring: s("steel", 0, 12, ".##############./################/.##############."), a: slab("sapphire", 0, 5, 7, 8), ae: d("coal", 2, 8, "1..1/1..1"), b: slab("ruby", 9, 5, 7, 8), be: d("coal", 10, 8, "1..1/1..1"), bolt: d("gold", 6, 0, "..5./.55./555./.555/.55./.5..".replace(".5..", "5...")) },
    act: { fx: "hit 4 8,8 gold 5 | boom 12 8,8 gold 7", tracks: { "a ae": "0|2 x-1|4 x1|6 x-1|10 x-1|12 x1|14 y-1|16|20", "b be": "0|2 x1|4 x-1|6 x1|10 x1|12 x-1|14 x1 y1|18|20", b: "0|12 !|14|20", bolt: "0|2 s0|4 !|6 s0|12 !|14|20" } },
  },
  confidence: {
    label: "Confidence",
    draw: (p) => [path("M4 53C18 52 21 13 32 13C43 13 46 52 60 53Z", p.sky.light, p.sky.line, 2.8), path("M23 53V32Q27 13 32 13Q37 13 41 32V53Z", p.blue.base, p.blue.line, 2.6), line("M32 53V6", p.gold.base, 4.6), pearl(32, 7, 5, p.gold), line("M4 56H60", p.slate.line, 4.4)],
    score: told(1300, { "2 3": "@32,54 0 | 120 r-22 | 280 r18 | 430 r-12 | 570 r8 | 700 r-4 | 820 r0 | 1200", "1": "@32,53 0 | 120 w1.9 h.7 | 420 w1.6 h.75 | 700 w.9 h1.06 out | 860 bounce", "0": "@32,53 0 | 120 h.7 | 420 h.75 | 700 h1.04 out | 860 bounce" }),
    art: { hill: d("gem", 1, 4, "......55....../.....5555...../....555555..../....555555..../...55555555.../...55555555.../..5555555555../..5555555555../.555555555555./55555555555555"), core: pane("sapphire", 6, 5, 4, 9, 3), pole: pane("gold", 7, 2, 2, 12, 4), knob: disc("gold", 6, 0, 4), base: pane("steel", 0, 14, 16, 1, 2) },
    act: { fx: "hit 12 8,2 gold 5", tracks: { "pole knob": "0|2 x-4|4 x3|6 x-2|8 x1|10|18", knob: "0|12 !|14|18", core: "@b 0|2 a2 b.6 cut|6 a1.5 b.8 cut|10 a1 b1 cut !|12|18" } },
  },
  aiwatermark: {
    label: "AI watermark",
    draw: (p) => [box(p.violet, 5, 7, 54, 50, 8), path("M11 47L24 29L34 40L41 33L53 47V50H11Z", p.violet.shade, p.violet.line, 2), path("M41 12C46 19 50 23 50 28A9 9 0 0 1 32 28C32 23 36 19 41 12Z", p.sky.light, p.sky.line, 2.6), line("M36.6 28Q37 31.6 40 32.4", p.paper.shine, 2.8)],
    score: told(1250, { "2 3": "@41,26 0 | 120 y-6 z1.3 s0 in | 220 y-9 z1.4 s0 | 280 y-9 z1.4 s1 | 420 y0 z.9 in | 480 w1.14 h.82 | 660 bounce", "a": "@41,27 430 z.7 | 760 z1.7 s0", "0 1": "@32,57 0 | 420 | 480 h.97 y1 | 640 bounce" }, (p) => [ring(p.sky, 41, 27, 9, 9, 3)]),
    art: { pic: slab("amethyst", 0, 1, 16, 14), hills: d("amethyst", 2, 8, "...1......../..111...1.../.11111.111../111111111111/111111111111"), drip: s("gem", 9, 2, "..#../..#../.###./#####/#####/#####/.###.") },
    act: { fx: "ring 8 11,6 gem 6", tracks: { drip: "0|2 s0|4 y-3 s1|6 y-1|8 y1 !|10|18", pic: "0|8 y1|10|18" } },
  },
  audit: {
    label: "Audit",
    draw: (p) => [box(p.paper, 7, 5, 39, 54, 6), line("M14 16L17 19L22 13M14 30L17 33L22 27M14 44L17 47L22 41", p.green.base, 4), line("M28 17H38M28 31H38M28 45H34", p.slate.line, 3.8), group("translate(0)", tube(p.slate, "M49 48L56.5 56.5", 8.6), oval(42, 40, 11, 11, p.sky.light, p.blue.line, 4.6), line("M36 39Q37 34.6 41 34", p.paper.shine, 2.8))],
    score: told(1450, { "3": "@42,40 0 | 200 x-4 y-24 | 400 x-2 y-22 | 560 x-4 y-10 | 740 x-2 y-9 | 900 x-3 y3 | 1080 x1 y1 | 1240", "1": "0 | 60 d0 cut | 260 d0 | 960 d1 even | 1300", "0 2": "0 | 1300" }),
    art: { page: slab("paper", 1, 0, 11, 16), t: d("leaf", 3, 3, "..3/33./.../.../..3/33./.../.../..3/33."), rows: d("steel", 7, 3, "222/.../.../.../222/.../.../.../22."), glass: s("gem", 7, 7, ".####./######/######/######/######/.####."), grip: d("coal", 12, 12, "11../111./.111/..11") },
    act: { fx: "", tracks: { "glass grip": "0|2 x-1 y-6|6 x-1 y-6|8 x-1 y-3|12 x-1 y-3|14 y-1|16|20", t: "@t 0|2 s0|4 b.2 cut !|6 b.2|10 b.6 cut !|12 b.6|16 b1 cut !|18|20", glass: "0|4 l1|6|10 l1|12|16 l1|18|20" } },
  },
};
