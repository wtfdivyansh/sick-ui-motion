import type { Act } from "../act";
import { d, s } from "../art/kit";

export const set70: Record<string, Act> = {
  joystick: { fx: "hit 12 11,9 gold 5", tracks: { knob: "0|2 x-2 y1 cut|4 x-3 y1 cut|6 x0 cut|8 x2 y1 cut|10 x2 y1|12 cut|18", stick: "0|2 x-1 cut|4 x-1|6 cut|8 x1 cut|10 x1|12 cut|18", button: "0|12 y1 ! cut|14|18", base: "0|12 y1|14|18" } },
  sword: { fx: "hit 8 12,8 gem 6 | twinkle 14 11,3 gem 3", tracks: { "blade guard grip jewel": "@5,11 0|2 r-30 cut|4 r-40 cut|6 r50 cut|8 r55 cut|10 r55|12 r20 cut|14 cut|20", blade: "0|14 !|16|20" } },
  potion: { fx: "rise 6 8,6 amethyst 5 | bits 10 8,3 pink 5", tracks: { brew: "0|2 l1|4|6 pink !|8 pink|12 pink|14 amethyst !|16|20", bubble: "0|2 y-1 x-1|4 y-2 x1|6 s0|8 x-1|10 y-2|12 s0|14|20", cork: "0|4 x-1|5 x1|6 x-1|7 x1|8 y-2|10 y-4|12 y-3|14 y1|16|20", glass: "0|4 x1|5 x-1|6 x1|7 x-1|8|14 y1|16|20" } },
  chest: { fx: "rise 6 8,6 gold 6 | dust 16 8,15 7", extra: { _in: d("gold", 3, 6, "..56..65../.565565565/5555555555"), coin: s("gold", 7, 5, "#") }, tracks: { "lid straps": "0|2 y1|4 y-1|6 y-3|14 y-3|16 y1|18|22", clasp: "0|2 !|4 s0|16 !|18|22", _in: "4|6 !|8|10 l1|12|14 !|16", coin: "6|8 y-4|10 y-5|12 y-2|14", "box bands": "0|2 y1|4|16 y1|18|22" } },
  diamond: { fx: "twinkle 8 12,4 gem 4 | twinkle 12 4,6 gem 3", tracks: { facets: "@8,3 0|2 l1|4 g|8 g|12|18", gem: "0|2 y-1|4 y-1 g|8 g|10 y0|12|18", "facets+": "0|2 y-1|4 y-1|10 y0|18" } },
  ghost: { fx: "ring 8 8,8 amethyst 9", tracks: { sheet: "0|2 d.6|4 d.3|6 s0|8 y-1 !|10 y-1|12 y-2|14 y-1|16|20", "eyes cheeks mouth": "0|2 y0|4 s0|8 y-1|10 y-1|12 y-2|14 y-1|16|20", mouth: "@t 0|4 s0|8 h3 cut|12 h3|14 cut|20", eyes: "@c 0|2 h.4 cut|4 cut|20" } },
  bomb: { fx: "boom 10 8,9 gold 8", tracks: { fuse: "0|2 x-1 !|4 x-2 y1|6 x-3 y1 !|8 x-4 y1|9 s0|18 !|20|22", cord: "@l 0|2 a.8 cut|4 a.6 cut|6 a.4 cut|8 a.2 cut|9 s0|16|22", body: "0|2|4 ruby|5|6 ruby|7|8 ruby !|9 ruby !|10 s0|16 y-1|18|22", cap: "0|10 s0|16 y-1|18|22", glint: "0|8 s0|18|22" } },
  map: { fx: "hit 12 10,10 ruby 5", tracks: { route: "@l 0|2 s0|4 a.2 cut|6 a.45 cut|8 a.7 cut|10 a1 cut|20", cross: "0|2 s0|10 y-3|12 y1 !|14|20", "paper fold": "0|12 y1|14|20" } },
  bow: { fx: "hit 8 14,1 gold 4", tracks: { "arrow tip tail": "0|2 x-1 y1|4 x-2 y2|6 x1 y-1|7 x2 y-2|8 s0|12 x-2 y2|14 x-1 y1|16|20", string: "0|2 x-1 y1|4 x-1 y1|6 x1 y-1|7 x-1 y1|8 x1 y-1|9|20", curve: "0|2 l1|4 l1|6 x1 y-1|7|20" } },
  boot: { fx: "windright 4 0,11 | dust 14 9,15 6", tracks: { "shoe sole laces": "0|2 y1|4 x1 y-2|6 x2 y-3|8 x2 y-2|10 x2 y-3|12 x1 y-1|14 y1|16|20", wing: "@6,8 0|2 y1|4 x1 y-2 h.6 cut|6 x2 y-3 cut|8 x2 y-2 h.6 cut|10 x2 y-3 cut|12 x1 y-1 h.6 cut|14 y1 cut|16 cut|20" } },
};
