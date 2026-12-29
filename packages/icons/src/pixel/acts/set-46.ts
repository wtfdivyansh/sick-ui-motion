import type { Act } from "../act";
import { d } from "../art/kit";

export const set46: Record<string, Act> = {
  parcel: { fx: "hit 8 8,4 5 | dust 8 8,14 7", tracks: { "lid lidtape": "0|2 y-3|4 y-4|6 y-4|8 y1|10|18", "body tape label": "0|8 y1|10|18", label: "0|2 s0|12 !|14|18" } },
  returns: { fx: "windright 6 11,4 leaf", tracks: { arrow: "0|2 x2 y1|4 x3 y1|6 x-2|8 x-2|10|18", "body tape": "0|2 y1|4|6 x-1|8|18" } },
  barcode: { fx: "twinkle 14 13,3 leaf 2", extra: { beam: d("ruby", 2, 4, "4/5/5/5/5/4") }, tracks: { beam: "2|4 x4|6 x8|8 x11|10 x6|12 x0|14", bars: "0|12 !|14|18", nums: "0|2 a0|4 a.4|6 a.7|8 a1|18" } },
  qr: { fx: "twinkle 16 13,3 leaf 2", extra: { beam: d("ruby", 1, 3, "45555555555554") }, tracks: { beam: "2|4 y3|6 y7|8 y10|10 y5|12 y0|14", a: "0|14 !|16 leaf|18 sapphire|20", b: "0|14 !|16 leaf|18 sapphire|20", c: "0|14 !|16 leaf|18 sapphire|20" } },
  coupon: { fx: "bits 6 6,8 ruby 4", tracks: { left: "0|2 x-1|4 x-1|6 x-2 y1 r-12 cut|8 x-2 y1|12 x-1|14|18", cut: "@t 0|2 b.3|4 b1 cut|6 s0|14|18", "right pct": "0|6 x1|8 x1|12|18", pct: "0|10 !|12|18" } },
  tag: { fx: "windleft 4 14,8 gold | twinkle 14 11,4 paper 2", tracks: { "body hole text": "@4,3 0|2 r25 cut|4 r38 cut|6 r-15 cut|8 r-25|10 r12 cut|12 r-6 cut|14|18", text: "0|2 a1|18" } },
  payment: { fx: "hit 10 4,14 leaf 3", tracks: { "card stripe": "0|2 y-1|4 y3|6 y5|8 y5|12 y-1|14|18", led: "0|2 l-2|6 gold !|8 gold|10 leaf !|12 leaf|16 ruby|18", screen: "0|6 l1|8|10 leaf !|12 leaf|16 gem|18", keys: "0|6 l2|8|18" } },
  coins: { fx: "hit 4 4,13 2 | hit 6 4,10 2 | hit 8 4,7 2 | hit 10 4,4 3 | twinkle 14 6,3 paper 2", tracks: { a0: "0|2 y-12 s0|3 y-6|4|20", a1: "0|2 s0|5 y-6|6|20", a2: "0|2 s0|7 y-5|8|20", a3: "0|2 s0|9 y-4|10 !|12|20", b0: "0|2 s0|11 y-6|12|20", b1: "0|2 s0|13 y-5|14 !|16|20" } },
  bill: { fx: "bits 12 8,14 paper 4", tracks: { page: "@t 0|2 b.2|4 b.35|6 b.5|8 b.7|10 b1 y1|12|18", l1: "0|2 s0|6|18", l2: "0|2 s0|8|18", sum: "0|2 s0|12 !|14|18", "slot lip": "0|2 x1|3 x-1|4 x1|5 x-1|6 x1|7 x-1|8 x1|9 x-1|10|18" } },
  transfer: { fx: "windright 4 1,5 leaf | windleft 4 15,11 sapphire", tracks: { up: "0|2 x-2|4 x3|6 x5 d.4|8 x-6 d.4|10 x-1|12 x1|14|18", down: "0|2 x2|4 x-3|6 x-5 d.4|8 x6 d.4|10 x1|12 x-1|14|18" } },
};
