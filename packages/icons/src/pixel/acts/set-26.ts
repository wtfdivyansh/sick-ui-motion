import type { Act } from "../act";
import { box, disc } from "../art/kit";

export const set26: Record<string, Act> = {
  comparebranches: { fx: "hit 8 8,3 amethyst 3 | hit 8 8,12 sapphire 3", tracks: { a: "0|2 !|4|18", b: "0|2 !|4|18", up: "@b 0|2 b0|4 b-.4|6 b-1|18", down: "@t 0|2 b0|4 b.4|6 b1|18", heada: "0|2 s0|6 x3|8 x-1|10|18", headb: "0|2 s0|6 x-3|8 x1|10|18" } },
  repository: { fx: "dust 8 8,15 6", extra: { _sheet: box("paper", 4, 1, 8, 9, 0) }, tracks: { _sheet: "2 y-8|8 y3 in|10 y4", "book pages": "0|8 y1|10|24", spine: "@b 0|2 s0 hold|10 b.3 hold|12 b.6 hold|14 hold|24", text: "@l 0|2 s0 hold|14 a.4 hold|16 a.7 hold|18 hold !|20|24" } },
  function: { fx: "hit 10 10,10 amethyst 5 | dust 12 10,15 4", tracks: { f: "@t 0|2 b0|4 b.4|6 b.8|8 b1|18", x: "0|2 s0|8 y-6|10 ! y1|12|18" } },
  asterisk: { fx: "hit 10 8,8 5", tracks: { a: "@c 0|14", b: "@c 0|2 r-60 s0|6 s1 r-60|8 r-30|10 r0 !|12|14", c: "@c 0|2 r60|4 r60|6 r60|8 r30|10 r0 !|12|14" } },
  variable: { fx: "puff 4 8,7 gold 3 | puff 10 8,7 leaf 3 | puff 14 8,7 amethyst 3", art: { ball: disc("gold", 5, 4, 6), box: box("leaf", 5, 4, 6, 6) }, tracks: { x: "0|2 s0|4 #ball|8 s0|10 #box|12 s0|14 !|16|18", l: "0|4 x-1|6|10 x-1|12|14 x-1|16|18", r: "0|4 x1|6|10 x1|12|14 x1|16|18" } },
  sum: { fx: "hit 8 6,7 amethyst 4 | twinkle 12 12,2 paper 3", extra: { p: disc("gold", 12, 1, 3), q: disc("sapphire", 13, 6, 3), r: disc("leaf", 12, 11, 3) }, tracks: { p: "2|4 x-2 y1|6 x-5 y4|8", q: "2|4 x-3|6 x-6|8", r: "2|4 x-2 y-1|6 x-5 y-4|8", sigma: "0|8 !|10 l1|12|16" } },
  atom: {
    fx: "ring 14 7,7 ruby 6",
    tracks: { core: "0|4 l2|6|10 l2|12|14 !|16|18", a: "0|2 x4 y-2|4 x9 y-2|6 x12 y0|8 x9 y3|10 x5 y3|12 x1 y1|14|18", b: "0|2 x-3 y3|4 x-6 y7|6 x-9 y11|8 x-7 y9|10 x-4 y5|12 x-1 y1|14|18", c: "0|2 x-3 y-3|4 x-6 y-7|6 x-9 y-11|8 x-7 y-9|10 x-4 y-5|12 x-1 y-1|14|18" },
  },
  codecompletion: { fx: "hit 4 8,13 paper 6 | twinkle 12 12,3 gem 2", tracks: { "key arrow": "0|2 y-1|4 y1|6 y1|8|18", ghost: "@l 0|4 gem !|6 gem|14 gem|16 cut|18", caret: "0|4 x3|6 x8|14 x8|16 x3|18" } },
  assistant: { fx: "twinkle 8 12,2 2 | puff 6 7,2 gold 4", tracks: { star: "0|2 s0|6 !|8|10 g4|12 g8|14|18", eyes: "0|2 b.4|4 b.4|6 y-1|10 y-1|12|18", "head ears visor eyes+": "0|2 y1|4 y1|6|18" } },
  mcpserver: {
    fx: "hit 4 3,10 ruby 3 | hit 8 8,10 gold 3 | hit 12 12,10 leaf 3",
    tracks: { "pa ca": "0|2 y4|4 y-1|6|18", "pb cb": "0|2 y4|6 y4|8 y-1|10|18", "pc cc": "0|2 y4|10 y4|12 y-1|14|18", lamps: "0|2 coal|4 coal|6 gold|8 gold|10 leaf|14 !|16|18", body: "0|4 y-1|6|8 y-1|10|12 y-1|14|18" },
  },
};
