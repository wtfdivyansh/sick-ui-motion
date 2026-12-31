import type { Act } from "../act";
import { d, disc } from "../art/kit";
import { gear, gearTurned } from "./shapes";

export const set25: Record<string, Act> = {
  openpackage: { fx: "bits 12 8,3 4 | dust 24 8,15 6", extra: { lid: d("trim", 1, 5, "44444444444444/33333333333333"), _gem: d("gold", 4, 3, "...55.../...55.../55555555/.555555./.55..55./.5....5.") }, tracks: { "l r": "0|2 h.6 cut|4 s0 hold|12 y-1 hold|14 hold|34", lid: "4|6 y-1 hold|7 hold|8 y-1 hold|9 hold|12", body: "0|6 y-1 hold|7 hold|8 y-1 hold|9 hold|24 y1 hold|26 hold|34", seam: "0|6 y-1 hold|7 hold|8 y-1 hold|9 hold|34", _gem: "12 y4|14 y-2 out|16 y-6 out|18 y-7|20 y-6|22 y-2 in|24 y4 in" } },
  packagecheck: { fx: "winddown 4 7,1 ruby | hit 10 11,11 leaf 6 | dust 10 6,14 6", tracks: { tape: "@t 0|2 b0|4 b.4|6 b.8|8 b1|18", "badge tick": "0|2 s0|10 !|12|18", tick: "0|10 s0|12|18", "body line tape": "0|10 y1|12|18" } },
  newmessage: { fx: "puff 4 6,8 sapphire 5 | hit 10 8,5 paper 4", tracks: { "body plus": "0|2 s0|6 y1|8|18", plus: "0|6 s0|10 !|12|18" } },
  rss: { fx: "ring 2 4,12 gold 5", tracks: { dot: "0|2 !|4|18", near: "0|2 s0|6 !|8|18", far: "0|2 s0|10 !|12|18", "dot near far": "0|14 l1|16|18" } },
  questionbubble: { fx: "sweat 10 8,1 amethyst", tracks: { "bubble mark dot": "0|2 y-1|4 y-1 x-1|6 y-1 x1|8|18", dot: "0|2 s0|8 y1|10|18", mark: "0|8 y-1|10 y-1|12|18", bubble: "0|10 l1|12|18" } },
  openmail: { fx: "windup 6 8,12 paper | twinkle 12 11,3 2", tracks: { "card text": "0|2 y2|4 y4|6 y-2 cut|8 y-3|10 y-3|12 y-1|14|18", text: "@l 0|4 s0|8 a.4|10 a1|18", "front back": "0|4 y1|6|18" } },
  commit: { fx: "windright 4 3,8 | hit 6 8,8 sapphire 5 | ring 8 8,8 sapphire 8", tracks: { "a hole": "0|2 x-8 s0|3 x-7|6 ! x1|8|16", hole: "0|6 leaf|10 paper|16", rail: "@l 0|2 a.4|4 a.7|6 a1|16" } },
  webhook: {
    fx: "ring 4 8,3 sapphire 4 | ring 8 12,12 amethyst 4 | ring 12 4,12 pink 4",
    draw: { wa: d("sapphire", 4, 4, "...33/...33/..33./..33./.33../.33../33.../33..."), wb: d("amethyst", 8, 5, "33.../33.../.33../.33../..33./..33."), wc: d("pink", 5, 12, "333333/222222"), a: disc("sapphire", 6, 1, 5), b: disc("amethyst", 10, 10, 5), c: disc("pink", 1, 10, 5) },
    tracks: { a: "0|4 !|6|18", wb: "0|6 l3|8|18", b: "0|8 !|10|18", wc: "0|10 l3|12|18", c: "0|12 !|14|18", wa: "0|2 l3|4|14 l3|16|18" },
  },
  settingsgears: {
    fx: "bits 8 9,9 steel 3",
    draw: { a: gear("sapphire", 6, 6), b: gear("amethyst", 11, 11, 4) },
    art: { ha: gearTurned("sapphire", 6, 6), hb: gearTurned("amethyst", 11, 11, 4) },
    tracks: { a: "0|2 #ha|4|6 #ha|8|10 #ha|12|14 #ha|16|18", b: "0|2 #hb|4|6 #hb|8|10 #hb|12|14 #hb|16|18" },
  },
  pullrequest: { fx: "windup 6 12,12 leaf | hit 10 5,3 leaf 4", tracks: { right: "@b 0|2 b0|4 b-.3|6 b-.7|8 b-1|18", head: "0|2 s0|4 x6 y7|6 x6 y3|8 x3 y0|10 x-1 !|12|18", c: "0|2 !|4|18", a: "0|10 !|12|18" } },
};
