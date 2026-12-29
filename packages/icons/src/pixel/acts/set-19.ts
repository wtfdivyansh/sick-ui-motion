import type { Act } from "../act";
import { box, pane } from "../art/kit";

export const set19: Record<string, Act> = {
  clipboardcheck: { fx: "hit 12 8,9 leaf 5 | dust 4 8,15 6", tracks: { "board sheet clip": "0|2 y-1|4 y1|6|18", tick: "@l 0|2 s0|6 a.25|8 a.5 cut|10 a.75 cut|12 a1 cut|18", board: "0|12 l1|14|18", clip: "0|2 y-2|4 y1|6|18" } },
  editfile: { fx: "bits 6 7,4 steel 2 | bits 10 8,7 steel 2 | twinkle 16 7,10 sapphire 2", tracks: { text: "@l 0|2 a0|4 a.5|6 a1|20", more: "@l 0|2 a0|8 a.5|10 a1|20", ink: "@l 0|2 a0|12 a0|14 a.5|16 a1|20", "pen tip": "0|2 x-4 y-6|4 x-2 y-6|6 x0 y-6|8 x-3 y-3|10 x1 y-3|12 x-4|14 x-1|16|18 y-1|20" } },
  movetofolder: { fx: "dust 10 8,14 7 | twinkle 14 10,9 paper 2", extra: { _doc: box("paper", 4, 0, 7, 8, 0) }, tracks: { _doc: "2 y-7 x-2|4 y-4 x-1|6 y-3|8 y1|10 y5|12", front: "0|6 y1|8 y1|10|18", arrow: "0|6 x-2|8 x-1|10 x1|12|18", back: "0|10 !|12|18" } },
  audiofile: { fx: "twinkle 4 12,4 amethyst 2 | twinkle 10 4,5 amethyst 2", tracks: { note: "@8,13 0|2 y-1|4 y-1 k1|6|8 y-1|10 y-1 k-1|12|14 l1|16|18", page: "0|6 y1|8|12 y1|14|18" } },
  videofile: { fx: "ring 6 7,10 ruby 6 | ring 14 7,10 ruby 6", extra: { rec: pane("ruby", 5, 8, 2, 2, 3) }, tracks: { rec: "4|8 s0|12|16 s0|18", cam: "0|2 x-1|4|8 x1|12|18", page: "0|4 l1|6|18" } },
  brokenimage: { fx: "zap 6 8,7 | hit 6 8,7 4 | bits 8 8,7 gem 4", tracks: { "left hill": "0|2 x1|6 x-1 y1|8 x-1 y1 j.5|12|18", "right hillb sun": "0|2 x-1|6 x1 y-1|8 x1 y-1 j.5|12|18", "left right": "0|6 !|8|18", sun: "0|8 y1|10 y4|12 y4 l-1|16|18" } },
  unarchive: { fx: "windup 6 8,14 copper | bits 6 8,4 gold 4 | dust 14 8,15 6", tracks: { lid: "@1,6 0|2 j.5|4 y-2|6 y-3 r-14 cut|10 y-3 r-14|12 y-1 cut|14 y1|16|18", crate: "0|2 j.5|4|14 y1|16|18", arrow: "0|2 y1|6 y-3|8 y-4|10 y-3|12 y-1|14|18" } },
  bookmarkadd: { fx: "windup 2 8,12 ruby | hit 10 8,7 paper 5", tracks: { mark: "@t 0|2 b.3|4 b.5|6 b.8|8 b1 y1|10|18", sign: "0|2 s0|10 !|12|18", "mark sign": "0|10 y1|12|18" } },
  duplicate: { fx: "charge 2 6,6 sapphire 7 | hit 8 10,10 sapphire 6", tracks: { "front sign": "0|2 x-4 y-4|4 x-4 y-4 !|6 x-2 y-2 d.5|8 !|10|16", sign: "0|2 s0|10|16", back: "0|4 !|6|16" } },
  unknownfile: { fx: "sweat 10 9,2 amethyst | twinkle 14 9,8 amethyst 2", tracks: { "hook": "0|2 y-1|4 s0|6 y0|8 s0|10 y-1|12|18", dot: "0|4 s0|6|8 s0|10 y1|12|18", page: "0|10 x-1|12 x1|14|18" } },
};
