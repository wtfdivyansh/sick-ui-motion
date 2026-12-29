import type { Act } from "../act";
import { disc, pane } from "../art/kit";

export const set13: Record<string, Act> = {
  doublecheck: { fx: "twinkle 14 8,5 paper 2 | twinkle 16 13,5 paper 2", tracks: { a: "0|2 coal|12 sapphire l1|14|18", b: "0|2 coal|14 sapphire l1|16|18", "a+": "@l 0|2 a0|4 a.5|6 a1", "b+": "@l 0|2 a0|6 a0|8 a.5|10 a1" } },
  dashedcircle: { fx: "twinkle 16 8,8 sapphire 2", tracks: { a: "@8,8 0|2 r22 cut|4 r45 cut|6 r67 cut|8 r90 cut|10 r112 cut|12 r135 cut|14 r157 cut|16 r180 cut|18 r180", "a+": "0|4 l1|6|8 l1|10|12 l1|14|16 l1|18" } },
  stopsign: { fx: "ring 6 8,8 ruby 10 | windleft 6 15,8 paper", tracks: { sign: "0|2 l-1|4 l-1|6 !|8|14", hand: "0|2 y2|4 y2|6 y-1|8|14", "sign hand": "0|2 y1|4 y1|6 j1|10 j1|12|14" } },
  addsquare: { fx: "windright 4 2,8 leaf | windup 6 8,14 leaf | hit 8 8,8 paper 4", tracks: { across: "0|2 s0|4 x-6|6 x-2|8|16", up: "0|2 s0|6 y6|7 y3|8|16", body: "0|8 l2|10 l1|12|16", "body across up": "0|8 y-1|10 y1|12|16" } },
  switch: { fx: "puff 4 4,8 coal 3 | zap 12 6,8 gold | ring 12 12,8 leaf 7", tracks: { knob: "0|2 x-4 cut|4 x-8 cut|10 x-8|12 cut|18", track: "0|4 coal|12 leaf l1|14|18", "track knob": "0|4 x-1|6|12 x1|14|18" } },
  exclamation: { fx: "hit 4 8,6 gold 6 | sweat 8 8,1 gem | dust 10 8,15 3", tracks: { "bar dot": "0|2 s0|4 ! y-2|6 y-2|8 y-2 j.5|10 y1|12|16" } },
  removesquare: { fx: "hit 4 8,8 gold 5 | bits 6 4,5 ruby 4 | bits 6 12,5 ruby 4 | charge 14 8,8 ruby 8", tracks: { a: "0|4 !|6 s0|16 d.3|18 d.7 cut|20", sign: "0|2 y-1|4 y1|6 s0|18|20", "a sign": "0|2 y1|4" } },
  arrowleftcircle: { fx: "windleft 4 16,8 sapphire", extra: { _g: "back" }, tracks: { "back arrow": "0|2 x1|4 x-2 cut|8 x-2|10 x-1|12", _g: "4 x1 d.4|6 d.25|8", arrow: "0|2 x1|4 x-1|8|12" } },
  arrowdowncircle: { fx: "winddown 6 8,0 amethyst | dust 8 8,15 7 | ring 8 8,14 amethyst 5", tracks: { "back arrow": "0|2 y-2|4 y-3|6 y-3|8 y1 cut|10 y1 j.5|12|16", back: "0|8 !|10|16" } },
  questionmark: { fx: "dust 6 8,15 3 | twinkle 12 8,2 paper 2", extra: { coin: disc("gold", 6, 0, 4), thin: pane("gold", 7, 0, 2, 4, 5) }, tracks: { hook: "0|2 gold|4 l1|6 !|8 sapphire|18", "hook dot": "0|6 y-1|8|18", coin: "8 y-3|10 y-5 s0|12 y-4|14 y-2 d.5|16", thin: "10 y-5|12" } },
};
