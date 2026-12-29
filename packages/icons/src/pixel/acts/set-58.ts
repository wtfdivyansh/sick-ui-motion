import type { Act } from "../act";
import { box, d } from "../art/kit";

export const set58: Record<string, Act> = {
  calendar: { fx: "hit 12 9,10 ruby 4", extra: { leaf_: box("paper", 2, 6, 12, 8), dots: d("steel", 3, 8, "4.4.4.4.4/........./4.4.4.4.4/........./4.4.4") }, tracks: { "leaf_ dots": "2|4 y1|6 y4 x-1 r-10 cut|8 y6 x-1 r-10 d.4 cut|9", today: "0|2 s0|12 !|14|18", "head rings": "0|2 y-1|4 y1|6|18" } },
  download: { fx: "winddown 6 8,1 leaf | dust 8 8,14 7", tracks: { arrow: "0|2 y-2|4 y-2|6 y3 ~|8 y2|10 y-1|12|18", tray: "0|6 y1|8 y1|10|18" } },
  camera: { fx: "boom 6 8,9 paper 6 | twinkle 14 11,3 paper 2", tracks: { button: "0|2 y1|4 y1|8|18", "ring glass": "@8,9 0|4 w.8 h.8 cut|6 cut|18", glass: "0|4 coal|6 gem !|8|18", "body hump top button+ ring+ glass+": "0|6 y1|8|18" } },
  cart: { fx: "dust 4 5,3 gold 2 | dust 14 4,15 4", extra: { _a: box("gold", 7, 0, 4, 4) }, tracks: { _a: "2 y-4|4 y0|6 y3|8 y6|9", "handle frame basket wheels": "0|6 y1|8 x-1|10 x2|12 x1|14|18", wheels: "0|8 l2|10|12 l2|14|18" } },
  star: { fx: "hit 10 8,8 gold 7 | twinkle 16 12,4 paper 2", tracks: { star: "@8,8 0|2 w.7 y-1 cut|4 w.2 y-2 cut|6 w-.7 y-2 cut|8 w.2 y-1 cut|10 w1 cut !|12|18" } },
  gift: { fx: "bits 6 8,4 gold 6 | bits 8 8,4 leaf 6 | dust 12 8,14 6", tracks: { "lid knot bow": "0|2 x-1|3 x1|4 y1|6 y-4|10 y-3|12 y1|14|18", "box band": "0|2 x-1|3 x1|4 y1|6|12 y1|14|18" } },
  location: { fx: "ring 8 8,14 ruby 7 | dust 8 8,14 5", tracks: { "pin eye": "0|2 y-4|4 y-4|6 y-1|8 y1|10|18" } },
  wallet: { fx: "twinkle 8 5,2 paper 2 | hit 14 11,9 gold 3", tracks: { note: "0|2 y1|4 y-2|6 y-3|10 y-3|12 y1|14|18", strap: "@l 0|2 x1|4 s0|12 x1|14|18", snap: "0|2 x1|4 x2|12 x1|14 !|16|18", body: "0|2 y1|4|12 y1|14|18" } },
  music: { fx: "rise 6 13,3 amethyst 3 | rise 12 3,5 pink 3", tracks: { note: "0|2 y1 x-1|4 y-2 x-1|6 y1 x1|8 y-2 x1|10 y1 x-1|12 y-1|14|18" } },
  mic: { fx: "ring 4 8,5 ruby 7 | ring 10 8,5 ruby 7", tracks: { "head grip": "0|4 y-1|6|8 y-1|10|12 y-1|14|18", grip: "0|4 l1|6|10 l1|12|18", head: "0|4 g2|6 g5|8 g8|10 g11|12|18" } },
};
