import type { Act } from "../act";
import { d, s } from "../art/kit";
import { say, sweep } from "./shapes";

export const set43: Record<string, Act> = {
  project: { fx: "hit 8 8,9 4 | dust 8 8,14 7", tracks: { grip: "0|2 y1|4 y-1|6 y-1|8 y1|10|18", "body belt latch": "0|2 y1|4 y-1|6 y-1|8 y1|10|18", latch: "0|8 !|10|12 g3|14 g6|16|18" } },
  reminder: { fx: "ring 4 8,8 ruby 9 | ring 10 8,8 ruby 9", tracks: { bells: "0|2 x-1|3 x1|4 x-1|5 x1|6 x-1|7 x1|8|10 x-1|11 x1|12 x-1|13 x1|14|18", "body face hands feet": "0|2 y-1|4 x1 y-1|5 x-1 y-1|6 x1|7 x-1|8|10 x1 y-1|11 x-1 y-1|12 x1|13 x-1|14|18" } },
  schedule: { fx: "ring 14 11,11 sapphire 6", tracks: { h1: sweep(0, 2, 11, 11, 2, 14, 1080, 2), h2: sweep(90, 2, 11, 11, 2, 14, 360, 4), days: "@l 0|2 s0|4 a.3|8 a.6|12 a1|18", "dial face h1+ h2+": "0|14 y1|16|18", top: "0|2 y1|4|18" } },
  meeting: {
    fx: "rise 14 8,2 5",
    extra: { one: say("paper", 2, -1, 5, 3), two: s("paper", 9, -1, "#####/#####/#####/..##./...#.") },
    tracks: { one: "4|6 !|8|10 d.4|12", two: "10|12 !|14|16 d.4|18", h1: "0|4 y-1|6|8 y-1|10|20", h2: "0|10 y-1|12|14 y-1|16|20" },
  },
  ruler: {
    fx: "hit 12 14,2 ruby 3",
    extra: { span: d("ruby", 1, 2, "4............4/44444444444444/4............4") },
    tracks: { span: "@l 2 a.1|4 a.3|6 a.55|8 a.8|10 a1|14|16 d.4|18", marks: "@l 0|2 a.05|4 a.3|6 a.55|8 a.8|10 a1|18", body: "0|2 y1|4|18" },
  },
  code: { fx: "hit 8 8,8 ruby 5", tracks: { a: "0|2 x3|4 x4|6 x4|8 x-1|10|18", b: "0|2 x-3|4 x-4|6 x-4|8 x1|10|18", c: "@t 0|2 s0|6 b.4|8 b1 !|10|18" } },
  terminal: {
    extra: { p: d("gem", 3, 7, "4444"), q: d("gold", 3, 9, "444444"), r: d("leaf", 3, 11, "55555") }, fx: "hit 6 8,9 paper 3",
    tracks: { type: "@l 0|2 s0|3 s1|4 a.4|6 a1|8 s0|18 s0|20|24", ask: "0|8 s0|18 s0|20|24", p: "8|18", q: "10|18", r: "12|16|18", bar: "0|8 l1|10|24" },
  },
  bug: { fx: "windup 6 8,13 ruby | dust 14 8,15 6", art: { }, tracks: { legs: "0|2 x1|4 x-1|6 x1|8 x-1|10 x1|12 x-1|14|18", "head feel body seam spots": "0|2 x1|4 x-1|6 y-2 x-1|8 y-2 x1|10 y-2 x-1|12 x1|14 y1|16|18", feel: "0|4 y1|6|8 y1|10|18" } },
  branch: { fx: "hit 4 5,8 sapphire 3 | hit 10 12,3 leaf 5", tracks: { trunk: "@b 0|2 b-.2|4 b-1|18", a: "0|2 s0|4 !|6|18", arm: "@l 0|2 s0|6 a.4|8 a1|18", c: "0|2 s0|8 x-3 y2|10 !|12|18", b: "0|2 !|4|18" } },
  merge: { fx: "hit 8 8,12 amethyst 6", tracks: { a: "0|2 y-1|4 y2|6 x2 y5 s0|12 y-1|14|20", b: "0|2 y-1|4 y2|6 x-2 y5 s0|12 y-1|14|20", c: "0|6 y1|8 !|10|20", "left right": "0|4 l2|6 l1|8|20" } },
};
