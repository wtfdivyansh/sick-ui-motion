import type { Act } from "../act";
import { box, d, disc, pane, s } from "../art/kit";

export const set41: Record<string, Act> = {
  mouse: { fx: "hit 4 5,3 sapphire 4 | hit 10 5,3 sapphire 4", extra: { press: d("sapphire", 4, 3, ".22/222/222/222") }, tracks: { press: "4|6|10|12", "body seam split wheel cord": "0|4 y1|6|10 y1|12|18", wheel: "0|12 y1|14 y-1|16|18" } },
  keyboard: { fx: "dust 14 8,14 5", art: { t: d("paper", 2, 7, "55......55/.........55") }, tracks: { top: "0|2 a.3 l-2|4 l0|8 y1|10|18", mid: "0|4 y1|6|10 y1|12|18", side: "0|6 y1 !|8|18", space: "0|12 y1|14 !|16|18", tray: "0|2 l1|4|6 l1|8|10 l1|12|18" } },
  desktop: {
    fx: "hit 6 5,5 4",
    extra: { win: pane("paper", 3, 3, 9, 6, 6), bar: pane("amethyst", 3, 3, 9, 2, 4), cur: s("paper", 5, 5, "#../##./###/##.") },
    tracks: { cur: "2 x5 y1|4 x2 y0|6 !|8|14 x3 y1|16 d.4|18", win: "8|14|16 d.4|18", bar: "8|14|16 d.4|18", screen: "0|6 l1|8|18" },
  },
  tablet: { fx: "windright 4 1,2 steel | twinkle 14 10,4 paper 2", tracks: { "body home": "@7.5,7.5 0|2 r-45 cut|4 r-90 cut|6 r-90|10 r-90|12 r-45 cut|14|18", "view sun hill": "@7.5,7.5 0|2 r-45 cut|4 r-90 cut|6 cut|10|12 r-45 cut|14|18" } },
  scanner: { fx: "winddown 2 8,0 steel | twinkle 14 12,10 leaf 2", tracks: { lid: "0|2 y3|4 y3|14 y3|16 y-1|18|20", beam: "0|4 x0 l1|6 x3 l1|8 x6 l1|10 x9 l1|12 x4 l1|14|20", glass: "0|4 l2|14 l2|16|20", led: "0|4 ruby|14 leaf !|16|20" } },
  webcam: { fx: "hit 10 11,2 ruby 3", tracks: { "ring iris glint": "0|2 x-1|4 x-1|6 x1|8 x1|10|18", iris: "@c 0|10 w.6 h.6 cut|12 w1 h1 cut !|14|18", led: "0|2 coal|10 ruby !|12|14 coal|16 ruby|18", glint: "0|10 s0|14|18" } },
  smartwatch: { fx: "ring 4 8,8 ruby 6 | ring 10 8,8 ruby 6", tracks: { heart: "@c 0|2 w.6 h.6 cut|4 w1.4 h1.4 cut !|6|8 w.6 h.6 cut|10 w1.4 h1.4 cut !|12|18", "strap body": "0|4 x1|5 x-1|6|10 x1|11 x-1|12|18" } },
  charger: { fx: "zap 8 5,2 gold 4 | zap 10 11,2 gold 4", extra: { wall: box("paper", 1, -2, 14, 4) }, tracks: { "cord plug prongs bolt": "0|2 y3|4 y3|6 y1|8 y1|14 y2|16|20", wall: "2 y-2|4|14|16 d.5|18", bolt: "0|2 l-3|8 !|10|12 l1|14|20" } },
  sync: { fx: "windright 6 1,2 sapphire | windleft 6 15,14 leaf", tracks: { "a b": "@7.5,7.5 0|2 r-20 cut|4 r45 cut|6 r90 cut|8 r180 cut|10 r270 cut|12 r330 cut|14|18" } },
  database: { fx: "winddown 4 8,0 leaf | dust 8 8,14 6", extra: { _bit: disc("leaf", 6, -2, 4) }, tracks: { _bit: "2 y-2|4 y1|6 y4|8", "a lid": "0|6 y1|8|18", b: "0|8 y1|10|18", c: "0|10 y1|12|18", l1: "0|6 !|8 leaf|14|18", l2: "0|8 !|10 leaf|14|18", l3: "0|10 !|12 leaf|14|18" } },
};
