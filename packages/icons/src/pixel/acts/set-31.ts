import type { Act } from "../act";
import { d, disc } from "../art/kit";

export const set31: Record<string, Act> = {
  improveprompt: { fx: "twinkle 12 13,10 paper 3", tracks: { star: "0|2 x-11 y3|4 x-7 y3|6 x-3 y3|8 y1|10|18", mess: "@r 0|2|4 a-.7 cut|6 a-.35 cut|8 a0 cut|12 s0|14 d.5|16|18", neat: "@l 0|2 a0|4 a.35 cut|6 a.7 cut|8 a1 cut !|10|18" } },
  githublogo: { tracks: { cat: "@t 0|2 y3 b.75 cut|4 y8 b.34 cut|6 y9 b.25 cut|8 y9 x-2 b.25 cut|10 y9 x2 b.25 cut|12 y-1 b1 cut|14 y0|18" } },
  discordlogo: { parts: { eyes: d("paper", 4, 7, ""), left: d("paper", 4, 7, "55/55/55"), right: d("paper", 10, 7, "55/55/55") }, art: { glee: d("paper", 3, 7, ".55./5..5"), gleer: d("paper", 9, 7, ".55./5..5") }, extra: { badge: d("ruby", 11, -1, ".333./33333/33333/33333/.333."), one: d("paper", 13, 0, "5/5/5") }, tracks: { "face left right": "0|2 y1|4 y-2 out|6 y-3|8 y1 in|10|12 x1|14 x-1|16 x1|18 x-1|20 x1|22|32", left: "0|8 #glee hold|24 #glee|26 hold|32", right: "0|8 #gleer hold|24 #gleer|26 hold|32", badge: "@c 2 w.4 h.4 cut|4 w1.2 h1.2|6|24|26 w.4 h.4", one: "4|24|25" } },
  xlogo: { extra: { face: d("paper", 2, 2, "5.5/.5./5.5"), name: d("paper", 6, 3, "555555"), r1: d("steel", 2, 7, "44444444444"), r2: d("steel", 2, 9, "44444444"), heart: d("ruby", 2, 11, "33.33/33333/.333./..3..") }, tracks: { "a b c": "@8,8 0|2 w.6 h.6 x-1 y-1 cut|4 w.4 h.4 x-1 y-1 s0 cut|24 s0|26 w.6 h.6 x-1 y-1 cut|28 cut|34", face: "4|24", name: "@l 5 a.2 cut|8 a1 lin|24", r1: "@l 7 a.2 cut|10 a1 lin|24", r2: "@l 9 a.2 cut|12 a1 lin|24", heart: "@c 13 w.4 h.4 cut|15 w1.3 h1.3 cut|17 cut|24" } },
  linkedinlogo: { tracks: { dot: "0|2 y1|4 x2 y-1|6 x5 y-2|8 x7 y1|10 x5 y-2|12 x2 y-1|14|18", n: "0|8 y1|10|18", stem: "0|2 y1|4|14 y1|16|18" } },
  googlelogo: { tracks: { "red gold green blue": "@7.5,7.5 0|2 r90 cut|4 r90|6 r180 cut|8 r180|10 r270 cut|12 r270|14 cut|18", red: "0|2 l1|4|18", gold: "0|6 l1|8|18", green: "0|10 l1|12|18", blue: "0|14 l1|16|18" } },
  youtubelogo: { extra: { line: d("paper", 2, 12, "333333333333"), done: d("paper", 2, 12, "555555555555") }, art: { pause: d("paper", 5, 4, "55..55/55..55/55..55/55..55/55..55/55..55") }, tracks: { play: "@c 0|2 w.7 h.7|4 #pause|16 #pause|18 w.8 h.8 cut|20", line: "4|18 d.4|20", done: "@l 4 a.1|6 a.25|8 a.4|10 a.6|12 a.8|14 a1|18 d.4|20" } },
  facebooklogo: { extra: { thumb: d("paper", 3, 3, ".....5..../....55..../....55..../...55...../55.5555555/55.5555555/55.555555./55.555555./55.55555../55..555...") }, tracks: { f: "@t 0|2 y4 b.7 cut|4 y9 b.3 cut|6 y11 b.1 s0 cut|20 s0|22 y6 b.5 cut|24 y-1 b1 cut|26 cut|34", thumb: "@3,12 6 y3|8 y-1|10|12|14 y-1|16|19 y1|21 y3" } },
  slacklogo: { tracks: { blue: "0|2 x-1 y-1|4 x2|6 !|8|18", green: "0|2 x1 y-1|4 y2|8 !|10|18", gold: "0|2 x1 y1|4 x-1 y0|10 !|12|18", red: "0|2 x-1 y1|4 y-1|12 !|14|18" } },
  dockerlogo: {
    art: { shut: d("paper", 4, 9, ".55./5..5"), laugh: d("paper", 0, 12, ".5555/.555."), wide: d("paper", 4, 9, "555/555/555") },
    tracks: {
      "whale mouth eye pupil": "0|2 y1|4 y1|6 y-1|8|22|24 y1 hold|26 y-1 hold|28 hold|34",
      eye: "0|6 #wide hold|22 #wide|24 #shut hold|30 #shut|32 hold|34", pupil: "0|6 x1 y-2 hold|22 x1 y-2|24 s0 hold|30 s0|32 hold|34", mouth: "0|24 #laugh hold|30 #laugh|32 hold|34",
      a: "0|2 y1|4 y1|8 y-4 out|10 in|22|24 y1 hold|26 y-1 hold|28 hold|34", b: "0|2 y1|4 y1|8 y-5 out|12 in|22|24 y1 hold|26 y-1 hold|28 hold|34", c: "0|2 y1|4 y1|8 y-4 out|12 in|22|24 y1 hold|26 y-1 hold|28 hold|34", e: "0|2 y1|4 y1|10 y-6 out|14 in|22|24 y1 hold|26 y-1 hold|28 hold|34", f: "0|2 y1|4 y1|10 y-6 out|16 in|22|24 y1 hold|26 y-1 hold|28 hold|34", g: "0|2 y1|4 y1|12 y-7 out|18 in|22|24 y1 hold|26 y-1 hold|28 hold|34", h: "0|2 y1|4 y1|14 y-9 out|24 y1 in|26 y-1 hold|28 hold|34",
    },
  },
};
