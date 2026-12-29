import type { Act } from "../act";
import { d, pane, s } from "../art/kit";
import { cal } from "./shapes";

export const set09: Record<string, Act> = {
  streetmap: { fx: "hit 12 7,6 ruby 4 | dust 12 7,6 3", tracks: { road: "@l 0|2 a0|4 a.3|6 a.6|8 a1", pin: "0|2 s0|8 y-3|10 y-5|12 !|14|18" , a: "0|12 y1|14", b: "0|12 y1|14", c: "0|12 y1|14" } },
  calendarevent: { fx: "hit 8 12,12 sapphire 5 | twinkle 14 11,11 paper 3", tracks: { "pick star": "0|2 s0|4 x-6 y-3|6 x-3 y-3|8 !|10|18", days: "@l 0|2 a.3|4 a.6|6 a1|18", "page top rings": "0|8 y1|10|18" } },
  deadline: {
    fx: "hit 14 11,11 ruby 5 | ring 16 11,11 ruby 6",
    draw: { ...cal("amethyst"), x1: d("coal", 3, 6, "2.2/.2./2.2"), x2: d("coal", 7, 6, "2.2/.2./2.2"), x3: d("coal", 3, 10, "2.2/.2./2.2"), dot: pane("coal", 10, 11, 2, 2, 2), ring: d("ruby", 8, 9, "..44../.4..4./4....4/4....4/.4..4./..44..") },
    tracks: { x1: "0|2 s0|4 !|6", x2: "0|2 s0|6 !|8", x3: "0|2 s0|8 !|10", ring: "@l 0|2 s0|10 a.35|12 a.7|14 !|16 j.5|18|20", dot: "0|14 ruby|20" },
  },
  theme: { fx: "ring 6 8,8 gold 9 | twinkle 14 12,6 paper 2", tracks: { sun: "0|4 g4|6 g10|8 sapphire|14 g4|16", night: "0|2 d.6|4 d.3|6 s0|12 s1|16", star: "0|2 d.5|4 s0|10 x-2|12 x-1|14|16" } },
  support: {
    fx: "ring 2 2,7 ruby 4 | ring 2 13,7 ruby 4 | twinkle 14 11,8 leaf 2", extra: { say: s("gem", 10, 9, "#####/#####/#####/.#..") , dots: d("coal", 11, 10, "2.2") },
    tracks: { "cupL cupR": "0|2 l2|4|6 l2|8|20", eyes: "0|8 s0|10|20", "head hair eyes band cupL cupR mic": "0|10 y1|12|14 y1|16|20", "say dots": "10 d.5|12|18 d.5|20", mic: "0|10 l3|12|14 l3|16|20" },
  },
  chevronright: { fx: "windright 6 3,8 sapphire | hit 8 13,8 sapphire 3", tracks: { a: "0|2 x-2|4 x-2|6 x3 in ~|8 x3 !|10 x1|12" } },
  chevronleft: { fx: "bits 8 8,8 gem 3", extra: { _b: s("gem", 3, 2, ".....####/....####./...####../..####.../.####..../####...../####...../.####..../..####.../...####../....####./.....####") }, tracks: { a: "0|2 x3|8 x3|10 x-1|12", _b: "2 x1|4 x-2|8 x-2|9 d.5|10 x0 d.25|12" } },
  chevronup: { fx: "windup 10 8,13 sapphire | dust 2 8,13 6", tracks: { a: "@c 0|2 y2|4 h-1 cut|8 h-1|10 y-2 cut|12 y-2 !|14 y-1|16" } },
  arrowup: { fx: "windup 6 8,14 sapphire | puff 8 8,14 3 | twinkle 14 8,2 paper 2", tracks: { a: "0|2 y1|4 y1 j.5|6 y-3 in ~|10 y-3|12 y-1|14|18" } },
  arrowdown: { fx: "dust 6 8,15 5 | hit 6 8,14 sapphire 4", tracks: { a: "0|2 y-2|4 y-2|6 y1 in ~|8 y1 !|10|14" } },
};
