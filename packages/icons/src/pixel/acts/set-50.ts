import type { Act } from "../act";
import { box, d } from "../art/kit";

export const set50: Record<string, Act> = {
  sun: { fx: "twinkle 12 12,3 2", tracks: { rays: "@c 0|2 w.75 h.75 cut|4 w.6 h.6 cut|6 w1.1 h1.1 r22 cut|8 r22 cut|10 r45 cut|12 cut|18", core: "0|4 l-1|6 !|8 l1|10|18" } },
  wind: { fx: "bits 8 13,8 leaf 4", tracks: { a: "@l 0|2 a0|4 a.4|6 a.8|8 a1|18", b: "@l 0|2 a0|6 a.3|8 a.6|10 a.85|12 a1|18", c: "@l 0|2 a0|8 a.5|10 a1|18", "a b c": "0|12 x1|14|18" } },
  umbrella: { fx: "dust 6 8,1 gem 7 | dust 10 6,1 gem 5 | dust 14 10,1 gem 5", tracks: { "top rib": "@7.5,7 0|2 w.4 cut|4 w.4|6 w1.12 cut|8 w1 cut|18", all: "0|2 y1|6 y-1|8|10 y1|12|14 y1|16|18" } },
  forecast: {
    extra: { r1: d("sapphire", 5, 13, "4/3"), r2: d("sapphire", 9, 13, "4/3"), r3: d("sapphire", 12, 13, "4/3") },
    tracks: { "sun rays": "0|2 x2 y2|4 x4 y5 s0|14 x2 y2|16 y-1|18|20", cloud: "0|4 l-1|14 l-1|16|20", r1: "4|6 y2 s0|8|10 y2 s0|11 y0|12|14 y2", r2: "5|7 y2 s0|9 y0|11 y2|12 s0|14", r3: "4|6 y2|8 s0|10|12 y2|14" },
  },
  focus: { fx: "hit 6 8,8 5", extra: { shaft: d("coal", 8, 1, "......2/.....2./....2../...2.../..2..../.2...../2......"), tail: d("sapphire", 13, 0, "4.4/.44/444") }, tracks: { "shaft tail": "2 x6 y-6|4 x3 y-3|6|7 x1|8 x-1|9|14|16 d.4|18", "a b c dot": "0|6 x-1 y1|8|18", dot: "0|6 !|8|18" } },
  announce: { fx: "ring 4 14,6 5 | ring 10 14,6 5", tracks: { "cone butt grip": "0|2 x-1|4 x1|6 x1|8 x-1|10 x1|12 x1|14|18", cone: "0|4 l1|6|10 l1|12|18" } },
  pencil: {
    fx: "bits 12 12,12 4",
    extra: { ink: d("sapphire", 1, 11, ".44...44...4../4..4.4..4.4.44/....4....4....") },
    tracks: { ink: "@l 2 a.05|4 a.25|6 a.45|8 a.65|10 a.85|12 a1|16|18 d.4|20", "body top tip lead": "0|2 x-2 y2|4 x0 y1|6 x2 y3|8 x4 y1|10 x7 y3|12 x9 y1|14 x3 y-1|16|20" },
  },
  bag: { fx: "hit 10 8,5 pink 5", extra: { _a: box("gold", 6, 0, 5, 5) }, tracks: { _a: "2 y-5|4 y-2|6 y1|8 y6|10", grip: "0|2 y-1|8 y1|10|18", "body face": "0|8 y1|10|18", face: "0|10 !|12|18" } },
  notes: { fx: "bits 8 12,9 sapphire 3", tracks: { a: "@l 0|2 a0|4 a.5|6 a1|18", b: "@l 0|2 a0|6 a.4|8 a1|18", c: "@l 0|2 a0|8 a.5|10 a1|18", page: "0|2 x1|4|18" } },
  plane: { fx: "windup 6 6,13 sapphire", tracks: { body: "0|2 x-2 y2|4 x-2 y2|6 x4 y-4 ~|8 x12 y-12 s0|10 x-9 y9|12 x-4 y4|14 x1 y-1|16|18" } },
};
