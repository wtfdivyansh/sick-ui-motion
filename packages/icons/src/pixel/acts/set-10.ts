import type { Act } from "../act";
import { pane } from "../art/kit";

export const set10: Record<string, Act> = {
  selectarrows: { fx: "windup 2 8,7 sapphire | winddown 10 8,9 sapphire", tracks: { a: "0|2 y-2 !|4 y-2|8|18", b: "0|10 y2 !|12 y2|16|18" } },
  morevertical: { fx: "ring 2 8,2 sapphire 4 | ring 6 8,8 sapphire 4 | ring 10 8,14 sapphire 4", tracks: { a: "0|2 !|4 x1|6|16", b: "0|6 !|8 x1|10|16", c: "0|10 !|12 x1|14|16" } },
  arrowupright: { fx: "puff 6 3,13 3 | twinkle 12 13,3 paper 2", extra: { _g: "a", _h: "a" }, tracks: { a: "0|2 x-2 y2|4 x-2 y2 j.5|6 x2 y-2 cut|10 x2 y-2|12 x1 y-1|14", _g: "6 d.6|8 d.3|10 d.1|11", _h: "6 x-2 y2 d.3|8 x-2 y2 d.15|10" } },
  lastpage: { fx: "windright 4 1,8 sapphire | hit 6 11,8 5 | bits 8 12,8 amethyst 3", tracks: { a: "0|2 x-2|4 x-2|6 x2 cut|8 x2|10 x-1|12|16", wall: "0|6 !|8 x1 j.5|14|16" } },
  firstpage: { fx: "windleft 4 15,8 sapphire | hit 6 5,8 5 | dust 8 3,14 2", tracks: { a: "0|2 x2|4 x2|6 x-2 cut|8 x-2|10 x1|12|16", wall: "0|6 !|8 x-1|10 x-1|12 y1|14|16" } },
  sortdescending: { fx: "twinkle 14 14,3 paper 2", tracks: { a: "@l 0|2 w.3 cut|4 w.7 cut|6 w.15 cut|8 !|10|18", b: "@l 0|2 w1.4 cut|4 w.4 cut|6 w1.4 cut|10 !|12|18", c: "@l 0|2 w.4 cut|4 w2.3 cut|6 w1.7 cut|8 w2.3 cut|12 !|14|18", e: "@l 0|2 w5 cut|4 w3 cut|6 w7 cut|10 w4 cut|14 !|16|18", arrow: "0|6 y-1|8 y1|14 y1|16" } },
  filterlines: {
    fx: "hit 4 4,2 leaf 2 | hit 6 12,2 gold 2 | bits 4 4,1 leaf 2 | twinkle 16 8,15 ruby 2",
    extra: { x: pane("leaf", 4, 0, 2, 2, 4), y: pane("gold", 11, 0, 2, 2, 4), z: pane("ruby", 7, 0, 2, 2, 4) },
    tracks: { x: "0 y-3|4 y0 lin|6 x-2 y-1|8 x-3 y1 d.5|10", y: "0 y-5|6 y0 lin|8 x2 y-1|10 x3 y1 d.5|12", z: "2 y-3|6 y2|10 y7|14 y12 lin|16 y14 d.5|18", a: "0|4 !|6 x-1|8|18", b: "0|10 l1|12|18", c: "0|14 l1|16|18" },
  },
  sortascending: { fx: "twinkle 14 14,12 paper 2", tracks: { a: "@l 0|2 w6 cut|4 w3 cut|6 w5 cut|8 !|10|18", b: "@l 0|2 w.4 cut|4 w2 cut|6 w.7 cut|10 !|12|18", c: "@l 0|2 w1.3 cut|4 w.4 cut|6 w1.3 cut|8 w.2 cut|12 !|14|18", e: "@l 0|2 w.3 cut|4 w.8 cut|6 w.15 cut|10 w.5 cut|14 !|16|18", arrow: "0|6 y1|8 y-1|14 y-1|16" } },
  arrowdownright: { fx: "hit 8 14,14 sapphire 4 | dust 8 12,15 3", tracks: { a: "@8,8 0|2 r-45 cut|4 r-45 x-1|6 r-45 x1|8 x1 y1 cut|10 x1 y1 j.5|12|16" } },
  doublechevrondown: { fx: "winddown 6 8,1 sapphire | dust 8 8,15 5", tracks: { a: "0|2 y-1|4 y-1|6 y3 cut|8 y1|10|16", b: "0|2 y-1|6 y-1|8 y2 ! cut|10 y1|12|16" } },
};
