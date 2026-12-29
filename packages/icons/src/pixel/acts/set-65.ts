import type { Act } from "../act";
import { d, s } from "../art/kit";

export const set65: Record<string, Act> = {
  travel: { fx: "dust 4 2,15 4 | dust 12 14,15 4", tracks: { all: "0|2 x-2|4 x-2|6 x0 y-1|8 x1|10 x2 y-1|12 x3|14 x1|16|20", wheels: "0|6 y1|8|10 y1|12|20", grip: "0|2 y2|4 y2|6 y-1|8|20", s1: "0|12 !|14|20", s2: "0|14 !|16|20" } },
  rain: { fx: "dust 4 5,2 sapphire 3 | dust 7 11,2 sapphire 3 | dust 10 4,3 sapphire 3 | dust 13 12,3 sapphire 3", extra: { p: d("sapphire", 5, -2, "5/4"), q: d("sapphire", 11, -2, "5/4"), r: d("gem", 3, -1, "5/4"), t: d("gem", 13, -1, "5/4") }, tracks: { p: "2|3 y2|4 y3|5", q: "5|6 y2|7 y3|8", r: "8|9 y2|10 y4|11", t: "11|12 y2|13 y4|14", top: "0|4 y1|5|7 y1|8|10 y1|11|13 y1|14|18", pole: "0|18" } },
  night: { fx: "twinkle 10 10,4 gold 5", extra: { tail: d("sapphire", 11, 0, "..5/.4./3..") }, tracks: { star: "0|2 s0|4 x4 y-4|6 x2 y-2|8 !|10 gold|12 sapphire|18", tail: "4 x3 y-3|6 x1 y-1|8|9", dot: "0|2 s0|12 !|14|16 !|18", moon: "0|8 l1|10|18" } },
  streak: { fx: "boom 6 8,8 ruby 5 | rise 8 8,2 gold 4", tracks: { out: "@b 0|2 h.6 cut|4 h.35 cut|6 h.7 cut !|8 h1 cut|10 x1 k-1 cut|12 k1 x-1 cut|14 cut|18", inn: "@b 0|2 h.6 cut|4 h.35 cut|6 h.7 cut|8 h1 cut|10 k1 cut|12 k-1 cut|14 cut|18", core: "0|8 !|10|18" } },
  trophy: { fx: "zap 4 8,0 gold 3 | bits 6 8,3 pink 7 | twinkle 12 5,4 gold 3", tracks: { all: "0|2 y1|4 y-2|6 y-3|8 y-3|10 y1|12|20", cup: "0|6 !|8 g|14|20", ears: "0|6 l1|8|20" } },
  games: { fx: "hit 10 11,6 gold 5", tracks: { cross: "0|2 x-1|4|6 x1|8|20", r: "0|2 !|4|10 !|12|20", y: "0|4 !|6|10 !|12|20", b: "0|6 !|8|10 !|12|20", g: "0|8 !|10 !|12|20", all: "0|10 x1|11 x-1|12 x1|13 x-1|14|20" } },
  battery: { fx: "zap 8 7,2 gold 4 | ring 16 7,7 leaf 9", tracks: { fill: "@l 0|2 a.6 cut|4 a.25 cut ruby|6 a.25 ruby l3|7 a.25 ruby|8 a.25 ruby|9 leaf a.25|10 a.6 cut|14 a1 cut !|16|20", "shell nub": "0|8 l1|10|14 l1|16|20" } },
  plant: { fx: "dust 4 8,9 sapphire 3 | hit 14 8,3 pink 5", extra: { _drop: s("sapphire", 7, 2, "#./##/##") }, tracks: { _drop: "1 y-3|2 y-1|4 y4|5", leaves: "@8,10 0|1 s0|6 h.3 w.3 cut|8 h.6 w.6 cut|10 cut|20", "flower eye": "0|1 s0|12 y1|14 !|16|20", pot: "0|4 y1|6|20" } },
  pets: { fx: "twinkle 8 14,2 gold 2", tracks: { eyes: "@c 0|2 h.5 cut l2|4 cut|10 h.5 cut l2|12 cut|18", ears: "0|6 y1|8|18", whisk: "0|4 y-1|6 y1|8 y-1|10|18", "nose muzzle": "0|4 y-1|6|8 y-1|10|18", "face ears+ marks eyes+ whisk+ nose+ muzzle+": "0|6 x-1|8|18" } },
  health: { fx: "hit 6 8,9 leaf 7 | rise 8 8,4 leaf 5", tracks: { all: "0|2 y1|4 y-2|6 y1|8|20", cross: "0|6 l1|8 leaf|14 leaf|16 ruby|20", grip: "0|4 y1|6|20" } },
};
