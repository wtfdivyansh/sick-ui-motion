import type { Act } from "../act";
import { pane } from "../art/kit";

export const set16: Record<string, Act> = {
  cloudserver: { fx: "ring 10 8,4 gem 8 | ring 2 8,13 sapphire 6", extra: { bit: pane("gold", 7, 9, 2, 2, 5) }, tracks: { bit: "2 y2|4 y1|6 y-1|8 y-3|10", sky: "0|10 y-1 !|12 y-1|14|18", slab: "0|2 l1|4|18", lamps: "0|2 gold|4 ruby|6 gold|8 leaf|18", pole: "0|4 l2|8|18" } },
  ram: { fx: "windup 2 8,15 gold | dust 10 8,15 7 | hit 10 8,14 4", tracks: { "pins card a b c": "0|2 y-2|4 y-4|6 y-4 x1|8 y-4 x-1|10 y1 in|12 y1|14|22", a: "0|12 l3|14|22", b: "0|14 l3|16|22", c: "0|16 l3|18|22" } },
  serverdown: { fx: "zap 6 4,3 | puff 8 4,1 coal 3 | hit 6 11,11 ruby 5", tracks: { la: "0|2 leaf|4 gold|6 ruby|18", lb: "0|2 leaf|6 gold|8 ruby|18", "a la": "0|6 y1 x-1|8 y1 j.5|12|18", "badge sign": "0|2 s0|6 !|8|18", sign: "0|12 y1|14|16 y1|18" } },
  volumeup: { fx: "windright 4 10,2 gem", tracks: { near: "0|2 s0|4 l1|6|10 s0|12 l1|14|18", far: "0|2 s0|6 l1|8|10 s0|14 l1|16|18", box: "0|2 x-1|4 x1|6|10 x-1|12 x1|14|18" } },
  repeat: { fx: "twinkle 8 13,4 paper 2 | twinkle 14 3,11 paper 2", tracks: { top: "@l 0|2 s0|4 a.35|6 a.7 cut|8 a1 cut|18", low: "@r 0|2 s0|10 a-.35|12 a-.7 cut|14 a-1 cut|18", "top low": "0|14 l1|16|18" } },
  shuffle: { fx: "windright 4 0,4 | windright 4 0,13 | twinkle 12 14,3 paper 2 | twinkle 12 14,13 paper 2", tracks: { "back front": "@8,9 0|2 h-1 cut|4 cut|6 h-1 cut|8 cut|10 h-1 cut|12 cut|18", front: "0|2 amethyst|4 sapphire|6 amethyst|8 sapphire|10 amethyst|12 sapphire !|14|18" } },
  nextstep: { fx: "hit 4 5,8 4 | windright 6 4,8 sapphire", tracks: { play: "0|2 x-1|4 x-2|6 x1 cut|8 x2|10 x2|12 x1|14|16", bar: "0|4 ! x-1|6|16" } },
  skipahead: { fx: "windright 10 2,8 sapphire | twinkle 12 7,2 paper 2", tracks: { ring: "@8,8 0|2 r-20|4 r-20|6 r90 cut|8 r180 cut|10 r270 cut|12 r360 cut|16", tri: "0|10 x1 l2|12 x1|14|16" } },
  bellringing: { tracks: { "bell clap": "@8,1 0|2 r12 cut|4 r-12 cut|6 r12 cut|8 r-12 cut|10 r8 cut|12 r-6 cut|14 cut|16", clap: "0|2 x-1 cut|4 x1 cut|6 x-1 cut|8 x1 cut|10 cut|16", l: "0|2 l1|4 s0|6 l1|8 s0|10|12 s0|14|16", r: "0|2 s0|4 l1|6 s0|8 l1|10 s0|12|14|16" } },
  playlist: { fx: "twinkle 14 14,13 paper 2", tracks: { play: "0|4 y1|6 y5 cut|10 y6|12 y10 cut|16 y10|18 y5 cut|20", a: "0|2 l1 gold|4 sapphire|22", b: "0|6 l1 gold x1|10 sapphire|22", c: "0|12 l1 gold x1|16 sapphire|22" } },
};
