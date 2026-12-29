import type { Act } from "../act";
import { disc, pane } from "../art/kit";
import { gear, gearTurned } from "./shapes";

export const set18: Record<string, Act> = {
  noresults: { fx: "hit 12 6,6 ruby 5 | sweat 16 6,0 gem", tracks: { "lens glass grip": "0|2 x1|4 x3 y-1|6 x3 y1|8 x1 y2|10|12 y1|14|20", sign: "0|2 s0|12 !|14 x-1|16 x1|18|20" } },
  infinity: { fx: "twinkle 20 8,8 paper 2", extra: { ball: disc("gold", 6, 6, 4) }, tracks: { ball: (step) => (step < 2 || step > 20 ? null : { dx: Math.round(5.4 * Math.sin(((step - 2) / 18) * Math.PI * 2)), dy: Math.round(3.4 * Math.sin(((step - 2) / 18) * Math.PI * 4)) }), loop: "0|4 l1|6|12 l1|14|20" } },
  searchcode: { fx: "hit 6 2,6 3 | hit 12 13,6 3", tracks: { "grip lens glass": "0|2 x-2|4 x-3|8 x-3|10 x3 cut|14 x3|16 x1|18", l: "0|2 x-1|6 !|8 gold|10 sapphire|18", r: "0|8 x1|12 !|14 gold|16 sapphire|18" } },
  codefile: { fx: "twinkle 14 11,9 paper 2", tracks: { left: "0|2 x3 s0|4 x3|6 x2|8 x1|10|18", right: "0|2 x-2 s0|4 x-2|6 x-1|10|18", slash: "0|2 s0|10 gold|12 b.5 cut|14 b1 l1|16|18", page: "0|10 y1|12|18" } },
  downloadfile: { fx: "winddown 6 8,2 leaf | hit 8 8,12 leaf 4 | dust 8 8,14 6", tracks: { arrow: "0|2 s0|4 y-7|6 y-4|8 y1 !|10 y1|12|16", page: "0|8 y1|10|16" } },
  imagefile: { fx: "hit 6 8,9 paper 5 | twinkle 14 10,8 2", tracks: { "pic hill sun": "0|2 x4 y-6 s0|4 x3 y-3|6 y0 !|8 j.5|10|18", page: "0|6 y1|8|18", sun: "0|8 y3 s0|10 y2|12 y1|14|18" } },
  addimage: { fx: "hit 4 12,12 amethyst 5 | twinkle 12 10,4 2", tracks: { "badge sign": "0|2 s0|4 !|6|18", hill: "0|2 y5 s0|6 y4|8 y2|10|18", sun: "0|2 s0|10 y4|12 y1|14|18", card: "0|4 l1|6|18" } },
  findinfile: { fx: "twinkle 14 6,4 2", extra: { mark: pane("gold", 4, 5, 6, 1, 4) }, tracks: { "lens grip": "0|2 x-2 y-3|4 x-3 y-5|6 x-1 y-5|8 x1 y-4|10 x-3 y-2|12 x-1 y-1|14|20", mark: "8|18 d.5|20", text: "0|4 l1|6|20" } },
  configfile: { parts: { cog: gear("amethyst", 8, 9) }, art: { half: gearTurned("amethyst", 8, 9) }, fx: "bits 6 8,9 steel 4 | bits 12 8,9 steel 4", tracks: { cog: "0|2 #half|4|6 #half|8|10 #half|12|14 #half|16", page: "0|2 x-1|4 x1|6 x-1|8 x1|10|18" } },
  uploadfile: { fx: "windup 4 8,12 sapphire | puff 6 8,2 sapphire 3", tracks: { arrow: "0|2 y1|4 y-3|6 y-6|8 y-8 s0|12 y3 d.5|14 y1|16|18", page: "0|2 y1|4|6 y-1|8|18" } },
};
