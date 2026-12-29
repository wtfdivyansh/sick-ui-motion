import type { Act } from "../act";
import { box, d, disc, pane } from "../art/kit";

export const set45: Record<string, Act> = {
  text: { tracks: { t: "@b 0|2 b0|4 b.0 s0|10 y1|12 !|14|20", caret: "0|2 x-11|4 x-11 s0|6 x-11|8 x-11 s0|10 x-11|12|14|16 s0|18|20" }, fx: "hit 12 6,8 sapphire 5" },
  nib: {
    fx: "bits 12 14,13 sapphire 3",
    extra: { path: d("sapphire", 1, 11, "..3333333333../.3..........3./3............3") },
    tracks: { path: "@l 2 a0|4 a.2|6 a.5|8 a.8|10 a1|14|16 d.4|18", "nib slit cap": "0|2 x-5 y1|4 x-4 y1|6 x-1 y0|8 x2 y0|10 x4 y1|12 x2 y-1|14|18", n1: "0|2 !|4|18", n2: "0|2 s0|10 !|12|18" },
  },
  eraser: { fx: "bits 4 4,12 pink 3 | bits 8 10,12 pink 3", tracks: { "rubber sleeve": "0|2 x-4 y1|4 x-1 y2|6 x-3 y1|8 x3 y2|10 x1 y1|12 x4 y2|14|20", mess: "@r 0|2|4 a-.7 cut|6 a-.6 cut|8 a-.3 cut|10 a-.25 cut|12 a0 cut|16 s0|18 d.5|20" } },
  browser: { extra: { load: pane("leaf", 1, 5, 14, 1, 4) }, fx: "puff 8 5,8 gem 2", tracks: { load: "@l 2 a.1|4 a.5|6 a.8|8 a1|10", "hero txt txt2": "0|2 s0|8 y1|10|18", txt: "0|8 s0|10|18", txt2: "0|10 s0|12|18", dots: "0|2 l-1|4|18" } },
  fullscreen: { fx: "windup 6 8,14 gem", tracks: { pic: "@c 0|2 w.7 h.7 cut|4 w.7 h.7|6 w1.7 h1.5 cut !|8 w1.7 h1.5|12 w1.4 h1.3 cut|14|18", a: "0|2 x1 y1|4 x1 y1|6 x-1 y-1|12|18", b: "0|2 x-1 y1|4 x-1 y1|6 x1 y-1|12|18", c: "0|2 x1 y-1|4 x1 y-1|6 x-1 y1|12|18", e: "0|2 x-1 y-1|4 x-1 y-1|6 x1 y1|12|18" } },
  delivery: { fx: "dust 4 2,14 5 | windright 6 -1,6 steel", tracks: { "box tape cab glass w1 w2": "0|2 x-1|4 x1|6 x2|8 x2|12 x1|14|18", "box tape cab+ glass+": "0|4 y-1|6|8 y-1|10|12 y-1|14|18", w1: "@c 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|10 r225 cut|12 r270 cut|14 cut|18", w2: "@c 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|10 r225 cut|12 r270 cut|14 cut|18" } },
  compass: { fx: "twinkle 14 11,3 paper 2", tracks: { "north south": "@7.5,7.5 0|2 r-60 cut|4 r40 cut|6 r120 cut|8 r80 cut|10 r-30 cut|12 r15 cut|14|18" } },
  basket: { fx: "dust 6 6,7 ruby 3 | dust 10 11,7 3", tracks: { "apple leaf": "0|2 y-6 s0|4 y-3|6 y1|8|18", milk: "0|2 y-6 s0|6 y-6|8 y-2|10 y1|12|18", "rim body weave": "0|6 y1|8|10 y1|12|18" } },
  like: { fx: "hit 8 9,2 5 | rise 10 13,3 3", tracks: { "hand folds cuff": "0|2 y2|4 y2|6 y-2|8 y-2|10 y1|12|18", hand: "0|2 b1|8 !|10|18" } },
  medical: { fx: "hit 8 8,9 ruby 6", extra: { _pill: box("leaf", 3, 0, 4, 6), _roll: disc("paper", 9, 1, 5) }, tracks: { grip: "0|2 y1|4 s0|14 y1|16|20", _pill: "4 y4|6 y1|10 y1|12 y4|14", _roll: "4 y4|6 y2|8 y0|10|12 y4|14", "body plate cross": "0|2 y1|4|14 y1|16|20", cross: "0|8 !|10|14 !|16|20" } },
};
