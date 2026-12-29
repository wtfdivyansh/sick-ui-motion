import { box, dot, form, group, heart, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { behind, rays } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

export const infraOne: FreshSet = {
  healthcheck: {
    label: "Health check",
    draw: (p) => [box(p.slate, 6, 6, 46, 19, 6), box(p.slate, 6, 28, 46, 19, 6), dot(15, 15.5, 3, p.lime.light), dot(15, 37.5, 3, p.lime.light), line("M24 15.5H42M24 37.5H32", p.slate.light, 3.6), group("translate(46 46) scale(.5) translate(-32 -34)", heart(p.red))],
    score: told(1350, { "5": "@46,48 0 | 140 z1.4 out | 260 z.92 | 380 z1.28 out | 560 z1 | 760 z1.4 out | 880 z.92 | 1000 z1.28 out | 1200", "2": "@15,15.5 0 | 140 z1.6 | 300 | 760 z1.6 | 920", "3": "@15,37.5 0 | 380 z1.6 | 540 | 1000 z1.6 | 1160", "0 1 4": "0 | 130 | 170 x-1 | 260 | 750 | 790 x-1 | 880" }),
    art: { a: slab("steel", 1, 1, 12, 5), b: slab("steel", 1, 7, 12, 5), la: pane("leaf", 3, 3, 2, 1, 5), lb: pane("leaf", 3, 9, 2, 1, 5), rows: d("coal", 7, 3, "1111/..../..../..../..../..../11.."), love: s("ruby", 7, 8, ".##.##./#######/#######/.#####./..###../...#...") },
    act: { fx: "ring 4 10,11 ruby 7 | ring 12 10,11 ruby 7", tracks: { love: "@c 0|2 w1.2 h1.2 cut !|4 cut|6 w1.1 cut|8 cut|10 w1.2 h1.2 cut !|12 cut|18", la: "0|2 !|4|10 !|12|18", lb: "0|6 !|8|14 !|16|18" } },
  },
  uptime: {
    label: "Uptime",
    draw: (p) => [box(p.slate, 4, 9, 56, 46, 8), ...[0, 1, 2, 3, 4, 5].map((i) => box(i === 3 ? p.gold : p.green, 10 + 7.8 * i, 28, 5.4, 19, 2.6)), pearl(14, 18.5, 3.6, p.green), line("M23 18.5H40", p.slate.light, 3.6)],
    score: told(1300, { ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i + 1), `@${12.7 + 7.8 * i},47 0 | ${60 + 20 * i} | ${150 + 20 * i} h.1 in | ${270 + 75 * i} h.1 | ${400 + 75 * i} h${i === 3 ? 0.6 : 1.2} out | ${i === 3 ? 700 + 75 * i : 560 + 75 * i} bounce`])), "7": "@14,18.5 0 | 780 | 880 z1.7 out | 1080 bounce" }),
    art: { card: slab("coal", 1, 2, 14, 12), ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`b${i}`, pane(i === 3 ? "gold" : "leaf", 2 + 2 * i, 7, 1, 5, 4)])), on: pane("leaf", 3, 4, 1, 1, 5), word: pane("steel", 5, 4, 5, 1, 3) },
    act: { fx: "ring 14 3,4 leaf 5", tracks: { ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`b${i}`, `@b 0|2 s0|${3 + i * 2} b-.5 cut|${5 + i * 2} b1 cut !|${7 + i * 2}|20`])), on: "0|14 !|16|20" } },
  },
  latency: {
    label: "Latency",
    draw: (p) => [box(p.blue, 4, 18, 10, 30, 5), box(p.rose, 50, 18, 10, 30, 5), line("M32 10V15M32 23V28M32 36V41M32 49V54", p.slate.base, 3.6), pearl(22, 33, 6, p.gold)],
    score: told(1300, { "3": "@22,33 0 | 90 x-1.5 | 330 x21 y-7 | 380 x21.5 y-7 w.75 h1.15 | 620 x-1 y7 | 670 x-1.5 y7 w.75 h1.15 | 900 x21 y3 | 950 x21.5 y3 w.75 h1.15 | 1180 x0 y0", "0": "@9,33 0 | 80 x2 | 250 | 520 y6 | 640 y6 x-2 | 760 y5 | 1000 | 1180", "1": "@55,33 0 | 280 y-7 | 350 y-7 x2 | 470 y-6 | 840 y3 | 920 y3 x2 | 1050 | 1180", "2": "0 | 1180" }),
    art: { a: slab("sapphire", 1, 4, 2, 7), b: slab("pink", 13, 4, 2, 7), net: d("steel", 8, 1, "2/2/./2/2/./2/2/./2/2/./2/2"), ball: disc("gold", 4, 6, 4) },
    act: { fx: "hit 6 12,6 pink 3 | hit 12 4,10 sapphire 3", tracks: { ball: "0|2 x3 y-1|4 x6 y-2|6 x5 y-2|8 x2 y0|10 x0 y2|12 x1 y1|14|18", b: "0|2 y-1|4 y-2|6 x1 y-2|8|18", a: "0|8 y1|10 y2|12 x-1 y1|14|18" } },
  },
  ratelimit: {
    label: "Rate limit",
    draw: (p) => [pearl(33, 47, 6, p.blue), pearl(49, 47, 6, p.blue), group("translate(0)", rect(10, 21, 50, 9, 3, p.paper.light, p.red.line, 2.6), line("M22 22.5L18 28.5M33 22.5L29 28.5M44 22.5L40 28.5M55 22.5L51 28.5", p.red.base, 5)), box(p.gold, 5, 14, 13, 45, 5), dot(11.5, 22, 3, p.red.base)],
    score: told(1450, { "2": "@12,26 0 | 170 r-66 out | 470 r-66 | 620 r4 in | 780 bounce", "0": "0 | 170 | 450 x-29 even | 480 x-30 s0 | 481 x30 s0 cut | 700 x30 s0 | 900 s1", "1": "0 | 560 | 700 x-18 in | 760 x-15 | 860 x-16 | 1100 x-16 | 1101 cut", "4": "@11.5,22 0 | 170 z1.5 | 470 z1.5 | 620 z.9 | 780" }),
    art: { a: disc("sapphire", 7, 10, 4), b: disc("sapphire", 12, 10, 4), bar: d("paper", 4, 6, "553355335533/553355335533"), red: d("ruby", 4, 6, "..44..44..44/..44..44..44"), post: slab("gold", 1, 3, 3, 12), lamp: pane("ruby", 2, 4, 1, 2, 4) },
    act: { fx: "hit 10 10,7 ruby 4", tracks: { "bar red": "@4,7 0|2 r-60 cut|7 r-60|8 r-30 cut|10 cut|18", lamp: "0|2 leaf|9 leaf|10 ruby !|12|18", a: "0|2|4 x-3|6 x-6|7 s0|12 x5|14 x5|16|18", b: "0|8 x-2|10 x-5|14 x-5|15 cut|18" } },
  },
  websocket: {
    label: "WebSocket",
    draw: (p) => [line("M19 24H45M19 41H45", p.slate.line, 4.6), box(p.blue, 3, 13, 17, 38, 6), box(p.green, 44, 13, 17, 38, 6), dot(26, 24, 4.6, p.gold.base), dot(38, 41, 4.6, p.rose.base)],
    score: told(1300, { "3": "0 | 220 x14 in | 230 x-12 s0 cut | 400 x-12 s0 | 401 x-12 s1 cut | 660 x14 | 670 x-12 s0 cut | 840 x-12 s0 | 841 x-12 cut | 1080", "4": "0 | 130 | 340 x-14 | 350 x12 s0 cut | 530 x12 s0 | 531 x12 cut | 790 x-14 | 800 x12 s0 cut | 950 x12 s0 | 951 x12 cut | 1180", "1": "@11.5,32 0 | 340 | 400 z.93 x-1 | 540 bounce | 790 | 850 z.93 x-1 | 1000", "2": "@52.5,32 0 | 220 | 280 z.93 x1 | 420 bounce | 660 | 720 z.93 x1 | 870" }),
    art: { a: slab("sapphire", 1, 3, 4, 10), b: slab("leaf", 11, 3, 4, 10), up: pane("steel", 6, 5, 4, 1, 3), low: pane("steel", 6, 10, 4, 1, 3), m: d("gold", 6, 4, "55/55/55"), n: d("pink", 8, 9, "44/44/44") },
    act: { tracks: { m: "0|2 x1|4 x3|5 s0|8 x-1|10 x1|12 x3|13 s0|16 x-1|18", n: "0|2 x-1|4 x-3|5 s0|8 x1|10 x-1|12 x-3|13 s0|16 x1|18", b: "0|4 !|6|12 !|14|18", a: "0|4 !|6|12 !|14|18" }, fx: "" },
  },
  dns: {
    label: "DNS",
    draw: (p) => [tube(p.slate, "M32 5V59", 8), form(p.blue, "M12 10H46Q48 10 49.4 11.6L57 19.4Q58.4 21 57 22.6L49.4 30.4Q48 32 46 32H12Q9 32 9 29V13Q9 10 12 10Z", "M14 14H42"), form(p.gold, "M52 35H22Q20 35 18.6 36.4L11.4 43.6Q10 45 11.4 46.4L18.6 53.6Q20 55 22 55H52Q55 55 55 52V38Q55 35 52 35Z", "M50 39H22"), line("M19 21H42M25 45H46", p.slate.line, 3.6)],
    score: told(1350, { "1": "@32,21 0 | 110 w.1 in | 120 w-.1 cut | 230 w-1 | 340 w-.1 | 350 w.1 cut | 460 w1.06 out | 620 bounce", "2": "@32,45 0 | 200 | 310 w.1 in | 420 w-1 | 530 w.1 | 660 w1.06 out | 820 bounce", "3": "0 | 60 s0 | 700 s0 | 860 s1", "0": "@32,59 0 | 460 | 520 r2 | 640 r-1.5 | 800" }),
    art: { post: pane("steel", 7, 0, 2, 16, 3), a: s("sapphire", 2, 2, "##########./###########/###########/##########."), al: pane("paper", 4, 3, 6, 1, 6), b: s("gold", 3, 8, ".##########/###########/###########/.##########"), bl: pane("clay", 6, 10, 6, 1, 2) },
    act: { fx: "hit 8 12,4 sapphire 4 | hit 12 4,10 gold 4", tracks: { a: "@8,4 0|2 w.4 cut|4 w.1 cut|6 w.4 cut|8 cut !|10|18", b: "@8,10 0|4 w.4 cut|6 w.1 cut|8 w.4 cut|10 cut|12 !|14|18", al: "0|2 s0|10|18", bl: "0|4 s0|14|18" } },
  },
  sslcertificate: {
    label: "SSL certificate",
    draw: (p) => [box(p.paper, 5, 7, 54, 39, 6), line("M14 18H37M14 27H30M14 36H25", p.paper.line, 3.8), form(p.red, "M39 48V60L45.5 56L52 60V48Z"), line("M39.5 34V30Q39.5 23.5 45.5 23.5Q51.5 23.5 51.5 30V34", p.gold.line, 4.4), box(p.gold, 34.5, 32, 22, 18, 5), line("M45.5 38V43", p.gold.line, 4)],
    score: told(1250, { "3 4 5": "@45.5,50 0 | 120 y-20 s0 | 240 y-22 s0 | 250 y-22 cut | 430 y1 in | 480 y1 h.8 w1.12 | 660 bounce", "2": "@45.5,48 0 | 100 h0 s0 | 520 h0 | 660 h1.2 out | 820 bounce", "0": "@32,46 0 | 430 | 490 y1.5 h.97 | 660 bounce", "1": "0 | 60 d0 cut | 120 d0 | 420 d1 | 900" }),
    art: { sheet: slab("paper", 1, 1, 14, 11), rows: d("steel", 3, 3, "22222/...../222../...../22..."), tails: d("ruby", 9, 13, "44.44/4...4"), loop: d("clay", 9, 5, ".333./3...3/3...3"), lock: slab("gold", 8, 8, 7, 5), hole: pane("coal", 11, 10, 1, 1, 1) },
    act: { fx: "hit 8 11,10 gold 5", tracks: { "loop lock hole": "0|2 s0|4 y-5|6 y-3|8 y1|10|18", lock: "0|8 !|10|18", tails: "0|2 s0|10 y-1|12|18", rows: "@l 0|2 s0|4 a.5 cut|6 a1 cut|18" } },
  },
  cdn: {
    label: "CDN",
    draw: (p) => [pearl(32, 32, 19, p.blue), line("M13.5 32H50.5M32 13.5V50.5M32 13.5Q20 32 32 50.5M32 13.5Q44 32 32 50.5", p.blue.line, 2.6), line("M32 32L11 12M32 32L54 17M32 32L46 55", p.gold.line, 3.4), pearl(10, 11, 6, p.gold), pearl(55, 16, 6, p.gold), pearl(47, 56, 6, p.gold), pearl(32, 32, 5, p.gold)],
    score: told(1250, { "6": "@32,32 0 | 90 z.6 | 230 z1.5 out | 420 bounce", "2": "@32,32 0 | 60 z0 cut | 180 z0 | 380 z1 out | 900", "3": "@10,11 0 | 60 z0 cut | 330 z0 | 450 z1.4 out | 620 bounce", "4": "@55,16 0 | 60 z0 cut | 410 z0 | 530 z1.4 out | 700 bounce", "5": "@47,56 0 | 60 z0 cut | 490 z0 | 610 z1.4 out | 780 bounce", "0 1": "@32,32 0 | 230 z.96 | 330 z1.03 | 520" }),
    art: { ball: disc("sapphire", 2, 2, 12), grid: d("coal", 3, 3, "....11..../...1..1.../..1....1../..1....1../1111111111/..1....1../..1....1../...1..1.../....11....".replace(/1/g, "2")), beam: d("gold", 2, 3, "4..........4/.4........4./..4......4../...4....4.../....4..4..../.....44...../......4...../.......4..../........4.../.........4.."), a: disc("gold", 0, 1, 4), b: disc("gold", 12, 1, 4), c: disc("gold", 11, 12, 4), core: pane("paper", 7, 7, 2, 2, 6) },
    act: { fx: "ring 4 8,8 gold 8", tracks: { core: "0|2 !|4|18", beam: "@7,8 0|2 s0|4 w.4 h.4 cut|6 cut !|8|18", a: "0|2 s0|6 !|8|18", b: "0|2 s0|8 !|10|18", c: "0|2 s0|10 !|12|18" } },
  },
  proxy: {
    label: "Proxy",
    draw: (p) => [pearl(32, 33, 25, p.gold), line("M24 47Q32 52.5 40 47", p.gold.line, 4), group("translate(0)", form(p.violet, "M4 21Q14 23 22 19Q32 14 42 19Q50 23 60 21Q61 40 47 41Q38 41 34.5 35Q32 32 29.5 35Q26 41 17 41Q3 40 4 21Z", "M10 26Q17 26 22 23"), oval(20.5, 30, 5.6, 4.2, p.violet.line), oval(43.5, 30, 5.6, 4.2, p.violet.line))],
    score: told(1500, { "2": "@32,30 0 | 170 y-22 r-8 out | 560 y-22 r6 | 760 y2 in | 940 bounce", "a": "80 s1 | 740 s1 | 790 s0", "0 1": "@32,58 0 | 170 h1.03 | 300 | 740 | 800 h.94 w1.03 | 980 bounce" }, (p) => [behind(2, group("translate(0)", dot(23, 29, 3.6, p.gold.line), dot(41, 29, 3.6, p.gold.line)))]),
    art: { face: disc("gold", 1, 1, 14), smile: d("clay", 5, 11, "2....2/.2222."), mask: s("amethyst", 0, 5, "#..####..#######/################/################/.######..######./..####....####..".replace("#..####..#######", "##....####....##")), holes: d("coal", 3, 6, "111....111/111....111") },
    act: { extra: { _eyes: d("clay", 4, 6, "22....22/22....22") }, fx: "hit 12 8,8 amethyst 6", tracks: { "mask holes": "0|2 y-2|4 y-5|10 y-5|12 y1|14|18", _eyes: "2", smile: "0|6 y-1|8|18" } },
  },
  vpn: {
    label: "VPN",
    draw: (p) => [form(p.blue, "M5 56V34Q5 7 32 7Q59 7 59 34V56Q59 58 57 58H7Q5 58 5 56Z", "M11 34Q12 14 30 12.5"), path("M16 58V35Q16 18 32 18Q48 18 48 35V58Z", p.slate.line), path("M26 34H38L45 58H19Z", p.slate.base), line("M32 37V41M32 46V51", p.slate.shine, 3), pearl(32, 48, 6.4, p.gold)],
    score: told(1400, { "4": "@32,48 0 | 130 y5 z1.15 | 420 y-13 z.15 in | 430 y-13 z0 s0 cut | 700 y-13 z0 s0 | 710 y-13 z.15 cut | 960 y3 z1.12 out | 1140 bounce", "0": "@32,58 0 | 400 | 470 z1.04 | 640 | 720 z1.03 | 900", "a": "@32,33 400 z.2 | 520 z1 out | 760 z1.25 s0" }, (p) => [rays(p.gold, 32, 33, 4, 10, 6)]),
    art: { arch: s("sapphire", 1, 1, "...########.../..##########../.############./##############/##############/##############/##############/##############/##############/##############/##############/##############/##############"), dark: d("coal", 4, 4, "..1111../.111111./11111111/11111111/11111111/11111111/11111111/11111111/11111111/11111111"), road: d("steel", 5, 8, "..22../..22../.2222./.2222./222222/222222"), bit: disc("gold", 6, 10, 4) },
    act: { extra: { eye: d("gold", 7, 7, "55/55") }, fx: "hit 8 8,8 gold 4", tracks: { bit: "0|2 y1|4 y-1|6 s0|14 y-1|16 y1|18|20", eye: "6|8 s0|12|14" , arch: "0|8 l1|10|20" } },
  },
};
