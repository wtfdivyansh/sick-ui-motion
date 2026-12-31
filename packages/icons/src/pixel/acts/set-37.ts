import type { Act } from "../act";
import { d, disc, s } from "../art/kit";
import { sweep } from "./shapes";

export const set37: Record<string, Act> = {
  elevenlabslogo: { tracks: { a: "@c 0|2 h.5 cut|4 h1.25 cut|6 h.75 cut|8 h.25 cut|10 h1.25 cut|12 h.5 cut|14 h1 cut|16", b: "@c 0|2 h1.25 cut|4 h.5 cut|6 h1.25 cut|8 h.75 cut|10 h.25 cut|12 h1.25 cut|14 h1 cut|16" } },
  clock: { fx: "ring 14 8,8 sapphire 9", tracks: { long: sweep(0, 3, 7, 7, 2, 14, 720, 1), short: sweep(120, 2, 7, 7, 2, 14, 360, 1), "rim face long+ short+ pin": "0|14 x1|15 x-1|16|20" } },
  lightning: { fx: "hit 6 5,13 6 | dust 8 5,15 4", tracks: { a: "@t 0|2 y-2 s0|4 b.5 y-1 cut !|6 b1 y1 cut !|8 l1|10|12 l1|14|18" } },
  wrench: { fx: "bits 8 13,3 gold 4 | hit 14 13,3 gold 4", extra: { _nut: disc("gold", 10, 1, 5) }, tracks: { _nut: "@12.5,3.5 2|6 r30 cut|8|10 r30 cut|12|14 !|16", a: "@12.5,3.5 0|2 x-1 y1|4|6 r20 cut|8 r40 cut|10 r20 cut|12 r40 cut|14|18" } },
  openbook: {
    fx: "windleft 6 13,5 paper",
    extra: { leaf: s("paper", 8, 2, Array(11).fill("#######").join("/")), lines: d("coal", 10, 4, "222/.../222/.../222") },
    tracks: { leaf: "@8,8 2|4 w.7 y-1 cut|6 w.15 y-1 cut|8 w-.7 x1 y-1 cut|10 w-1 x1 cut|12", lines: "2|4 s0|12", "cover left right text spine": "0|10 y1|12|18" },
  },
  puzzle: { fx: "hit 10 7,8 amethyst 7 | dust 12 7,15 5", tracks: { a: "@7,8 0|2 y-1|4 y-3 r90 cut|6 y-3 r180 cut|8 y-3|10 ! y1|12|18" } },
  building: { fx: "dust 4 8,14 6 | dust 8 8,10 6 | dust 12 8,6 6", tracks: { a: "0|2 y-9 s0|4 y0 !|6|20", door: "0|2 s0|6|20", b: "0|2 s0|6 y-5|8 y0 !|10|20", c: "0|2 s0|10 y-3|12 y0 !|14|20", "a b c": "0|16 g6|18 g14|20" } },
  crosshair: { fx: "hit 10 8,8 6 | bits 10 8,8 ruby 5", tracks: { n: "0|2 y-2|4 y-2|6 y1|8 y1|10 y-2|12 y-1|14|18", z: "0|2 y2|4 y2|6 y-1|8 y-1|10 y2|12 y1|14|18", w: "0|2 x-2|4 x-2|6 x1|8 x1|10 x-2|12 x-1|14|18", e: "0|2 x2|4 x2|6 x-1|8 x-1|10 x2|12 x1|14|18", ring: "0|10 l1|12|18", dot: "0|2 s0|4|6 s0|8|10 !|12|18" } },
  enterkey: { fx: "hit 4 8,13 paper 7", tracks: { "cap mark": "0|2 y1|4 y2|6 y2|8|18", mark: "@r 0|2 a-1|4 a0 cut|6 a-.3 cut|8 a-.7 cut|10 a-1 cut !|12|18" } },
  scroll: { fx: "winddown 8 8,6 gold | dust 12 8,15 7", tracks: { low: "0|2 y-4|4 y-8|6 y-8|8 y-4|10 y1|12|18", "sheet text": "@t 0|2 b.6|4 b.1|6 b.1|8 b.6|10 b1|18", top: "0|4 y1|6 y1|8|18" } },
};
