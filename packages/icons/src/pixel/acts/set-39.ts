import type { Act } from "../act";
import { d, pane } from "../art/kit";

export const set39: Record<string, Act> = {
  door: { fx: "dust 14 8,15 6", extra: { light: pane("gold", 5, 2, 7, 13, 6) }, parts: {}, tracks: { light: "2 s0|14", "leaf a b knob": "@4,8 0|2 w.75 cut|4 w.4 cut|6 w.25 cut|10 w.25|12 w.6 cut|14 ! w1 cut|16|18", hole: "0|4 gold l3|12|14|18" } },
  restaurant: { fx: "hit 8 8,4 5", tracks: { fork: "@b 0|2 x-1 r-8 cut|4 x-1|6 x1 r8 cut|8 x2 r15 cut !|10 x-1|12|18", knife: "@b 0|2 x1 r8 cut|4 x1|6 x-1 r-8 cut|8 x-2 r-15 cut !|10 x1|12|18" } },
  cleanup: { fx: "dust 4 3,14 6 | dust 10 13,14 6", tracks: { all: "@8,1 0|2 r18 cut|4 r-18 cut|6 r-18|8 r18 cut|10 r18|12 r-10 cut|14|20", brush: "@t 0|4 k1|6|8 k-1|10|18|20" } },
  cookie: { fx: "bits 4 12,4 clay 5 | bits 10 12,4 clay 4", extra: { bite: d("coal", 11, 0, "1") }, tracks: { "dough a b c e f": "0|2 y-1|4 x-1 !|6|8 y-1|10 x-1 !|12|18", bite: "2 s0|4 s0|6" } },
  construction: { fx: "ring 2 4,2 ruby 4 | ring 6 12,2 ruby 4 | ring 10 4,2 ruby 4 | ring 14 12,2 ruby 4", tracks: { a: "0|2 !|4 l2|6 l-1|10 !|12 l2|14 l-1|16|18", b: "0|2 l-1|6 !|8 l2|10 l-1|14 !|16 l1|18", bands: "0|2 l1|4|18" } },
  feather: {
    extra: { ink: d("coal", 1, 13, "11.11.111.11/..1..1...1..") },
    tracks: { "barb stem": "0|2 y1|4 x1 y-1|6 x2 y1|8 x3 y-1|10 x4 y1|12 x1 y-1|14|20", ink: "@l 2 a0|4 a.2|6 a.5|8 a.75|10 a1|14|16 d.5|18" },
  },
  microscope: { fx: "twinkle 10 8,10 gem 3", tracks: { "tube nose": "0|2 y1|4 y-1|6 y1|8|18", knob: "0|2 l2|4|6 l2|8|18", stage: "0|10 !|12 l1|14|18" } },
  hexagon: { fx: "twinkle 12 12,4 paper 2", tracks: { a: "@c 0|2 w.7 cut|4 w.25 cut|6 w.7 cut|8 w1 cut|10 g8|12 g15|14 g22|16" } },
  barchart: { fx: "dust 6 3,14 gem 3 | hit 10 8,2 sapphire 4", tracks: { a: "@b 0|2 b-.2|4 b-.7|6 b-1 !|8|18", b: "@b 0|2 b-.1|6 b-.4|8 b-.75|10 b-1 !|12|18", c: "@b 0|2 b-.15|8 b-.5|10 b-.8|12 b-1 !|14|18" } },
  spreadsheet: {
    extra: { pick: pane("sapphire", 2, 6, 3, 2, 5) }, fx: "twinkle 12 12,13 leaf 2",
    tracks: { pick: "2|4 x4|6 x4 y3|8 x4 y6|10 x8 y6 l1|12 x8 y6 l1|14 x8 y6 d.5|16", top: "0|12 !|14|18" },
  },
};
