import type { Act } from "../act";
import { d } from "../art/kit";
import { gear, gearTurned } from "./shapes";

export const set23: Record<string, Act> = {
  bottompanel: { fx: "windup 6 8,14 amethyst | hit 10 8,9 amethyst 4", tracks: { low: "0|2 y3 b.4|4 y5 s0|6 y3 b.4|8 y1 b.8|10 l1|12|16", text: "0|4 y2|6 y2|8|16" } },
  blend: { fx: "hit 8 8,8 amethyst 5", tracks: { a: "0|2 x-1|4 x1|6 x3|10 x3|12 x1|14|18", b: "0|2 x1|4 x-1|6 x-3|10 x-3|12 x-1|14|18", lens: "@c 0|2 w.6 cut|4 w1.4 cut|6 w2.2 h1.4 cut|8 ! w2.2 h1.4|10 w2.2 h1.4|12 w1.4 cut|14|18" } },
  usercircle: { fx: "charge 4 8,8 paper 6 | twinkle 14 11,4 paper 2", tracks: { "body head": "0|2 d.5|4 s0|8 y3|10 y-1|12|18", body: "0|8 b.5|10|18", back: "0|8 l1|10|18" } },
  pointinghand: { fx: "windright 6 2,3 | hit 6 15,8 4 | hit 12 15,8 4", tracks: { "hand lines cuff": "0|2 x-2|4 x-2|6 x1 cut|8 x-2 cut|10 x-2|12 x1 cut|14|18" } },
  hand: { fx: "windright 10 1,4 | windleft 14 15,4", tracks: { "a b c e palm": "@7,15 0|8|10 r-10 cut|12 r10 cut|14 r-10 cut|16 cut|18", e: "0|2 y3|6 y3|8|18", c: "0|2 y5|6 y5|8|18", b: "0|2 y6|6 y6|8|18", a: "0|2 y4|6 y4|8|18" } },
  usercheck: { fx: "hit 10 12,9 leaf 5", tracks: { tick: "@l 0|2 s0|6 a.35|8 a.7 cut|10 ! a1 cut|12|18", "body head": "0|4 l-1|6 l-1|10 l1|12|18", head: "0|10 y1|12|14 y1|16|18" } },
  usersettings: { parts: { cog: gear("amethyst", 11, 10) }, art: { half: gearTurned("amethyst", 11, 10) }, tracks: { cog: "0|2 #half|4|6 #half|8|10 #half|12|14 #half|16", head: "0|4 y1|6|12 y1|14|18" }, fx: "bits 4 11,9 amethyst 3 | twinkle 16 5,4 paper 2" },
  handshake: { fx: "hit 4 8,8 4 | dust 12 8,14 5", tracks: { "left cuff": "0|2 x-2|4 x0|18", "right cuffb": "0|2 x2|4 x0|18", "left cuff right cuffb fingers": "0|4 !|6 y2|8 y-2 cut|10 y2 cut|12 y-1 cut|14|18", fingers: "0|2 s0|4|18" } },
  sadface: { fx: "hit 12 6,13 gem 2", extra: { tear: d("gem", 5, 7, ".5/54/44") }, tracks: { tear: "2|4 y1|6 y2|8 y4|10 y6|12 y7 d.5|14", mouth: "0|2 y1|12 y1|14|18", eyes: "0|2 b.7|4|8 b.7|10|18", face: "0|2 y1|14 y1|16|18" } },
  admin: { fx: "hit 8 8,3 5 | ring 8 8,4 gold 7 | twinkle 14 12,1 paper 2", tracks: { crown: "0|2 y-3|4 y-4|6 y-4 g3|8 ! y1|10 y1|12|18", "body head": "0|8 y1|10|18" } },
};
