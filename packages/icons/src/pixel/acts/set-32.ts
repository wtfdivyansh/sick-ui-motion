import type { Act } from "../act";
import { box, d } from "../art/kit";

export const set32: Record<string, Act> = {
  instagramlogo: { fx: "hit 8 11,3 pink 4", tracks: { ring: "@c 0|2 w.75 h.75 cut|4 w.5 h.5 cut|6 w.5 h.5|8 w1 h1 cut !|10|16", dot: "0|2 y0|8 !|10|16", card: "0|4 l-1|6 l-1|8 !|10|16" } },
  telegramlogo: { fx: "windright 6 4,10 paper", tracks: { plane: "0|2 x-1 y1|4 x-1 y1|6 x3 y-2 a.7 cut|8 s0|10 x-3 y2|12 x-1 y1|14 x1 y-1|16|18" } },
  applelogo: { fx: "bits 6 13,8 paper 4 | bits 10 13,8 paper 3", extra: { side: d("paper", 11, 6, "55/55/55/55/55") }, tracks: { side: "2|4 l0|6 a.5 cut|8 a.5|10", fruit: "0|6 x-1|8|10 x-1|12|16", leaf: "0|6 x-1 y-1|8|10 x-1|12|16" } },
  microsoftlogo: { tracks: { a: "@c 0|2 w.5 cut|4 w0 cut|6 w.5 cut|8 !|10|18", b: "@c 0|2|4 w.5 cut|6 w0 cut|8 w.5 cut|10 !|12|18", d: "@c 0|4|6 w.5 cut|8 w0 cut|10 w.5 cut|12 !|14|18", c: "@c 0|6|8 w.5 cut|10 w0 cut|12 w.5 cut|14 !|16|18" } },
  redditlogo: { art: { grin: d("ruby", 5, 9, "444444/.4444.") }, tracks: { "head eyes mouth": "0|2 y1|4 y-1|6 y0|8 y-1|10 y0|12 y-1|14|18", eyes: "0|4 b.5|14|18", mouth: "0|4 #grin|14|18" } },
  vercellogo: {
    extra: { t: d("paper", 5, 2, "..5../.555./55555"), l: d("paper", 2, 8, "..5../.555./55555"), r: d("paper", 9, 8, "..5../.555./55555") },
    tracks: { mark: "0|2 !|4 s0|14 !|16|18", t: "4 y1|6|12 y1|14", l: "4 x2 y-1|6|8 !|10|12 x2 y-1|14", r: "4 x-2 y-1|6|10 !|12 x-2 y-1|14" },
  },
  androidlogo: { tracks: { "head eyes": "0|2 y1|4 x-1|6 x-1|8 x1|10 x1|12 y1|14|18", eyes: "0|4 x-1|6 x-1|8 x1|10 x1|12 b.5|14|18" } },
  chromelogo: { tracks: { "red gold green": "@7.5,7.5 0|2 r30 cut|4 r90 cut|6 r180 cut|8 r270 cut|10 r330 cut|12 cut|18", eye: "@c 0|4 w.66 h.66 cut|10 w1 h1 cut|12 !|14|18" } },
  npmlogo: {
    fx: "dust 4 4,1 ruby 3 | dust 8 12,1 ruby 3 | dust 12 8,1 ruby 3",
    extra: { _a: box("ruby", 2, 0, 4, 4), _b: box("copper", 10, 0, 4, 4), _c: box("ruby", 6, 0, 4, 4) },
    tracks: { _a: "2 y-3|4 y0|6 y3|8", _b: "6 y-3|8 y0|10 y3|12", _c: "10 y-3|12 y0|14 y3|16", "box n": "0|4 y1|6|8 y1|10|12 y1|14|18" },
  },
  wechatlogo: { tracks: { "big be": "0|2 y-1|4 y1|6|18", be: "0|2 b.5|4|6 b.5|8|18", "small se": "0|8 y-1|10 y1|12|18", se: "0|8 b.0 s0|10|12 s0|14|18" } },
};
