import type { Act } from "../act";
import { d } from "../art/kit";

export const set68: Record<string, Act> = {
  flower: { fx: "hit 10 8,7 gold 6", tracks: { stem: "0|1 s0|2 b-.3 cut|4 b-.7 cut|6 cut|18", petals: "@8,8 0|1 s0|6 w.35 h.35 cut|8 w.7 h.7 cut|10 cut !|12|18", seeds: "@8,8 0|1 s0|4 y2|6|18" } },
  mushroom: { fx: "dust 4 8,14 clay 6 | bits 8 8,2 gold 5", tracks: { "cap spots": "0|1 s0|2 y6 b.5|4 y4|6 y-1|8|18", stalk: "0|1 s0|4 b-.4 y0 cut|6 cut|18", spots: "0|8 !|10|18", cap: "0|6 l1|8|18" } },
  cactus: { fx: "sweat 6 8,3 gem | twinkle 12 9,2 pink 3", tracks: { "body needles arms bloom": "0|2 x1|3 x-1|4 x1|5 x-1|6|18", arms: "0|6 y-1|8 y-2|10 y-1|12|18", bloom: "@b 0|2 s0|10 h.5 cut|12 cut !|14|18", needles: "0|2 !|4|18", pot: "0|6 y1|8|18" } },
  tree: { fx: "dust 10 8,15 paper 7", extra: { a1: d("paper", 3, -2, "6...6..6/..6..6../6...6..6") }, tracks: { a1: "1|2 y1|4 y3|6 y5|8 y7|9", snow: "0|2 s0|4 b.3 cut|6 b.6 cut|8 cut|12|14|18", "pine trunk": "0|10 x-1|11 x1|12|18", "snow+": "0|10 !|12|18" } },
  mountain: { fx: "twinkle 12 4,4 paper 3", tracks: { sun: "0|2 y6 s0|4 y5|6 y3|8 y1|10|12 !|14|18", far: "0|2 l-2|6 l-1|10|18", peak: "0|2 l-1|10 l1|12|18", ice: "0|2 l-3|8 gold|10 gold !|12|18", mist: "0|2 x-1|6 x1|10 x-1|14|18" } },
  butterfly: { fx: "dust 4 8,14 pink 4", tracks: { left: "@7,8 0|2 w.5 cut y-1|4 w1 cut y-2|6 w.4 cut y-3|8 w1 cut y-3|10 w.4 cut y-2|12 w1 cut y-1|14 cut|18", right: "@9,8 0|2 w.5 cut y-1|4 w1 cut y-2|6 w.4 cut y-3|8 w1 cut y-3|10 w.4 cut y-2|12 w1 cut y-1|14 cut|18", spots: "@8,8 0|2 w.5 cut y-1|4 w1 cut y-2|6 w.4 cut y-3|8 w1 cut y-3|10 w.4 cut y-2|12 w1 cut y-1|14 cut|18", body: "0|2 y-1 cut|4 y-2 cut|6 y-3 cut|8 y-3 cut|10 y-2 cut|12 y-1 cut|14 cut|18" } },
  bee: { extra: { trail: d("gold", -2, 9, "4.4.4") }, tracks: { "body stripes face sting": "0|2 x-1 y1|4 x-2|6 x1 y-1|8 x2 y1|10 x2|12 x1 y-1|14|18", wings: "@8,6 0|2 x-1 y1 h.5 cut|4 x-2 cut|6 x1 y-1 h.5 cut|8 x2 y1 cut|10 x2 h.5 cut|12 x1 y-1 cut|14 h.5 cut|16 cut|18", trail: "6|8 x1|10 l-2|12" } },
  wave: { fx: "bits 8 12,5 gem 6 | dust 12 9,14 gem 7", tracks: { "curl foam surf": "@8,14 0|2 h.35 w1.1 cut|4 h.55 cut|6 h.8 x-1 cut|8 h1.1 cut|10 x1 cut|12 x1 cut|14 cut|18", foam: "0|8 !|10|18", surf: "0|2 x1|4 x-1|6 x1|8|12 !|14|18" } },
  apple: { fx: "dust 6 8,15 7 | bits 6 5,3 leaf 3", tracks: { "fruit stem leaf": "0|2 y-3|4 y-4|6 y1|8 y-1|10|18", leaf: "0|4 y-1|6 y1|8 y-1 x-1|10|18", fruit: "0|6 l1|8|12 g|18" } },
  snowflake: { fx: "ring 10 8,8 gem 9", tracks: { snow: "@8,8 0|2 w.25 h.25 cut|4 w.45 h.45 cut|6 w.7 h.7 r45 cut|8 w.9 h.9 cut|10 cut !|12 l1|14|18", center: "@8,8 0|2 w.5 h.5 cut|6 cut|8 !|10|18" } },
};
