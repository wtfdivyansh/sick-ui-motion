import type { Act } from "../act";
import { disc, pane } from "../art/kit";
import { round } from "./shapes";

export const set12: Record<string, Act> = {
  circle: { fx: "twinkle 14 8,2 paper 2 | ring 14 8,8 sapphire 9", tracks: { a: round(2, 14), "a+": "0|14 !|16|18" } },
  square: { fx: "dust 10 8,15 7 | hit 10 8,14 amethyst 3", tracks: { a: "0|2 y-8 cut|4 y-6 cut|6 y-4 cut|8 y-2 cut|10 ! cut|12|14" } },
  addcircle: { fx: "ring 8 7,9 sapphire 9 | rise 8 8,8 gold 6", extra: { coin: disc("gold", 11, -1, 4), shine: pane("paper", 12, 0, 1, 2, 5) }, tracks: { "coin shine": "0 y-2|2 y-2|4 x-1 y1|6 x-2 y3|8", shine: "0|4 x1|6", "body across up": "0|8 !|10|16", "across up": "0|2 y1|8|16" } },
  pulseline: { fx: "twinkle 6 4,3 paper 2 | twinkle 10 8,14 paper 2 | ring 6 5,5 ruby 6", tracks: { a: "@l 0|2 a0|4 a.2|6 a.35|8 a.5|10 a.65|12 a.85|14 a1|16 l1|18|20" } },
  playcircle: { fx: "windright 12 2,8 leaf | ring 12 8,8 leaf 10", tracks: { mark: "0|2 s0|4|6 s0|8|10 s0|12 x1|14|18", body: "0|12 !|14|18" } },
  removecircle: { fx: "windright 6 3,8 paper | hit 8 8,8 paper 4 | bits 10 8,6 paper 4", extra: { up: pane("paper", 7, 4, 2, 8, 5) }, tracks: { up: "2|8|10 d.5|12", bar: "0|2|4 x-3 d.5|6 x-1|8|16", body: "0|8 l2|10|16", "body bar up": "0|8 x-1|10 x1|12|16" } },
  checkbox: { fx: "hit 8 7,10 leaf 4 | twinkle 14 13,4 paper 2", tracks: { body: "0|2 paper|8 ! sapphire|10|18", tick: "@l 0|2 s0|8 a.35|10 a.7 cut|12 a1 cut|18", "body tick": "0|6 y1|8|18" } },
  pausecircle: { fx: "ring 12 8,8 gold 10 | sweat 12 8,1 gem", tracks: { a: "@7,11 0|2 h.3 cut|4 h.8 cut|6 h.5 cut|8 h.2 cut|10 h.7 cut|12|18", b: "@10,11 0|2 h.7 cut|4 h.3 cut|6 h1 cut|8 h.6 cut|10 h.3 cut|12|18", body: "0|12 !|14|18" } },
  radioselected: { fx: "charge 4 8,8 sapphire 8 | hit 10 8,8 paper 4", tracks: { dot: "0|2 d.5|4 s0|10 !|12|16", ring: "0|4 coal|10 sapphire l1|12|16" } },
  arrowupcircle: { fx: "rise 4 8,13 sapphire 6 | rise 10 8,13 gold 5 | twinkle 14 8,3 paper 3", tracks: { "body arrow": "0|2 y1|4 y-1|6 y-1|8 y1|10 y-2|14 y-2|16|18", arrow: "0|4 y-1|6 y-1|8|10 y-1|14|18" } },
};
