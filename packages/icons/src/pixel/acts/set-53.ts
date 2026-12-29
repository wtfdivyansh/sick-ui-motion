import type { Act } from "../act";
import { slash } from "./shapes";

export const set53: Record<string, Act> = {
  share: { fx: "hit 8 13,3 gem 3 | hit 8 13,13 amethyst 3", tracks: { a: "0|2 !|4|18", wires: "@l 0|2 a0|4 a.4|6 a1|18", b: "0|2 x-10 y5 s0|3 x-9 y4|5 x-4 y2|8 !|10|18", c: "0|2 x-10 y-5 s0|3 x-9 y-4|5 x-4 y-2|8 !|10|18" } },
  reply: { fx: "windleft 6 15,8 amethyst", tracks: { arrow: "@r 0|2 a-.25 cut|4 a-.5 cut|6 a-.75 cut|8 a-1 x-2 cut|10 x-1|12|18" } },
  inbox: { fx: "winddown 4 8,1 paper | dust 8 8,14 6", tracks: { "letter seal": "0|2 y-6 s0|3 y-6|5 y-3|8 y2|10 y-1|12|18", tray: "0|8 y1|10|18" } },
  contacts: { fx: "windleft 4 14,8 amethyst", tracks: { "head bust": "0|2 x1|4 y-1|18", head: "0|2 leaf|6 leaf|8 ruby|12 ruby|14 copper|18", bust: "0|2 amethyst|6 amethyst|8 gold|12 gold|14 sapphire|18", card: "0|2 !|4|8 !|10|14 !|16|18", tabs: "0|14 x1|16|18", tab2: "0|2 x1|4 x1|8|18", tab3: "0|8 x1|12 x1|14|18" } },
  invite: { fx: "dust 4 7,14 sapphire 6 | hit 10 11,11 leaf 5", tracks: { "body head hair eyes": "0|2 s0|4 y1|6|18", eyes: "0|12 s0|14|18", "badge sign": "0|2 s0|10 !|12|18" } },
  signin: { fx: "windright 6 1,8 leaf", tracks: { arrow: "@l 0|2 x-2|4 x-1|6 x4 a.7 cut|8 x8 a.3 cut|10 s0|12 x-3|14|18", hall: "0|8 l2|10|18", "frame hall+ jamb": "0|10 x1|12|18" } },
  signout: { fx: "windright 6 2,8 ruby", tracks: { arrow: "0|2 x-3|4 x-4|6 x1|8 x5 d.6|10 x-3 s0|12 x-3|14|18", hall: "0|4 l2|6|18" } },
  show: { fx: "twinkle 14 12,4 2", tracks: { "white iris pupil glint": "@8,8 0|2 h.4 cut|4 h.15 cut|6 h.4 cut|8 h1 cut|18", "iris pupil+ glint+": "0|8 x-1|10 x-2|12 x2|14 x1|16|18" } },
  hide: { fx: "hit 12 8,8 ruby 5", parts: { bar: slash() }, tracks: { bar: "@t 0|2 s0|8 b.1|10 b.6|12 b1 !|14|18", "iris pupil glint": "0|2 x-2|4 x-2|6 x2|8 x2|10|18" } },
  unlock: { fx: "hit 6 8,8 5 | twinkle 14 12,9 paper 2", tracks: { shackle: "0|2 y2 x0|4 y2|6 y-2|8 y-1|10|18", "body hole": "0|2 x1|3 x-1|4 x1|5 x-1|6 y1|8|18", hole: "0|2 l1|6 !|8|18" } },
};
