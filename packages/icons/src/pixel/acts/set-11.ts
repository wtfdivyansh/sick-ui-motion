import type { Act } from "../act";

export const set11: Record<string, Act> = {
  dragsideways: { fx: "windright 4 3,8 | windleft 10 13,8", tracks: { "l grip r": "0|4 x2 cut|6 x3|8 x3|10 x-2 cut|12 x-3|14 x-3|16 x0 lin", grip: "0|2 !|4|16|18" } },
  scrolltotop: { fx: "windup 6 8,14 sapphire | hit 8 8,3 4 | bits 10 8,3 amethyst 3", tracks: { a: "0|2 y3|4 y4|6 y1 cut|8 y-1 cut|10 y-1|12 y1|14", wall: "0|8 y-1 !|10 j.5|12|14" } },
  doublechevronup: { fx: "rise 4 8,14 sapphire 6 | twinkle 12 8,1 paper 2", extra: { _g: "b" }, tracks: { b: "0|2 y2|4 y-1 cut|8 y-1|10|14", a: "0|4 y1|6 y-2 cut|8 y-2 !|10 y-1|12|14", _g: "4 y4 d.5|6 y3 d.25|8" } },
  removefilter: { fx: "hit 6 12,12 ruby 5 | puff 8 6,5 sapphire 5 | charge 14 6,5 sapphire 7", tracks: { sign: "0|2 y-3 x2|4 y-3 x2|6 ! in|8|20", cup: "0|6 j.5|8 !|10 s0|16 d.3 cut|18 d.7 cut|20" } },
  sortaz: { fx: "ring 10 3,8 amethyst 7 | twinkle 14 12,14 paper 2", tracks: { a: "0|2 x-1|4 y4|6 y8|8 y8|10 y4|12|16", z: "0|2 x1|4 y-4|6 y-8|8 y-8|10 y-4|12|16", "a z": "0|12 !|14|16", arrow: "0|8 y-1|12 y1|14|16" } },
  arrowdownleft: { fx: "windright 4 14,2 | puff 8 3,14 3", extra: { _g: "a" }, tracks: { a: "0|2 x2 y-2|4 x3 y-3|6 x-1 y1 cut|8 x-1 y1 !|10|14", _g: "6 x2 y-2 d.5|8 x1 y-1 d.25|10" } },
  checkcircle: { fx: "ring 8 8,8 leaf 10 | bits 10 8,3 leaf 4 | twinkle 14 12,4 paper 2", tracks: { tick: "@l 0|2 s0|4 a.3|6 a.6 cut|8 a1 cut|18", body: "0|2 y1|4|8 !|10|18" } },
  alertcircle: { fx: "sweat 2 8,1 gold | ring 6 8,8 gold 10 | ring 12 8,8 gold 10", tracks: { "body bar dot": "0|2 x-1|3|4 x1|6|8 x-1|9|10 x1|12|18", "bar dot": "0|2 ruby|6 clay|8 ruby|12 clay|18", body: "0|2 l1|6|8 l1|12|18" } },
  errorcircle: { fx: "hit 4 7,7 paper 4 | hit 8 9,8 paper 4 | bits 10 8,8 ruby 5", tracks: { a: "@l 0|2 s0|4 a.5|6 a1 cut|18", b: "@r 0|2 s0|8 a-.5|10 a1 cut|18", body: "0|4 l2|6|8 !|10|18", "body a b": "0|8 y1|10 x-1|12 x1|14|18" } },
  loading: { fx: "twinkle 18 8,1 paper 2", tracks: { arc: "@8,8 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|10 r225 cut|12 r270 cut|14 r315 cut|16 r360 cut|18 r360" , track: "0|2 l-1|16|18" } },
};
