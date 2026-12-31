import type { Act } from "../act";
import { d } from "../art/kit";

export const set35: Record<string, Act> = {
  mediumlogo: { tracks: { a: "@c 0|2 w.67 cut|4 w.34 cut|6 w.67 cut|8|18", b: "@c 0|4 w.67 cut|6 w.34 cut|8 w.67 cut|10|18", c: "@c 0|6 b.5|8 b.17|10 b.5|12 !|14|18" } },
  amazonlogo: { extra: { crate: d("clay", 1, 4, "44444455444444/44444455444444/44444455444444/44444444444444/44444444444444/44444444444444/44444444444444/42444444444424/44224444442244/44442222224444/44444444444444/33333333333333"), left: d("clay", 1, 3, "2222222"), right: d("clay", 8, 3, "2222222"), halo: d("paper", 3, 1, "...5555.../..555555../.55555555./..5555555./..5555555./.55555555./.55555555./.55555555./..55555555/...555.55."), out: d("coal", 4, 2, "..2222../.22..22./.....22./..22222./.22..22./.22.222./..222.22") }, tracks: { "tile a smile tip": "0|2 h.8 cut|4 s0 hold|20 h.9 hold|22 cut|34", a: "0|4 s0 hold|24 hold|34", crate: "4 y-3|7 in|8 h.8 cut|10 cut|20", left: "4 y-3|7 in|8 y2 cut|10 cut|11 x-1 y-3 r60 hold|20 x-1 y-3 r60", right: "4 y-3|7 in|8 y2 cut|10 cut|11 x1 y-3 r-60 hold|20 x1 y-3 r-60", "halo out": "12 y-2 b.5|13 y-5 b.6|15 y-6 b.7 out|18 y-5 b.7|20 y-3 b1|22 y-1|24" } },
  shopifylogo: { extra: { _shirt: d("sapphire", 2, 0, ".44..44./44444444/4.4444.4/..4444../..4444../..3333.."), _gift: d("pink", 3, 0, ".5..5./..55../445544/445544/555555/445544/445544") }, tracks: { "bag side s": "0|7|8 h.9 cut|10 y-1 cut|12 cut|15|16 h.9 cut|18 y-1 cut|20 cut|22 y-2|25 y-2|27|28 h.9 cut|30 cut|34", _shirt: "1 y-7|7 y3 in|8 y5", _gift: "9 y-8|15 y3 in|16 y5" } },
  linearlogo: { fx: "windleft 4 12,12 amethyst", tracks: { disc: "0|2 y-1|4|18", one: "0|2 s0|4 x2 y2|6|18", two: "0|2 s0|6 x2 y2|8|18", three: "0|2 s0|8 x2 y2|10|18", "one two three": "0|12 l1|14|18" } },
  zoomlogo: { extra: { rec: d("ruby", 4, 7, "44/44") }, tracks: { eye: "0|2 x1|4 x-1|6|12 x1|14|18", cam: "0|2 x-1|4 !|6|18", rec: "4|6 s0|8|10 s0|12|14" } },
  mastercardlogo: { fx: "hit 6 8,8 gold 6", tracks: { left: "0|2 x1|4 x2|6 x3|8 x-1|10|18", right: "0|2 x-1|4 x-2|6 x-3|8 x1|10|18", both: "0|6 !|8|18" } },
  canvalogo: { fx: "twinkle 12 12,4 paper 2", tracks: { c: "@t 0|2 b0|4 b.25 cut|6 b.5 cut|8 b.75 cut|10 b1 cut|12 !|14|18", disc: "0|12 g6|14 g14|16 g22|18" } },
  visalogo: { fx: "windright 4 2,8 paper", tracks: { v: "0|2 x1|4 x-1|6|10 y-1|12|18", i: "0|4 x-1|6|12 y-1|14|18", s: "0|4 x-1|6|14 y-1|16|18", a: "0|2 x-1|4 x1|6|16 y-1|18|20", tile: "0|4 g4|6 g12|8 g20|10|20" } },
  salesforcelogo: { fx: "windright 2 1,8 gem", tracks: { "cloud word": "0|2 x-1|4 x-1 y1|6 x1|8 x1 y-1|10|18", word: "@l 0|2 a0|8 a.3|10 a.6|12 a1|18" } },
  adobelogo: { fx: "hit 10 8,8 ruby 3", tracks: { left: "0|2 x2|4 x-1|6|18", right: "0|2 x-2|4 x1|6|18", a: "@b 0|2 s0|6 b-.4 cut|8 b-.7 cut|10 b-1 cut !|12|18" } },
};
