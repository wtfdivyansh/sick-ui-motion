import type { Act } from "../act";
import { box, disc } from "../art/kit";

export const set24: Record<string, Act> = {
  editprofile: { fx: "bits 6 7,10 gold 2 | bits 14 8,12 gold 2 | twinkle 18 4,3 paper 2", tracks: { "pen tip": "0|2 x-6 y-2|4 x-4|6 x0 y-1|8 x-6 y1|10 x-3 y3|12 x0 y4|14 x1 y3|16 y-1|18|22", body: "@l 0|2 s0|4 a.3|6 a.5|10 a.7|12 a1|22", head: "0|16 y-1|18|22" } },
  addgroup: { fx: "puff 4 3,5 gem 3 | puff 8 12,5 gem 3 | hit 14 12,12 leaf 5", tracks: { l: "0|2 s0|6|20", r: "0|2 s0|10|20", "body head": "0|4 x-1|6|8 x1|10|14 y1|16|20", "badge sign": "0|2 s0|14 !|16|20" } },
  dollar: { fx: "twinkle 10 12,3 paper 2 | rise 8 8,12 leaf 5", tracks: { a: "@c 0|2 w.6 cut|4 w.2 cut|6 w.6 cut|8 ! cut|10|12 g4|14 g10|16 g16|18" } },
  tags: { fx: "windleft 4 14,5 amethyst | twinkle 14 8,8 paper 2", tracks: { "front hole": "@4,7 0|2 r20 cut|6 r40 cut|10 r20 cut|12 r-10 cut|14|18", back: "@6,4 0|4 r-10 cut|8 r-10|10|18" } },
  scale: { fx: "hit 4 3,7 3 | hit 10 13,7 3", extra: { w: disc("ruby", 1, 4, 4), v: disc("ruby", 11, 4, 4) }, tracks: { w: "2 y-3|4 y1|6 y2|10 y-1|12 y0|14 d.4|16", v: "8 y-4|10 y1|12 y0|14 d.4|16", beam: "@8,3 0|4 r-10 cut|10 r10 cut|12 cut|18", left: "0|4 y1|6 y2|10 y-1|12|18", right: "0|4 y-1|6 y-2|10 y1|12|18" } },
  percent: { fx: "windright 4 1,4 sapphire | windleft 4 15,11 sapphire | hit 10 8,8 amethyst 3", tracks: { a: "0|2 x-1|4 x3 y0|6 x9 cut|8 x9|10 x4 cut|12|16", b: "0|2 x1|4 x-3|6 x-9 cut|8 x-9|10 x-4 cut|12|16", bar: "@c 0|4 r45 cut|6 w-1 cut|8 w-1|10 r45 cut|12|16" } },
  calendarcheck: { fx: "puff 4 8,8 paper 4 | hit 14 8,10 leaf 5", extra: { leaf_: box("paper", 2, 5, 12, 7) }, tracks: { leaf_: "2 y-1|4 y-4 d.8|6 y-7 d.4|8", tick: "@l 0|2 s0|10 a.35|12 a.7 cut|14 a1 cut|20", "top rings": "0|2 y-1|4|14 y1|16|20" } },
  award: { fx: "hit 6 8,5 5 | twinkle 12 12,2 paper 2", tracks: { disc: "0|2 y-2|4 y-2|6 !|8|10 g5|12 g11|14 g17|16 g23|18", star: "0|2 s0|8 y-1|10|18", "l r": "0|6 y1|8|18", l: "0|8 k1|10|12 k1|14|18", r: "0|8 k-1|10|12 k-1|14|18" } },
  daterange: { fx: "hit 4 4,10 amethyst 3 | hit 14 11,10 amethyst 3", tracks: { a: "0|2 s0|4 !|6|18", b: "0|2 s0|4 x-7|6 x-5|8 x-4|10 x-2|12 x-1|14 !|16|18", bar: "@l 0|2 s0|6 a.2|10 a.6|12 a.8|14 a1 cut|18" } },
  certificate: { fx: "bits 6 7,9 sapphire 2 | hit 10 11,8 5 | dust 10 11,13 4", tracks: { text: "@l 0|2 a0|4 a1 cut|18", ink: "@l 0|2 a0|4 a.3|6 a.7|8 a1|18", "seal tails": "0|2 s0|8 y-6|10 ! y1|12|18", tails: "0|12 k1|14 k-1|16|18", sheet: "0|10 y1|12|18" } },
};
