import type { Act } from "../act";
import { box, d, disc, pane, s, upend } from "../art/kit";
import { badge, chevron, hand, line, page, sweep, UNDO } from "./shapes";

export const set02: Record<string, Act> = {
  log: {
    draw: { page: page(), da: pane("leaf", 4, 3, 1, 1, 3), a: line(6, 3, 4, "coal"), db: pane("ruby", 4, 5, 1, 1, 3), b: line(6, 5, 3, "coal"), dc: pane("gold", 4, 7, 1, 1, 3), c: line(6, 7, 2, "coal"), face: disc("amethyst", 7, 7, 8), long: hand("paper", 0, 2, 11, 11), short: hand("paper", 90, 2, 11, 11) },
    fx: "twinkle 6 4,3 leaf 2 | twinkle 12 4,5 ruby 2 | twinkle 18 4,7 2", tracks: { long: sweep(0, 2, 11, 11, 2, 24, 1080), short: sweep(90, 2, 11, 11, 2, 24, 360), da: "0|2 s0|6", a: "@l 0|2 a0|6 a0|10 a1 lin", db: "0|2 s0|12", b: "@l 0|2 a0|12 a0|16 a1 lin", dc: "0|2 s0|18", c: "@l 0|2 a0|18 a0|22 a1 lin" },
  },
  checkpoint: { fx: "dust 8 5,14 4 | hit 8 5,13 3 | twinkle 18 14,3 | twinkle 20 9,8", tracks: { "pole cloth checks": "0|2 y-3|6 y-4|8 y1 in|10|22", base: "0|8 y1|10", "cloth checks": "@l 0|2 a.25|8 a.25|10 a.6 lin|12|14 k1|16 k-1|18 k1|20 k-1|22" } },
  restore: {
    draw: { page: page(), a: line(4, 4, 6), b: line(4, 6, 6), c: line(4, 8, 3), ...badge("leaf", UNDO) },
    extra: { _a: box("paper", 2, 1, 5, 6, 0), _b: box("paper", 7, 1, 5, 6, 0), _c: box("paper", 2, 7, 5, 7, 0), _d: box("paper", 7, 7, 5, 7, 0) },
    fx: "hit 2 7,7 paper 4 | charge 10 7,7 leaf 7 | twinkle 18 4,3 | ring 16 7,7 leaf 8", tracks: { "page a b c": "0|2 !|4 s0|16 !|18|20", _a: "@c 4 x-2 y-2|8 x-3 y-2|10 x-3 y-2|14 lin|16", _b: "@c 4 x2 y-2|8 x3 y-2|10 x3 y-2|14 lin|16", _c: "@c 4 x-2 y1|8 x-3 y2|10 x-3 y2|14 lin|16", _d: "@c 4 x2 y1|8 x2 y2|10 x2 y2|14 lin|16", sign: "@c 0|8|10 r-90 cut|12 r-180 cut|14 r-270 cut|16 r-360 cut|18" },
  },
  diff: { fx: "twinkle 18 12,10 leaf 2", tracks: { a: "@l 0|2 d.5|4 s0|6 a.2|8 a.6 lin|10 a1|12", "m la": "0|2 s0|10 s1", b: "@l 0|2 d.5|4 s0|12 a.2|14 a.6 lin|16 a1|18", "p lb": "0|2 s0|16 s1|18" } },
  sidebar: {
    draw: { body: box("paper", 1, 2, 14, 12), pic: pane("gem", 8, 5, 6, 4, 3), txt: d("steel", 8, 10, "222222/....../2222"), side: pane("amethyst", 2, 5, 5, 8, 4), items: d("paper", 3, 6, "555/.../55./.../555"), top: d("sapphire", 1, 2, "55444444444443/44444444444433") },
    fx: "windleft 4 8,9 amethyst | twinkle 18 4,7 paper 2", tracks: { "side items": "@l 0|2 a.7|4 a.4|6 s0|12 a.4|14 a.7 lin|16", pic: "@r 0|2 w1.2|4 w1.6 lin|6 w2|12 w2|14 w1.5 lin|16", txt: "0|2 x-1|4 x-3|6 x-5|12 x-5|14 x-2|16" },
  },
  chevron: { draw: { a: s("sapphire", 2, 4, upend(chevron("sapphire", 0, 0).g.join("/")).replace(/\d/g, "#")) }, fx: "ring 8 8,8 sapphire 8 | windup 4 8,15 sapphire | winddown 16 8,1 sapphire", tracks: { a: "@c 0|2 y1|4 r90 cut|6 r180 cut|8 r180 y-1|12 r180|14 r270 cut|16 y1 cut|18" } },
  export: {
    draw: { page: page(1, 1), a: line(3, 4, 4), b: line(3, 11, 6), arrow: s("amethyst", 5, 5, "....#..../....##.../########./#########/########./....##.../....#....") },
    fx: "windright 4 5,8 amethyst | puff 6 14,8 3 | twinkle 16 13,8", tracks: { arrow: "0|2 x-2|4 x-2|6 x4 in ~|8 s0|12 x-3|14 x-1 lin|16", "arrow+": "@l 0|12 a.4|14 a.8|16", "page a b": "0|6 x-1|8|16" },
  },
  activity: {
    draw: { axis: d("coal", 1, 2, "33.........../33.........../33.........../33.........../33.........../33.........../33.........../33.........../33.........../33.........../33.........../22222222222222/22222222222222"), line: d("sapphire", 4, 5, ".......44/......44./..4..44../.444.4.../44.444.../4...4...."), ball: disc("gold", 11, 1, 4) },
    fx: "twinkle 18 13,2 | hit 16 13,3 3", tracks: { line: "@l 0|2 a.6|4 a.3|6 a0|8 a.22|10 a.44|12 a.66|14 a.88|16 a1", ball: "0|2 x-4 y3|4 x-7 y3|6 x-9 y7|8 x-6 y3|10 x-4 y5|12 x-3 y3|14 x-1 y1|16 y-1|18" },
  },
  billing: {
    draw: { page: page(1, 1), a: line(3, 3, 6), b: line(3, 5, 4), c: pane("leaf", 3, 7, 6, 1, 3), card: box("amethyst", 6, 9, 9, 6, 0), stripe: pane("paper", 6, 10, 9, 1, 5), chip: pane("gold", 8, 13, 2, 1, 4) },
    fx: "hit 12 4,13 3 | windleft 8 11,12 amethyst | twinkle 18 8,7 leaf 2", tracks: { "card stripe chip": "0|2 x1 y-1|6 x1 y-1|8 x-4 y-1 in|10 x-4|12 x-4 j.5|14 lin|16", c: "@l 0|2 a0|14 a0|16 a.5|18 a1", a: "@l 0|2 a0|8 a0|12 a1 lin", b: "@l 0|2 a0|12 a0|14 a1" },
  },
  dashboard: {
    draw: { body: box("coal", 1, 1, 14, 14), a: pane("paper", 2, 2, 5, 5, 5, 1), pie: disc("gold", 3, 3, 3), bite: d("ruby", 4, 3, "33/33"), b: pane("gem", 8, 2, 6, 5, 3), up: d("paper", 9, 3, "...5/.55./5..."), c: pane("amethyst", 2, 8, 5, 6, 4), t: d("paper", 3, 10, "555/.../55"), e: pane("sapphire", 8, 8, 6, 6, 4), e1: pane("paper", 9, 11, 1, 2, 5), e2: pane("paper", 10, 10, 1, 3, 5), e3: pane("paper", 12, 9, 1, 4, 5) },
    parts: { pie: d("gold", 3, 3, "333/333/333") },
    fx: "twinkle 16 4,4 paper 2", tracks: { bite: "@4.5,4.5 0|4 r90 cut|8 r180 cut|12 r270 cut|16 r360 cut|18", up: "@l 0|2 a0|4 a.2|6 a.4|8 a.6|10 a.8|12", e1: "0|2 h.5|6 h.5|8", e2: "0|2 h.34|8 h.34|10 h.67 cut|12", e3: "0|2 h.25|10 h.25|12 h.5 cut|14 h.75 cut|16", t: "@l 0|2 a0|14 a0|18 a1 lin" },
  },
};
