import type { Act } from "../act";
import { d } from "../art/kit";

export const set20: Record<string, Act> = {
  approvedfile: { fx: "hit 6 11,11 leaf 6 | dust 6 7,14 6", tracks: { "seal tick": "0|2 y-4 x1 s0|4 y-4 x1|6 !|8|16", tick: "0|6 s0|10|16", "page text": "0|6 y1|8|16" } },
  filewarning: { fx: "ring 4 11,12 gold 7 | ring 10 11,12 gold 7", tracks: { "sign mark": "0|2 y-2|4 ! y1|6 x-1|8 x1|10 !|12 x-1|14 x1|16|18", mark: "0|4 ruby|6 coal|10 ruby|12 coal|18" } },
  worddocument: { fx: "twinkle 14 11,7 paper 2 | bits 12 8,12 sapphire 2", tracks: { w: "@l 0|2 a0|4 a.25|6 a.5 cut|8 a.75 cut|10 a1 cut|18", text: "@l 0|2 a0|10 a0|12 a.5|14 a1|18", page: "0|10 l1|12|18" } },
  searchfolder: { fx: "twinkle 14 8,5 paper 2 | windup 10 8,10", tracks: { "grip lens glass": "0|2 y3|4 y5 x-1|6 y5 x2|8 y5 x-1|10 y-2 cut|12 y-2|14|18", front: "0|4 x1|6 x-1|8 x1|10|18" } },
  deletefolder: { fx: "hit 6 11,11 ruby 6 | puff 8 7,8 gold 6 | charge 14 7,8 gold 8", tracks: { "badge sign": "0|2 y-3|4 y-3|6 !|8|20", "back front": "0|6 !|8 j.5|10 s0|16 d.4 cut|18 d.7 cut|20" } },
  deletefile: { fx: "hit 4 11,11 ruby 5 | bits 8 6,8 steel 5 | bits 10 6,10 steel 4", tracks: { "badge sign": "0|2 y-2|4 !|6|20", "page text": "0|4 x-1|6 d.7|8 d.4 y1|10 d.15 y2|12 s0|16 d.4 cut|18 d.7 cut|20" } },
  folders: { fx: "dust 6 6,15 6 | windright 10 2,4 sapphire", tracks: { front: "0|2 y-2|4 y-2|6 y1|8|16", back: "0|2 x-2 y3|8 x-2 y3|10 x1 y-1 cut|12|16" } },
  slidesfile: { fx: "twinkle 14 9,7 paper 2", tracks: { t: "2|8", slide: "0|2 amethyst|8 gold l1|10|16", a: "@b 0|2 s0|8 h.5|10 cut|16", b: "0|2 s0|10 h.4|12 cut|16", c: "0|2 s0|12 h.3|14 cut|16", page: "0|2 y1|4|8 y1|10|16" }, extra: { t: d("paper", 5, 8, "555555/....../5555") } },
  folderupload: { fx: "windup 6 8,14 gold | twinkle 12 8,3 paper 2", tracks: { "back front arrow": "0|2 y1|4 y1 j.5|6 y-2 cut|10 y-2|12 y1|14|16", arrow: "0|4 y1|6 y-1|8 y-1|10|16" } },
  removefromlist: { fx: "hit 6 9,11 ruby 5 | bits 8 5,11 gem 4", tracks: { sign: "0|2 x1|4 x1|6 x-2 !|8 x-2|10|18", c: "0|6 !|8 d.5 x-1|10 s0|14 d.5|16|18", "a b": "0|10 y1|12|18" } },
};
