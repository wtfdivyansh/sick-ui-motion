import type { Paint } from "../illustrated/ink";
import { box, dot, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s, x } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

/** A spiky germ, centred on x and y. */
const germ = (c: Paint, x: number, y: number, r: number) => group(`translate(${x} ${y})`, line(Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `M${(Math.cos(a) * r * 0.8).toFixed(1)} ${(Math.sin(a) * r * 0.8).toFixed(1)}L${(Math.cos(a) * r * 1.42).toFixed(1)} ${(Math.sin(a) * r * 1.42).toFixed(1)}`; }).join(""), c.line, r * 0.3), ...Array.from({ length: 8 }, (_, i) => dot(Math.cos((i * Math.PI) / 4) * r * 1.44, Math.sin((i * Math.PI) / 4) * r * 1.44, r * 0.2, c.line)), pearl(0, 0, r, c));
const key = (c: Paint) => group("translate(0)", form(c, "M-3 6H3V30Q3 32 1 32H-1Q-3 32 -3 30Z"), form(c, "M2 20H9Q11 20 11 22V23Q11 25 9 25H2ZM2 27H7Q9 27 9 29V30Q9 32 7 32H2Z"), pearl(0, 1, 7.6, c), dot(0, -1.4, 2.4, c.line));

export const guardOne: FreshSet = {
  honeypot: {
    label: "Honeypot",
    draw: (p) => [form(p.gold, "M14 22H50Q59 31 57 44Q55 59 43 59H21Q9 59 7 44Q5 31 14 22Z", "M14 42Q13 34 17 29"), path("M13 15H51V24Q47 24 46.4 29Q45.6 34 42 34Q38.4 34 38 29Q37.4 25 34 25Q30.6 25 30 32Q29.4 40 25.6 40Q21.8 40 21.4 31Q21 24 13 24Z", p.sun.light, p.gold.line, 2.4), box(p.gold, 11, 9, 42, 9, 4), pearl(41, 47, 5, p.slate), line("M34 44L36.6 46M34 51L36.6 49M48 44L45.4 46M48 51L45.4 49", p.slate.line, 2.2)],
    score: told(1550, { "3 4": "@41,47 0 | 130 y-14 s0 in | 200 x14 y-44 s0 | 280 x14 y-44 s1 | 420 x3 y-40 even | 560 y0 z.9 in | 700 x-2 r-14 | 800 x2 r14 | 900 x-1.6 r-12 | 1000 x1.4 r10 | 1120", "1": "@32,15 0 | 560 | 660 h1.14 | 800 h.96 | 960 bounce", "0 2": "@32,59 0 | 560 | 620 h.95 w1.03 | 780 bounce" }),
    art: { jar: s("gold", 1, 4, ".############./##############/##############/##############/##############/##############/##############/##############/##############/.############./..##########.."), lid: slab("copper", 2, 1, 12, 3), goo: d("trim", 3, 4, "5555555555/5555.55555/.555..555./.55....55./.5........"), bug: d("coal", 9, 10, "1.1.1/.111./11111/.111./1.1.1") },
    act: { fx: "bits 8 11,11 gold 4", tracks: { bug: "0|2 s0|3 x3 y-11 s1|5 x1 y-6|7 y1|9 x-1|10 x1|11 x-1|12 x1|14|20", jar: "0|7 y1 l1|9|20", goo: "0|7 y1|9|20" } },
  },
  malware: {
    label: "Malware",
    draw: (p) => [germ(p.red, 32, 32, 18), line("M22 25L29 29M42 25L35 29", p.red.line, 3.6), dot(26, 32, 3, p.red.line), dot(38, 32, 3, p.red.line), line("M24 41L28 38L32 41L36 38L40 41", p.red.line, 3.2)],
    score: told(1400, { "0": "@32,32 0 | 140 z.86 r-10 | 300 z1.08 r16 out | 440 z.94 r4 | 580 z1.07 r26 out | 720 z.96 r36 | 900 r45", "1": "@32,28 0 | 140 y2 | 300 y-3 out | 440 y1 | 580 y-3 out | 740 | 900", "2 3": "@32,32 0 | 140 h.4 | 300 h1.2 | 900 | 1050 x3 | 1180 x-3 | 1300", "4": "@32,40 0 | 140 h.5 | 300 h1.4 out | 440 h.8 | 580 h1.4 out | 760 bounce" }),
    art: { pins: d("ruby", 0, 0, ".......22......./.......22......./..2..........2./.2............2./................/................/................/22............22/22............22/................/................/................/.2............2./..2..........2../.......22......./.......22......."), body: disc("ruby", 2, 2, 12), eyes: d("coal", 4, 5, "1......1/.11..11./.11..11."), mouth: d("coal", 5, 10, "1.1.1./.1.1.1") },
    act: { fx: "", tracks: { pins: "@8,8 0|2 w.8 h.8 cut|4 cut|6 w.8 h.8 cut|8 cut|10 w.8 h.8 cut|12 cut|18", body: "0|4 !|6|8 l-1|10|18", eyes: "0|4 gold|6 gold|10|12 x1|14 x-1|16|18", mouth: "0|4 y1|6|8 y1|10|18" } },
  },
  antivirus: {
    label: "Antivirus",
    draw: (p) => [form(p.green, "M32 5Q44 12 57 13V32Q57 50 32 60Q7 50 7 32V13Q20 12 32 5Z", "M12 18Q23 17 32 11"), germ(p.red, 32, 31, 8.6), line("M18 17L46 45", p.paper.shine, 5)],
    score: told(1450, { "1": "@32,31 0 | 130 z.6 s0 in | 240 z.4 s0 | 380 z1.2 s1 r20 out | 480 x-3 | 540 x3 | 600 x-3 | 660 x3 | 780 z.82 | 900 bounce", "2": "0 | 60 d0 cut | 700 d0 | 800 d1 in | 1400", "0": "@32,60 0 | 780 | 840 h.93 w1.04 | 1000 bounce" }),
    art: { shield: s("leaf", 1, 0, "######..######/##############/##############/##############/##############/##############/##############/##############/##############/.############./.############./..##########../...########.../....######..../.....####...../......##......"), pins: d("coal", 4, 3, "1...1..1/.1....1./......../1......1/1......1/......../.1....1./1..11..1"), bug: disc("ruby", 5, 4, 6), cut: d("paper", 3, 2, "55......../.55......./..55....../...55...../....55..../.....55.../......55../.......55./........55/.........5") },
    act: { fx: "zap 10 8,7 paper 7", tracks: { "bug pins": "0|2 s0|3 s1 !|5 x-1|6 x1|7 x-1|8 x1|9|20", cut: "@tl 0|2 s0|10 a.5 b.5 cut|11 a1 b1 cut|20".replace("@tl", "@t"), shield: "0|11 y1 l1|13|20" } },
  },
  phishing: {
    label: "Phishing",
    draw: (p) => [box(p.paper, 5, 33, 40, 26, 5), line("M6 36L25 49L44 36", p.slate.line, 3.4), tube(p.slate, "M47 5V34Q47 45 37.6 45Q29 45 29 37", 7), form(p.slate, "M29 30L35 38.4H26Q24.6 38.4 25.2 37Z"), pearl(47, 7, 4.4, p.red)],
    score: told(1550, { "2 3 4": "0 | 130 y-26 in | 260 y-28 s0 | 340 y-28 s0 | 360 y-28 s1 | 620 y2 out | 760 y0 | 860 y-10 out | 980 y-7 | 1080 y-9 | 1300 bounce", "0 1": "@36,40 0 | 640 | 760 y1 r2 | 860 y-10 r-9 out | 980 y-7 r6 | 1080 y-9 r-4 | 1300 bounce" }),
    art: { mail: slab("paper", 0, 8, 11, 8), fold: d("steel", 1, 9, "3.......3/.3.....3./..3...3../...333..."), hook: d("steel", 7, 0, "....4/....4/....4/....4/....4/....4/....4/4...4/44..4/4...4/.444."), float: pane("ruby", 10, 1, 3, 2, 4) },
    act: { fx: "", tracks: { "hook float": "0|2 y-4|4 y-8|6 y-8|8 y-4|10 y1|12 y-2|14 y-3|16 y-2|18|22", "mail fold": "0|10 y1|12 y-2|14 y-3|16 y-2|18|22", mail: "0|10 !|12|22" } },
  },
  encrypt: {
    label: "Encrypt",
    draw: (p) => [box(p.blue, 4, 9, 56, 17, 6), ...[0, 1, 2, 3, 4].map((i) => dot(13 + 9.5 * i, 17.5, 3.2, p.blue.shine)), tube(p.slate, "M23.5 42V38Q23.5 30 32 30Q40.5 30 40.5 38V42", 7.4), box(p.gold, 17, 39, 30, 21, 6), line("M32 47V52", p.gold.line, 4.4)],
    score: told(1450, { ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i + 1), `@${13 + 9.5 * i},17.5 0 | 90 w2.4 h.5 | ${260 + 90 * i} w2.4 h.5 | ${340 + 90 * i} z.3 in | ${440 + 90 * i} z1.4 out | ${600 + 90 * i} bounce`])), "6": "@40.5,42 0 | 90 y-6 r12 | 780 y-6 r12 | 880 y2 in | 1040 bounce", "7 8": "@32,60 0 | 870 | 930 h.9 w1.05 | 1100 bounce" }),
    art: { field: slab("sapphire", 0, 1, 16, 5), dots: d("paper", 2, 3, "5.5.5.5.5.5"), loop: d("steel", 5, 6, ".4444./4....4/4....4/4....4"), lock: slab("gold", 4, 9, 8, 7), hole: pane("coal", 7, 11, 2, 2, 1) },
    act: { extra: { words: d("paper", 2, 3, "5555.555555") }, fx: "hit 14 8,12 gold 6", tracks: { words: "1|2|4 a.8|6 s0", dots: "0|1 s0|6 !|8|20", loop: "0|2 y-2|12 y-2|14 y1|16|20", lock: "0|14 !|16|20" } },
  },
  decrypt: {
    label: "Decrypt",
    draw: (p) => [box(p.green, 4, 9, 56, 17, 6), line("M12 17.5H26M33 17.5H52", p.green.shine, 5), tube(p.slate, "M37 42V36Q37 29.5 45 29.5Q53 29.5 53 36V38.5", 7.4), box(p.gold, 13, 39, 30, 21, 6), line("M28 47V52", p.gold.line, 4.4)],
    score: told(1450, { "2": "@37,42 0 | 90 x-1 y4 w-1 | 320 x-1 y5 w-1 | 460 x-1 y-4 w-1 out | 620 w1.05 | 780 bounce", "3 4": "@28,60 0 | 220 x-1 | 270 x1 | 320 x-1 | 380 | 460 h1.06 | 640 bounce", "1": "@12,17.5 0 | 60 d0 s0 cut | 760 d0 s0 | 761 d0 s1 cut | 1040 d1 | 1400", ...Object.fromEntries(["a", "b", "c", "d", "e"].map((k, i) => [k, `@${13 + 9.5 * i},17.5 60 z1 | ${640 + 70 * i} z1 | ${740 + 70 * i} z0`])) }, (p) => [0, 1, 2, 3, 4].map((i) => dot(13 + 9.5 * i, 17.5, 3.2, p.green.shine))),
    art: { field: slab("leaf", 0, 1, 16, 5), words: d("paper", 2, 3, "5555.555555"), loop: d("steel", 8, 6, ".4444./4....4/4....4/4....."), lock: slab("gold", 2, 9, 8, 7), hole: pane("coal", 5, 11, 2, 2, 1) },
    act: { extra: { dots: d("paper", 2, 3, "5.5.5.5.5.5") }, fx: "twinkle 14 13,3 paper 4", tracks: { dots: "1|2|9 !|10 s0", words: "0|1 s0|10 a.4 s1 cut !|12 a1 cut|20", loop: "0|2 x-5 y1|6 x-5 y1|8 x-5 y-1|10 x-2 y-1|12|20", "lock hole": "0|3 x-1|4 x1|5 x-1|6|20" } },
  },
  bugbounty: {
    label: "Bug bounty",
    draw: (p) => [box(p.gold, 5, 25, 38, 34, 6), pearl(24, 44, 9, p.red), line("M24 36V52M14 40L17 42M14 49L17 47M34 40L31 42M34 49L31 47M20 35L18 32M28 35L30 32", p.red.line, 2.8), pearl(47, 13, 8.6, p.sun), line("M47 9V17", p.gold.line, 3.4), pearl(53, 32, 7.4, p.sun), line("M53 28.6V35.4", p.gold.line, 3)],
    score: told(1500, { "1 2": "@24,44 0 | 130 r-14 | 220 r14 | 310 r-14 | 400 r14 | 520 h.7 w1.12 | 700 bounce", "0": "@24,59 0 | 460 | 520 h.94 | 680 bounce", "3 4": "@47,13 0 | 120 y-6 s0 in | 520 y-10 s0 | 560 y-8 s1 | 640 w.15 y-4 | 720 w-1 y-1 | 800 w.15 | 880 w1 y1 | 1040 bounce", "5 6": "@53,32 0 | 120 y-6 s0 in | 680 y-10 s0 | 720 y-8 s1 | 800 w.15 y-4 | 880 w-1 y-1 | 960 w.15 | 1040 w1 y1 | 1200 bounce" }),
    art: { sheet: slab("copper", 0, 5, 11, 11), legs: d("coal", 2, 7, "1..1..1/.1...1./......./1.....1/......./1.....1/......."), bug: s("ruby", 3, 8, ".###./#####/#####/#####/.###."), coin: disc("gold", 9, 0, 6), two: disc("gold", 11, 7, 5) },
    act: { fx: "hit 8 5,10 ruby 5 | twinkle 14 12,2 gold 4", tracks: { "bug legs": "0|2 x-1|3 x1|4 x-1|5 x1|6|20", bug: "0|8 !|10|20", coin: "0|2 s0|9 y-2 s1|11 w.3 cut|12 w1 cut !|14|20", two: "0|2 s0|12 y-2 s1|14 w.3 cut|15 w1 cut !|17|20" } },
  },
  backdoor: {
    label: "Backdoor",
    draw: (p) => [box(p.red, 4, 7, 56, 52, 5), line("M5 20H59M5 33H59M5 46H59M22 8V20M44 8V20M12 20V33M53 20V33M12 46V58", p.red.line, 2.6), rect(25, 26, 24, 33, 3, p.slate.line), dot(33, 38, 2.6, p.gold.light), dot(41, 38, 2.6, p.gold.light), form(p.violet, "M27 27H47Q48 27 48 28V58H26V28Q26 27 27 27Z"), dot(42.6, 43, 2.3, p.gold.light)],
    score: told(1650, { "5 6": "@26,43 0 | 130 w.96 | 380 w.22 out | 1050 w.22 | 1180 w1.03 in | 1300 bounce", "3 4": "@37,38 0 | 380 s0 | 480 s0 | 500 s1 | 640 x-3 | 780 x-3 h.1 | 850 x-3 h1 | 960 x3 | 1050 x3 h.1 | 1300 x0 h1" }),
    art: { wall: slab("ruby", 0, 1, 16, 15), joints: d("coal", 1, 3, "....1.....1.../11111111111111/.1......1...../.1......1...../11111111111111/....1.....1.../....1.....1.../11111111111111/.1......1...../.1......1...../11111111111111/....1.....1...".replace(/1/g, "2")), dark: pane("coal", 6, 6, 7, 10, 1), eyes: pane("gold", 9, 10, 1, 1, 5), eye: pane("gold", 11, 10, 1, 1, 5), door: slab("amethyst", 6, 6, 7, 10), knob: pane("gold", 11, 11, 1, 1, 5) },
    act: { fx: "dust 18 9,15 5", tracks: { door: "@l 0|2 w.7 cut|4 w.3 cut|14 w.6 cut|16 cut !|18|22", knob: "0|2 s0|16|22", "eyes eye": "0|2 s0|6 s1|8 x-1|10 x-1|11 x1|14 s0|22" } },
  },
  securityscan: {
    label: "Security scan",
    draw: (p) => [form(p.blue, "M32 5Q44 12 57 13V32Q57 50 32 60Q7 50 7 32V13Q20 12 32 5Z", "M12 18Q23 17 32 11"), line("M20 24H44M23 33H41M27 42H37", p.blue.line, 4.4), line("M4 33H60", p.lime.base, 4.6)],
    score: told(1500, { "2": "0 | 200 y-22 | 640 y17 even | 1060 y-22 even | 1300 y2 out | 1420", "1": "0 | 60 d0 cut | 260 d0 | 640 d1 even | 1450", "0": "@32,32 0 | 1040 | 1120 z1.04 | 1280" }),
    art: { shield: s("sapphire", 1, 0, "######..######/##############/##############/##############/##############/##############/##############/##############/##############/.############./.############./..##########../...########.../....######..../.....####...../......##......"), t: d("coal", 4, 5, "11111111/......../.111111./......../..1111.."), beam: pane("leaf", 0, 8, 16, 1, 5) },
    act: { fx: "twinkle 18 12,3 leaf 4", tracks: { beam: "0|2 y-6|4 y-3|6|8 y3|10 y6|12 y3|14|16 y-4|18|22", t: "@t 0|2 s0|4 b.2 cut|6 b.6 cut|8 b1 cut|22", shield: "0|18 !|20|22" } },
  },
  keychain: {
    label: "Keychain",
    draw: (p) => [oval(32, 15, 10.6, 10.6, "none", p.slate.base, 5), group("translate(24 26) rotate(16)", key(p.gold)), group("translate(40 26) rotate(-16)", key(p.sky))],
    score: told(1500, { "0": "@32,4 0 | 140 r-8 | 300 r9 | 460 r-6 | 620 r4 | 780", "1": "@28,16 0 | 140 r14 | 300 r-20 out | 470 r12 | 640 r-8 | 800 r4 | 960", "2": "@36,16 0 | 160 r16 | 330 r-15 out | 500 r14 | 670 r-7 | 840 r4 | 1000" }),
    art: { hoop: d("steel", 5, 0, ".4444./4....4/4....4/4....4/.4444."), ab: disc("gold", 2, 4, 5), as: s("gold", 3, 9, "##/##/##/###/##/###"), bb: disc("gem", 9, 4, 5), bs: s("gem", 11, 9, ".##/.##/.##/###/.##/###".replace(/\.##/g, "##.").replace(/###/g, "###")) },
    act: { fx: "bits 4 8,8 gold 3 | bits 10 8,8 gold 3", tracks: { "ab as": "0|2 x-1|4 x1|6 x-1|10 x1|12|18", "bb bs": "0|2 x1|4 x-1|6 x1|10 x-1|12|18", hoop: "0|2 x-1|4 x1|6|18", "ab bb": "0|2 l0|4 !|6 l0|10 !|12|18" } },
  },
};
