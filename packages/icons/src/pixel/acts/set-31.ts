import type { Act } from "../act";
import { d, disc } from "../art/kit";

export const set31: Record<string, Act> = {
  improveprompt: { fx: "twinkle 12 13,10 paper 3", tracks: { star: "0|2 x-11 y3|4 x-7 y3|6 x-3 y3|8 y1|10|18", mess: "@r 0|2|4 a-.7 cut|6 a-.35 cut|8 a0 cut|12 s0|14 d.5|16|18", neat: "@l 0|2 a0|4 a.35 cut|6 a.7 cut|8 a1 cut !|10|18" } },
  githublogo: { tracks: { cat: "@t 0|2 y3 b.75 cut|4 y8 b.34 cut|6 y9 b.25 cut|8 y9 x-2 b.25 cut|10 y9 x2 b.25 cut|12 y-1 b1 cut|14 y0|18" } },
  discordlogo: { parts: { eyes: d("paper", 4, 7, ""), left: d("paper", 4, 7, "55/55/55"), right: d("paper", 10, 7, "55/55/55") }, tracks: { all: "0|2 y1 x-1|4|6 y1 x1|8|10 y2|12 y-2 out|14 y-3|16 y1 in|18|20", left: "@c 0|2 b.34 y1 cut|4 cut|10 b.34 y1 cut|16 b.34 y1|18 cut|20", right: "@c 0|6 b.34 y1 cut|8 cut|10 b.34 y1 cut|16 b.34 y1|18 cut|20" } },
  xlogo: {
    art: { down: d("paper", 2, 5, "5555......./.5..555..../..555..55../.....5..5../.....5..5../......5..5./......5555."), over: d("paper", 9, 5, "...55/.55../5...."), tucked: d("paper", 5, 9, "..5/.5./5..") },
    tracks: { a: "0|2 y-1 #down|4 y-1|6 y-2 #down|8 y-2|10 y-2 #down|14 y-1 #down|16 y1|18|20", b: "0|2 y-1 #over|4 y-1|6 y-2 #over|8 y-2|10 y-2 #over|14 y-1 #over|16 y1|18|20", c: "0|2 y-1 #tucked|4 y-1 #tucked|6 y-2 #tucked|14 y-1 #tucked|16 y1|18|20" },
  },
  linkedinlogo: { tracks: { dot: "0|2 y1|4 x2 y-1|6 x5 y-2|8 x7 y1|10 x5 y-2|12 x2 y-1|14|18", n: "0|8 y1|10|18", stem: "0|2 y1|4|14 y1|16|18" } },
  googlelogo: { tracks: { "red gold green blue": "@7.5,7.5 0|2 r90 cut|4 r90|6 r180 cut|8 r180|10 r270 cut|12 r270|14 cut|18", red: "0|2 l1|4|18", gold: "0|6 l1|8|18", green: "0|10 l1|12|18", blue: "0|14 l1|16|18" } },
  youtubelogo: { extra: { line: d("paper", 2, 12, "333333333333"), done: d("paper", 2, 12, "555555555555") }, art: { pause: d("paper", 5, 4, "55..55/55..55/55..55/55..55/55..55/55..55") }, tracks: { play: "@c 0|2 w.7 h.7|4 #pause|16 #pause|18 w.8 h.8 cut|20", line: "4|18 d.4|20", done: "@l 4 a.1|6 a.25|8 a.4|10 a.6|12 a.8|14 a1|18 d.4|20" } },
  facebooklogo: { fx: "hit 10 13,2 ruby 3", extra: { ping: disc("ruby", 11, -1, 5) }, tracks: { f: "@t 0|2 y4 b.7 cut|4 y12 s0|6 y6 b.5 cut|8 y-1 b1 cut|10|18", ping: "10 !|12|16 d.4|18" } },
  slacklogo: { tracks: { blue: "0|2 x-1 y-1|4 x2|6 !|8|18", green: "0|2 x1 y-1|4 y2|8 !|10|18", gold: "0|2 x1 y1|4 x-1 y0|10 !|12|18", red: "0|2 x-1 y1|4 y-1|12 !|14|18" } },
  dockerlogo: { fx: "winddown 8 4,1 gem | sweat 10 4,2 gem | dust 4 7,15 gem 7", tracks: { whale: "0|2 y1|4 y2|6 y1|8 y-1|10 y-1|12|14 y1|16|18" } },
};
