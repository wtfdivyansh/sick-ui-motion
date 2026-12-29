import type { Act } from "../act";
import { d } from "../art/kit";

export const set29: Record<string, Act> = {
  videogeneration: { fx: "hit 4 3,9 gem 4 | hit 8 8,9 amethyst 4 | hit 12 12,9 leaf 4", tracks: { star: "0|2 x-8 y6|4 x-8 y6 !|6 x-4 y6|8 x-4 y6 !|10 x1 y6|12 x1 y6 !|14 y-1|16|18", "a ba": "0|2 s0|4 !|6|18", "b bb": "0|2 s0|8 !|10|18", "c bc": "0|2 s0|12 !|14|18", holes: "0|2 x1|4|6 x1|8|10 x1|12|18" } },
  editwithai: { fx: "bits 4 10,13 ruby 3 | twinkle 10 13,13 paper 2", tracks: { "pen rubber tip": "0|2 y3 x-1|4 x3 y3|6 x7 y3|8 x4 y1|10 x-1 y3|12 x3 y3|14 x7 y3|16 x3 y1|18|20", word: "@l 0|2 a1|4 ruby a1 cut|6 ruby a1 cut|8 a0 cut|10 a.1|12 a.6|14 a1|20", star: "0|8 !|10|12 g3|14 g6|16|20" } },
  inpaint: { fx: "bits 6 6,10 amethyst 3 | twinkle 14 6,8 paper 2", tracks: { "hair rod": "0|2 x-7|4 x-4 y1|6 x-6 y-1|8 x-2 y1|10 x-3 y-1|12 y1|14|18", hole: "@l 0|2|4 a-.75 cut|6 a-.5 cut|8 a-.25 cut|10 a0 cut|14 d.4|16|18" } },
  gpu: { fx: "windright 6 1,4 gem | windright 10 1,9 gem", tracks: { a: "@5,6 0|2 r15 cut|4 r45 cut|6 r90 cut|8 r135 cut|10 r180 cut|12 r225 cut|14 r260 cut|16|18", b: "@12,6 0|2 r15 cut|4 r45 cut|6 r90 cut|8 r135 cut|10 r180 cut|12 r225 cut|14 r260 cut|16|18", pins: "0|4 l1|6|8 l1|10|12 l1|14|18", card: "0|6 l1|12 l1|14|18" } },
  evaluation: { fx: "hit 4 5,4 leaf 3 | hit 8 5,9 leaf 3 | hit 12 5,13 ruby 4", tracks: { a: "0|2 s0|4 !|6|18", b: "0|2 s0|8 !|10|18", c: "0|2 s0|12 !|14|18", "sheet text a+ b+ c+": "0|12 x-1|14 x1|16|18" } },
  detection: { fx: "ring 2 6,7 gold 6 | ring 8 12,10 amethyst 5", tracks: { fa: "@6,7 0|2 s0|4 w1.4 h1.4 cut|6 ! w1 h1 cut|8|18", fb: "@12,10 0|2 s0|10 w1.4 h1.4 cut|12 ! w1 h1 cut|14|18", tree: "0|6 l1|8|18", ball: "0|12 y-1|14|18" } },
  readtext: { extra: { scan: d("ruby", 2, 3, "5/5/5/5/5/5/5/5/5/5") }, fx: "twinkle 14 13,3 paper 2", tracks: { scan: "2|4 x2|6 x5|8 x8|10 x11|12 d.4|14", a: "0|2 steel|14 !|16|18", b: "0|2 steel|14 !|16|18", c: "0|2 steel|14 !|16|18", "nw ne se sw": "0|2 l1|4|12 l1|14|18" } },
  multimodal: { fx: "hit 8 8,8 6", tracks: { "a at": "0|2 x-1 y-1|4 x-1 y-1|6|8 x1 !|10|18", "b hill sun": "0|2 x1 y-1|4 x1 y-1|6|8 !|10|18", "c bars": "0|2 y1|4 y1|6|8 !|10|18", bars: "0|12 b.5|14|16 b.6|18" } },
  finetuning: { fx: "ring 4 6,6 gem 7 | ring 8 6,6 leaf 7", tracks: { cube: "0|4 gem !|6 gem|8 leaf !|10 leaf|12 gem|14 amethyst !|16|18", hand: "@11,11 0|2 r45 cut|4 r90 cut|6 r90|8 r180 cut|10 r180|12 r90 cut|14|18", dial: "0|4 l1|6|8 l1|10|14 l1|16|18" } },
  localmodel: { fx: "winddown 4 8,3 amethyst | hit 8 8,8 gem 6 | dust 10 8,14 8", tracks: { cube: "0|2 s0|4 y-8|6 y-3|8 y1|10|18", view: "0|8 !|10|12 l1|14|18", "lid base view+": "0|8 y1|10|18" } },
};
