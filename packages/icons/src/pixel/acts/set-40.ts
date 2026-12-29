import type { Act } from "../act";
import { d } from "../art/kit";

export const set40: Record<string, Act> = {
  trendingdown: { fx: "hit 8 13,12 ruby 5 | dust 10 12,15 ruby 5", tracks: { a: "@l 0|2 a.2 cut|4 a.45 cut|6 a.7 cut|8 a1 cut !|10 y1|12|18" } },
  presentation: { fx: "winddown 4 8,4 paper | twinkle 14 11,3 amethyst 2", tracks: { sheet: "@t 0|2 b.1|4 b.6|6 b1|18", a: "@b 0|2 s0|6 b-.4|8 b-1 !|10|18", b: "@b 0|2 s0|8 b-.4|10 b-1 !|12|18", c: "@b 0|2 s0|10 b-.4|12 b-1 !|14|18", legs: "0|6 y1|8|18" } },
  areachart: { fx: "windright 4 1,7 sapphire | twinkle 12 14,2 paper 2", tracks: { a: "@l 0|2 a.2|4 a.45 cut|6 a.75 cut|8 a1 cut|18", b: "@l 0|2 s0|4 a.2 cut|6 a.45 cut|8 a.75 cut|10 a1 cut|18", "a b": "0|12 l1|14|18" } },
  gantt: { fx: "hit 14 14,11 leaf 4", tracks: { a: "@l 0|2 a.2|4 a.6|6 a1 !|8|18", b: "@l 0|2 s0|6 a.2|8 a.6|10 a1 !|12|18", c: "@l 0|2 s0|10 a.2|12 a.6|14 a1 !|16|18" } },
  vectordatabase: {
    fx: "hit 8 5,3 amethyst 3 | hit 8 12,3 gold 3 | dust 14 8,15 gem 7",
    tracks: { a: "0|4 x2 y1|6 x3 y1|8 x3 y1 !|10|12 x3 y6 s0|16 d.5|18|20", b: "0|4 x-1 y1|6 x-2 y1|8 !|10 x-2 y1|12 x-2 y7 s0|16 d.5|18|20", c: "0|4 y-1|6 x1 y-1|8 !|10 x1 y-1|12 x1 y3 s0|16 d.5|18|20", x: "0|4 x1 y1|6 x2 y1|8 !|10 x2 y1|12 x2 y7 s0|16 d.5|18|20", y: "0|4 x-1 y1|6 x-2 y2|8 !|10 x-2 y2|12 x-2 y8 s0|16 d.5|18|20", z: "0|4 x-1 y-1|6 x-1 y-1|8 !|10 x-1 y-1|12 x-1 y3 s0|16 d.5|18|20", "drum rings": "0|12 y1|14|20", rings: "0|14 l2|16|20" },
  },
  laptop: {
    extra: { p: d("gem", 5, 4, "555"), q: d("pink", 5, 6, "44444"), r: d("gold", 5, 8, "55555.") },
    fx: "hit 2 8,11 paper 4",
    tracks: { p: "@l 2 a.3|4 a1|16 d.4|18", q: "@l 4 a0|6 a.5|8 a1|16 d.4|18", r: "@l 8 a0|10 a.4|12 a1|16 d.4|18", pad: "0|2 y1|4|6 l2|8|10 l2|12|18", screen: "0|2 l1|4|18" },
  },
  palette: { fx: "hit 4 4,8 ruby 3 | hit 8 6,5 gold 3 | hit 12 11,8 sapphire 3", tracks: { "brush tip": "0|2 x-3 y0|4 x-4 y2|6 x-2 y-2|8 x-2 y0|10 x1 y-1|12 x3 y2|14|18", tip: "0|4 ruby|8 gold|10 gold|12 sapphire|14 sapphire|16 ruby|18", a: "0|4 !|6|18", b: "0|8 !|10|18", e: "0|12 !|14|18" } },
  cloud: { fx: "windleft 4 15,6 steel | windleft 10 15,9 steel", tracks: { near: "0|2 x1|4 x-2|6 x-2|8 x-1 y-1|10 x1|12 x1|14|18" } },
  sticky: { fx: "hit 6 7,2 gold 4", tracks: { "note text": "@8,2 0|2 y-2 r5 cut|4 y-3 r5|6 y1 cut|8|10 k1|12 k-1|14|18", text: "@l 0|2 a1|6 a1|18" } },
  cursor: { fx: "hit 8 4,3 5", tracks: { arrow: "@4,3 0|2 x2 y1|4 x4 y2|6 x-1 y-1|8 w.85 h.85 cut !|10|18" } },
};
