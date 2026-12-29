import type { Act } from "../act";
import { box, d, disc, pane } from "../art/kit";

export const set21: Record<string, Act> = {
  deepresearch: {
    fx: "twinkle 16 6,7 2",
    draw: { far: box("amethyst", 5, 1, 10, 11), near: box("gem", 3, 2, 10, 11), page: box("paper", 1, 3, 10, 12), text: d("steel", 3, 5, "222222/....../....../....../22222"), find: pane("gold", 3, 7, 6, 1, 3), grip: d("gold", 13, 13, "33./.33/..3"), rim: disc("sapphire", 7, 7, 7), glass: d("gem", 9, 9, "555/544/444") },
    tracks: { "rim glass grip": "0|2 x-1 y-2|4 x-4 y-4|6 x-4 y-4|8 x-1 y-4|10 x-4 y-2|12 x-2|14|20", find: "0|2 s0|8 a.5|10 a1|20", far: "0|2 x-1|4 x1|6|20", near: "0|4 x-1|6 x1|8|20" },
  },
  closepanel: { fx: "windleft 4 14,7 amethyst | hit 8 3,7 sapphire 3", tracks: { side: "@l 0|4 a.8|6 a.4|8 a.2|12 a.2|14 a.6 cut|16 a1|18", arrow: "0|2 x1|4 x-2|6 x-4|8 x-5|12 x-5|14 x-2 cut|16|18" } },
  openpanel: { fx: "windright 4 5,7 amethyst | hit 8 8,7 sapphire 3", tracks: { side: "@l 0|4 w2 cut|6 w3 cut|8 w3.5 cut|12 w3.5|14 w2 cut|16|18", arrow: "0|2 x-1|4 x2|6 x4|8 x5|12 x5|14 x2 cut|16|18" } },
  apps: { fx: "charge 2 8,8 paper 7 | ring 8 8,8 paper 9", tracks: { "k0 k3 k6": "0|2 x1|4 x5|8 x5|10 x-1 cut|12|16", "k2 k5 k8": "0|2 x-1|4 x-5|8 x-5|10 x1 cut|12|16", "k0 k1 k2": "0|2 y1|4 y5|8 y5|10 y-1 cut|12|16", "k6 k7 k8": "0|2 y-1|4 y-5|8 y-5|10 y1 cut|12|16", k4: "0|6 !|10|16", "k8 k7 k6 k5 k3 k2 k1 k0": "0|5 s0|8|16" } },
  rightpanel: { fx: "windleft 8 15,8 amethyst | hit 10 9,7 amethyst 3", tracks: { side: "@r 0|2 a-.6|4 a-.2|6 s0|8 a-.4|10 a-1 cut l1|12|16", text: "@l 0|4 w1.4 cut|6 w1.8 cut|8 w1.4 cut|10|16" } },
  template: { fx: "hit 4 8,3 sapphire 4 | hit 8 5,10 amethyst 4 | hit 12 12,8 gem 3 | hit 16 12,13 gold 3", tracks: { a: "0|2 d.2|4 !|6|20", b: "0|2 d.2|8 !|10|20", c: "0|2 d.2|12 !|14|20", e: "0|2 d.2|16 !|18|20" } },
  topbar: { fx: "winddown 4 8,0 sapphire | dust 6 8,5 7", tracks: { "bar dots": "0|2 y-3|4 y-2 s0|5 y-2|6 y1 cut|8|16", text: "@l 0|2 a1|6 y1|8|10 a.5|12 a.8|14 a1|16", dots: "0|2 s0|10|16" } },
  tablerows: { fx: "windright 4 1,8 gem | windleft 10 16,8 gem", tracks: { b: "0|2 x1|4 x5 d.6|6 x8 s0|10 x5 d.6 cut|12 x-1 !|14|16", a: "0|6 y1|8 y1|10|16", c: "0|6 y-1|8 y-1|10|16" } },
  collapserows: { fx: "hit 6 8,8 5 | winddown 4 8,1 sapphire | windup 4 8,15 sapphire", tracks: { a: "0|2 y-2|4 y-2|6 y1 cut|8 y1|10|14", b: "0|2 y2|4 y2|6 y-1 cut|8 y-1|10|14", mid: "0|2 h3|4 h3|6 ! cut|8|14" } },
  responsive: { fx: "twinkle 14 4,4 paper 2", tracks: { "wide view card foot": "@7,8 0|2 w.8 cut|4 w.55 cut|8 w.55|10 w.8 cut|12|18", "phone small chip": "0|4 x-3|8 x-3|10 x-1 cut|12|18", small: "0|8 l1|10|18", view: "0|12 l1|14|18" } },
};
