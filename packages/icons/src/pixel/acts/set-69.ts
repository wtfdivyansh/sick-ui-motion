import type { Act } from "../act";
import { d } from "../art/kit";

export const set69: Record<string, Act> = {
  saturn: { extra: { moon: d("gem", 0, 11, "56/45") }, tracks: { moon: "2|4 x3 y0|6 x7 y-3|8 x11 y-5|10 x14 y-7|11", bands: "0|2 x1|4|6 x1|8|10 x1|12|18", orbit: "0|2 l1|10 l1|12|18", planet: "0|12 l1|14|18", back: "0|18" } },
  astronaut: { extra: { star: d("gold", 5, 5, ".5./565/.5.") }, tracks: { all: "0|2 y-1|6 y-2|10 y-1|14|18", light: "0|3 x-1|4 s0|14 x-1|16|18", star: "4 y-1|6 x1 y-2|8 x2 y-2|10 x4 y-1|12", badge: "0|2 !|4|8 !|10|14 !|16|18" } },
  comet: { fx: "boom 10 5,12 gold 6", tracks: { "rock pit": "0|2 x4 y-4 s0|4 x4 y-4|6 x3 y-3|8 x1 y-1|10 x-1 y1|12|18", tail: "0|2 x4 y-4 s0|4 x4 y-4|6 x3 y-3|8 x1 y-1|10 x-1 y1|12 l1|14|18", fire: "0|2 x4 y-4 s0|4 x4 y-4|6 x4 y-4|8 x1 y-1|10|12 x1 y-1|14|18", rock: "0|10 !|12|18" } },
  ufo: { extra: { _beam: d("gem", 4, 12, ".666666./.555555./55555555"), cow: d("pink", 7, 14, "565/4.4") }, tracks: { "dome pilot rim lamps": "0|2 y-1|4 y-3|12 y-3|14 y-1|16|20", _beam: "4 y-3|6 y-2|8 y-2 l-1|10 y-2|11 y-3|12", cow: "6|8 y-2|10 y-4|11", lamps: "0|2 gold !|4 gold|6 gem !|8 gem|10 gold !|12 gold|14 ruby !|16|20", pilot: "0|12 y-1|14|16|20" } },
  satellite: { fx: "ring 8 7,2 sapphire 5 | ring 12 7,2 sapphire 5", tracks: { all: "0|2 x-1 y1|6 x-1 y1|10 x1 y-1|14 x1 y-1|16|18", panels: "0|2 l-1|4 !|6|18", signal: "0|6 !|8 gold|10 ruby|12 gold|14 ruby|16 sapphire|18" } },
  antenna: { fx: "bits 6 9,5 ruby 3", tracks: { waves: "0|2 s0|6 x-3 y3|8 x-1 y1|10 x1 y-1|12 s0|14 x-2 y2|16|20", radar: "0|2 !|4|6 !|8|14 !|16|20", "dish strut radar+": "0|2 y1|4 x-1|6|20" } },
  alien: { fx: "ring 6 8,8 land 9", tracks: { eyes: "@c 0|2 h.3 cut|4 cut|6 land !|8 land l2|10 gem|12 gem l2|14 coal|16 h.3 cut|18 cut|20", mouth: "@c 0|6 w2 cut|14 cut|20", face: "0|6 l1|8|20" } },
  galaxy: { fx: "twinkle 8 3,3 gem 2 | twinkle 12 13,13 gem 2", tracks: { spiral: "@8,8 0|2 r-45 cut|4 r-90 cut|6 r-135 cut|8 r-180 cut|10 r-225 cut|12 r-270 cut|14 cut|18", stars: "0|2 l1|4 l-1|6 !|8|10 l-1|12 !|14|18", core: "0|4 !|6|10 !|12|18" } },
  lander: { fx: "dust 12 8,15 8", tracks: { "feet hull window mast flag": "0|2 y-5 s0|3 y-5|6 y-4|8 y-3|10 y-1|12 y1|14|22", burn: "@t 0|2 s0|3 y-5|4 y-5 h1.5 cut|5 y-5 cut|6 y-4 h1.5 cut|7 y-3 cut|8 y-3 h1.5 cut|9 y-2 cut|10 y-1 cut|12 s0|22|24", "flag+ mast+": "0|2 s0|16 y2|18 y-1|20|22" } },
  rover: { fx: "dust 4 2,15 gold 3 | dust 10 2,15 gold 3 | twinkle 14 12,3 gem 3", tracks: { "bed payload": "0|2 y-1|4|6 y-1|8|10 y-1|12|18", "neck head lens": "0|2 y-1|4 x-1|6 x-1 y-1|8 x1|10 x1 y-1|12|18", wheels: "0|2 l2|4|6 l2|8|10 l2|12|18", lens: "0|14 gem !|16 gem|18", all: "0|4 x1|10 x1|12 x-1|14|18" } },
};
