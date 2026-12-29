import type { Act } from "../act";
import { disc } from "../art/kit";

export const set54: Record<string, Act> = {
  add: { fx: "hit 8 8,8 leaf 6 | rise 10 8,3 leaf 5", tracks: { plus: "@7.5,7.5 0|2 h.35 cut|4 h.35 w1.1 cut|6 h.7 cut|8 h1.1 cut !|10|18" } },
  remove: { fx: "puff 8 3,8 ruby 3 | puff 8 13,8 ruby 3", tracks: { bar: "@c 0|2 w1.1 cut|4 w1.1|6 w.6 cut|8 w.3 cut|10 w.3 j.4|12 w1.1 cut !|14|18" } },
  done: { fx: "hit 10 12,4 leaf 5", tracks: { tick: "@l 0|2 a.15|4 a.3|6 a.45|8 a.75|10 a1 !|12|18" } },
  more: { tracks: { a: "0|2 y-2|4 y-2 l1|6|18", b: "0|2|4 y-2|6 y-2 l1|8|18", c: "0|4|6 y-2|8 y-2 l1|10|18" }, fx: "dust 6 3,11 sapphire 3 | dust 8 8,11 amethyst 3 | dust 10 13,11 pink 3" },
  filter: {
    fx: "winddown 14 8,14 gold",
    extra: { _a: disc("ruby", 4, -1, 3), _b: disc("gold", 8, -1, 3), _c: disc("leaf", 6, -1, 3) },
    tracks: { _a: "2 y-3|4 y0|6 y3 x1|8 y5 x2|9", _b: "4 y-3|6 y0|8 y3 x-1|10 y8 x-2|12 y12 x-2|14 y15 x-2|15", _c: "6 y-3|8 y0|10 y3|12 y5|13", "cone rim": "0|6 y1|8|10 y1|12|18" },
  },
  sort: { fx: "windup 4 4,14 sapphire | winddown 4 11,1 ruby", tracks: { up: "0|2 y2|4 y-1|6 y-1|8 y1|10 y-1|12|18", down: "0|2 y-2|4 y1|6 y1|8 y-1|10 y1|12|18" } },
  adjust: { fx: "hit 6 10,6 ruby 3 | hit 10 4,9 leaf 3 | hit 14 10,13 sapphire 3", tracks: { a: "0|4 x3|6 x5 !|14 x5|16 x2|18|20", b: "0|6|8 x-4|10 x-6 !|14 x-6|16 x-2|18|20", c: "0|10|12 x2|14 x4 !|16 x2|18|20" } },
  undo: { fx: "windleft 6 15,4 sapphire", tracks: { arrow: "@7.5,7.5 0|2 r25 cut|4 r40 cut|6 r-20 cut|8 r-28|10 r8 cut|12|18" } },
  redo: { fx: "windright 6 1,4 amethyst", tracks: { arrow: "@7.5,7.5 0|2 r-25 cut|4 r-40 cut|6 r20 cut|8 r28|10 r-8 cut|12|18" } },
  pin: { fx: "hit 8 8,15 5 | dust 10 8,15 5", tracks: { "needle head": "0|2 y-3|4 y-4|6 y-4|8 y1|10|18", head: "0|8 y1|10|18" } },
};
