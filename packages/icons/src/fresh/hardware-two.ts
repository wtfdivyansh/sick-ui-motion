import { inTone } from "../illustrated/drawing";
import { box, burst, dot, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { behind, rays } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const hardwareTwo: FreshSet = {
  ethernet: {
    label: "Ethernet",
    draw: (p) => [tube(p.blue, "M32 38V60", 10), box(p.paper, 14, 6, 36, 30, 5), line("M21 8V17M27 8V17M32.5 8V17M38 8V17M43.5 8V17", p.gold.line, 3), box(p.sky, 23, 23, 18, 20, 4)],
    score: told(1250, { "1 2": "0 | 150 y9 | 310 y-4 in | 420 y0 | 900 y0 | 1100", "3": "@32,24 0 | 150 y9 | 310 y-4 in h.8 | 420 h1.12 | 600 bounce", "0": "@32,60 0 | 150 h.6 | 310 h1.18 in | 420 h1 | 600", "a": "440 y22 | 720 y-6 in s1 | 740 y-10 s0", "b": "620 y22 | 900 y-6 in s1 | 920 y-10 s0" }, (p) => [behind(3, dot(32, 40, 3.6, p.gold.base)), behind(3, dot(32, 40, 3.6, p.gold.base))]),
    art: { cord: s("sapphire", 7, 11, "##/##/##/##"), plug: slab("steel", 3, 2, 10, 8), pins: d("gold", 4, 2, "4.4.4.44/4.4.4.44/4.4.4.44".replace(/44/g, "4")), clip: s("gem", 6, 6, "####/####/####/####") },
    act: { extra: { bit: d("gold", 7, 14, "66") }, fx: "hit 4 8,2 gem 5", tracks: { "plug pins clip": "0|2 y2|4 y-1|6|18", cord: "0|2 y2|4|18", bit: "7|8 y-1|10 y-3|11 s0|12 y0|14 y-3|15", pins: "0|10 !|12|14 !|16|18" } },
  },
  router: {
    label: "Router",
    draw: (p) => [tube(p.slate, "M15 40V12", 7), tube(p.slate, "M49 40V12", 7), box(p.blue, 4, 34, 56, 22, 7), dot(16, 46, 3.2, p.lime.light), dot(26, 46, 3.2, p.lime.light), line("M37 46H50", p.blue.line, 4)],
    score: told(1350, { "0": "@15,40 0 | 130 r-62 in | 280 r-62 | 460 r8 out | 660 bounce", "1": "@49,40 0 | 130 r62 in | 340 r62 | 520 r-8 out | 720 bounce", "2": "@32,56 0 | 440 | 510 h.93 | 700 bounce", "3": "@16,46 0 | 540 | 600 z1.6 | 680 z.7 | 760 z1.6 | 900", "4": "@26,46 0 | 640 | 700 z1.6 | 780 z.7 | 860 z1.6 | 1000", "a": "@32,30 540 z.3 | 700 z1 | 940 z1.35 y-3 s0", "b": "@32,30 720 z.3 | 880 z1 | 1120 z1.35 y-3 s0" }, (p) => [line("M23 21Q32 12 41 21", p.sky.base, 4.4), line("M23 21Q32 12 41 21", p.sky.base, 4.4)]),
    art: { l: pane("steel", 3, 2, 2, 7, 3), r: pane("steel", 11, 2, 2, 7, 3), body: slab("sapphire", 1, 9, 14, 5), a: pane("land", 3, 11, 1, 1, 6), b: pane("land", 5, 11, 1, 1, 6), slot: pane("coal", 9, 11, 4, 1, 1) },
    act: { extra: { w1: d("gem", 6, 5, ".44./4..4"), w2: d("gem", 5, 2, ".4444./4....4") }, tracks: { l: "@b 0|2 h.3 cut|4 h.6 cut|6 cut|18", r: "@b 0|2 h.3 cut|4 h.6 cut|6 cut|18", w1: "7|8|10|11 s0|12|14|15", w2: "9|10|12|13", a: "0|6 !|8|10 !|12|18", b: "0|8 !|10|12 !|14|18" }, fx: "" },
  },
  powerbank: {
    label: "Power bank",
    draw: (p) => [box(p.violet, 14, 4, 36, 56, 9), form(p.gold, "M34 11L22 29H30L28 42L42 23H33.5Z"), dot(22.5, 51, 2.9, p.lime.light), dot(29, 51, 2.9, p.lime.light), dot(35.5, 51, 2.9, p.lime.light), dot(42, 51, 2.9, p.lime.light)],
    score: told(1300, { "2": "@22.5,51 0 | 100 z0 | 240 z0 | 330 z1.6 out | 460 bounce", "3": "@29,51 0 | 100 z0 | 360 z0 | 450 z1.6 out | 580 bounce", "4": "@35.5,51 0 | 100 z0 | 480 z0 | 570 z1.6 out | 700 bounce", "5": "@42,51 0 | 100 z0 | 600 z0 | 690 z1.6 out | 820 bounce", "1": "@32,27 0 | 100 z.85 | 240 | 330 z1.06 | 450 z1.1 | 570 z1.14 | 700 z1.32 r-6 out | 920 bounce", "0": "@32,60 0 | 620 | 700 h.95 w1.03 | 900 bounce" }),
    art: { body: slab("amethyst", 3, 1, 10, 14), bolt: d("gold", 6, 3, "..55/.55./5555/.55./55../5..."), a: pane("land", 5, 12, 1, 1, 6), b: pane("land", 7, 12, 1, 1, 6), c: pane("land", 9, 12, 1, 1, 6), e: pane("land", 11, 12, 1, 1, 6) },
    act: { fx: "zap 10 8,1 gold 4", tracks: { a: "0|2 s0|4 !|6|18", b: "0|2 s0|6 !|8|18", c: "0|2 s0|8 !|10|18", e: "0|2 s0|10 !|12|18", bolt: "0|2 l-2|8 l-2|10 !|12 l1|14|18", body: "0|10 l1|12|18" } },
  },
  printer3d: {
    label: "3D printer",
    draw: (p) => [box(p.violet, 19, 43, 26, 7, 2.5), box(p.violet, 21.5, 36, 21, 8, 2.5), box(p.violet, 24, 29, 16, 8, 2.5), tube(p.slate, "M9 56V8H55V56", 7.5), box(p.slate, 5, 50, 54, 9, 4), group("translate(0)", box(p.gold, 25, 6, 14, 13, 3), path("M29 18.5H35L33 24H31Z", p.slate.base, p.slate.line, 2))],
    score: told(1500, { "5": "0 | 100 y17 x-8 | 380 y17 x9 | 480 y10 x8 | 720 y10 x-8 | 800 y3 x-6 | 1000 y3 x6 | 1180 y-2 out | 1340", "0": "@19,50 0 | 60 w0 s0 | 100 w0 | 380 w1", "1": "@42.5,44 0 | 60 w0 s0 | 480 w0 | 720 w1", "2": "@24,37 0 | 60 w0 s0 | 800 w0 | 1000 w1 | 1080 h1.12 | 1240 bounce" }),
    art: { frame: d("steel", 1, 1, "33333333333333/33333333333333/33..........33/33..........33/33..........33/33..........33/33..........33/33..........33/33..........33/33..........33/33..........33/33..........33"), base: slab("steel", 1, 13, 14, 2), l1: pane("amethyst", 4, 11, 8, 2, 3), l2: pane("amethyst", 5, 9, 6, 2, 4), l3: pane("amethyst", 6, 7, 4, 2, 5), head: s("gold", 6, 2, "####/.##.") },
    act: { tracks: { head: "0|2 x-2 y5|4 x2 y5|6 x2 y4|8 x-2 y4|10 x-1 y2|12 x1 y2|14 y-1|16|20", l1: "@l 0|2 s0|3 a.4 cut|4 a1 cut !|6|20", l2: "@r 0|2 s0|6 a-.4 cut|8 a1 cut !|10|20", l3: "@l 0|2 s0|10 a.5 cut|12 a1 cut !|14|20" }, fx: "twinkle 14 10,7 pink 3" },
  },
  robotarm: {
    label: "Robot arm",
    draw: (p) => [box(p.slate, 6, 48, 30, 11, 4), group("translate(0)", inTone({ tint: 0, join: true, gap: false }, tube(p.gold, "M21 48L16 22", 10)), group("translate(0)", inTone({ tint: 0, join: true, gap: false }, tube(p.gold, "M16 21L44 14", 9)), inTone({ tint: 1, join: true, gap: false }, group("translate(0)", form(p.slate, "M41 17Q36 28 42 36L45 33Q42 27 46 19Z"), form(p.slate, "M47 17Q55 27 49 36L46 33Q49 27 45 19Z"))), inTone({ tint: 1, gap: false }, pearl(45, 14, 5.6, p.red))), inTone({ tint: 1, gap: false }, pearl(16, 21, 6.6, p.red))), box(p.blue, 40, 46, 17, 13, 3.5)],
    score: told(1500, { "1": "@21,48 0 | 220 r-7 | 420 r9 | 700 r-7 | 900 r-7 | 1160 r0 | 1300", "1.1": "@16,21 0 | 220 r-10 | 420 r15 | 700 r-16 | 900 r-10 | 1160 | 1300", "1.1.1.0": "@44,16 0 | 220 r20 | 420 r16 | 500 r-6 in | 940 r-6 | 1020 r18 | 1200 bounce", "1.1.1.1": "@46,16 0 | 220 r-20 | 420 r-16 | 500 r6 in | 940 r6 | 1020 r-18 | 1200 bounce", "2": "@48,58 0 | 490 | 700 y-20 x-6 | 930 y-17 x-6 r2 | 1010 y-16 x-6 | 1130 y1 x0 in | 1180 h.86 y0 | 1340 bounce" }),
    art: { base: slab("coal", 1, 13, 7, 2), low: d("gold", 3, 6, "33../44../44../.44./.44./.44./..44"), top: d("gold", 4, 3, "......44/...44444/.44443../444....."), j: disc("ruby", 2, 4, 4), claw: s("steel", 11, 5, ".#./###/#.#"), cube: s("sapphire", 11, 12, "###/###/###") },
    act: { fx: "dust 14 12,15 5", tracks: { claw: "0|2 y1|4 y4|6 y4|8 y-1|10 y-1|12|18", top: "0|4 y1|6 y1|8|18", cube: "0|6|8 y-4|10 y-4|12 y-2|14 !|16|18", j: "0|4 l1|6|18" } },
  },
  drone: {
    label: "Drone",
    draw: (p) => [tube(p.slate, "M13 23V31H51V23", 7.6), oval(13, 21, 11.5, 3.2, p.sky.base, p.sky.line, 2.2), oval(51, 21, 11.5, 3.2, p.sky.base, p.sky.line, 2.2), box(p.slate, 19, 24, 26, 18, 8), tube(p.slate, "M20 41L14 51M44 41L50 51", 7), pearl(32, 43, 6.4, p.red)],
    score: told(1500, { "all": "@32,32 0 | 180 y3 | 420 y-7 r-5 out | 640 y-5 r6 x4 | 860 y-7 r-4 x-3 | 1060 y-2 | 1220 y1 in | 1360 bounce", "1": "@13,21 0 | 60 w.4 | 120 w1 | 180 w.3 | 240 w1 | 300 w.3 | 360 w1 | 420 w.3 | 480 w1 | 540 w.3 | 600 w1 | 660 w.3 | 720 w1 | 780 w.3 | 840 w1 | 900 w.3 | 980 w1 | 1060 w.5 | 1160", "2": "@51,21 0 | 60 w.3 | 120 w1 | 180 w.4 | 240 w1 | 300 w.4 | 360 w1 | 420 w.4 | 480 w1 | 540 w.4 | 600 w1 | 660 w.4 | 720 w1 | 780 w.4 | 840 w1 | 900 w.4 | 980 w1 | 1060 w.5 | 1160", "5": "@32,43 0 | 480 | 560 x-2 | 740 x2 | 900" }),
    art: { rl: pane("gem", 0, 3, 6, 1, 4), rr: pane("gem", 10, 3, 6, 1, 4), arms: d("steel", 2, 4, "3..........3/3..........3/333333333333"), body: slab("steel", 5, 5, 6, 5), eye: disc("ruby", 6, 8, 4), legs: d("coal", 3, 10, "..1....1../.1......1./1........1") },
    act: { fx: "dust 4 8,15 6 | dust 16 8,15 5", tracks: { all: "0|2 y1|4 y-1|6 y-3|8 y-3 x1|10 y-3 x-1|12 y-2|14|16 y1|18|20", "rl+": "@c 0|2 w.3 cut|4 cut|5 w.3 cut|6 cut|7 w.3 cut|8 cut|9 w.3 cut|10 cut|11 w.3 cut|12 cut|14 w.5 cut|16 cut|20", "rr+": "@c 0|2 w.3 cut|4 cut|5 w.3 cut|6 cut|7 w.3 cut|8 cut|9 w.3 cut|10 cut|11 w.3 cut|12 cut|14 w.5 cut|16 cut|20", eye: "0|8 !|10|20" } },
  },
  vrheadset: {
    label: "VR headset",
    draw: (p) => [tube(p.slate, "M9 26Q10 10 32 10Q54 10 55 26", 8), form(p.paper, "M5 29Q5 21 13 21H51Q59 21 59 29V41Q59 50 50 50H42Q37 50 35 45Q32 40 29 45Q27 50 22 50H14Q5 50 5 41Z"), rect(12, 27, 40, 13, 6, p.violet.line), oval(22, 33.5, 5, 3.6, p.violet.light), oval(42, 33.5, 5, 3.6, p.sky.light)],
    score: told(1400, { "all": "@32,52 0 | 200 x-5 r-6 | 460 x-5 r-6 | 680 x5 r6 | 920 x5 r6 | 1140 bounce", "3": "@22,33.5 0 | 200 x1 z.9 | 460 x9 | 680 x-2 z1.1 | 920 x9 | 1140 bounce", "4": "@42,33.5 0 | 200 x-9 z1.1 | 460 x2 | 680 x-9 z.9 | 920 x1 | 1140 bounce", "a": "@32,8 180 y4 z0 | 360 y-3 x-13 z1 out | 600 y-7 x-17 z0", "b": "@32,8 660 y4 z0 | 840 y-3 x13 z1 out | 1080 y-7 x17 z0" }, (p) => [burst(32, 12, 6, p.gold), burst(32, 12, 6, p.rose)]),
    art: { strap: d("coal", 2, 2, "...22222222.../..2........2../.2..........2."), body: s("paper", 1, 5, "##############/##############/##############/##############/##############/######..######/#####....#####"), glass: pane("amethyst", 3, 6, 10, 3, 2), a: d("gem", 4, 7, "66"), b: d("pink", 10, 7, "66") },
    act: { fx: "twinkle 6 3,3 gold 3 | twinkle 12 13,3 pink 3", tracks: { "strap body glass": "0|2 x-1|6 x-1|8 x1|12 x1|14|18", a: "0|2 x-1|4 x1|6 x2|8 x0|10 x2|12 x1|14|18", b: "0|2 x-3|4 x-2|6 x-1|8 x-1|10 x-2|14|18" } },
  },
  projector: {
    label: "Projector",
    draw: (p) => [path("M24 35L57 16V54Z", p.gold.base, p.gold.line, 2.6), box(p.slate, 4, 19, 34, 32, 7), pearl(26, 35, 8.4, p.sky), pearl(12, 27, 3, p.red), tube(p.slate, "M11 52V55M31 52V55", 7.6)],
    score: told(1250, { "0": "@26,35 0 | 90 w0 s0 | 380 w0 s0 | 430 w.2 s1 | 560 w1.06 out | 640 s.55 | 700 s1 | 770 s.7 | 840 | 1000", "3": "@12,27 0 | 90 | 170 z.65 | 280 z1.15 | 420", "2": "@26,35 0 | 330 | 440 z1.2 out | 640 bounce", "1 4": "@20,56 0 | 380 | 460 x-1.5 | 640 bounce" }),
    art: { beam: d("gold", 9, 3, "......6/....666/..66666/6666666/6666666/6666666/6666666/..66666/....666/......6"), body: slab("steel", 1, 4, 8, 8), lens: disc("gem", 6, 6, 4), key: pane("ruby", 2, 5, 2, 1, 4), feet: d("coal", 2, 13, "1....1") },
    act: { tracks: { beam: "@l 0|2 s0|8 a.4 cut|10 a1 cut|12 l-1|13|14 l-1|15|20", key: "0|4 !|6|20", lens: "0|8 !|10|20", body: "0|4 y1|5|20" } },
  },
  powersocket: {
    label: "Power socket",
    draw: (p) => [box(p.paper, 6, 6, 52, 52, 10), pearl(32, 32, 18, p.paper), dot(25, 32, 3.4, p.slate.line), dot(39, 32, 3.4, p.slate.line)],
    score: told(1400, { "a": "@32,32 60 z1.5 s0 | 180 z1.35 | 300 z.95 in | 360 z1 | 800 z1 | 900 z.96 | 1040 z1.5 s0", "0 1": "@32,32 0 | 280 | 330 z.95 | 520 bounce | 860 | 940 z1.03 | 1120", "2 3": "@32,32 0 | 280 | 330 z.95 | 520 bounce", "b": "@32,32 330 z.7 | 470 z1.1 out | 640 z1.3 s0" }, (p) => [group("translate(0)", pearl(32, 32, 15, p.slate), path("M34 22L26 33.5H31.5L30 42L38 30H33Z", p.gold.base, p.gold.line, 1.8)), behind(1, rays(p.gold, 32, 32, 21, 28, 10))]),
    art: { plate: slab("paper", 1, 1, 14, 14), cup: disc("steel", 3, 3, 10), l: pane("coal", 5, 7, 2, 2, 1), r: pane("coal", 9, 7, 2, 2, 1) },
    act: { extra: { plug: disc("coal", 4, 4, 8), bolt: d("gold", 6, 5, "..6./.66./6666/.66./.6..") }, fx: "zap 5 14,0 gold 4 | zap 9 0,12 gold 4", tracks: { plug: "2 y-2|4 !|6|12|14 y-2|15", bolt: "5|6 !|8|10 !|12|13", "plate cup l r": "0|4 y1|5|18" } },
  },
  remote: {
    label: "Remote control",
    draw: (p) => [box(p.slate, 18, 12, 28, 48, 9), pearl(32, 22, 5, p.red), pearl(32, 36, 7.4, p.paper), dot(26, 51, 2.7, p.slate.light), dot(38, 51, 2.7, p.slate.light)],
    score: told(1250, { "1": "@32,22 0 | 130 z.7 | 260 z1.15 out | 380 | 520 z.7 | 660 z1.15 out | 820", "0 2 3 4": "@32,60 0 | 130 y1.5 | 260 | 420 | 520 y1.5 | 660 | 1250", "a": "@32,12 150 z.4 | 300 z1 | 520 z1.4 y-3 s0", "b": "@32,12 540 z.4 | 690 z1 | 910 z1.4 y-3 s0" }, (p) => [line("M23 7Q32 0 41 7", p.rose.base, 4.2), line("M23 7Q32 0 41 7", p.rose.base, 4.2)]),
    art: { body: slab("coal", 4, 3, 8, 12), on: pane("ruby", 7, 5, 2, 2, 4), pad: d("paper", 6, 8, ".55./5555/.55."), keys: d("steel", 6, 12, "3..3") },
    act: { extra: { w1: d("ruby", 6, 1, ".44./4..4"), w2: d("ruby", 5, -1, ".4444./4....4") }, tracks: { on: "0|2 !|4|10 !|12|18", "body on+ pad keys": "0|2 y1|3|10 y1|11|18", w1: "3|4|6|7 s0|11|12|14|15", w2: "5|6|8|9 s0|13|14|16|17" } },
  },
};
