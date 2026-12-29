import type { Act } from "../act";
import { d } from "../art/kit";

export const set63: Record<string, Act> = {
  approve: { fx: "hit 6 8,6 sapphire 7", tracks: { "badge tick": "0|2 y-3|4 y-4|6 y1|8|18", badge: "0|6 !|8|18", tick: "@l 0|2 s0|8 a.35|10 a.7|12 a1 !|14|18", tails: "0|2 s0|6 y1|8|18" } },
  cite: { fx: "dust 6 4,14 amethyst 3 | dust 12 12,14 amethyst 3", tracks: { a: "0|2 y-3 s0|4 y-3|6 y1|8|18", b: "0|2 y-3 s0|10 y-3|12 y1|14|18" } },
  translate: { fx: "windright 6 1,13 | hit 10 11,10 ruby 5", tracks: { "back a": "0|2 y-1|4|18", a: "0|2 !|4|18", "front b": "@11,10 0|4 w.5 cut|6 w.1 cut|8 w.5 cut|10 cut !|12|18" } },
  browse: { fx: "hit 8 4,11 5", tracks: { arrow: "0|2 x1 y1|4 x-3 y1|6 x-5 y2|8 x-5 y3|10 x-5 y2|14 x-1|16|20", link: "0|8 !|10 gold|14 gold|16 sapphire|20", text: "0|8 s0|9 s0|11|20", bar: "0|8 l1|10|20" } },
  retrieval: { fx: "windup 6 8,15 ruby | hit 8 8,10 4", tracks: { "doc ink": "0|2 y4|4 y3|6 y1|8 y-1|10 y-1|14 y-1|16|20", "body tips": "0|2 y1|4 y1|8 y-1|10 y-1|14|20", body: "0|2 l1|4 l1|8 !|10|20" } },
  speed: { fx: "bits 10 13,7 ruby 4", tracks: { needle: "@8,11 0|2 r-35 cut|4 r-35|6 r25 cut|8 r60 cut|10 r95 cut|11 r88 cut|12 r95 cut|13 r88 cut|14 r50 cut|16|18", hi: "0|8|10 !|12 l1|14|18", lo: "0|2 !|4|18", mid: "0|6 !|8|18" } },
  layers: { fx: "dust 10 8,15 7", tracks: { a: "0|2 y-3|4 y-4|8 y-4|10 y1|12|18", b: "0|4 y-1|6 y-1|8 y-1|10 y1|12|18", c: "0|2 y1|4 y1|8 y1|10|18", "a b c": "0|10 l1|12|18" } },
  warning: { fx: "ring 4 8,9 gold 9 | ring 12 8,9 gold 9", tracks: { mark: "0|2 l3|4 ruby !|6 ruby|8 l3|10 coal|12 ruby !|14 ruby|16 coal|18", "sign mark": "0|4 y-1|6|12 y-1|14|18", sign: "0|4 l1|6|12 l1|14|18" } },
  plugin: { fx: "hit 8 8,8 leaf 6", tracks: { a: "0|2 x-1|4 x-2|6 x-2|8 x1 !|10|18", b: "0|2 x1|4 x2|6 x2|8 x-1 !|10|18" } },
  random: { fx: "dust 10 8,14 6 | dust 14 8,14 4", tracks: { box: "@c 0|2 y-2 r20 cut|4 y-4 r45 cut|6 y-4 r70 cut|8 y-2 r20 cut|10 y1 cut|12 y-1|14|18", pips: "0|2 s0|10|18" } },
};
