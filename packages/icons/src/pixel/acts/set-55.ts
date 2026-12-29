import type { Act } from "../act";
import { box, s } from "../art/kit";

export const set55: Record<string, Act> = {
  menu: { fx: "hit 6 8,8 sapphire 4", tracks: { a: "@c 0|2 y2|4 y4 r45 cut|10 y4 r45|12 y2 cut|14|18", c: "@c 0|2 y-2|4 y-4 r-45 cut|10 y-4 r-45|12 y-2 cut|14|18", b: "@c 0|2 w.5 cut|4 s0|12 w.5 cut|14|18" } },
  close: { fx: "hit 10 8,8 ruby 6", tracks: { a: "@t 0|2 b0 s0|4 b.5 cut|6 b1 cut|18", b: "@t 0|2 s0|6 s0|7 b.1|8 b.5 cut|10 b1 cut|18", "a b": "0|10 !|12|18" } },
  back: { fx: "windleft 6 15,8 sapphire", tracks: { arrow: "0|2 x2|4 x2|6 x-2 ~|8 x-2|10 x1|12|18" } },
  forward: { fx: "windright 6 1,8 sapphire", tracks: { arrow: "0|2 x-2|4 x-2|6 x2 ~|8 x2|10 x-1|12|18" } },
  refresh: {
    fx: "windright 6 1,3 leaf | twinkle 16 13,3 paper 2",
    draw: { a: s("leaf", 2, 2, "...#####..##/..#######.##/.###...#####/.##....#####/##....######/##........../##........../##........##/.##......##./.###....###./..########../....####....") },
    tracks: { a: "@7.5,7.5 0|2 r-20 cut|4 r45 cut|6 r90 cut|8 r180 cut|10 r270 cut|12 r380 cut|14|18" },
  },
  external: { fx: "windup 6 6,13 ruby | hit 6 12,3 ruby 4", tracks: { arrow: "0|2 x-2 y2|4 x-2 y2|6 x1 y-1 ~|8 x1 y-1|10|18", "frame inside": "0|2 x-1 y1|4 x-1 y1|6|18" } },
  expand: { fx: "hit 6 8,8 sapphire 5", extra: { view: box("gem", 4, 4, 8, 8) }, tracks: { a: "0|2 x2 y2|4 x2 y2|6 x-1 y-1|8|18", b: "0|2 x-2 y2|4 x-2 y2|6 x1 y-1|8|18", c: "0|2 x2 y-2|4 x2 y-2|6 x-1 y1|8|18", e: "0|2 x-2 y-2|4 x-2 y-2|6 x1 y1|8|18", view: "2 w.5 h.5 cut|4 w.5 h.5|6 cut !|8|12|14 d.4|16" } },
  collapse: { fx: "hit 6 8,8 amethyst 5", extra: { view: box("gem", 3, 3, 10, 10) }, tracks: { a: "0|2 x-1 y-1|4 x-2 y-2|6 x1 y1|8|18", b: "0|2 x1 y-1|4 x2 y-2|6 x-1 y1|8|18", c: "0|2 x-1 y1|4 x-2 y2|6 x1 y-1|8|18", e: "0|2 x1 y1|4 x2 y2|6 x-1 y-1|8|18", view: "@c 2|4|6 w.4 h.4 cut !|8 w.2 h.2 cut|9" } },
  grid: { fx: "hit 14 8,8 5", tracks: { a: "0|2 x4|4 x7|6 x7 y4|8 x7 y7|10 x4 y7|12 x0 y7|13 y4|14|18", b: "0|2 y4|4 y7|6 x-4 y7|8 x-7 y7|10 x-7 y4|12 x-7 y0|13 x-4|14|18", e: "0|2 x-4|4 x-7|6 x-7 y-4|8 x-7 y-7|10 x-4 y-7|12 y-7|13 y-4|14|18", c: "0|2 y-4|4 y-7|6 x4 y-7|8 x7 y-7|10 x7 y-4|12 x7|13 x4|14|18" } },
  list: { fx: "hit 4 3,3 ruby 2 | hit 8 3,8 gold 2 | hit 12 3,13 leaf 2", tracks: { d1: "0|2 s0|4 !|6|18", l1: "@l 0|2 s0|5 a.4|6 a1|18", d2: "0|2 s0|8 !|10|18", l2: "@l 0|2 s0|9 a.4|10 a1|18", d3: "0|2 s0|12 !|14|18", l3: "@l 0|2 s0|13 a.4|14 a1|18" } },
};
