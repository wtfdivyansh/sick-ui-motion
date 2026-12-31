import type { Act } from "../act";
import { box, d, pane } from "../art/kit";

export const set34: Record<string, Act> = {
  notionlogo: { fx: "dust 10 9,15 coal 5", tracks: { n: "@t 0|2 y1|4 y-1|6 y-3|8 y-3 x1|10 y1|12|18", "cube edge": "0|2 y1|4|10 y1|12|18" } },
  pinterestlogo: { tracks: { p: "@4,15 0|2 x1 y-1|4 x2 y-3 r10 cut|8 x2 y-4 r10|10 y1 in cut|12 r5 cut|14 r-4 cut|16|18", disc: "0|10 y1 l1|12|18" } },
  stripelogo: {
    extra: { band: pane("coal", 0, 5, 16, 3, 1), name: pane("paper", 2, 10, 6, 2, 5) },
    art: { card: box("amethyst", 0, 3, 16, 11, 1) },
    tracks: { tile: "@c 0|2 w.7|4 w.2|6 #card cut|8 #card x-2|12 #card x2|14 w.2 cut|16 w.5|18 w.8|20|22", s: "@c 0|2 w.7|4 w.2|6 s0|14 w.2 cut|16 w.5|18 w.8|20|22", "band name": "6|8 x-2|12 x2|13" },
  },
  gmaillogo: {
    extra: { _letter: box("paper", 3, 1, 10, 9), _ink: d("steel", 5, 3, "2222222/......./2222...") },
    art: { roof: d("ruby", 3, 0, "....44..../..444444../.44444444./4444444444/4444..4444/444....444/44......44/4........4") },
    tracks: { v: "0|2 y1|4 #roof|14 #roof|16 y1|18|20", "_letter _ink": "5 y6|7 y4|10 y5|12 y-2 in|14 y-10 lin", "blue green gold dark": "0|10 y1|12|16 y1|18|20" },
  },
  spotifylogo: { tracks: { top: "@l 0|2 a.4 cut|4 a1 cut y-1|6|10 y-1|12|18", middle: "@l 0|2 a0|4 a.5 cut|6 a1 cut y-1|8|12 y-1|14|18", low: "@l 0|2 a0|4|6 a.5 cut|8 a1 cut y-1|10|14 y-1|16|18", disc: "0|4 l1|6|8 l1|10|18" } },
  twitchlogo: { fx: "rise 10 9,2 amethyst 5", tracks: { "bubble screen eyes": "0|2 y1|4 y-1|6|18", eyes: "@c 0|6 x-1|8 x1|10 b.34|12|14 b.34|16|18" } },
  dropboxlogo: { fx: "dust 8 8,14 sapphire 7", tracks: { a: "0|2 x1 y3|4 x4 y3 s0|10 x1 y1|12 x-1 y-1|14|18", b: "0|2 x-1 y3|4 x-4 y3 s0|10 x-1 y1|12 x1 y-1|14|18", "c e f": "0|4 y1 l1|6|8 y1|10|18" } },
  atlassianlogo: { fx: "dust 10 9,15 sapphire 7", tracks: { high: "@b 0|2 b-.4 cut|4 b-.12 cut|6 b-.5 cut|8 b-1 cut|10 !|12|18", low: "@b 0|2 b-.4 cut|4 b0 cut|8 b-.5 cut|10 b-1 cut|12 !|14|18" } },
  supabaselogo: { fx: "zap 6 8,2 leaf 5", tracks: { left: "0|2 y-1|4 y-2 x-1|6 !|8|18", right: "0|2 y1|4 y2 x1|6 !|8|10 l1|12|18" } },
  hubspotlogo: { fx: "ring 8 11,8 copper 6", tracks: { long: "0|2 x3 y2|4 x5 y4 s0|6 x-1 y-1|8|18", up: "0|2 y2|4 y4 s0|8 y-1|10|18", down: "0|2 x2 y-2|4 x4 y-4 s0|10 x-1 y1|12|18", ring: "0|4 l1|6 !|8|18" } },
};
