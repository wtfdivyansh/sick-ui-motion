import type { Act } from "../act";
import { d } from "../art/kit";

export const set42: Record<string, Act> = {
  server: { fx: "zap 8 12,7 ruby 3", tracks: { l1: "0|2 l-3|4|6 l-3|8|10 l-3|12|18", l2: "0|4 l-3|6 ruby !|8 ruby|10 ruby l-3|12 gold|18", l3: "0|2|4 l-3|6|8 l-3|10|12 l-3|14|18", "b v2 l2+": "0|8 x1|9 x-1|10 x1|11|18" } },
  disk: { fx: "windright 4 2,4 steel", tracks: { glint: "@7.5,6.5 0|2 r90 cut|4 r180 cut|6 r270 cut|8 r360 cut|10 r450 cut|12 r540 cut|14 r630 cut|16 r720 cut|18 r720", arm: "@12,9 0|4 r12 cut|6 r20 cut|8 r6 cut|10 r18 cut|12 r-4 cut|14|18", hub: "0|4 l1|8|12 l1|16|18" } },
  backup: { fx: "windleft 6 15,2 leaf | hit 10 8,7 sapphire 4", tracks: { a: "@7.5,7.5 0|2 r15 cut|4 r-30 cut|6 r-120 cut|8 r-240 cut|10 r-330 cut|12|18", s1: "@l 0|2 a0|10 a.5|12 a1|18", s2: "@l 0|2 a0|12 a.5|14 a1|18", body: "0|10 !|12|18" } },
  firewall: { fx: "bits 6 8,3 5 | dust 10 8,14 6", tracks: { flame: "@b 0|2 h1.2 x1 cut|4 h1.35 x-1 cut|6 b.6 cut|8 s0|12 h.5 cut|14 h1.15 x1 cut|16|20", core: "@b 0|2 h1.2 cut|4 h1.4 x-1 cut|6 s0|14 l1|16|20", wall: "0|4 y1|6 y-1|8 y-1 !|10 y1|12|20" } },
  fingerprint: { fx: "twinkle 14 12,3 leaf 3", extra: { scan: d("leaf", 1, 0, "55555555555555/44444444444444") }, tracks: { scan: "2|4 y4|6 y8|8 y12|10 y8|12 y2|14", print: "0|2 steel|8 steel|10 leaf|14 leaf !|16 sapphire|18" } },
  incognito: { fx: "twinkle 14 11,11 paper 2", tracks: { "hat band brim": "0|2 y2|4 y4|6 y4|8 y4 x1|10 y-1|12|18", "a b bridge": "0|2 y1|4 y1|6 x-1 y1|8 x1 y1|10 y1|12|18", "a b": "0|14 g3|16 g8|18" } },
  signal: { fx: "ring 10 14,3 leaf 4", tracks: { a: "0|2 l-2|4 !|6|18", b: "0|2 l-3|6 l-3|7 !|8|18", c: "0|2 l-3|8 l-3|10 !|12|18", e: "0|2 l-3|10 l-3|12 !|14|18" } },
  tasks: { fx: "hit 4 5,4 leaf 3 | hit 8 5,8 leaf 3 | hit 12 5,12 leaf 3", tracks: { b1: "0|4 !|6 leaf|16 leaf|18 sapphire|20", b2: "0|8 !|10 leaf|16 leaf|18 sapphire|20", b3: "0|12 !|14 leaf|16 leaf|18 sapphire|20", l1: "0|6 l-1|16 l-1|18|20", l2: "0|10 l-1|16 l-1|18|20", l3: "0|14 l-1|16 l-1|18|20" } },
  clipboard: { fx: "hit 6 8,2 4", tracks: { clip: "0|2 y-1|4 y-1|6 y1|8|18", sheet: "0|2 y4 s0|4 y-1|6|18", a: "@l 0|2 a0|6 a.4|8 a1|18", b: "@l 0|2 a0|8 a.4|10 a1|18", c: "@l 0|2 a0|10 a.4|12 a1|18" } },
  board: { fx: "hit 8 8,8 gold 3 | hit 16 4,8 gold 3", tracks: { a2: "0|2 y-1 l1|4 x2 y-1|6 x4 y0|8 x4 !|10 x4|12 x3 y-1|14 x1 y-1|16 !|18|20", b1: "0|8 l1|10|20" } },
};
