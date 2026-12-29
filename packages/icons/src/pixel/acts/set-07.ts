import type { Act } from "../act";
import { d, pane, s } from "../art/kit";
import { slash } from "./shapes";

export const set07: Record<string, Act> = {
  move: { fx: "windup 2 8,14 | windright 6 2,8 | winddown 10 8,2 | windleft 14 14,8", tracks: { "v h": "0|2 y-2 cut|4 y-2|6 x2 cut|8 x2|10 y2 cut|12 y2|14 x-2 cut|16 x-2|18" } },
  wrap: { fx: "hit 14 5,13 ruby 3 | twinkle 16 5,12 ruby 2", tracks: { a: "@l 0|2 a0|4 a.3|6 a.7|8 a1", b: "@l 0|2 s0|8 b.2|10 b.4|12 b.6|14 b1|16" } },
  opacity: { fx: "twinkle 20 5,5 paper 2", tracks: { "drop": "0|4 d.75|6 d.5|8 d.25|12 d.25|14 d.5|16 d.75|18", half: "0|4 d.75|6 d.5|8 d.25|12 d.25|14 d.5|16 d.75|18" } },
  paintroller: { fx: "bits 10 6,14 ruby 3 | twinkle 16 2,2 paper 2", extra: { _paint: pane("ruby", 1, 0, 11, 14, 3) }, tracks: { "roll arm grip": "0|2 y-1|4 y1|6 y4|8 y8 lin|10 y9|14 y9|16 y5 cut|18|20", _paint: "4 b.35|6 b.5|8 b.8|10 b1|14 d.75|16 d.5|18 d.25|20" } },
  signature: { fx: "twinkle 18 14,9 paper 3 | bits 14 14,11 sapphire 2", tracks: { ink: "@l 0|2 a0|4 a0|6 a.25|8 a.45|10 a.6|12 a.8|14 a1", pen: "0|2 x-7 y1|4 x-7 y2|6 x-5 y6|8 x-2 y3|10 y7|12 x3 y5|14 x5 y6|16 x5 y3|18" } },
  screenshare: { fx: "windup 6 8,8 | hit 8 8,2 paper 3 | ring 10 8,2 gem 8", tracks: { arrow: "0|2 y1|4 y1|6 y-3 in|8 y-3 s0|12 y3|14 y1|16", view: "0|8 !|10 l1|12|16", "body stand": "0|8 y1|10|16" } },
  cameraoff: { fx: "hit 6 8,9 ruby 5 | bits 8 8,9 ruby", parts: { bar: slash() }, tracks: { "top body ring lens": "0|2 y1|4 y1|6 j.5|10|14", lens: "0|4 l2|6|14", bar: "0|4 x-1 y-1|6 !|8|14" } },
  wifioff: {
    fx: "hit 14 8,8 ruby 4",
    draw: { far: s("sapphire", 1, 3, "...########.../.############./###........###"), mid: s("sapphire", 4, 7, ".######./##....##"), dot: s("gem", 7, 11, "##/##"), bar: slash() },
    tracks: { dot: "0|2 coal|4|10 coal|18", mid: "0|2 coal|6 sapphire|8 coal|18", far: "0|2 coal|8 sapphire|10 coal|18", bar: "0|12 x-1 y-1|14 !|16|18", "far mid dot": "0|14 j.5|18 d.4|20 d.7|22" },
  },
  qrscan: { fx: "twinkle 18 5,5 leaf 2 | twinkle 20 10,10 leaf 2", extra: { beam: d("ruby", 1, 1, "44444444444444") }, tracks: { beam: "2|12 y13 lin|14 y13", "a b": "0|6 leaf|8 l1|10 coal|14 leaf|22 leaf", "c e": "0|10 leaf|12 l1|14 leaf|22 leaf", corners: "@c 0|14 l2|16 l1|22" } },
  zip: { fx: "dust 14 8,15 5 | hit 14 8,13 3", tracks: { pull: "0|2 y-2|4 y-5|6 y-8|8 y-8|10 y-4 in|12 y1 in|14 y1|16", teeth: "@7,1 0|2 a1|4 a.5|8 a.5|10 a1|16", page: "0|12 y1|14|16" } },
};
