import type { Act } from "../act";
import { box, d, pane } from "../art/kit";

export const set34: Record<string, Act> = {
  notionlogo: { extra: { l1: d("coal", 6, 7, "1111111"), l2: d("coal", 6, 9, "111111"), l3: d("coal", 6, 11, "1111") }, tracks: { n: "@b 0|2 h.5 cut|4 h.3 s0 cut|22 s0|24 h.5 cut|26 y-1 cut|28|34", l1: "@l 4 a.2 cut|8 a1 lin|22", l2: "@l 9 a.2 cut|12 a1 lin|22", l3: "@l 13 a.2 cut|16 a1 lin|22", "cube edge": "0|2 y1|4|24 y1|26|34" } },
  pinterestlogo: { tracks: { p: "@4,15 0|2 x1 y-1|4 x2 y-3 r10 cut|8 x2 y-4 r10|10 y1 in cut|12 r5 cut|14 r-4 cut|16|18", disc: "0|10 y1 l1|12|18" } },
  stripelogo: {
    extra: { band: pane("coal", 0, 5, 16, 3, 1), name: pane("paper", 2, 10, 6, 2, 5) },
    art: { card: box("amethyst", 0, 3, 16, 11, 1) },
    tracks: { tile: "@c 0|2 w.7|4 w.2|6 #card cut|8 #card x-2|12 #card x2|14 w.2 cut|16 w.5|18 w.8|20|22", s: "@c 0|2 w.7|4 w.2|6 s0|14 w.2 cut|16 w.5|18 w.8|20|22", "band name": "6|8 x-2|12 x2|13" },
  },
  gmaillogo: { fx: "dust 22 8,14 steel 5", art: { flat: d("ruby", 3, 4, "4444444444/4444444444/4444444444"), up: d("ruby", 3, 0, "....44..../..444444../.44444444./4444444444/4444..4444/444....444/44......44/4........4") }, tracks: { v: "0|4 #flat hold|6 #up y-1 hold|8 #up hold|20 #flat hold|22 y1 hold|24 hold|38", "blue green gold dark v": "0|2 h.9 hold|4 hold|6 y-1 hold|10 hold|22 h.9 hold|24 hold|38" } },
  spotifylogo: { tracks: { top: "@l 0|2 a.4 cut|4 a1 cut y-1|6|10 y-1|12|18", middle: "@l 0|2 a0|4 a.5 cut|6 a1 cut y-1|8|12 y-1|14|18", low: "@l 0|2 a0|4|6 a.5 cut|8 a1 cut y-1|10|14 y-1|16|18", disc: "0|4 l1|6|8 l1|10|18" } },
  twitchlogo: { art: { play: d("amethyst", 7, 2, "44.../4444./44444/4444./44...") }, tracks: { "bubble screen eyes": "0|2 y1|4|6 y-1|8 y1|10 y-1|12 y1|14 y-1|16 y1|18 y-1|20|32", eyes: "0|4 #play hold|22 #play|24 hold|32" } },
  dropboxlogo: { fx: "dust 8 8,14 sapphire 7", tracks: { a: "0|2 x1 y3|4 x4 y3 s0|10 x1 y1|12 x-1 y-1|14|18", b: "0|2 x-1 y3|4 x-4 y3 s0|10 x-1 y1|12 x1 y-1|14|18", "c e f": "0|4 y1 l1|6|8 y1|10|18" } },
  atlassianlogo: { fx: "dust 10 9,15 sapphire 7", tracks: { high: "@b 0|2 b-.4 cut|4 b-.12 cut|6 b-.5 cut|8 b-1 cut|10 !|12|18", low: "@b 0|2 b-.4 cut|4 b0 cut|8 b-.5 cut|10 b-1 cut|12 !|14|18" } },
  supabaselogo: { fx: "zap 6 8,2 leaf 5", tracks: { left: "0|2 y-1|4 y-2 x-1|6 !|8|18", right: "0|2 y1|4 y2 x1|6 !|8|10 l1|12|18" } },
  hubspotlogo: { fx: "ring 8 11,8 copper 6", tracks: { long: "0|2 x3 y2|4 x5 y4 s0|6 x-1 y-1|8|18", up: "0|2 y2|4 y4 s0|8 y-1|10|18", down: "0|2 x2 y-2|4 x4 y-4 s0|10 x-1 y1|12|18", ring: "0|4 l1|6 !|8|18" } },
};
