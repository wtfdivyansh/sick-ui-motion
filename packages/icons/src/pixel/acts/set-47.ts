import type { Act } from "../act";
import { box, d, disc, x } from "../art/kit";

/** A spoked wheel seven cells across, and the same one turned. */
const wheel = (x: number) => d("steel", x, 8, "..222../.2.1.2./2..1..2/2111112/2..1..2/.2.1.2./..222..");
const turned = (x: number) => d("steel", x, 8, "..222../.21.12./21...12/2..1..2/21...12/.21.12./..222..");

export const set47: Record<string, Act> = {
  route: { fx: "hit 12 12,13 ruby 4", extra: { dot: disc("gold", 1, 1, 3) }, tracks: { dot: "2 x3 y1|4 x10 y2|6 x8 y4|8 x3 y5|10 x3 y7|12 x8 y8", "to eye": "0|2 y-1|10 y-1|12 y1 !|14|18", from: "0|2 !|4|18" } },
  taxi: { fx: "dust 4 2,14 4 | windright 6 0,8 gold", tracks: { "sign body glass check": "0|2 y1|4 y-1 x1|6 y0 x1|8 y-1 x1|10|18", sign: "0|4 !|6|8 !|10|18", w1: "@c 0|2 r45 cut|4 r90 cut x1|6 r135 cut x1|8 r180 cut x1|10 r270 cut|12 cut|18", w2: "@c 0|2 r45 cut|4 r90 cut x1|6 r135 cut x1|8 r180 cut x1|10 r270 cut|12 cut|18" } },
  bus: { fx: "dust 6 2,15 4 | dust 12 2,15 4", tracks: { "body glass belt": "0|2 y1|4 y-1|6 y0|8 y-1|10 y0|12 y1|14|18", glass: "0|4 g4|6 g10|8 g16|10|18", w1: "@c 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|10 r270 cut|12 cut|18", w2: "@c 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|10 r270 cut|12 cut|18" } },
  bike: {
    draw: { a: wheel(0), b: wheel(9), frame: d("ruby", 2, 3, ".........444/.444....4.../..3....44.../..3333333.../..33....3.../.3..3..33.../.3...33..3../.3...44..3../.33333....3.") },
    art: { a2: turned(0), b2: turned(9) }, fx: "windright 4 -1,6 steel | dust 12 3,15 4",
    tracks: { a: "0|2 #a2|4|6 #a2|8|10 #a2|12|18", b: "0|2 #b2|4|6 #b2|8|10 #b2|12|18", "a b frame": "0|2 x-1|4 x1|10 x1|12|18", frame: "0|4 y1|6|8 y1|10|18" },
  },
  scooter: { fx: "windright 4 0,4 sapphire | dust 12 12,15 4", tracks: { "pole deck w1 w2": "0|2 x-1|4 x1 y-1|6 x2 y-2|8 x2 y-1|10 x1|12|18", pole: "0|2 k-1|4 k1|6|18" } },
  parking: { fx: "ring 10 8,8 sapphire 9 | dust 12 8,15 6", tracks: { p: "@b 0|2 b0|4 b-.3|6 b-.6|8 b-1|10 !|12|18", "sign p+": "0|2 y-1|10 y1|12|18" } },
  suitcase: { fx: "winddown 10 8,0 steel | dust 4 4,15 4", tracks: { grip: "0|2 y2|4 y-2|6 y-2|10 y3|12|18", "grip+ body ribs w1 w2": "0|4 x-1|6 x1|8 x-1|10|18", w1: "0|4 l2|6|8 l2|10|18" } },
  passport: {
    fx: "ring 8 8,8 ruby 6",
    extra: { sheet: box("paper", 2, 1, 11, 14), stamp: d("ruby", 5, 5, ".4444./4....4/4.44.4/4.44.4/4....4/.4444.") },
    tracks: { sheet: "4|18", stamp: "8 !|10|18", "book spine globe line": "@2,8 0|2 w.7 cut|4 w.2 cut|6 s0|16 s0|18 w.5 cut|20|24" },
  },
  hotel: {
    draw: { body: box("bone", 3, 1, 10, 13), roof: box("ruby", 2, 1, 12, 2), door: d("clay", 7, 11, "22/22/22"), a: d("sapphire", 4, 4, "33/33"), b: d("sapphire", 7, 4, "33/33"), c: d("sapphire", 10, 4, "33/33"), e: d("sapphire", 4, 7, "33/33"), f: d("sapphire", 7, 7, "33/33"), h: d("sapphire", 10, 7, "33/33") },
    tracks: { b: "0|2 gold !|4 gold|14 sapphire|16|20", h: "0|4 gold !|6 gold|14 sapphire|16|20", a: "0|6 gold !|8 gold|14 sapphire|16|20", f: "0|8 gold !|10 gold|14 sapphire|16|20", c: "0|10 gold !|12 gold|14 sapphire|16|20", e: "0|11 gold !|12 gold|14 sapphire|16|20", door: "0|2 gold|4 clay|20" }, fx: "twinkle 14 13,2 paper 2",
  },
  navigation: { fx: "windup 10 6,14 sapphire | hit 10 12,2 sapphire 4", tracks: { arrow: "@7.5,7.5 0|2 r-30 cut|4 r25 cut|6 r-12 cut|8 x-1 y1|10 x1 y-1 !|12|18" } },
};
