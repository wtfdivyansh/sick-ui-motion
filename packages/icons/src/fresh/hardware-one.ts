import { inTone } from "../illustrated/drawing";
import { box, burst, dot, form, group, line, path, pearl, rect, tube } from "../illustrated/parts";
import { rays } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, geo, geoPart, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const hardwareOne: FreshSet = {
  solderingiron: {
    label: "Soldering iron",
    draw: (p) => [box(p.green, 5, 50, 54, 10, 4), form(p.paper, "M24 50Q24 42 32 42Q40 42 40 50Z"), group("translate(0)", path("M29 26H35V36L32 44L29 36Z", p.slate.base, p.slate.line, 2.4), box(p.blue, 24, 4, 16, 20, 5), box(p.slate, 26, 22, 12, 6, 2))],
    score: told(1350, { "2": "@32,44 0 | 150 y-8 | 330 y1 in | 760 y1.5 | 900 y-8 out | 1080 bounce", "1": "@32,50 0 | 100 z.2 | 330 z.2 | 640 z1.25 out | 860 z.95 | 1000", "a": "@22,38 380 z.3 | 620 z1 y-8 out | 860 z1.3 y-20 x-4 s0", "b": "@42,38 520 z.3 | 760 z1 y-9 out | 1000 z1.3 y-22 x4 s0" }, (p) => [pearl(21, 38, 3.4, p.paper), pearl(43, 38, 3.8, p.paper)]),
    art: { board: slab("leaf", 1, 13, 14, 2), joint: s("steel", 6, 11, ".##./####"), tip: d("steel", 7, 7, "44/44/33/33"), grip: slab("sapphire", 6, 1, 4, 5), neck: pane("coal", 6, 6, 4, 1, 1) },
    act: { fx: "hit 6 8,11 gold 4 | rise 8 6,9 steel 3 | rise 10 11,9 steel 3", tracks: { "tip grip neck": "0|2 y-2|4 y-2|6|12 y-1|14|18", tip: "0|6 gold|12 gold !|14 steel|18", joint: "0|2 s0|6 !|8 gold|12 gold|14 steel|18" } },
  },
  multimeter: {
    label: "Multimeter",
    draw: (p) => [box(p.gold, 13, 4, 38, 56, 8), rect(19, 10, 26, 15, 3, p.lime.light, p.gold.line, 2.6), line("M24 21V15M31 21V13M38 21V17", p.lime.line, 3.6), pearl(32, 42, 10.5, p.slate), line("M32 42V34.5", p.paper.shine, 3.6)],
    score: told(1300, { "4": "@32,42 0 | 90 r-15 | 260 r60 out | 420 r60 | 580 r130 out | 760 r130 | 1000 r-8 | 1160", "2": "@31,21 0 | 200 h.4 | 300 h1.3 | 420 h.7 | 560 h.5 | 660 h1.45 | 780 h1.2 | 960 h.7 | 1140 bounce", "3": "@32,42 0 | 230 | 290 z.93 | 400 | 550 | 610 z.93 | 740" }),
    art: { body: slab("gold", 3, 1, 10, 14), lcd: pane("coal", 4, 2, 8, 5, 1), bars: d("land", 5, 3, ".6..../.6.6../.6.6.6/.6.6.6"), dial: disc("coal", 5, 8, 6), mark: d("paper", 7, 8, "55/55/..") },
    act: { fx: "twinkle 12 10,4 leaf 2", tracks: { mark: "@8,11 0|2 r45 cut|4 r90 cut|8 r135 cut|10 r45 cut|12 cut|18", bars: "@b 0|2 h.5 cut|4 h1 cut|6 b-.5 cut|8 b-.75 cut|10 b-.25 cut|12 cut !|14|18", body: "0|2 y1|3|8 y1|9|18" } },
  },
  oscilloscope: {
    label: "Oscilloscope",
    draw: (p) => [box(p.blue, 4, 8, 56, 44, 7), rect(9, 13, 34, 34, 4, p.slate.line), line("M12 30H16Q20 14 24 30T32 30T40 30", p.lime.base, 3.4), pearl(51.5, 21, 4.6, p.gold), pearl(51.5, 37, 4.6, p.paper), tube(p.slate, "M14 53V56M50 53V56", 7.6)],
    score: told(1300, { "2": "@26,30 0 | 40 d0 cut | 460 d1 even | 560 h1.5 | 680 h.5 | 820 h1.25 | 980 bounce", "3": "@51.5,21 0 | 460 | 560 z.8 | 700 z1.15 | 880", "4": "@51.5,37 0 | 640 | 720 z.8 | 840 z1.15 | 1000" }),
    art: { body: slab("sapphire", 1, 2, 14, 11), glass: pane("coal", 2, 3, 9, 9, 0), wave: d("land", 2, 5, "..5....../.5.5...5./.5.5..5.5/5...5.5../.....5...".replace("......", "......")), k1: pane("gold", 12, 4, 2, 2, 4), k2: pane("paper", 12, 8, 2, 2, 5), feet: d("coal", 3, 14, "11......11") },
    act: { tracks: { wave: "@c 0|2 a.2 cut|4 a.45 cut|6 a.7 cut|8 a1 cut !|10 h1.6 cut|12 h.5 cut|14 cut|18", k1: "0|9 !|10|18", k2: "0|11 !|12|18" }, fx: "twinkle 8 11,7 leaf 2" },
  },
  breadboard: {
    label: "Breadboard",
    draw: (p) => [box(p.paper, 4, 32, 56, 27, 5), ...[41, 50].map((y) => line(`M13 ${y}h.1M22.5 ${y}h.1M32 ${y}h.1M41.5 ${y}h.1M51 ${y}h.1`, p.paper.line, 4.4)), line("M22.5 41V26M32 41V26", p.slate.line, 2.8), form(p.red, "M18 27V16Q18 6 27.2 6Q36.5 6 36.5 16V27Q36.5 28.5 35 28.5H19.5Q18 28.5 18 27Z", "M22.5 17Q22.5 11 27 10.5"), line("M41.5 50Q41.5 16 51 18V41", p.blue.line, 4)],
    score: told(1300, { "5": "@51,41 0 | 140 y-12 r12 | 340 y-12 r12 | 460 y1 in | 620 bounce", "4": "@27,28 0 | 140 s.55 | 460 s.55 | 480 s1 cut z1.08 | 640 z1 | 700 s.7 cut | 740 s1 cut | 1300", "a": "@27,16 470 z.6 | 600 z1.05 out | 800 z1 | 940 z1.2 s0" }, (p) => [rays(p.gold, 27, 15, 14, 21, 7, 180)]),
    art: { board: slab("paper", 1, 8, 14, 7), holes: d("steel", 3, 10, "2.2.2.2.2.2/.........../2.2.2.2.2.2"), legs: d("coal", 5, 6, "1.1/1.1/1.1/1.1"), lamp: s("ruby", 4, 1, ".###./#####/#####/#####/#####"), wire: d("sapphire", 9, 5, ".33./3..3/3..3/3..3/3..3/3...") },
    act: { fx: "ring 8 6,4 ruby 7", tracks: { wire: "0|2 y-3|6 y-3|8 !|10|18", lamp: "0|2 l-2|6 l-2|8 !|10 l1|12 l-1|13 l1|14|18" } },
  },
  resistor: {
    label: "Resistor",
    draw: (p) => [tube(p.slate, "M3 32H61", 6), form(p.gold, "M14 25Q14 19 20 19Q24 19 26 22H38Q40 19 44 19Q50 19 50 25V39Q50 45 44 45Q40 45 38 42H26Q24 45 20 45Q14 45 14 39Z", "M19 24V29"), line("M20.5 20V44", p.red.base, 4.6), line("M29 23V41", p.violet.base, 4.6), line("M36 23V41", p.green.base, 4.6), line("M44 20V44", p.red.base, 4.6)],
    score: told(1300, { "a": "@5,32 40 z.6 x-2 | 160 z1.1 x4 | 220 x7 z1.1 s0", "2": "@20.5,32 0 | 210 | 280 h1.3 out | 440 bounce", "3": "@29,32 0 | 330 | 400 h1.3 out | 560 bounce", "4": "@36,32 0 | 450 | 520 h1.3 out | 680 bounce", "5": "@44,32 0 | 570 | 640 h1.3 out | 800 bounce", "b": "@57,32 640 z.5 x-5 s0 | 700 z.8 x-3 | 860 z.7 x4 s0", "1": "@32,32 0 | 230 | 420 w1.03 h1.06 | 700 | 900" }, (p) => [burst(6, 32, 7, p.gold), burst(56, 32, 6, p.gold)]),
    art: { lead: pane("steel", 0, 7, 16, 2, 3), body: s("bone", 3, 4, "###....###/##########/##########/##########/##########/##########/##########/###....###"), r1: pane("ruby", 4, 4, 1, 8, 3), r2: pane("amethyst", 6, 5, 1, 6, 3), r3: pane("leaf", 9, 5, 1, 6, 3), r4: pane("gold", 11, 4, 1, 8, 3) },
    act: { extra: { q: d("gold", 0, 6, "66/66/66/66") }, tracks: { q: "2 x-1|4 x1|5", r1: "0|4 !|6|18", r2: "0|6 !|8|18", r3: "0|8 !|10|18", r4: "0|10 !|12|18" }, fx: "hit 12 14,8 gold 4" },
  },
  cpu: {
    label: "Processor",
    draw: (p) => [tube(p.gold, "M20 6V58M32 6V58M44 6V58M6 20H58M6 32H58M6 44H58", 7), box(p.slate, 11, 11, 42, 42, 7), box(p.blue, 21, 21, 22, 22, 5)],
    score: told(1200, { "2": "@32,32 0 | 130 z.8 | 320 z1.2 out | 420 z.95 | 540 z1.12 | 800 bounce", "0": "@32,32 0 | 240 | 340 z1.09 out | 460 z.98 | 560 z1.06 | 800 bounce", "1": "@32,32 0 | 130 z.97 | 330 z1.03 | 800 bounce" }),
    art: { pins: d("gold", 1, 1, "...4..44..4.../...4..44..4.../............../4............4/............../............../4............4/4............4/............../............../4............4/............../...3..33..3.../...3..33..3..."), body: slab("coal", 3, 3, 10, 10), core: slab("sapphire", 6, 6, 4, 4) },
    act: { fx: "zap 6 13,1 gold 3 | zap 10 2,13 gold 3", tracks: { core: "0|2 !|4|6 !|8 l1|10 !|12|18", pins: "0|4 !|6|8 !|10|18", body: "0|4 l1|6|18" } },
  },
  motherboard: {
    label: "Motherboard",
    draw: (p) => [box(p.green, 4, 4, 56, 56, 6), line("M27 21H36M20 29V39H13M42 38V50", p.green.line, 2.8), box(p.slate, 11, 12, 18, 18, 4), box(p.gold, 38, 10, 6, 28, 2.5), box(p.gold, 48, 10, 6, 28, 2.5), box(p.violet, 11, 46, 28, 8, 3), pearl(49, 49, 5, p.paper)],
    score: told(1350, { "2": "@20,21 0 | 120 y-7 s0 | 200 y-9 z1.2 s0 | 340 y1 in | 400 z.9 | 560 bounce", "3": "@41,38 0 | 120 y-7 s0 | 320 y-9 s0 | 460 y1.5 in | 620 bounce", "4": "@51,38 0 | 120 y-7 s0 | 430 y-9 s0 | 570 y1.5 in | 730 bounce", "5": "@25,50 0 | 120 x-7 s0 | 540 x-9 s0 | 680 x1.5 in | 840 bounce", "6": "@49,49 0 | 120 z0 | 680 z0 | 820 z1.3 out | 1000 bounce", "1": "0 | 120 d0 in | 700 d0 | 960 d1 | 1100" }),
    art: { board: slab("leaf", 1, 1, 14, 14), wires: d("land", 3, 6, "......22/......../2......./22....../......../......22"), chip: slab("coal", 3, 3, 4, 4), m1: pane("gold", 9, 3, 1, 7, 4), m2: pane("gold", 11, 3, 1, 7, 4), slot: pane("amethyst", 3, 11, 7, 2, 4), cell: pane("paper", 12, 11, 2, 2, 5) },
    act: { fx: "hit 6 5,5 gem 4 | twinkle 14 13,12 3", tracks: { chip: "0|2 s0|4 y-2|6 !|8|18", m1: "0|2 s0|6 y-2|8 !|10|18", m2: "0|2 s0|8 y-2|10 !|12|18", slot: "@l 0|2 s0|10 a.5|12 !|14|18", cell: "0|2 s0|14 !|16|18", wires: "0|2 s0|12 !|14|18" } },
  },
  coolingfan: {
    label: "Cooling fan",
    draw: (p) => [inTone({ tint: 0 }, box(p.slate, 5, 5, 54, 54, 9)), inTone({ tint: 1 }, dot(32, 32, 22, p.slate.line)), group("translate(0)", ...[0, 90, 180, 270].map((a) => group(`rotate(${a} 32 32)`, inTone({ tint: 0, join: true, gap: false }, path("M31 29Q22 24 25 14Q35 10 40 17Q39 25 34 29Z", p.sky.base, p.sky.line, 2.2))))), inTone({ tint: 1, gap: false }, pearl(32, 32, 6, p.paper))],
    score: told(1500, { "2": "@32,32 0 | 260 r-20 | 1000 r740 both | 1260 r720", "0 1": "@32,32 0 | 420 | 480 x.7 | 540 x-.7 | 600 x.7 | 660 x-.7 | 720 x.5 | 780 | 900", "3": "@32,32 0 | 240 z.9 | 600 z1.05 | 1000" }),
    art: { frame: slab("steel", 1, 1, 14, 14), hole: { ...disc("coal", 2, 2, 12), bare: true, g: disc("coal", 2, 2, 12).g.map((r) => r.replace(/[1-6]/g, "1")) }, fan: { ...geoPart("gem", geo(0, (u, v) => { const r = Math.hypot(u, v), a = ((Math.atan2(v, u) * 180) / Math.PI + 360 + r * 9) % 90; return r < 5.3 && a < 48 ? 4 : false; })), bare: true }, hub: pane("paper", 7, 7, 2, 2, 5) },
    act: { fx: "windup 6 8,0 gem", tracks: { fan: "@8,8 0|2 r15 cut|4 r40 cut|6 r75 cut|8 r30 cut|10 r75 cut|12 r30 cut|14 r60 cut|16 r80 cut|18 cut|20", frame: "0|7 x1|8|9 x-1|10|20" } },
  },
  usbstick: {
    label: "USB stick",
    draw: (p) => [rect(21, 4, 22, 20, 2.5, p.paper.base, p.paper.line, 2.6), line("M28 11V15M36 11V15", p.paper.line, 4), box(p.blue, 15, 21, 34, 38, 8), pearl(32, 48, 4, p.green), line("M25 31H39", p.blue.line, 3.4)],
    score: told(1300, { "a": "@32,2 60 y-6 s0 | 180 y0 | 860 y0 | 980 y-7 s0", "0 1 2 4": "@32,40 0 | 150 y12 | 330 y-3 in | 380 y-3 | 460 y0 | 860 y-1 | 960 y4 out | 1140 bounce", "3": "@32,48 0 | 150 y12 | 330 y-3 in | 460 y0 | 500 z1.4 | 560 z.7 | 620 z1.4 | 680 z.7 | 740 z1.4 | 860 y-1 | 960 y4 out | 1140 bounce" }, (p) => [box(p.slate, 14, -3, 36, 13, 4)]),
    art: { plug: s("steel", 5, 1, "######/#.##.#/######/######"), body: slab("sapphire", 3, 5, 10, 10), light: pane("leaf", 7, 12, 2, 2, 4), seam: pane("coal", 6, 8, 4, 1, 1) },
    act: { extra: { port: slab("coal", 3, -1, 10, 3) }, tracks: { port: "1|14 y-1|15", "plug body light seam": "0|2 y3|4 y1|6|14 y1|16|18", light: "0|6 !|7|8 !|9|10 !|11|18" }, fx: "hit 6 8,3 gem 4" },
  },
  memorycard: {
    label: "Memory card",
    draw: (p) => [form(p.violet, "M12 11Q12 5 18 5H38Q40 5 41.5 6.5L50.5 15.5Q52 17 52 19V53Q52 59 46 59H18Q12 59 12 53Z", "M17 13Q17 10 20 10H36"), line("M21 13V21M28 13V21M35 13V21", p.gold.base, 4.4), box(p.paper, 19, 32, 26, 20, 4), line("M25 39H39M25 45H34", p.paper.line, 3)],
    score: told(1250, { "all": "@32,59 0 | 150 y5 | 320 y-11 in | 370 y-9 | 620 y-9 | 700 y-13 | 840 y4 out | 1040 bounce", "1": "0 | 320 | 390 y1 | 460 | 520 y1 | 600" }),
    art: { card: s("amethyst", 3, 1, "#######.../########../#########./##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/##########"), pins: d("gold", 5, 2, "4.4.4/4.4.4/4.4.4"), label: pane("paper", 5, 8, 6, 5, 5), rows: d("steel", 6, 9, "2222/..../222.") },
    act: { fx: "bits 6 8,1 gold 4", tracks: { all: "0|2 y1|4 y-2|6 y-3|10 y-3|12 y1|14|18", pins: "0|6 !|8|10 !|12|18" } },
  },
};
