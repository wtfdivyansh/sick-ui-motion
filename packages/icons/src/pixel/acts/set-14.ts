import type { Act } from "../act";
import { d, disc } from "../art/kit";
import { slash } from "./shapes";

export const set14: Record<string, Act> = {
  shield: { fx: "hit 8 8,7 5 | ring 8 8,7 sapphire 10 | twinkle 14 4,4 paper 2", tracks: { a: "0|2 x-2|4 x-3|6 x-3|8 in|18", b: "0|2 x2|4 x3|6 x3|8 in|18", "a b": "0|8 !|10|18" } },
  shieldlock: { fx: "hit 10 8,8 4 | ring 10 8,8 leaf 10", tracks: { bow: "0|2 y-1|4 y-2|8 y-2|10 in|16", body: "0|4 l-1|10 !|12|16", "bow lock": "0|10 y1|12|16" } },
  shieldoff: { fx: "windright 2 0,8 | hit 6 8,8 ruby 5 | bits 8 13,8", parts: { bar: slash() }, extra: { shot: disc("gold", 0, 6, 3) }, tracks: { shot: "0 x-3|2 x-2|4 x2|6 x6|8 x10|10 x14|12", body: "0|4 d.8|6 d.4|8 d.4|10 d.7|12|16", bar: "0|6 !|8|16" } },
  securityquestion: { fx: "twinkle 6 8,8 paper 3 | ring 12 8,8 sapphire 10", tracks: { mark: "0|2 y-1|4 y-1|6 s0|8|10 s0|12 y1|14|18", body: "0|6 l1|8|12 !|14|18" } },
  guardrails: { fx: "hit 6 10,4 4 | hit 12 6,12 4 | windright 4 4,8 sapphire", tracks: { ball: "0|2 x-3|4 x1 y-1|6 x2 y-3|8 x1 y-1|10 x-1 y1|12 x-2 y3|14 x-1 y1|16|18", top: "0|6 y-1 !|8|18", low: "0|12 y1 !|14|18", lane: "0|2 x1 a.9|4|6 x1 a.9|8|10 x1 a.9|12|18" } },
  promptinjection: { fx: "hit 8 6,12 ruby 4 | sweat 8 3,2 gem", tracks: { "string hook": "0|2 y-3|4 y-9|6 y-9|8 y1 lin|10 y1|12 y-1|16 y-1|18|20", bubble: "0|8 y1 !|10|12 y-1|16 y-1 x1|18|20", "bubble+": "0|10 ruby|12 sapphire|14 ruby|16 sapphire|20" } },
  hallucination: {
    fx: "hit 12 11,14 ruby 4 | dust 12 11,15 3", art: { flat: d("paper", 2, 6, "555555555555") },
    tracks: { fact: "0|2 #flat|6 x1|8 x-1|10 x1|12|18", bubble: "0|4 g4|6 g10|8 g16|10|18", "pole flag": "0|2 s0|10 y-6|12 y1 !|14|18" },
  },
  cloudupload: { fx: "windup 4 8,15 amethyst | puff 8 8,5 gem 4 | twinkle 16 8,3 paper 2", tracks: { arrow: "0|2 y1|4 y-3 cut|6 y-6|8 s0|12 y3|14 y1|16|20", sky: "0|8 y-1 l1|10 y-1|12|20" } },
  clouddownload: { fx: "winddown 8 8,8 leaf | dust 12 8,15 4 | hit 12 8,14 leaf 3", tracks: { arrow: "0|2 s0|6 y-5|8 y-3|10 y0|12 y1 !|14|18", sky: "0|2 y1|4|6 y1|8 y-1|10|18" } },
  treeview: { fx: "hit 8 8,8 sapphire 2 | hit 14 8,13 amethyst 2", tracks: { rail: "@t 0|2 s0|4 b.3|6 b.5|10 b.8|12 b1|18", a: "@l 0|2 s0|6 a.4|8 ! a1 cut|10|18", b: "@l 0|2 s0|12 a.4|14 ! a1 cut|16|18", root: "0|2 !|4|18" } },
};
