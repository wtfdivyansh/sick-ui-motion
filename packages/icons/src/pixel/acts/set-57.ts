import type { Act } from "../act";
import { box, d, disc, s } from "../art/kit";

export const set57: Record<string, Act> = {
  home: { fx: "dust 6 8,14 7", extra: { p: disc("steel", 9, -1, 3), q: disc("steel", 10, -2, 3) }, tracks: { "roof chimney puff1": "0|2 y-3|4 y-3|6 y1|8|20", "walls door window": "0|6 y1|8|20", window: "0|8 gold !|10 gold|16 gold|18 gem|20", p: "8 y2|10 y0|12 y-1 d.6|14 d.3|16", q: "12 y2|14|16 y-1 d.6|18 d.3|20", puff1: "0|2 s0|18|20" } },
  search: { fx: "twinkle 12 6,5 paper 3", tracks: { "handle ring glass": "0|2 x4 y1|4 x5 y3|6 x1 y3|8 x-1 y1|10|18", glass: "0|10 g3|12 g6|14 g9|16|18" } },
  settings: {
    fx: "bits 8 8,8 steel 6",
    art: { half: s("steel", 2, 2, "..##....##../.####..####./.##########./..########../.####..####./###......###/###......###/.####..####./..########../.##########./.####..####./..##....##..") },
    tracks: { gear: "0|2 #half|4|6 #half|8|10 #half|12|14 #half|16|18" },
  },
  user: { fx: "twinkle 14 12,3 paper 2", extra: { hand: disc("bone", 12, 4, 4), arm: s("sapphire", 12, 8, "##./##./###/.##") }, tracks: { hand: "2 y4|4|6 x1|8 x-1|10 x1|12 x-1|14|16 y4", arm: "2 y3|4|14|16 y3", "body head hair eyes": "0|2 y1|4|18", eyes: "0|8 s0|9|18" } },
  bell: { fx: "ring 4 8,7 gold 9 | ring 10 8,7 gold 9", tracks: { bell: "@8,2 0|2 r14 cut|4 r-14 cut|6 r14 cut|8 r-14 cut|10 r9 cut|12 r-6 cut|14|18", clapper: "0|2 x-2|4 x2|6 x-2|8 x2|10 x-1|12 x1|14|18" } },
  mail: { fx: "hit 12 8,9 ruby 4", extra: { _letter: box("paper", 3, 3, 10, 7), _ink: d("sapphire", 5, 5, "333333/....../3333..") }, tracks: { "_letter _ink": "2 y3|4 y-2|6 y-4|8 y-4|10 y1|11 y3", "back front seal": "0|2 y1|4|10 y1|12|18", seal: "0|2 s0|12 !|14|18" } },
  heart: { fx: "ring 6 8,8 ruby 9 | rise 8 8,2 pink 6 | ring 14 8,8 ruby 9", tracks: { heart: "@8,8 0|2 w.85 h.85 cut|4 w.85 h.85|6 w1.1 h1.1 cut !|8 w1.1 h1.1|10 w.9 h.9 cut|12 w1.05 h1.05 cut|14|18" } },
  folder: { fx: "dust 12 8,14 6", extra: { p: d("sapphire", 6, 4, "3333/3333") }, tracks: { sheet: "0|2 y1|4 y-3|6 y-4|10 y-4|12 y1|14|18", front: "0|4 y1|10 y1|12|18", p: "4 y-1|6 y-2|10 y-2|11" } },
  lock: { fx: "hit 8 8,8 5", tracks: { shackle: "0|2 y-2|4 y-3|6 y-3|8 y1 !|10|18", "body hole": "0|8 y1|10|18", hole: "0|8 !|10|18" } },
  trash: { fx: "dust 12 8,14 leaf 6", extra: { _ball: disc("paper", 5, -2, 5) }, tracks: { "lid knob": "@13,4 0|2 y-1 r18 cut|4 y-2 r38 cut|10 y-2 r38|12 y1 cut|14|18", _ball: "4 x-3 y-3|6 x-2 y1|8 y5|10 y9|11", bin: "0|8 y1|10|12 y1|14|18" } },
};
