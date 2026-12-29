import type { Act } from "../act";
import { box, d, pane, s } from "../art/kit";

export const set06: Record<string, Act> = {
  indent: { fx: "windright 6 1,8 leaf | hit 8 7,8 leaf 3 | windright 10 6,11 sapphire", tracks: { "b c": "0|2 x-3|4 x-5|8 x-5|10 x-1|12", arrow: "0|2 x-1|6 x-1|8 x3 in ~|10 x3|12 x1|14", "a e": "0|10 l1|12" } },
  outdent: { fx: "hit 8 6,8 ruby 3 | windleft 10 14,8 sapphire", draw: { a: box("sapphire", 1, 1, 14, 2, 0), e: box("sapphire", 1, 14, 14, 2, 0), b: box("gem", 1, 6, 8, 2, 0), c: box("gem", 1, 10, 6, 2, 0), arrow: s("ruby", 12, 6, "..#/.##/###/.##/..#") }, tracks: { "b c": "0|2 x3|4 x5|8 x5|10 x1|12", arrow: "0|2 x1|6 x1|8 x-3 in ~|10 x-3|12 x-1|14" } },
  strike: { fx: "windright 4 3,8 ruby | hit 6 13,8 ruby 4 | bits 8 13,8 ruby 3", draw: { letter: s("sapphire", 3, 2, "...#####../.########./###....###/##......##/###......./.######.../...######./.......###/##......##/###....###/.########./..#####..."), line: d("ruby", 0, 8, "3333333333333333") }, tracks: { line: "@l 0|2 s0|4 a.4|6 a1 cut|14", letter: "0|6 !|8 j.5|12|14" } },
  textcolor: {
    fx: "twinkle 2 3,14 ruby 2 | twinkle 8 6,14 gold 2 | twinkle 14 10,14 leaf 2 | twinkle 20 13,14 sapphire 2",
    draw: { letter: s("sapphire", 2, 0, "....####..../....####..../...##..##.../...##..##.../..########../..########../.###....###./.##......##./###......###"), c1: pane("ruby", 1, 12, 3, 3, 3), c2: pane("gold", 5, 12, 3, 3, 3), c3: pane("leaf", 9, 12, 3, 3, 3), c4: pane("sapphire", 13, 12, 3, 3, 3) },
    tracks: { letter: "0|2 !|4 ruby|8 !|10 gold|14 !|16 leaf|20 !|22", c1: "0|2 y-2|4 y-1|6", c2: "0|8 y-2|10 y-1|12", c3: "0|14 y-2|16 y-1|18", c4: "0|20 y-2|22 y-1|24" },
  },
  fontsize: { fx: "twinkle 6 2,6 ruby 2 | twinkle 18 10,2 paper 2", tracks: { small: "@2,13 0|4 w1.3 h1.3 cut|6 w1.6 h1.6 cut|14 w1.3 h1.3 cut|16", big: "@11,12 0|4 w.8 h.8 cut|6 w.55 h.55 cut|14 w.8 h.8 cut|16" } },
  unlink: { fx: "hit 8 8,8 5 | bits 10 8,8 steel", tracks: { a: "0|2 x1 y-1|4 x1 y-1 j.5|8 x-2 y2 cut|12 x-2 y2|14 x-1 y1|16", b: "0|2 x-1 y1|4 x-1 y1 j.5|8 x2 y-2 cut|12 x2 y-2|14 x1 y-1|16", "a b": "0|8 !|10|16" } },
  resize: { fx: "twinkle 10 14,14 ruby 2 | hit 10 1,1 paper 2", tracks: { pic: "@1,1 0|2 w.75 h.75 cut|4 w.5 h.5 cut|6 w1 cut|8 w1.4 h1.4 cut|10 w1.65 h1.65 cut|16 w1.4 h1.4 cut|18", grip: "0|2 x-2 y-2|4 x-4 y-4|6|8 x3 y3 cut|10 x5 y5 cut|16 x3 y3 cut|18" } },
  rotate: { fx: "ring 10 8,8 sapphire 9", tracks: { "card turn": "@7.5,8 0|2 r-10|4 r-10|6 r90 cut|8 r180 cut|10 r270 cut|12 r360 cut|14 r360", card: "0|12 !|14" } },
  flip: { fx: "twinkle 12 13,9 paper 2", tracks: { r: "@8,8 0|2 w.7 cut|4 w.3 cut|6 s0|12 w.3|14 w.7 cut|16", l: "@8,8 0|6 w.7 cut|8 w.3 cut|10 w.7 cut|12|16", "l r": "0|14|16 y0", mid: "0|6 l2|8|12 l2|14" } },
  drag: { fx: "dust 16 8,15 4", tracks: { "d0 d1": "0|2 y1|4 x1 y-1|6 x3 y-1|8 x3 y-1|10 x-3 y-1|14 x-3 y-1|16 y1|18", "d2 d3": "0|2 y1|6 x1 y-1|8 x3 y-1|12 x-3 y-1|14 x-3 y-1|16 y1|18", "d4 d5": "0|2 y1|8 x1 y-1|10 x2 y-1|14 x-3 y-1|16 y1|18" } },
};
