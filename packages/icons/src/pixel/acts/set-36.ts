import type { Act } from "../act";
import { d, pane } from "../art/kit";

const BOOK = "..3...33...3../..33..33..33../..3.3.33.3.3../..3..3333..3../33333333333333/3....3333....3/3...3.33.3...3/3..3..33..3..3/3.3...33...3.3/3.3...33...3.3/3333..33..3333/..3...33...3../..3..3333..3../..3.3.33.3.3../..33..33..33../..3...33...3..".split("/");
/** Some columns of the Perplexity mark, 0 to 13. */
const leaves = (from: number, to: number) => d("gem", 1 + from, 0, BOOK.map((row) => row.slice(from, to)).join("/"));

export const set36: Record<string, Act> = {
  netflixlogo: {
    draw: { left: pane("ruby", 3, 0, 3, 16, 2), right: pane("ruby", 10, 0, 3, 16, 2), down: d("ruby", 3, 0, Array.from({ length: 16 }, (_, y) => ".".repeat(Math.round((7 * y) / 15)) + "444").join("/")) },
    tracks: { left: "@b 0|2 b-.1|4 b-.5 cut|6 b-1 cut !|8|24", down: "@t 0|2 s0|6 b.02|8 b.5 cut|10 b1 cut !|12|24", right: "@b 0|2 s0|10 s0|12 b-.5 cut|14 b-1 cut !|16|24", "left right down": "0|18 l2|20|22 l1|24" },
  },
  openailogo: { fx: "ring 10 8,8 paper 8", tracks: { knot: "@c 0|2 w.8 h.8 cut|4 r90 w.65 h.65 cut|6 r180 w.65 h.65 cut|8 r270 w.8 h.8 cut|10 !|12|18" } },
  claudelogo: { fx: "bits 8 8,8 copper 6", tracks: { burst: "@c 0|2 w.7 h.7 cut|4 w.4 h.4 r22 cut|6 w.7 h.7 r45 cut|8 w1 h1 r68 cut|10 r90 cut|12 r90 l1|14 l1|16|18" } },
  geminilogo: { fx: "twinkle 6 8,8 sapphire 4 | twinkle 14 12,4 paper 2", tracks: { star: "@c 0|2 w.7 h.7 cut|4 w.35 h.35 cut|6 w.2 h.2 cut|8 w.7 h.7 cut !|10 g8|12 g15|14 g22|16|18" } },
  deepseeklogo: { fx: "dust 6 7,15 gem 7 | winddown 10 5,1 gem", tracks: { whale: "@c 0|2 y-1 r-8 cut|4 y-1|6 y2|8 y1|10 y-1|12 y-1|14 y1|16|18" } },
  groklogo: { fx: "hit 12 8,8 paper 6", tracks: { a: "0|2 x1 y-1|4|10 x1 y-1|12 !|14|18", b: "0|2 x-1 y1|4|10 x-1 y1|12 !|14|18", "a b": "@7.5,7.5 0|4|6 r60 cut|8 r120 cut|10 cut|18" } },
  perplexitylogo: {
    fx: "twinkle 14 12,3 paper 2",
    draw: { l: leaves(0, 6), r: leaves(8, 14), spine: leaves(6, 8) },
    tracks: { spine: "@t 0|2 b.1|4 b.5 cut|6 b1 cut !|8|20", l: "@r 0|2 s0|6 s0|8 a-.34 cut|10 a-.67 cut|12 a-1 cut|14 l1|16|20", r: "@l 0|2 s0|6 s0|8 a.34 cut|10 a.67 cut|12 a1 cut|14 l1|16|20" },
  },
  mistrallogo: { fx: "dust 4 8,13 ruby 7 | dust 12 8,13 gold 7", tracks: { f: "0|2 y-8 s0|3 y-8|4 y1|6|20", e: "0|2 s0|4 y-9|6 y0 !|8|20", c: "0|2 s0|6 y-7|8 y0 !|10|20", b: "0|2 s0|8 y-5|10 y0 !|12|20", a: "0|2 s0|10 y-4|12 y0 !|14|20", "a b c e f": "0|16 l1|18|20" } },
  huggingfacelogo: { fx: "rise 8 8,2 pink 6", tracks: { left: "0|2 x-1|4 x-1 y-1|6 x3 y-1|8 x4 y-1|12 x4 y-1|14 x1|16|18", right: "0|2 x1|4 x1 y-1|6 x-3 y-1|8 x-4 y-1|12 x-4 y-1|14 x-1|16|18", "face eyes mouth": "0|6 y1|8|18", eyes: "0|6 b.5|14|18" } },
  midjourneylogo: { fx: "windright 4 2,4 steel", tracks: { "main jib hull": "0|2 y1|4 y0 x1|6 y-1 x1|8 y0|10 y1 x-1|12 y0|14 y-1|16|18", "main jib": "@8,11 0|4 k1|8|10 k-1|12|18", sea: "0|2 x-1|4 x-2|6 x-1|8 x0|10 x1|12 x2|14 x1|16|18" } },
};
