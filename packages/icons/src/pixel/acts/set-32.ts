import type { Act } from "../act";
import { box, d, s } from "../art/kit";

export const set32: Record<string, Act> = {
  instagramlogo: { fx: "hit 8 11,3 pink 4", tracks: { ring: "@c 0|2 w.75 h.75 cut|4 w.5 h.5 cut|6 w.5 h.5|8 w1 h1 cut !|10|16", dot: "0|2 y0|8 !|10|16", card: "0|4 l-1|6 l-1|8 !|10|16" } },
  telegramlogo: { fx: "windright 6 4,10 paper", tracks: { plane: "0|2 x-1 y1|4 x-1 y1|6 x3 y-2 a.7 cut|8 s0|10 x-3 y2|12 x-1 y1|14 x1 y-1|16|18" } },
  applelogo: { fx: "bits 6 13,8 paper 4 | bits 10 13,8 paper 3", extra: { side: d("paper", 11, 6, "55/55/55/55/55") }, tracks: { side: "2|4 l0|6 a.5 cut|8 a.5|10", fruit: "0|6 x-1|8|10 x-1|12|16", leaf: "0|6 x-1 y-1|8|10 x-1|12|16" } },
  microsoftlogo: { tracks: { a: "@c 0|2 w.5 cut|4 w0 cut|6 w.5 cut|8 !|10|18", b: "@c 0|2|4 w.5 cut|6 w0 cut|8 w.5 cut|10 !|12|18", d: "@c 0|4|6 w.5 cut|8 w0 cut|10 w.5 cut|12 !|14|18", c: "@c 0|6|8 w.5 cut|10 w0 cut|12 w.5 cut|14 !|16|18" } },
  redditlogo: { parts: { head: d("paper", 1, 2, "............../.......5....../.......5....../......5......./.555555555555./55555555555555/55555555555555/.555555555555./.555555555555./..5555555555../...55555555..."), ball: d("paper", 10, 2, ".55/555/.55") }, art: { grin: d("ruby", 5, 9, "444444/.4444.") }, tracks: { "head eyes mouth": "0|2 y1|4 y1|6|14|16 y1 hold|18 hold|20 y-1|22|24 y-1|26|32", ball: "0|2 y1 x1|4 y1 x1|8 y-3 out|10 y-3|14 y0 in|16 y1 hold|18 hold|20 y-1|22|24 y-1|26|32", eyes: "0|4 y-1 hold|12 y-1|14 b.5 hold|26 b.5|28 hold|32", mouth: "0|14 #grin hold|26 #grin|28 hold|32" } },
  vercellogo: {
    extra: { t: d("paper", 5, 2, "..5../.555./55555"), l: d("paper", 2, 8, "..5../.555./55555"), r: d("paper", 9, 8, "..5../.555./55555") },
    tracks: { mark: "0|2 !|4 s0|14 !|16|18", t: "4 y1|6|12 y1|14", l: "4 x2 y-1|6|8 !|10|12 x2 y-1|14", r: "4 x-2 y-1|6|10 !|12 x-2 y-1|14" },
  },
  androidlogo: { art: { down: s("leaf", 0, 4, "##...######...##/.##############./..############../.##############./.##############./################/################/################/################"), joy: d("coal", 4, 8, ".1....1./1.1..1.1") }, tracks: { "head eyes": "0|2 y1|4 y1|6 y-1|8|10 y1|12 y1|14 y-1|16 x1|18 x-1|20 x1|22 x-1|24 x0|34", head: "0|2 #down hold|5 #down|6 hold|10 #down hold|13 #down|14 hold|34", eyes: "0|4 #joy hold|26 #joy|28 hold|34" } },
  chromelogo: { tracks: { "red gold green": "@7.5,7.5 0|2 r30 cut|4 r90 cut|6 r180 cut|8 r270 cut|10 r330 cut|12 cut|18", eye: "@c 0|4 w.66 h.66 cut|10 w1 h1 cut|12 !|14|18" } },
  npmlogo: {
    fx: "dust 4 4,1 ruby 3 | dust 8 12,1 ruby 3 | dust 12 8,1 ruby 3",
    extra: { _a: box("ruby", 2, 0, 4, 4), _b: box("copper", 10, 0, 4, 4), _c: box("ruby", 6, 0, 4, 4) },
    tracks: { _a: "2 y-3|4 y0|6 y3|8", _b: "6 y-3|8 y0|10 y3|12", _c: "10 y-3|12 y0|14 y3|16", "box n": "0|4 y1|6|8 y1|10|12 y1|14|18" },
  },
  wechatlogo: { art: { b1: d("paper", 2, 2, "55....../55.55.55/...55.55"), b2: d("paper", 2, 2, "...55.../55.55.55/55....55"), b3: d("paper", 2, 2, "......55/55.55.55/55.55..."), s1: d("paper", 8, 8, "5...../5.5.5./..5.5."), s2: d("paper", 8, 8, "..5.../5.5.5./5...5."), s3: d("paper", 8, 8, "....5./5.5.5./5.5...") }, tracks: { be: "0|2 #b1 hold|4 #b1|5 #b2 hold|6 #b2|7 #b3 hold|8 #b3|9 #b1 hold|10 #b1|11 #b2 hold|12 #b2|13 #b3 hold|14 #b3|15 hold|28 b.5 hold|30 b.5|31 hold|34", "big be": "0|14|16 y1|18|34", se: "0|14 b.5 hold|16 b.5|17 #s1 hold|18 #s1|19 #s2 hold|20 #s2|21 #s3 hold|22 #s3|23 #s1 hold|24 #s1|25 #s2 hold|26 #s2|27 #s3 hold|28 #s3|29 hold|34", "small se": "0|28|30 y1|32|34" } },
};
