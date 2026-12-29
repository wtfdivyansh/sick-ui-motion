import type { Act } from "../act";
import { d } from "../art/kit";

export const set44: Record<string, Act> = {
  braces: { fx: "hit 8 7,8 gold 4", tracks: { a: "0|2 x1|4 x2|6 x2|8 x-1|10|18", b: "0|2 x-1|4 x-2|6 x-2|8 x1|10|18", dots: "0|2 s0|6|8 !|10|12 y-1|14|18" } },
  crop: { fx: "hit 10 8,8 5", tracks: { a: "0|2 x-1 y1|4 x-2 y2|8 x-2 y2|10 x1 y-1|12|18", b: "0|2 x1 y-1|4 x2 y-2|8 x2 y-2|10 x-1 y1|12|18", "pic sun hill": "0|10 !|12|18" } },
  dropper: { fx: "windup 6 3,14 ruby | hit 14 2,14 ruby 3", tracks: { bulb: "0|2 x-1 y1|4 x-1 y1|6|12 x-1 y1|14|18", ink: "@b 0|2 s0|6 b-.3|8 b-.65|10 b-1|12 b-1|18", drop: "0|2 s0|12 x1 y-1|14 !|16|18" } },
  zoomin: { fx: "hit 6 6,6 gem 6", tracks: { "ring glass sign handle": "@6,6 0|2 w.85 h.85 cut|4 w.85 h.85|6 w1.2 h1.2 cut|8 w1.2 h1.2|12 w1.1 h1.1 cut|14|18", sign: "0|6 !|8|18" } },
  zoomout: { fx: "ring 6 6,6 ruby 4", tracks: { "ring glass sign handle": "@6,6 0|2 w1.15 h1.15 cut|4 w1.15 h1.15|6 w.7 h.7 cut|8 w.7 h.7|12 w.85 h.85 cut|14|18", sign: "0|6 !|8|18" } },
  align: { fx: "hit 6 3,3 sapphire 2 | hit 10 3,8 sapphire 2 | hit 14 3,13 sapphire 2", tracks: { a: "0|2 x3|4 x3|6 !|8|20", b: "0|2 x4|8 x4|10 !|12|20", c: "0|2 x2|12 x2|14 !|16|20", edge: "0|6 x-1|8|10 x-1|12|14 x-1|16|20" } },
  bold: { fx: "charge 4 8,8 sapphire 7 | hit 8 8,8 sapphire 6", art: { thin: d("sapphire", 4, 3, "444444./4.....4/4.....4/4.....4/444444./4.....4/4.....4/4.....4/444444.") }, tracks: { b: "0|2 #thin|6 #thin j.5|8 !|10|18" } },
  italic: { fx: "windright 6 1,4 amethyst", tracks: { i: "@b 0|2 k-2|4 k-3|6 k1|8 k1|10|18" } },
  underline: { fx: "hit 8 14,14 ruby 3", tracks: { line: "@l 0|2 a0|4 a.35|6 a.7|8 a1 !|10|18", u: "0|2 y1|4|8 y-1|10|18" } },
  highlight: { fx: "bits 12 14,9 gold 3", tracks: { "pen tip": "0|2 x-7 y-1|4 x-7|6 x-3|8 x1|10 x5|12 x2 y-1|14|18", glow: "@l 0|2 a0|4 a.1|6 a.4|8 a.7|10 a1|18" } },
};
