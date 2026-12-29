import type { Inks, Paint } from "../illustrated/ink";
import { box, burst, dot, form, group, line, oval, path, pearl, rect, tube } from "../illustrated/parts";
import { ring } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { box as slab, d, disc, geo, geoPart, pane, s, x } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

/** A small agent's head, about 24 wide, centred on x and y. */
const bot = (p: Inks, c: Paint, x: number, y: number, scale = 1) => group(`translate(${x} ${y}) scale(${scale})`, line("M0 -11V-17", c.line, 3), dot(0, -18, 2.8, c.line), box(c, -13, -11, 26, 22, 7), dot(-5, -1, 2.6, c.line), dot(5, -1, 2.6, c.line));
/** One of a flock: a dart pointing up. */
const dart = (c: Paint, x: number, y: number) => group("translate(0)", form(c, `M${x - 1.4} ${y - 7.4}Q${x} ${y - 9.6} ${x + 1.4} ${y - 7.4}L${x + 6.4} ${y + 5}Q${x + 7} ${y + 7.4} ${x + 4.6} ${y + 6.4}L${x} ${y + 4}L${x - 4.6} ${y + 6.4}Q${x - 7} ${y + 7.4} ${x - 6.4} ${y + 5}Z`));

export const aiFive: FreshSet = {
  swarm: {
    label: "Agent swarm",
    draw: (p) => [dart(p.gold, 32, 13), dart(p.blue, 20, 27), dart(p.blue, 44, 27), dart(p.violet, 9, 42), dart(p.violet, 32, 38), dart(p.violet, 55, 42), dart(p.sky, 21, 53), dart(p.sky, 43, 53)],
    score: told(1500, { "0": "@32,13 0 | 160 y3 | 420 x9 y6 r60 | 640 x-6 y4 r-50 | 860 y-3 r0 | 1060 bounce", "1 2": "@32,27 0 | 200 y2 | 460 x7 y8 r48 | 690 x-8 y2 r-46 | 920 y-3 | 1110 bounce", "3 4 5": "@32,42 0 | 240 y2 | 500 x5 y-6 r34 | 740 x-6 y-5 r-36 | 970 y-3 | 1160 bounce", "6 7": "@32,53 0 | 280 y2 | 540 x5 y-9 r30 | 790 x-5 y-8 r-34 | 1020 y-3 | 1210 bounce" }),
    art: { a: s("gold", 6, 0, ".##./.##./####/#..#"), b: s("sapphire", 2, 4, ".##./.##./####/#..#"), c: s("sapphire", 10, 4, ".##./.##./####/#..#"), e: s("amethyst", 6, 7, ".##./.##./####/#..#"), f: s("gem", 1, 11, ".##./.##./####/#..#"), g: s("gem", 11, 11, ".##./.##./####/#..#") },
    act: { fx: "twinkle 14 8,2 gold 4", tracks: { a: "0|2 x2|4 x4|6 x2|8 x-2|10 x-4|12 x-1|14 !|16|20", "b c": "0|3 x2|5 x3|7 x1|9 x-2|11 x-3|13 x-1|15|20", e: "0|3 x2|5 x3|7 x1|9 x-2|11 x-3|13 x-1|15|20", "f g": "0|4 x1|6 x2|8 x1|10 x-1|12 x-2|14 x-1|16|20" } },
  },
  autopilot: {
    label: "Autopilot",
    draw: (p) => [group("translate(0)", tube(p.slate, "M12 30Q22 26 26 32M52 30Q42 26 38 32M32 40V53", 9.4), oval(32, 33, 22.5, 22.5, "none", p.slate.line, 10.6), oval(32, 33, 22.5, 22.5, "none", p.slate.base, 6), pearl(32, 34, 8.6, p.blue)), burst(32, 34, 7.6, p.gold)],
    score: told(1500, { "0": "@32,33 0 | 140 r10 | 420 r-70 out | 620 r-62 | 900 r46 out | 1080 r40 | 1300 bounce", "1": "@32,34 0 | 140 z.7 | 420 z1.25 | 620 z.9 | 900 z1.25 | 1080 z.9 | 1300 bounce" }),
    art: { rim: geoPart("steel", geo(0, (u, v) => { const r = Math.hypot(u, v); return r < 7.4 && (r > 5.7 || Math.abs(v) < 1 || (Math.abs(u) < 1 && v > 0)); })), hub: disc("sapphire", 6, 6, 4), star: d("gold", 7, 7, "55/55") },
    act: { fx: "", tracks: { rim: "@8,8 0|2 r-30 cut|4 r-60 cut|8 r-30 cut|10 r30 cut|12 r60 cut|16 r30 cut|18 cut|22", star: "0|4 paper|6|12 paper|14|22", hub: "0|4 l1|6|12 l1|14|22" } },
  },
  agentloop: {
    label: "Agent loop",
    draw: (p) => [tube(p.violet, "M32 32C25 22 21 19 15.5 19A13 13 0 0 0 15.5 45C21 45 25 42 32 32C39 22 43 19 48.5 19A13 13 0 0 1 48.5 45C43 45 39 42 32 32Z", 8), bot(p, p.gold, 32, 30, 0.8)],
    score: told(1650, { "1": "@32,30 0 | 100 r-8 | 250 x9 y-9 r10 even | 390 x20 y-12 r14 even | 520 x28 y0 r0 even | 650 x20 y13 r-14 even | 790 x9 y9 r-10 even | 900 even | 1010 x-9 y-9 r-10 even | 1140 x-20 y-12 r-14 even | 1270 x-28 y0 even | 1390 x-20 y13 r14 even | 1510 x-9 y9 r10 even | 1640 out", "0": "0 | 1650" }),
    art: { track: d("amethyst", 0, 4, "..444......444../.44444....44444./44...44..44...44/44....4444....44/44.....44.....44/44....4444....44/44...44..44...44/.44444....44444./..444......444.."), head: s("gold", 5, 5, "######/######/######/######/######"), eyes: d("clay", 6, 7, "1..1/1..1"), tip: pane("clay", 7, 3, 2, 1, 2) },
    act: { fx: "twinkle 22 12,5 gold 3", tracks: { "head eyes tip": "0|2 x2 y-2|4 x5 y-3|6 x7 y0|8 x5 y3|10 x2 y2|12|14 x-2 y-2|16 x-5 y-3|18 x-7 y0|20 x-5 y3|22 x-2 y2|24|28" } },
  },
  backgroundagent: {
    label: "Background agent",
    draw: (p) => [bot(p, p.gold, 32, 24, 1.05), box(p.blue, 5, 27, 54, 31, 7), line("M5 37H59", p.blue.line, 2.8), dot(13, 32.4, 2.1, p.blue.line), dot(20, 32.4, 2.1, p.blue.line), line("M14 45H36M14 51H28", p.blue.shine, 3.6)],
    score: told(1550, { "0": "@32,34 0 | 140 y21 in | 420 y21 | 560 y-3 h1.08 out | 700 | 900 r-10 | 1100 r10 | 1280 bounce", "5": "0 | 60 d0 cut | 180 d0 | 460 d1 even | 860 d1 | 861 d0 cut | 940 d0 | 1240 d1 even | 1500", "1 2 3 4": "0 | 140 | 200 y1 | 320" }),
    art: { head: slab("gold", 4, 3, 8, 7), eyes: d("clay", 6, 5, "1..1/1..1"), tip: pane("clay", 7, 0, 2, 3, 2), win: slab("sapphire", 0, 8, 16, 8), bar: pane("sapphire", 0, 8, 16, 2, 2), t: d("paper", 2, 11, "555555/....../5555..") },
    act: { fx: "", tracks: { "head eyes tip": "0|2 y4|4 y6|6 y6|8 y3|10 y-1|12|14 x-1|16 x1|18|22", t: "@l 0|2 s0|6 a.3 cut|10 a.7 cut|14 a1 cut|22", tip: "0|14 gold|16|18 gold|20|22" } },
  },
  agentinbox: {
    label: "Agent inbox",
    draw: (p) => [box(p.paper, 15, 6, 34, 30, 4), path("M16 9L32 20L48 9", "none", p.slate.line, 3.2), form(p.violet, "M5 34Q5 29 10 29H18Q20 29 21 31L23 35H41L43 31Q44 29 46 29H54Q59 29 59 34V51Q59 58 52 58H12Q5 58 5 51Z"), dot(25, 46, 3, p.violet.line), dot(39, 46, 3, p.violet.line)],
    score: told(1300, { "0 1": "@32,36 0 | 120 y-6 s0 in | 200 y-12 s0 | 260 y-10 s1 | 440 y20 in | 640 y20 | 800 y-3 out | 960 bounce", "2": "@32,58 0 | 420 | 480 h.86 w1.05 | 620 h1.08 | 760 | 900 bounce", "3 4": "@32,46 0 | 180 y-2 | 400 y-2 | 480 h.2 | 640 | 900" }),
    art: { mail: slab("paper", 3, 1, 10, 9), fold: d("steel", 4, 2, "3......3/.3....3./..3..3../...33..."), tray: s("amethyst", 0, 7, "####........####/#####......#####/################/################/################/################/################/################"), eyes: d("coal", 5, 11, "1....1/1....1") },
    act: { fx: "dust 6 8,15 8", tracks: { "mail fold": "0|2 y-2 s0|3 y-1 s1|5 y3|7 y5|11 y5|13 y1|15|20", tray: "0|6 y1 l1|8|20", eyes: "0|6 y1|7 s0|9 s1|20" } },
  },
  agentwallet: {
    label: "Agent wallet",
    draw: (p) => [box(p.gold, 18, 9, 32, 26, 4), line("M23 16H36", p.gold.line, 3.6), box(p.blue, 5, 21, 54, 37, 8), dot(20, 38, 3, p.blue.line), dot(33, 38, 3, p.blue.line), line("M22 47Q26.5 50.6 31 47", p.blue.line, 3), form(p.violet, "M46 33H59V46H46Q41 46 41 39.5Q41 33 46 33Z"), dot(48.6, 39.5, 2.6, p.violet.line)],
    score: told(1350, { "0 1": "@34,35 0 | 130 y12 in | 340 y12 | 500 y-6 r4 out | 700 y1 | 860 bounce", "2 3 4": "@32,58 0 | 130 h1.03 | 300 h.93 w1.03 | 480 h1.03 | 660 bounce", "3": "@26,38 0 | 700 | 750 h.1 | 820 | 1000", "5 6": "@59,39 0 | 280 w.9 | 480 w1.06 | 660 bounce" }),
    art: { card: slab("gold", 4, 1, 9, 8), stripe: pane("clay", 5, 3, 5, 1, 2), body: slab("sapphire", 0, 5, 16, 11), eyes: d("coal", 3, 9, "1...1/1...1"), clasp: slab("amethyst", 11, 8, 5, 5) },
    act: { fx: "twinkle 10 12,2 gold 4", tracks: { "card stripe": "0|2 y3|4 y4|6 y4|8 y-1 !|10|20", "body eyes clasp": "0|4 y1|6|20", eyes: "0|4 y1|6|13|14 s0|16|20" } },
  },
  smartspeaker: {
    label: "Smart speaker",
    draw: (p) => [path("M12 18V47Q12 59 32 59Q52 59 52 47V18Z", p.slate.base, p.slate.line, 2.8), ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((c) => dot(18.4 + 6.8 * c, 34 + 6.4 * r + 2.6 * (1 - ((c - 2) / 2) ** 2), 1.4, p.slate.light))), oval(32, 17, 20, 9.6, p.slate.light, p.slate.line, 2.8), oval(32, 17, 13.4, 5.6, "none", p.sky.base, 4)],
    score: told(1450, { "17": "@32,17 0 | 120 z.4 s.3 | 300 z1.16 s1 out | 460 z.9 | 620 z1.12 | 780 z.92 | 940 z1.1 | 1120 bounce", "0 16": "@32,59 0 | 260 | 320 h.97 w1.02 | 440 | 580 | 640 h.97 w1.02 | 760 | 900 | 960 h.97 w1.02 | 1120", "a": "@32,17 300 z.8 s1 | 640 z1.7 s0", "b": "@32,17 620 z.8 s1 | 960 z1.7 s0" }, (p) => [ring(p.sky, 32, 17, 14, 6, 3), ring(p.sky, 32, 17, 14, 6, 3)]),
    art: { body: s("coal", 2, 3, "############/############/############/############/############/############/############/############/############/############/.##########./...######..."), dots: d("steel", 4, 8, "2.2.2.2./......../2.2.2.2./......../2.2.2.2."), top: s("steel", 2, 1, "...######.../.##########./############/.##########./...######..."), glow: d("gem", 4, 2, "..4444../44....44/..4444..") },
    act: { fx: "ring 4 8,3 gem 7 | ring 12 8,3 gem 7", tracks: { glow: "0|2 s0|4 !|6|8 l-1|10|12 !|14|20", "body dots": "0|4 y0|20", dots: "0|4 l2|6|12 l2|14|20" } },
  },
  smartglasses: {
    label: "Smart glasses",
    draw: (p) => [tube(p.slate, "M7 25L13 13M57 25L51 13", 7.2), box(p.slate, 3, 22, 27, 24, 9), box(p.slate, 34, 22, 27, 24, 9), tube(p.slate, "M28 30Q32 27 36 30", 7), rect(7, 26, 19, 16, 6, p.sky.light), rect(38, 26, 19, 16, 6, p.sky.light), line("M42 31.4H50M42 36.6H47", p.blue.base, 3), dot(52.6, 36.6, 2, p.rose.base), line("M11 37L15 32L18 35L22 30", p.blue.base, 3)],
    score: told(1500, { "8": "0 | 60 d0 cut | 420 d0 | 620 d1 | 1400", "6 7": "@48,34 0 | 60 s0 cut | 640 s0 | 641 cut | 700 s0 cut | 760 s0 | 761 cut | 1400", "7": "0 | 60 s0 cut | 820 s0 | 821 cut | 940 s0 cut | 1060 s0 | 1061 cut | 1400", "4 5": "0 | 120 s.35 | 300 s.35 | 400 s1 | 1400", "all": "@32,34 0 | 120 y-3 | 260 y1.5 in | 420 bounce" }),
    art: { arms: d("coal", 1, 2, ".2..........2./2............2/2............2".replace(/$/, "")), l: slab("coal", 0, 5, 7, 7), r: slab("coal", 9, 5, 7, 7), nose: pane("coal", 7, 7, 2, 1, 2), gl: pane("gem", 1, 6, 5, 5, 4), gr: pane("gem", 10, 6, 5, 5, 4), hud: d("sapphire", 1, 7, "....2/2..2./.22.."), txt: d("sapphire", 11, 7, "222/.../22.") },
    act: { fx: "", tracks: { "gl gr": "0|2 l-3|6 !|8|20", hud: "@l 0|2 s0|8 a.4 cut|10 a.8 cut|12 a1 cut|20", txt: "0|2 s0|12|13 s0|14|15 s0|16|20", "arms l r nose": "0|2 y-1|4|20", "gl+ gr+": "0|2 y-1|4|20" } },
  },
  agenthandbook: {
    label: "Agent handbook",
    draw: (p) => [box(p.paper, 13, 8, 40, 50, 5), line("M22 20H45M22 29H45M22 38H37", p.slate.line, 3.6), group("translate(0)", box(p.blue, 11, 6, 40, 50, 6), line("M18.6 8V54", p.blue.line, 3), bot(p, p.paper, 35, 31, 0.72)), line("M42 5V17L46 13.6L50 17V6", p.red.base, 3.4)],
    score: told(1500, { "2": "@11,31 0 | 110 w1.03 | 380 w.08 in | 860 w.08 | 1100 w1.05 out | 1260 bounce", "1": "0 | 60 d0 cut | 340 d0 | 760 d1 | 1400", "3": "0 | 100 | 240 s0 | 1040 s0 | 1160", "0": "0 | 1400" }),
    art: { page: slab("paper", 2, 1, 12, 14), t: d("steel", 5, 4, "3333333/......./3333333/......./3333..."), cover: slab("sapphire", 1, 0, 12, 15), spine: pane("sapphire", 3, 1, 1, 13, 2), face: slab("paper", 5, 5, 6, 5), eyes: d("coal", 6, 7, "1..1") },
    act: { fx: "", tracks: { "cover spine face eyes": "@l 0|2 w.7 cut|4 w.3 cut|6 s0|14 s1 w.3 cut|16 w.7 cut|18 w1 cut|24", cover: "@l 0|2 w.7 cut|4 w.3 cut|6 s0|14 s1 w.3 cut|16 w.7 cut|18 w1 cut !|20|24", t: "@t 0|6 b.2 cut|8 b.6 cut|10 b1 cut|24" } },
  },
  promptcache: {
    label: "Prompt cache",
    draw: (p) => [form(p.gold, "M17 6H47Q53 6 53 12V24Q53 30 47 30H38L32 36L26 30H17Q11 30 11 24V12Q11 6 17 6Z"), line("M20 14H44M20 21H35", p.gold.line, 3.8), form(p.violet, "M7 34H22Q24 34 25 36L26 38.6H38L39 36Q40 34 42 34H57Q60 34 60 37V52Q60 58 54 58H10Q4 58 4 52V37Q4 34 7 34Z"), line("M26 49H38", p.violet.line, 4)],
    score: told(1300, { "0 1": "@32,36 0 | 110 y-3 | 260 y20 z.8 in | 420 y20 z.8 | 540 y-5 z1.05 out | 660 bounce | 780 | 900 y20 z.8 in | 960 y20 z.8 | 1070 y-3 z1.04 out | 1200 bounce", "2 3": "@32,58 0 | 250 | 310 h.9 | 420 h.96 | 540 h1.06 | 660 bounce | 890 | 940 h.92 | 1060 h1.06 | 1200" }),
    art: { talk: s("gold", 2, 0, ".##########./############/############/############/############/############/.##########./....####...."), t: d("clay", 4, 2, "11111111/......../11111..."), bin: s("amethyst", 0, 8, "#####......#####/################/################/################/################/################/################/################"), grip: pane("coal", 6, 12, 4, 1, 1) },
    act: { fx: "hit 9 8,8 gold 6", tracks: { "talk t": "0|2 y2|4 y6|7 y6|8 y-1|10|13 y6|14 y6|15 y-1|17|20", talk: "0|8 !|10|15 !|17|20", "bin grip": "0|4 y1|6|13 y1|14|20" } },
  },
};
