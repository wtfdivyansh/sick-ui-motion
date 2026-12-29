import type { Act } from "../act";
import { box, d, disc, pane, s } from "../art/kit";
import { bust, chevron } from "./shapes";

export const set01: Record<string, Act> = {
  views: {
    draw: { screen: box("ruby", 1, 1, 14, 8), play: d("paper", 6, 2, "5.../555./5555/555./5..."), a: bust("sapphire", 1, 10), c: bust("leaf", 11, 10), b: bust("gold", 6, 9) },
    fx: "puff 2 3,12 sapphire 2 | twinkle 10 8,5 paper 3 | dust 8 8,14 2", tracks: { a: "0|2 d0|10 d0|12 y2 d.5|14 y-1|16", b: "0|2 d.5|4 d0|6 y2 d.5|8 y-1|10", c: "0|2 d0|14 d0|16 y2 d.5|18 y-1|20", play: "0|10 !|12" },
  },
  workspace: {
    draw: { legs: d("coal", 2, 11, "11........11/11........11/11........11/11........11/11........11"), stand: d("steel", 5, 8, "33/33"), screen: box("sapphire", 2, 2, 8, 5), glare: d("paper", 3, 3, "..5/.5./5.."), pot: s("pink", 12, 8, "##/##"), leaf: s("leaf", 11, 4, "#..#/.##./.##."), top: box("gold", 1, 10, 14, 1, 0) },
    fx: "dust 16 8,15 7 | twinkle 10 4,3 paper 2", tracks: { legs: "0|2 h.8|6 h1.6|14 h1.6|16 h.8 in|18|20", "stand screen glare pot leaf top": "0|2 y1|6 y-3 lin|14 y-3|16 y1 in|18|20", leaf: "0|4 k1|8 k-1|14 k-1|16 y-1|18 k1|20" },
  },
  sources: {
    draw: { shelf: box("coal", 1, 14, 14, 1, 0), a: box("sapphire", 2, 3, 3, 10, 0), b: box("ruby", 6, 5, 3, 8, 0), c: box("gold", 10, 2, 3, 11, 0), la: pane("paper", 2, 5, 3, 3, 5), lb: pane("paper", 6, 7, 3, 2, 5), lc: pane("paper", 10, 4, 3, 3, 5) },
    fx: "dust 8 12,14 2 | hit 6 5,6 2 | hit 8 9,8 2", tracks: { "a la": "@5,13 0|2 r-8|4 r-8|6 r18 in|12 r18|16 lin", "b lb": "@9,13 0|6|8 r18 in|12 r18|16 lin", "c lc": "@13,13 0|8|10 r16 in|12 r16 j.5|16 lin" },
  },
  table: {
    draw: { body: box("paper", 1, 2, 14, 12), head: s("sapphire", 1, 2, "##############/##############"), da: pane("leaf", 3, 6, 2, 2, 4), a: pane("coal", 6, 6, 7, 1, 2), db: pane("gold", 3, 9, 2, 2, 3), b: pane("coal", 6, 9, 5, 1, 2), dc: pane("ruby", 3, 12, 2, 2, 3), c: pane("coal", 6, 12, 6, 1, 2) },
    fx: "twinkle 14 4,7 | twinkle 16 4,10 | twinkle 18 4,13", tracks: { "da a": "0|2 x1|4 x1|6 x1 y3 lin|8 y6 x1 lin|10 y6|18 y6|20", "db b": "0|4|6 y-3 lin|18 y-3|20", "dc c": "0|6|8 y-3 lin|18 y-3|20" },
  },
  columns: {
    draw: { a: box("amethyst", 1, 2, 3, 12, 0), c: box("sapphire", 12, 2, 3, 12, 0), b: box("gem", 6, 2, 4, 12, 0) },
    fx: "hit 6 8,8 3 | dust 12 8,14 7", tracks: { a: "0|2 x-1|4 x-1|6 x5 in|10 x5|12 out|14", c: "0|2 x1|4 x1|6 x-5 in|10 x-5|12 out|14", b: "0|6 !|8 j.5|10|12" },
  },
  group: {
    draw: { frame: d("steel", 0, 0, "33............33/3..............3/................/................/................/................/................/................/................/................/................/................/................/................/3..............3/33............33"), a: box("sapphire", 3, 3, 6, 6), b: disc("pink", 7, 7, 6) },
    fx: "hit 10 8,8 3 | twinkle 16 1,1 paper 2 | twinkle 16 14,14 paper 2", tracks: { a: "0|2 x-2 y-2|6 x-2 y-2|8 x1 y1 in|10 x1 y1|12", b: "0|2 x2 y2|6 x2 y2|8 x-1 y-1 in|10 x-1 y-1|12", "a b": "0|8 !|10", frame: "@c 0|2 s0|12 w1.25 h1.25|14 w1.1 h1.1|16" },
  },
  priority: {
    draw: { low: chevron("gold", 2, 8), top: chevron("ruby", 2, 2) },
    fx: "windup 12 8,14 ruby | hit 14 8,2 3", tracks: { top: "0|2 y3|4 y6|8 y6|10 y7|12 y-1 in ~|14 y-1 !|16|18", low: "0|2 y-3|4 y-6|8 y-6|10 y-6|12 y1|14|18" },
  },
  status: {
    draw: { body: box("coal", 4, 0, 8, 16, 2), r: pane("ruby", 6, 2, 4, 3, 3), g: pane("gold", 6, 7, 4, 3, 3), l: pane("leaf", 6, 12, 4, 3, 3) },
    fx: "ring 4 8,3 ruby 5 | ring 10 8,8 gold 5 | ring 16 8,13 leaf 5", tracks: { r: "0|2 coal|4 l3|6 l1|10 coal|20 coal|22", g: "0|2 coal|10 l3|12 l1|16 coal|20 coal|22", l: "0|2 coal|16 l2|18 l1|22" },
  },
  assign: {
    draw: { head: disc("sapphire", 4, 1, 6), body: s("sapphire", 1, 9, "...######.../.##########./############/############/############"), card: box("gold", 9, 8, 6, 7, 0), lines: d("clay", 10, 10, "3333/..../333") },
    fx: "hit 8 11,10 4 | windleft 4 14,5", tracks: { "card lines": "@c 0|2 s0|4 x4 y-7 lin|6 x2 y-3 lin|8 lin|14", card: "0|8 !|10", "head body": "0|8 x-1|10 x-1 j.5|14" },
  },
  queue: {
    draw: { a: box("sapphire", 1, 2, 14, 2, 0), b: box("sapphire", 1, 7, 6, 2, 0), c: box("sapphire", 1, 12, 6, 2, 0), go: s("leaf", 10, 6, "#..../###../####./#####/####./###../#....") },
    fx: "windright 2 4,3 sapphire | hit 4 11,3 leaf 3 | puff 12 4,13 sapphire 2", tracks: { a: "@r 0|2 x-1|4 w.4 lin|6 s0|12", "a+": "@l 0|12 y10 w.43 d.5 cut|14 y10 w.43|20 y10 w.43|22", go: "0|4 !|6 x1|8", b: "@l 0|6|8 y-3 lin|10 y-5|12 y-5 w1.6|14 y-5 w2.33|20 y-5 w2.33|22", c: "0|8|10 y-3 lin|12 y-5|20 y-5|22" },
  },
};
