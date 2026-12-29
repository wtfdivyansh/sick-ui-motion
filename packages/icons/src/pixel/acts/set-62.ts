import type { Act } from "../act";
import { disc } from "../art/kit";

export const set62: Record<string, Act> = {
  dataset: { fx: "winddown 4 8,0 gem | dust 10 8,15 7", extra: { _bit: disc("gem", 6, -3, 4) }, tracks: { _bit: "2 y-1|4 y1|6 y4|8", top: "0|6 y1|8|18", mid: "0|8 y1|10|18", low: "0|10 y1|12|18", l1: "0|6 !|8 y0|18", l2: "0|8 !|10|18", l3: "0|10 !|12|18" } },
  training: { fx: "sweat 6 8,2 gem | dust 12 8,15 7", tracks: { "bar l1 l2 r1 r2": "0|2 y1|4 y-1|6 y-3|7 y-2|8 y-3|10 y-3|12 y1|14|18", "l1 l2": "0|12 x-1|14|18", "r1 r2": "0|12 x1|14|18" } },
  experiment: { fx: "rise 6 8,5 pink 4 | boom 10 8,1 pink 3", tracks: { "glass liquid": "@8,13 0|2 r10 cut|4 r-10 cut|6 r8 cut|8 cut|18", liquid: "0|6 gold !|8 gold|10 pink !|12 pink|14 leaf !|16|18" } },
  accuracy: { fx: "hit 6 8,7 5", tracks: { "shaft flight": "0|2 x4 y-4|4 x3 y-3|6 x-1 y1|7 x1|8 x-1|9|18", "r1 r2 r3": "0|6 x-1 y1|8|18", r3: "0|6 !|8|18" } },
  compute: { fx: "zap 6 13,3 gold 3 | zap 12 13,11 gold 3", tracks: { a1: "@l 0|2 a.25|4 a1|6 a.5|8 a1|18", b1: "@l 0|2 a.5|4 a.25|6 a1|8 a.5|10 a1|18", c1: "@l 0|2 a1|4 a.5|6 a.25|8 a1|10 a.25|12 a1|18", "s1 s2 s3": "0|4 l2|6|8 l2|10|18", "a s1+ a1+": "0|6 x1|7 x-1|8|18", "c s3+ c1+": "0|12 x1|13 x-1|14|18" } },
  embedding: { fx: "bits 6 8,8 amethyst 6 | hit 12 8,8 amethyst 6", extra: { p: disc("gem", 2, 3, 4), q: disc("pink", 10, 2, 4), r: disc("gold", 3, 11, 4), t: disc("sapphire", 11, 10, 4) }, tracks: { cube: "0|2 l1|4 !|6 s0|12 !|14|18", p: "6 x3 y3|8|10|12 x3 y3", q: "6 x-3 y3|8|10|12 x-3 y3", r: "6 x3 y-3|8|10|12 x3 y-3", t: "6 x-3 y-3|8|10|12 x-3 y-3" } },
  speech: { fx: "ring 4 8,8 sapphire 8", tracks: { a: "@c 0|2 h1.6 cut|4 h.5 cut|6 h1.8 cut|8 h.7 cut|10 h1.4 cut|12 h1 cut|14", b: "@c 0|2 h.5 cut|4 h1 cut|6 h.4 cut|8 h1.05 cut|10 h.6 cut|12 h1 cut|14", c: "@c 0|2 h1.4 cut|4 h.6 cut|6 h1.2 cut|8 h.4 cut|10 h1.5 cut|12 h1 cut|14" } },
  sandbox: { fx: "dust 4 8,14 gold 7 | hit 12 10,3 ruby 3", tracks: { castle: "@b 0|2 b-.15|4 b-.5|6 b-1 y-1|8|18", door: "0|2 s0|8|18", pole: "0|2 s0|10 y-3|12 y1|14|18", flag: "@l 0|2 s0|12 a.5|14|15 y1|16 y0|17 y1|18" } },
  debug: { fx: "hit 10 8,8 leaf 7 | dust 12 8,15 6", tracks: { legs: "0|2 x1|4 x-1|6 x1|8 x-1|10|18", "feelers head shell split spots": "0|2 x1|4 x-1|6 x1|8 x-1|10 y1|12|18", shell: "0|10 !|12 leaf|16 leaf|18 ruby|20", feelers: "0|4 y1|6|18|20" } },
  compare: { fx: "hit 4 3,9 ruby 3 | hit 8 13,9 sapphire 3", tracks: { "ls li lp": "0|2 y1|4 y2|6 y-1|8 y-1|10 y1|12|18", "rs ri rp": "0|2 y-1|4 y-1|6 y1|8 y2|10 y-1|12|18", beam: "@8,3 0|2 r-6 cut|4 r-9 cut|6 r6 cut|8 r9 cut|10 r-4 cut|12|18", li: "0|2 !|4|18", ri: "0|6 !|8|18" } },
};
