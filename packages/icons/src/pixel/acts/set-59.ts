import type { Act } from "../act";
import { d } from "../art/kit";
import { sweep } from "./shapes";

export const set59: Record<string, Act> = {
  agent: { fx: "ring 10 8,3 ruby 5", tracks: { eyes: "0|2 x-1|4 x-1|6 x1|8 x1|10|12 b.5|14|18", lamp: "0|10 y-1 !|12 y-1|14|18", "head stalk lamp+ face eyes+": "0|10 y-1|12|18", ears: "0|2 x0|10 l1|12|18" } },
  chat: { fx: "hit 10 8,8 leaf 7", tracks: { a: "0|2 y-1|4|6 y-1|8|18", b: "0|2|4 y-1|6|8 y-1|10|18", c: "0|4|6 y-1|8|10 y-1|12|18", "bubble a+ b+ c+": "0|2 y1|4|18" } },
  edit: {
    extra: { ink: d("sapphire", 1, 14, "44.44..44.44./..4..44..4..4") }, fx: "bits 12 11,12 gold 3",
    tracks: { ink: "@l 2 a.05|4 a.3|6 a.5|8 a.75|10 a1|14|16 d.4|18", "body rubber band wood lead": "0|2 y-1|4 x1|6 x3 y-1|8 x5|10 x8 y-1|12 x4 y-2|14|18" },
  },
  image: { fx: "twinkle 14 11,5 paper 2", tracks: { sun: "0|2 y2|4 y5|6 y7 s0|10 y7|12 y2|14|18", sky: "0|2 l-1|4 l-2|6 l-3|10 l-2|12 l-1|14|18", "far near": "0|4 l-1|6 l-2|10 l-1|12|18" } },
  globe: { fx: "twinkle 14 11,4 paper 2", tracks: { land: "@l 0|2 x2 a.8 cut|4 x5 a.55 cut|6 x8 a.3 cut|8 s0|9 s0|10 x0 a-.35 cut|12 a-.7 cut|14 cut|18", sea: "0|8 l1|10|18" } },
  timer: { fx: "ring 14 8,9 ruby 9", tracks: { button: "0|2 y1|4|18", hand: sweep(0, 4, 8, 8, 2, 14, 720, 3), "rim face side stem button+ hand+": "0|14 x1|15 x-1|16 x1|17|20" } },
  weather: {
    extra: { r1: d("sapphire", 5, 13, "4/3/2"), r2: d("sapphire", 8, 13, "4/3/2"), r3: d("sapphire", 11, 13, "4/3/2") }, fx: "twinkle 16 12,2 gold 2",
    tracks: { sun: "0|2 y2 x-1|4 y5 x-2|12 y5 x-2|14 y1|16|20", cloud: "0|4 l-1|12 l-1|14|20", r1: "4 y0|6 y2|8 s0|9|11 y2|12 s0|13", r2: "5|7 y2|8 s0|10|12 y2|13", r3: "4 y1|6 s0|7|9 y2|10 s0|11|13 y2" },
  },
  key: { fx: "hit 6 9,12 gold 4 | hit 12 9,12 gold 4", tracks: { "shaft bow gem": "@8.5,8 0|2 y1|4 w.4 y1 cut|6 w-1 y1 cut|8 w-1 y1|10 w.4 y1 cut|12 y1 cut|14|18", gem: "0|6 !|8|12 !|14|18" } },
  send: { fx: "windup 6 5,13 sapphire", tracks: { plane: "0|2 x-1 y1|4 x-2 y2|6 x4 y-4 ~|8 x14 y-14 s0|10 x-10 y10|12 x-4 y4|14 x1 y-1|16|18" } },
  bookmark: { fx: "winddown 4 8,1 ruby | hit 10 8,7 gold 4", tracks: { ribbon: "@t 0|2 b.2|4 b.6|6 b1 y1|8|18", star: "0|2 s0|10 !|12|18" } },
};
