import type { Act } from "../act";
import { d, disc, s } from "../art/kit";

export const set60: Record<string, Act> = {
  generate: { fx: "zap 6 9,5 gold 4 | bits 8 9,5 gem 5 | bits 10 9,5 pink 5", tracks: { "stick cap star": "@3,12 0|2 r-14 cut|4 r-24 cut|6 r10 cut|8 r14|10 r-4 cut|12|18", star: "0|6 !|8 l1|10|18", s1: "0|2 s0|10 !|12|18", s2: "0|2 s0|12 !|14|18" } },
  thinking: { fx: "zap 4 5,4 gem 3 | zap 8 11,6 gold 3 | zap 12 6,9 sapphire 3", tracks: { brain: "0|4 l1|6|8 l1|10|12 l1 y-1|14|18" } },
  model: { fx: "charge 2 8,8 gem 8 | ring 8 8,8 gem 9", tracks: { pins: "0|2 l1|4 l-1|6 l1|8 !|10|18", core: "0|2 l-3|6 l1|8 !|10|18", die: "0|8 l1|10|18" } },
  memory: { fx: "windup 14 8,15 sapphire", tracks: { shutter: "0|2 x3|4 x3|6|8 x3|10|18", label: "0|10 !|12|18", "body slot shutter+ label+": "0|10 y1|12|18" } },
  prompt: {
    fx: "hit 8 8,6 leaf 4", extra: { p: d("gem", 4, 4, "55555"), q: d("gold", 4, 6, "5555555") },
    tracks: { typed: "@l 0|2 s0|4|5 s0|6|8 s0|18 s0|20|22", caret: "0|8 s0|18 s0|20|22", p: "@l 8 a.4|10 a1|18", q: "@l 10 a.3|12 a1|18", lamp: "0|2 l-3|4|6 l-3|8|12 l-3|14|22" },
  },
  tools: { fx: "hit 6 2,9 5 | hit 12 2,9 5 | dust 14 3,14 4", tracks: { "shaft head": "@8,14 0|2 r16 cut|4 r22|6 r-32 x1 cut|8 r14 cut|10 r20|12 r-32 x1 cut|14 r-10 cut|16|20" } },
  knowledge: {
    fx: "windleft 6 13,5 paper | twinkle 14 12,4 2", extra: { leaf: s("paper", 8, 3, Array(9).fill("#####").join("/")) },
    tracks: { leaf: "@8,8 2|4 w.6 y-1 cut|6 w.15 y-1 cut|8 w-.7 y-1 cut|10 w-1 cut|12", "cover pages": "0|10 y1|12|18" },
  },
  context: { fx: "winddown 8 8,6 | dust 12 8,15 7", tracks: { "low seal": "0|2 y-4|4 y-7|6 y-7|8 y-3|10 y1|12|18", sheet: "@t 0|2 b.55|4 b.1|6 b.1|8 b.65|10 b1|18", top: "0|4 y1|6 y1|8|18" } },
  tokens: { fx: "hit 4 8,13 3 | hit 6 8,10 3 | hit 8 8,7 3 | hit 10 8,3 5", tracks: { c: "0|2 y-12 s0|3 y-6|4|18", b: "0|2 s0|5 y-6|6|18", a: "0|2 s0|7 y-5|8|18", top: "0|2 s0|9 y-4|10 !|12 g4|14 g8|16 g12|18" } },
  safety: { fx: "hit 6 2,7 ruby 5", extra: { shot: disc("ruby", -2, 5, 3) }, tracks: { shot: "2 x-1|4 x1|6 x2|8 x-1 y-3 d.5|10", "shield tick": "0|6 x1|8|18", shield: "0|6 !|8|18", tick: "@l 0|2|4|10 a.4|12 a1 !|14|18" } },
};
