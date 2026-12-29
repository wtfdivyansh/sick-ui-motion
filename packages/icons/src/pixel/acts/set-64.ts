import type { Act } from "../act";
import { d, s } from "../art/kit";

export const set64: Record<string, Act> = {
  call: { fx: "ring 2 8,5 ruby 9 | ring 10 8,5 ruby 9", tracks: { phone: "0|2 x-1 y-1|3 x1 y-2|4 x-1 y-1|5 x1 y-2|6 x-1 y-1|7 x1 y-2|8|10 x-1 y-1|11 x1 y-2|12 x-1 y-1|13 x1 y-2|14 x-1 y-1|16|20", dial: "0|2 !|4|10 !|12|20", body: "0|3 y1|4|11 y1|12|20" } },
  video: { fx: "hit 8 8,6 7", tracks: { "arm bands": "@2,6 0|2 r-8 cut|4 r-14 cut|6 r-14|8 r13 cut|10 r13|12 r13|14 r6 cut|16 cut|20", "board edge marks tri": "0|8 y1|10|20", tri: "0|10 !|12 gold|14 gold|16 paper|20", board: "0|8 l1|10|20" } },
  volume: { fx: "ring 4 8,10 gold 9 | ring 10 8,10 gold 9", tracks: { "low capLow": "0|4 x-1|5 x1|6|10 x-1|11 x1|12|18", low: "0|4 l3|6|10 l3|12|18", high: "0|7 l3|8|13 l3|14|18", capLow: "0|4 !|6|10 !|12|18", capHigh: "0|7 !|8|13 !|14|18", box: "0|4 y1|5|10 y1|11|18" } },
  shop: { fx: "hit 8 8,9 pink 5 | dust 14 8,15 6", extra: { _buy: s("gem", 6, -3, "####/####/####/####") }, tracks: { _buy: "2 y0|4 y1|6 y4|8 y8|9", strap: "0|8 y1|10 y-1|12|18", "bag heart": "0|8 y1|10 y-1|12 y-1|14|18", heart: "0|10 !|12|18" } },
  sale: { fx: "bits 6 8,10 leaf 6", tracks: { tag: "@8,3 0|2 r12 cut|4 w.4 cut|6 w1 cut !|8 w.4 cut|10 cut|18", pc: "0|2 s0|10 !|12 gold|14 gold|16|18", cord: "0|2 x1|4|18" } },
  ticket: { fx: "bits 6 10,8 amethyst 5 | dust 14 10,13 amethyst 3", tracks: { "stub code": "0|2 y-1|4 y1|6 x2 y-1|8 x3 y1|10 x3 y1|12 x2|14 x-1|16|20", stub: "0|6 !|8|14 !|16|20", star: "0|8 !|10|20", main: "0|6 x-1|8 x-1|12 x-1|14 x1|16|20" } },
  food: { fx: "dust 14 8,15 7", tracks: { "bun seeds": "0|2 y1|4 y-1|6 y-3|10 y-3|14 y1|16|20", salad: "0|2 y1|4|6 y-2|10 y-2|12 y1|14 y1|16|20", cheese: "0|4|6 y-1|8 y-1|10 y1|12|20", meat: "0|8 y1|10|20", base: "0|2 y1|4|14 y1|16|20" } },
  coffee: { fx: "bits 6 7,5 clay 5", extra: { cube: s("paper", 6, 0, "##/##") }, tracks: { cube: "1|2 y1|4 y3|5", steam: "0|1 s0|10 y2 a1 b-.35|12 y1 b-.7|14 b1|16 y-1|18|22", "mug drink heart ear": "0|4 y1|6|22", heart: "0|8 !|10|22", drink: "0|4 l3|8|22" } },
  birthday: { fx: "windright 1 1,2 | twinkle 14 8,1 gold 4", extra: { p: d("steel", 7, 0, ".5/5./.5"), q: d("steel", 7, -2, "5./.5/5.") }, tracks: { flame: "0|2 k-1|4 k-2 x1|6 s0|14 h.4 y1 !|16 h1|18 h1 !|20", p: "6 y1|8 y-1|10", q: "9|10 y-1|12 y-2|13", "cake icing dots candle": "0|14 y1|16|20", dots: "0|14 gold|16 pink|18 gem|20" } },
  car: { fx: "windright 2 0,7 | dust 4 3,14 4 | dust 10 13,14 4", tracks: { "body glass lamp": "0|2 x-2 y1|4 x-2|6 x1 y-1|8 x2|10 x3 y1|12 x1|14|18", "w1 w2 h1 h2": "0|2 x-2|4 x-2|6 x1|8 x2|10 x3|12 x1|14|18", "h1+ h2+": "@c 0|2 r90 cut|4 r0 cut|6 r90 cut|8 r0 cut|10 r90 cut|12 r0 cut|18", lamp: "0|10 gold !|12 gold|14|18" } },
};
