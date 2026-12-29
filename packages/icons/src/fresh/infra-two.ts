import { inTone } from "../illustrated/drawing";
import type { Paint } from "../illustrated/ink";
import { box, dot, form, gear, group, line, oval, path, pearl, tube } from "../illustrated/parts";
import { told } from "../illustrated/told";
import { box as slab, d, disc, pane, s, x } from "../pixel/art/kit";
import { gear as cogs } from "../pixel/acts/shapes";
import type { FreshSet } from "./kind";

/** A drum of data. */
const drum = (c: Paint, x: number, y: number, w: number, h: number) => group("translate(0)", path(`M${x} ${y + 5}V${y + h - 5}Q${x + w / 2} ${y + h + 5} ${x + w} ${y + h - 5}V${y + 5}Z`, c.base, c.line, 2.6), oval(x + w / 2, y + 5, w / 2, 5, c.light, c.line, 2.6));

export const infraTwo: FreshSet = {
  loadbalancer: {
    label: "Load balancer",
    draw: (p) => [tube(p.slate, "M32 10V32", 6), group("translate(0)", tube(p.gold, "M12 32H52", 7), pearl(32, 32, 6, p.gold)), box(p.blue, 4, 40, 17, 18, 5), box(p.green, 43, 40, 17, 18, 5), line("M9 49H16", p.blue.line, 3.4), line("M48 49H55", p.green.line, 3.4), pearl(32, 9, 6.5, p.rose)],
    score: told(1500, { "1": "@32,32 0 | 200 | 330 r-13 out | 560 r-13 | 700 r13 | 960 r13 | 1160 bounce", "a": "0 s0 | 40 | 200 y14 in | 420 x-20 y25 | 480 x-20 y33 s0", "b": "430 y0 | 560 y14 in | 790 x20 y25 | 850 x20 y33 s0", "6": "0 | 60 z.2 s0 | 260 z.2 s0 | 400 z1 out | 430 | 500 z.2 s0 | 760 z.2 s0 | 900 z1.15 out | 1080 bounce", "2 4": "@12,58 0 | 440 | 500 h.88 w1.06 | 680 bounce", "3 5": "@52,58 0 | 810 | 870 h.88 w1.06 | 1050 bounce" }, (p) => [pearl(32, 9, 6, p.rose), pearl(32, 9, 6, p.rose)]),
    art: { stem: pane("steel", 7, 3, 2, 6, 3), beam: slab("gold", 2, 7, 12, 2), a: slab("sapphire", 0, 11, 5, 4), b: slab("leaf", 11, 11, 5, 4), ball: disc("pink", 6, 0, 4) },
    act: { extra: { m: disc("pink", 6, 0, 4) }, fx: "hit 8 2,12 pink 3 | hit 16 13,12 pink 3", tracks: { beam: "@c 0|4 r-10|6 r-14|10 r14|14 r10|18 cut|22", m: "0|2 y3|4 x-3 y5|6 x-5 y8|7 s0|10 y3|12 x3 y5|14 x5 y8|15", ball: "0|1 s0|6 s1|8 s0|18 !|20|22", a: "0|8 !|10 y1|12|22", b: "0|16 !|18 y1|20|22" } },
  },
  cache: {
    label: "Cache",
    draw: (p) => [box(p.slate, 6, 8, 52, 21, 6), box(p.violet, 6, 33, 52, 23, 6), line("M26 18H38M26 45H38", p.slate.shine, 3.6), form(p.gold, "M35 24L22 43Q21 45 23 45H30L27.6 57Q27.5 60 29.6 58L43 40Q44 38 42 38H34.6L37.6 25.6Q38 21 35 24Z")],
    score: told(1100, { "3": "@32,56 0 | 90 y6 h.4 w.7 s0 in | 250 y6 h.4 w.7 s0 | 360 y-17 h1.12 out | 500 y-17 | 610 y2 h.92 in | 760 bounce", "1 2": "0 | 180 | 260 y5 out | 460 y5 | 580 y-1 in | 720 bounce", "0": "@32,29 0 | 580 | 620 y-1.5 | 760 bounce" }),
    art: { top: slab("steel", 1, 1, 14, 6), low: slab("amethyst", 1, 8, 14, 7), h: pane("coal", 6, 4, 4, 1, 1), bolt: d("gold", 5, 5, "...55./..55../.55.../555555/..554./.554../.44.../44....") },
    act: { fx: "hit 8 8,9 gold 8", tracks: { bolt: "0|2 y2 s0|4 y-4 s1 !|6 y-4|8 y1 !|10|18", low: "0|2 y1|4 y2|6 y2|8 y-1|10|18", top: "0|8 y-1|10|18" } },
  },
  cronjob: {
    label: "Scheduled job",
    draw: (p) => [pearl(27, 28, 22, p.blue), dot(27, 28, 15.5, p.paper.light), line("M27 28V18", p.slate.line, 4.2), line("M27 28L34 32", p.rose.base, 4.2), dot(27, 28, 2.8, p.slate.line), gear(p.gold, 46, 46, 13)],
    score: told(1450, { "2": "@27,28 0 | 130 r-14 | 620 r360 | 760 r352 | 860 r360 | 861 cut | 1400", "3": "@27,28 0 | 180 | 600 r30 | 900 r30 | 1150 | 1400", "5": "@46,46 0 | 600 | 660 r-8 | 840 r68 out | 980 r60 | 1040 r60 | 1200 r128 out | 1340 r120", "0 1": "@27,28 0 | 610 | 670 z1.05 out | 820 bounce" }),
    art: { rim: disc("sapphire", 0, 0, 12), face: disc("paper", 2, 2, 8), hand: pane("coal", 5, 3, 1, 3, 1), short: pane("ruby", 6, 6, 2, 1, 4), cog: cogs("gold", 11.5, 11.5, 4) },
    act: { fx: "ring 8 5,5 gold 8 | bits 10 11,11 gold 5", tracks: { hand: "@5,5 0|2 r90 cut|4 r180 cut|6 r270 cut|8 cut|20", cog: "0|8 !|10 r45 cut|12 cut|14 r45 cut|16 cut|20", rim: "0|8 l1|10|20" } },
  },
  apikey: {
    label: "API key",
    draw: (p) => [tube(p.slate, "M17 8Q9 8 9 16V25Q9 32 4 32Q9 32 9 39V48Q9 56 17 56", 6.4), tube(p.slate, "M47 8Q55 8 55 16V25Q55 32 60 32Q55 32 55 39V48Q55 56 47 56", 6.4), group("translate(0)", form(p.gold, "M28.5 30H35.5V49Q35.5 51.5 33 51.5H31Q28.5 51.5 28.5 49Z"), form(p.gold, "M34 38H41Q43 38 43 40V41.4Q43 43.4 41 43.4H34ZM34 46H39Q41 46 41 48V49Q41 51.4 39 51.4H34Z"), pearl(32, 21, 10, p.gold), dot(32, 18.6, 3.2, p.gold.line))],
    score: told(1200, { "2": "@32,32 0 | 110 y3 | 300 y-3 w-1 | 480 y1 w1 | 660 y0 w-1 | 840 w1 | 1000", "0": "@9,32 0 | 130 x4 in | 480 x4 | 620 x-2 out | 800 bounce", "1": "@55,32 0 | 130 x-4 in | 480 x-4 | 620 x2 out | 800 bounce" }),
    art: { l: d("steel", 0, 2, ".33/.3./.3./.3./.3./3../3../.3./.3./.3./.3./.33".replace("3../3..", "3../3..")), r: d("steel", 13, 2, "33./.3./.3./.3./.3./..3/..3/.3./.3./.3./.3./33."), bow: disc("gold", 5, 1, 6), eye: pane("clay", 7, 3, 2, 1, 1), shank: s("gold", 7, 7, "##/##/##/####/##/####/##") },
    act: { fx: "twinkle 14 10,3 gold 4", tracks: { "bow shank": "@8,8 0|2 w.7 cut|4 w.2 cut|6 w-.7 cut|8 w-1 cut !|10 w-.2 cut|12 w1 cut|14 !|16|20", eye: "0|2 s0|12|20", l: "0|2 x1|10 x1|12 x-1|14|20", r: "0|2 x-1|10 x-1|12 x1|14|20" } },
  },
  envfile: {
    label: "Env file",
    draw: (p) => [form(p.paper, "M13 5H36L51 20V54Q51 59 46 59H13Q8 59 8 54V10Q8 5 13 5Z"), form(p.paper, "M36 5V16Q36 20 40 20H51Z"), line("M15 28H20M15 38H20M15 48H20", p.slate.line, 3.6), box(p.violet, 25, 24, 19, 7.4, 3.4), box(p.green, 25, 34.4, 14, 7.4, 3.4), box(p.gold, 25, 44.8, 19, 7.4, 3.4), ...[0, 1, 2].map((i) => dot(29.6 + 5 * i, 27.7, 1.6, p.violet.shine)), ...[0, 1].map((i) => dot(29.6 + 5 * i, 38.1, 1.6, p.green.shine)), ...[0, 1, 2].map((i) => dot(29.6 + 5 * i, 48.5, 1.6, p.gold.shine))],
    score: told(1300, { "3": "@25,28 0 | 90 w0 s0 in | 180 w0 s0 | 330 w1.12 s1 out | 480 bounce", "4": "@25,38 0 | 90 w0 s0 in | 330 w0 s0 | 480 w1.12 s1 out | 630 bounce", "5": "@25,48 0 | 90 w0 s0 in | 480 w0 s0 | 630 w1.12 s1 out | 780 bounce", ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [String(6 + i), `@${29.6 + 5 * (i < 3 ? i : i < 5 ? i - 3 : i - 5)},${i < 3 ? 27.7 : i < 5 ? 38.1 : 48.5} 0 | 60 z0 | ${640 + 45 * i} z0 | ${730 + 45 * i} z1.6 out | ${880 + 45 * i}`])), "2": "0 | 1200" }),
    art: { page: s("paper", 2, 0, "########..../#########.../##########../###########./############/############/############/############/############/############/############/############/############/############/############/############"), fold: d("steel", 10, 0, "3.../33../333./3333"), keys: d("coal", 4, 6, "1/././1/././1"), a: pane("amethyst", 6, 5, 6, 2, 4), b: pane("leaf", 6, 8, 4, 2, 4), c: pane("gold", 6, 11, 6, 2, 4) },
    act: { tracks: { a: "@l 0|2 s0|4 a.5 cut !|6 a1 cut|20", b: "@l 0|2 s0|8 a.5 cut !|10 a1 cut|20", c: "@l 0|2 s0|12 a.5 cut !|14 a1 cut|20", keys: "0|2 l2|4|20" }, fx: "twinkle 15 11,4 paper 3" },
  },
  sshkey: {
    label: "SSH key",
    draw: (p) => [box(p.slate, 4, 8, 44, 48, 7), line("M12 19L18 25L12 31", p.lime.base, 4), line("M23 31H31", p.lime.base, 4), group("translate(0)", form(p.gold, "M27 41H46V48H36V52H31V48H27Q25 48 25 46V43Q25 41 27 41Z"), pearl(52, 44.5, 9, p.gold), dot(54.5, 44.5, 2.8, p.gold.line))],
    score: told(1300, { "3": "@44,44.5 0 | 130 x7 | 300 x-4 in | 380 x-3 | 440 x-3 h.15 | 500 x-3 h-1 | 600 x-3 h-1 | 660 x-3 h.15 | 720 x-3 h1 | 900 bounce", "0": "@26,56 0 | 290 | 340 x-2 | 480 bounce", "1": "@12,25 0 | 60 s0 | 700 s0 | 760 x-3 s1 | 900 bounce", "2": "0 | 60 s0 cut | 800 s0 | 801 cut | 920 | 921 s0 cut | 1040 s0 | 1041 cut | 1250" }),
    art: { box: slab("coal", 0, 2, 12, 12), a: d("leaf", 2, 4, "5../.5./5.."), c: pane("leaf", 6, 6, 3, 1, 5), shank: s("gold", 6, 9, "#####/#####/.#.#."), bow: disc("gold", 10, 7, 6), eye: pane("clay", 13, 9, 1, 2, 1) },
    act: { fx: "hit 6 6,10 gold 4", tracks: { "shank bow eye": "0|2 x1|4 x1|6 x-2|10 x-2|12|20", shank: "0|6 !|8|20", a: "0|2 s0|8 !|10|20", c: "0|2 s0|10|12 s0|14|16 s0|18|20", box: "0|6 x-1|8|20" } },
  },
  gateway: {
    label: "API gateway",
    draw: (p) => [box(p.slate, 14, 14, 36, 44, 4), pearl(32, 38, 7, p.gold), form(p.violet, "M16 14H31V57H16Z"), form(p.violet, "M33 14H48V57H33Z"), line("M27.6 34V40M36.4 34V40", p.violet.line, 3.6), box(p.blue, 5, 8, 11, 51, 4), box(p.blue, 48, 8, 11, 51, 4), box(p.blue, 3, 5, 58, 10, 5)],
    score: told(1500, { "2": "@16,36 0 | 110 w1.02 | 330 w.2 | 860 w.2 | 1010 w1.04 in | 1160 bounce", "3": "@48,36 0 | 110 w1.02 | 330 w.2 | 860 w.2 | 1010 w1.04 in | 1160 bounce", "4": "0 | 100 | 180 s0 | 980 s0 | 1040", "1": "@32,38 0 | 100 z.3 | 300 z.3 | 620 y8 z1.5 out | 780 y8 z1.5 | 900 z.6 in | 1200", "0": "0 | 1400" }),
    art: { dark: pane("coal", 3, 4, 10, 11, 1), ball: disc("gold", 6, 7, 4), a: pane("amethyst", 3, 4, 5, 11, 4), b: pane("amethyst", 8, 4, 5, 11, 3), knobs: d("trim", 6, 9, "5..5"), pa: slab("sapphire", 0, 3, 3, 13), pb: slab("sapphire", 13, 3, 3, 13), top: slab("sapphire", 0, 1, 16, 3) },
    act: { fx: "ring 8 8,9 gold 8", tracks: { a: "@l 0|2 a.6 cut|4 a.2 cut|12 a.6 cut|14 a1 cut !|16|22", b: "@r 0|2 a.6 cut|4 a.2 cut|12 a.6 cut|14 a1 cut !|16|22", knobs: "0|2 s0|14|22", ball: "0|4|6 !|8 y1|10|22" } },
  },
  edge: {
    label: "Edge function",
    draw: (p) => [path("M2 58Q32 28 62 58V60H2Z", p.blue.base, p.blue.line, 2.8), line("M12 55Q32 38 52 55", p.blue.light, 3), inTone({ tint: 0, gap: true }, box(p.gold, 20, 13, 24, 24, 6)), inTone({ tint: 1, gap: false }, tube(p.slate, "M26 13V7M38 13V7M20 19.5H14M20 30.5H14M44 19.5H50M44 30.5H50", 6.8)), inTone({ tint: 1, gap: false }, path("M34 18L26 26.5H31L29.6 32.5L38 23.6H33Z", p.paper.light, p.gold.line, 2))],
    score: told(1300, { "2 3 4": "@32,37 0 | 130 y4 h.86 w1.08 | 330 y-11 h1.06 out | 480 y0 in | 540 y3 h.84 w1.1 | 720 bounce", "0 1": "@32,60 0 | 480 | 540 h.9 | 720 bounce", "a": "480 s0 | 500 s1 | 620 y-6 s1 | 800 y-10 s0", "4": "0 | 700 | 740 s0 cut | 800 s0 | 801 cut | 860 | 900 s0 cut | 960 s0 | 961 cut | 1200" }, (p) => [line("M10 42L6 36M54 42L58 36", p.gold.base, 4)]),
    art: { globe: d("sapphire", 0, 11, "....55555555..../..444444444444../.44444444444444./4433333333333344/3333333333333333"), legs: d("steel", 2, 1, "..2..22..2../............/............/2..........2/............/............/2..........2".replace(/$/, "")), chip: s("gold", 4, 2, "########/########/########/########/########/########/########/########"), bolt: d("paper", 6, 4, "..5./.55./.55./.5..") },
    act: { fx: "dust 8 8,11 8 | zap 9 8,5 gold 6", tracks: { "chip legs bolt": "0|2 y1|4 y-1|6 y-2|8 y1|10|20", bolt: "0|10 gold|12|14 gold|16|20", globe: "0|8 y1|10|20" } },
  },
  sharding: {
    label: "Sharding",
    draw: (p) => [drum(p.blue, 13, 41, 38, 18), drum(p.violet, 13, 24, 38, 18), drum(p.rose, 13, 7, 38, 18)],
    score: told(1250, { "2": "@32,16 0 | 120 y2 | 300 x-9 y-3 r-3 out | 620 x-9 y-3 r-3 | 740 y1 in | 900 bounce", "1": "@32,33 0 | 120 y1 | 330 x10 out | 660 x10 | 790 in | 930 bounce", "0": "@32,59 0 | 120 h.94 | 360 x-6 y2 out | 690 x-6 y2 | 830 in | 890 h.92 w1.04 | 1060 bounce" }),
    art: { c: s("sapphire", 3, 11, ".########./##########/##########/.########."), ct: pane("sapphire", 4, 11, 8, 1, 6), b: s("amethyst", 3, 6, ".########./##########/##########/.########."), bt: pane("amethyst", 4, 6, 8, 1, 6), a: s("pink", 3, 1, ".########./##########/##########/.########."), at: pane("pink", 4, 1, 8, 1, 6) },
    act: { fx: "bits 2 8,8 paper 6 | hit 12 8,8 paper 6", tracks: { "a at": "0|2 x-1|4 x-3|8 x-3|10 x-1|12|20", "b bt": "0|2 x1|4 x3|8 x3|10 x1|12|20", "c ct": "0|2 x-1|4 x-2|8 x-2|10 x-1|12|20", "a b c": "0|12 !|14|20" } },
  },
  replica: {
    label: "Replica",
    draw: (p) => [drum(p.sky, 28, 7, 30, 40), drum(p.blue, 6, 17, 34, 41), line("M12 36Q23 42 34 36M12 47Q23 53 34 47", p.blue.light, 3.2)],
    score: told(1250, { "0": "@43,27 0 | 130 x-19 y9 z.98 in | 300 x-19 y9 | 480 x3 y-2 out | 660 bounce", "1": "@23,58 0 | 130 | 210 h.92 w1.05 | 320 | 480 x-2 | 660 bounce", "2": "0 | 60 d0 cut | 640 d0 | 860 d1 | 1150" }),
    art: { back: s("gem", 7, 1, ".#######./#########/#########/#########/#########/#########/#########/#########/#########/.#######."), bt: pane("gem", 8, 1, 7, 1, 6), front: s("sapphire", 0, 4, ".########./##########/##########/##########/##########/##########/##########/##########/##########/##########/.########."), ft: pane("sapphire", 1, 4, 8, 1, 6), rows: d("sapphire", 2, 8, "666666/....../....../666666") },
    act: { fx: "hit 10 12,5 gem 4", tracks: { "back bt": "0|2 x-4 y2|4 x-6 y3|6 x-4 y2|8 x-2 y1|10|20", back: "0|10 !|12|20", front: "0|4 !|6|20", rows: "0|2 s0|12|14 s0|16|20" } },
  },
};
