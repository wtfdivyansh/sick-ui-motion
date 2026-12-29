import type { Act } from "../act";
import { box, s } from "../art/kit";

export const set52: Record<string, Act> = {
  copy: { fx: "puff 4 9,9 paper 5", tracks: { "front text": "0|2 x-3 y-3 s0|4 x-3 y-3 s0|5 x-3 y-3|7 x1 y1|8|18", text: "@l 0|2 a0|8 a.4|10 a1|18", back: "0|2 l1|4 !|6|18" } },
  save: { fx: "windup 14 8,15 amethyst", tracks: { shutter: "0|2 x3|4 x3|10 x-1|12|18", text: "@l 0|2 a0|4 a.35|6 a.7|8 a1|18", label: "0|10 !|12|18", "body shutter+ label+ text+": "0|10 y1|12|18" } },
  upload: { fx: "windup 6 8,15 sapphire | hit 8 8,4 paper 5", tracks: { arrow: "0|2 y2|4 y2|6 y-2|8 y-5 d.4|10 y5 s0|11 y5|13 y-1|14|18", cloud: "0|8 y-1 !|10|18" } },
  link: { fx: "hit 8 8,8 gem 5", tracks: { a: "0|2 x-1 y1|4 x-2 y2|6 x-2 y2|8 x1 y-1|10|18", b: "0|2 x1 y-1|4 x2 y-2|6 x2 y-2|8 x-1 y1|10|18", over: "0|2 s0|10|18", "a b": "0|8 !|10|18" } },
  paste: { fx: "hit 8 8,2 4 | dust 8 8,14 6", tracks: { "sheet text": "0|2 y5 s0|3 y4 x3|5 y1 x1|7 y-1|8|18", clip: "0|2 y-2|6 y-2|8 y1|10|18", board: "0|8 y1|10|18" } },
  cut: { fx: "hit 6 8,4 3 | hit 12 8,4 3", art: { shut: s("steel", 5, 1, "..##../.####./.####./.####./.####./..##../..##../..##..") }, tracks: { "blades rings": "0|2 y1|4 y0|8 y-1|10 y-1|14|18", blades: "0|4 #shut|6 #shut|8|10 #shut|12 #shut|14|18", rings: "@c 0|4 w.8 cut|6 w.8|8 cut|10 w.8 cut|12 w.8|14 cut|18" } },
  archive: { fx: "dust 12 8,14 7 | hit 12 8,5 4", extra: { _p: box("paper", 5, 1, 6, 8) }, tracks: { lid: "@14,6 0|2 y-1 r18 cut|4 y-2 r35 cut|10 y-2 r35|12 y1 cut|14|18", _p: "4 y-5|6 y-3|8 y2|10 y6|11", "body slot": "0|12 y1|14|18" } },
  attach: { fx: "hit 8 8,6 sapphire 4", tracks: { clip: "0|2 y-3|4 y-4|6 y-2|8 y1|10|18", "page text": "0|2 y1|4 y1|8 y0|10 y1|12|18" } },
  document: { fx: "bits 12 9,11 steel 2", tracks: { a: "@l 0|2 a0|4 a1|18", b: "@l 0|2 a0|4 a0|6 a.5|8 a1|18", c: "@l 0|2 a0|8 a0|9 a.5|10 a1|18", e: "@l 0|2 a0|10 a0|11 a.5|12 a1|18", page: "0|2 y1|4|18" } },
  newfolder: { fx: "dust 4 7,14 6 | hit 10 11,11 leaf 5", tracks: { "back sheet front": "0|2 y-4 s0|3 y-4|4 y1|6|18", sheet: "0|6 y-1|8|18", "badge sign": "0|2 s0|10 !|12|18" } },
};
