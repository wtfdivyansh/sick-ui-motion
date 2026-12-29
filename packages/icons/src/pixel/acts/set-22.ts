import type { Act } from "../act";
import { pane } from "../art/kit";

export const set22: Record<string, Act> = {
  heading: { fx: "dust 6 4,15 3 | dust 8 12,15 3 | hit 12 8,8 amethyst 4", tracks: { a: "0|2 y-3|4 y-3|6 y0 in|14", b: "0|2 y-4|6 y-4|8 y0 in|14", bar: "0|2 s0|10 y-6|12 !|14|16" } },
  addtolist: { fx: "hit 4 11,11 leaf 4 | twinkle 12 4,11 gem 2", tracks: { sign: "0|2 y1|4 ! y-1|6|16", c: "@l 0|2 s0|6 a.3|8 a.6 cut|10 a1 l1 cut|12|16", "a b": "0|4 y-1|8|16" } },
  textcursor: { fx: "twinkle 12 3,8 amethyst 2", extra: { x: pane("amethyst", 0, 6, 3, 4, 4), y: pane("amethyst", 4, 6, 3, 4, 4) }, tracks: { a: "0|2 x-3|4 x-4|6 x1 cut|8 x5 cut|10 s0 x5|12 x5|14 s0 x5|16 x1 cut|18", x: "6|16", y: "8|16 s0|17" } },
  codeblock: { fx: "twinkle 14 11,9 gem 2", tracks: { a: "@l 0|2 a0|4 a.6|6 a1|18", b: "@l 0|2 a0|6 a0|8 a.5|10 a1|18", c: "@l 0|2 a0|10 a0|12 a1 cut|18", e: "@l 0|2 a0|12 a0|14 a1 cut|16 s0|17|18", dots: "0|2 l1|4|18", dotb: "0|4 l1|6|18", dotc: "0|6 l1|8|18" } },
  pip: { fx: "hit 14 11,10 amethyst 4", tracks: { small: "0|2 x-3|4 x-5|6 x-5 y-2|8 x-5 y-4|10 y-4|12 y-2|14 !|16|18", view: "0|4 l1|6|18" } },
  selection: { fx: "twinkle 14 13,13 paper 2", tracks: { "c r e": "0|2 x-5|4 x-9 |8 x-9|10 x-5 cut|12|18", "f b e": "0|2 y-5|4 y-9|8 y-9|10 y-5 cut|12|18", "t b l r": "0|2 s0|12 l1|14|18", a: "0|4 !|6|18", e: "0|12 !|14|18" } },
  replace: { fx: "puff 6 4,4 amethyst 4 | windleft 4 12,8 amethyst | charge 10 12,12 amethyst 6", tracks: { b: "0|2 y1|4 x-3 y-3|6 x-7 y-7 ! cut|8 x-7 y-7 s0|12 d.5|14 !|16|18", a: "0|6 s0|8|18", arrow: "0|2 l1 x-1|6|18" } },
  frame: { fx: "hit 8 4,4 3 | hit 8 12,12 3", tracks: { a: "0|2 x2|4 x2|6 x-1 cut|8|14", b: "0|2 x-2|4 x-2|6 x1 cut|8|14", c: "0|2 y2|4 y2|6 y-1 cut|8|14", e: "0|2 y-2|4 y-2|6 y1 cut|8|14", "a b c e": "0|8 !|10|14" } },
  carousel: { fx: "windleft 2 16,4 | windleft 10 16,4", tracks: { "mid sun hill": "0|2 x-3|4 x-4 s0|6 x4|8 x2|10|12 x-4 s0|14 x3|16|18", l: "0|2 d.5|4|6 x1|8|12 d.5|14|18", r: "0|2 x-3 l1|4 x-6 l1|6 x-2|8|12 x-6 l1|14|18" } },
  borders: { fx: "hit 2 8,1 sapphire 2 | hit 6 14,8 sapphire 2 | hit 10 8,14 sapphire 2 | hit 14 2,8 sapphire 2", tracks: { t: "0|2 y-1 !|4|18", r: "0|6 x1 !|8|18", b: "0|10 y1 !|12|18", l: "0|14 x-1 !|16|18" } },
};
