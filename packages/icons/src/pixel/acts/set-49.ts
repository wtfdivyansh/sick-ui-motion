import type { Act } from "../act";
import { d, disc, s } from "../art/kit";

export const set49: Record<string, Act> = {
  pill: { fx: "bits 6 8,8 gold 5", extra: { _p: disc("gold", 6, 6, 3), _q: disc("sapphire", 8, 8, 3) }, tracks: { a: "0|2 x-1 y1|4 x-2 y2|10 x-2 y2|12 x1 y-1|14|18", b: "0|2 x1 y-1|4 x2 y-2|10 x2 y-2|12 x-1 y1|14|18", _p: "4|6 y-1|8 y1|10|12", _q: "4|6 y1|8 y-1|10|12" } },
  bandage: { fx: "hit 8 8,8 copper 5 | twinkle 14 12,4 paper 2", tracks: { "strip pad holes": "@7.5,7.5 0|2 x-1 y-3 r25 cut|4 x-1 y-3 r25|6 y1 cut|8 !|10|18" } },
  pulse: { fx: "ring 4 8,8 ruby 9 | ring 12 8,8 ruby 9", tracks: { heart: "@c 0|2 w.85 h.85 cut|4 w1.1 h1.1 cut|6|10 w.85 h.85 cut|12 w1.1 h1.1 cut|14|18", line: "@l 0|2 a0|4 a.3|6 a.55|8 a.8|10 a1|18" } },
  fitness: { fx: "dust 12 3,14 4 | dust 12 13,14 4 | sweat 6 8,2 gem", tracks: { "rod l1 l2 r1 r2": "0|2 y1|4 y-1|6 y-3|7 y-2|8 y-3|10 y-3|12 y1|14|18", "l1 l2": "0|12 x-1|14|18", "r1 r2": "0|12 x1|14|18" } },
  water: { fx: "dust 6 7,14 sapphire 6 | ring 8 7,14 sapphire 6", tracks: { drop: "@b 0|2 y-5|4 y-1|6 y1 h.7 w1.2 cut|8 y0 h1.1 cut|10|18", glint: "0|2 y-5|4 y-1|6 s0|10|18" } },
  glasses: { fx: "twinkle 12 4,8 paper 3 | twinkle 14 13,8 paper 3", tracks: { all: "0|2 y-3|4 y-2|6 y1|8|18", "gl gr": "0|2 g-1|8 g2|10 g5|12 g8|14|18" } },
  medicine: { fx: "bits 6 8,4 leaf 4 | hit 12 8,3 4", extra: { _p: disc("leaf", 5, 2, 4), _q: disc("sapphire", 8, 2, 4) }, tracks: { cap: "0|2 y-2|4 y-4|10 y-4|12 y1|14|18", "body label cross": "0|4 x-1|6 x1|8 x-1|10|12 y1|14|18", _p: "4 y3|6 y0|8 y-1|10 y3|12", _q: "4 y3|6 y1|8 y-1|10 y3|12" } },
  lamp: { fx: "twinkle 4 8,10 gold 2", extra: { _beam: d("gold", 1, 8, "...6.6.6.6.../..6.6.6.6.6../..6.6.6.6.6../.6.6.6.6.6.6./.6.6.6.6.6.6./6.6.6.6.6.6.6") }, tracks: { cord: "0|2 y2|4 y2|6|14 y2|16|20", shade: "0|2 l-2|4 !|6 l1|14 l-2|16 l-2|18|20", _beam: "4|14" } },
  couch: { fx: "dust 6 8,15 7", extra: { hd: disc("bone", 6, -1, 5), bd: s("sapphire", 5, 4, ".####./######/######") }, tracks: { hd: "2 y-4|4 y-1|6 y2|8 y1|14 y1|16 y-3 d.5|18", bd: "2 y-4|4 y-1|6 y2|8 y1|14 y1|16 y-3 d.5|18", "seat l r feet": "0|6 y1|8|18" } },
  power: { fx: "hit 4 8,3 leaf 4 | ring 10 8,8 leaf 9", tracks: { ring: "@t 0|2 steel l-2|4 steel l-1|6 leaf l-1|8 leaf l1|10 leaf !|12|18", stem: "0|2 steel y1|4 leaf ! y1|6 leaf|18" } },
};
