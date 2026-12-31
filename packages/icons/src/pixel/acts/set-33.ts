import type { Act } from "../act";
import { d, s } from "../art/kit";

export const set33: Record<string, Act> = {
  gitlablogo: { tracks: { left: "0|2 s0|4 !|6|18", right: "0|2 s0|6 !|8|18", chin: "0|2 s0|8 !|10|18", fox: "0|2 y1|4|12 g4|14 g10|16 g16|18" } },
  cloudflarelogo: { fx: "windright 6 2,6 copper", tracks: { flare: "0|2 x-5|4 x-5|6 x1|8 !|10|18", cloud: "0|2 x1|4 x1|6 x-1|8|10 y-1|12|18" } },
  metalogo: {
    extra: { bead: d("paper", 0, 0, "555/555/555"), tail: d("gem", 0, 0, "55/55") },
    tracks: { bead: "2 x0 y7|4 x2 y3|6 x5 y3|8 x7 y7|10 x10 y10|12 x13 y7|14 x11 y3|16 x7 y4|18 x4 y9|20", tail: "4 x1 y7|6 x3 y3|8 x6 y4|10 x8 y8|12 x11 y10|14 x14 y7|16 x11 y3|18 x7 y4|20 x5 y9 d.5|22", loop: "0|20 l1|22|24" },
  },
  nvidialogo: { tracks: { eye: "@c 0|2 b1 h.5 cut|4 h.2 cut|6 h.5 cut|8 x1|10 x1|12 x-1|14|18", lid: "@6,7 0|2 h.7 cut|4 h.4 cut|6 h.7 cut|8 h1 cut|18", block: "0|4 l1|6|18" } },
  paypallogo: { fx: "hit 8 7,8 gem 3", tracks: { back: "0|2 x-1 y-1|4 x-1 y-1|6 x1|8|18", front: "0|2 x1 y1|4 x1 y1|6 x-1|8 !|10|18" } },
  awslogo: { fx: "hit 10 13,11 gold 3", tracks: { a: "0|10 y-1|12|18", w: "0|12 y-1|14|18", s: "0|14 y-1|16|18", smile: "@l 0|2 a0|4 a.35|6 a.7|8 a1|18", tip: "0|2 s0|10 !|12|18" } },
  whatsapplogo: { extra: { t1: d("steel", 3, 4, "......5/.....5./5...5../.5.5.../..5...."), t2: d("steel", 7, 4, ".....5/....5./...5../..5.../.5...."), blue: d("paper", 3, 4, "......5...5/.....5...5./5...5...5../.5.5...5.../..5...5....") }, tracks: { phone: "@c 0|2 w.6 h.6 cut|4 w.4 h.4 s0 cut|24 s0|26 w.6 h.6 cut|28 cut|34", t1: "6|16", t2: "10|16", blue: "@c 16 y-1|18|24", bubble: "0|2 y1|4|16 l1 hold|18 l1|20 hold|34" } },
  azurelogo: { tracks: { left: "0|2 x-1 y1|4 x2|6 x2|8 x-1 !|10|18", right: "0|2 x1 y1|4 x-2|6 x-2|8 x1 !|10|18", floor: "@l 0|2 s0|10 a.3|12 a.7|14 a1 !|16|18" } },
  figmalogo: {
    fx: "hit 16 10,7 gem 3",
    extra: { cur: s("coal", 10, 8, "#../##./###/##.") },
    tracks: { o: "0|4 l1|6 x1 y2|8 x2 y5|10 x2 y5|12 x1 y2|14|16 !|18|20", cur: "2 x3 y4|4|6 x1 y2|8 x2 y5|10 x2 y5|12 x1 y2|14|16|18 d.4|20" },
  },
  tiktoklogo: { tracks: { cyan: "0|2 x-1|4 x-2|6 x1|8 x-1 y1|10|12 x-2|14|18", rose: "0|2 x1|4 x2|6 x-1|8 x1 y-1|10|12 x2|14|18", note: "0|4 x1|6 x-1|8|12 y-1|14|18" } },
};
