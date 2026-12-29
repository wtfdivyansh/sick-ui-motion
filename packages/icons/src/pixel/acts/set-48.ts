import type { Act } from "../act";
import { box, d, s } from "../art/kit";
import { slash } from "./shapes";

export const set48: Record<string, Act> = {
  team: { fx: "puff 4 3,6 copper 3 | puff 8 13,6 clay 3", tracks: { "l lb": "0|2 x4 s0|4 x2|6 x-1|8|18", "r rb": "0|2 x-4 s0|8 x-2|10 x1|12|18", "head hair body": "0|2 y1|4 y0|6 y-1|8|10 y-1|12|18" } },
  dislike: { fx: "hit 8 8,14 5", tracks: { "hand cuff": "0|2 y-2|4 y-2|6 y2|8 y2|10 y-1|12|18", hand: "0|8 !|10|18" } },
  mention: { fx: "windright 6 1,3 sapphire | hit 12 8,8 sapphire 5", tracks: { ring: "@7.5,7.5 0|2 w.7 h.7 r-90 cut|4 w.7 h.7 r-180 cut|6 w.85 h.85 r-270 cut|8 r-330 cut|10 cut|12 !|14|18" } },
  hashtag: { fx: "hit 10 8,7 5", draw: { a: box("amethyst", 4, 1, 2, 13), b: box("amethyst", 10, 1, 2, 13), c: box("pink", 1, 4, 14, 2), e: box("pink", 1, 9, 14, 2) }, tracks: { a: "@t 0|2 b0 s0|4 b.5|6 b1|18", b: "@b 0|2 b0 s0|4 b-.5|6 b-1|18", c: "@l 0|2 s0|6 a.4|8 a1|18", e: "@r 0|2 s0|6 a-.4|8 a-1|18", "a b c e": "0|10 !|12|18" } },
  quote: { fx: "dust 6 4,14 sapphire 3 | dust 12 12,14 sapphire 3", tracks: { a: "0|2 y-3 s0|4 y-3|6 y1|8|18", b: "0|2 y-3 s0|10 y-3|12 y1|14|18" } },
  flag: {
    fx: "dust 4 3,15 4 | windright 8 5,12 ruby",
    art: { f1: s("ruby", 5, 2, "........###/.....######/.#########./##########./##########./######...../###......../#.........."), f2: s("ruby", 5, 2, "###......../#####....../########..#/###########/###########/...########/......#####/.........#.") },
    tracks: { "pole cloth": "0|2 y-3|4 y1|6|18", cloth: "0|2 #f1|6 #f2|8 #f1|10|12 #f2|14 #f1|16|18" },
  },
  emoji: { fx: "twinkle 10 12,4 paper 2", art: { flat: d("coal", 5, 10, "222222"), wide: d("coal", 4, 9, "22222222/.222222./..2222..") }, tracks: { mouth: "0|2 #flat|8 #wide|14|18", "a b": "0|4 b.4|6|8 y-1|10 b.4 y-1|12 y-1|14|18", face: "0|2 y0|8 l1|10|18" } },
  block: { fx: "hit 10 8,8 ruby 6", tracks: { bar: "@7.5,7.5 0|2 s0|4 r90 cut|6 r60 cut|8 r30 cut|10 ! r0 cut|12|18", "face hole": "0|2 y0|10 x1|11 x-1|12|18" } },
  mutechat: { fx: "hit 10 8,8 ruby 5", parts: { bar: slash() }, tracks: { dots: "@l 0|2 a.35|4 a.7|6 a1|8 a1 l-1|18 l-1|20", bubble: "0|2 y-1|4|6 y-1|8|10 y1|12|20", bar: "@t 0|2 b0 s0|8 b.4|10 b1 !|12|20" } },
  poll: { fx: "hit 10 13,8 leaf 4", tracks: { a: "@l 0|2 a.1|4 a.4|6 a.9|8 a1|18", b: "@l 0|2 a.1|4 a.3|6 a.6|8 a.85|10 a1 !|12|18", c: "@l 0|2 a.15|4 a.6|6 a1|18" } },
};
