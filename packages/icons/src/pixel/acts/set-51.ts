import type { Act } from "../act";
import { box, d, disc } from "../art/kit";

export const set51: Record<string, Act> = {
  bubbles: { fx: "puff 4 6,10 sapphire 4 | puff 8 10,4 amethyst 4", tracks: { front: "0|2 s0|4 y1|6|18", dots: "@l 0|2 a0|6 a.35 cut|8 a.7 cut|10 a1 cut|18", back: "0|2 s0|8 y1|10|18" } },
  headphones: { fx: "ring 4 2,11 ruby 4 | ring 4 14,11 ruby 4 | ring 10 2,11 ruby 4 | ring 10 14,11 ruby 4", tracks: { l: "0|2 x1|4 x-1|6|8 x1|10 x-1|12|18", r: "0|2 x-1|4 x1|6|8 x-1|10 x1|12|18", band: "0|4 y-1|6|10 y-1|12|18" } },
  protected: { fx: "hit 6 2,6 ruby 5 | hit 12 13,6 ruby 5", extra: { shot: disc("ruby", -2, 4, 3), shot2: disc("ruby", 15, 4, 3) }, tracks: { shot: "2 x-1|4 x1|6 x2|8 x-1 y-3 d.5|10", shot2: "8 x1|10 x-1|12 x-3|14 x1 y-3 d.5|16", "shield tick": "0|6 x1|8|12 x-1|14|18", shield: "0|6 !|8|12 !|14|18" } },
  favourite: { fx: "boom 8 8,8 gold 8 | twinkle 14 13,4 paper 2", tracks: { star: "@8,8 0|2 w.7 h.7 cut|4 w.5 h.5 cut|6 w.5 h.5 j.5|8 w1.1 h1.1 cut !|10|12 g8|14 g14|16 g20|18" } },
  passkey: { fx: "hit 8 11,8 gold 4 | twinkle 14 5,3 paper 2", tracks: { "bow stem": "0|2 x2|4 x3 y-1|6 x-1|8 x-1 !|10|18", "head body": "0|8 !|10|18" } },
  envelope: {
    fx: "hit 14 8,9 ruby 4", extra: { _letter: box("paper", 3, 2, 10, 8), _ink: d("sapphire", 5, 4, "333333/....../3333..") },
    tracks: { "_letter _ink": "2 y4|4 y-1|6 y-3|8 y-3|10 y1|12 y4|13", "front back seal": "0|2 y1|4|12 y1|14|18", seal: "0|2 s0|14 !|16|18" },
  },
  alerts: { fx: "ring 4 8,8 gold 9 | ring 12 8,8 gold 9", tracks: { bang: "0|2 l3|4 ruby !|6 ruby|8 l3|10 coal|12 ruby !|14 ruby|16 coal|18", "sign bang": "0|4 y-1|6|12 y-1|14|18", sign: "0|4 l1|6|12 l1|14|18" } },
  directory: { fx: "dust 10 8,14 6", tracks: { sheet: "0|2 y-6 s0|3 y-6|5 y-3|8 y2|10|18", front: "0|2 y1|4 y1|8|10 y1|12|18", back: "0|10 y1|12|18" } },
  magnify: { fx: "hit 10 5,6 ruby 4", tracks: { "glass ring handle": "0|2 x4 y1|4 x5 y3|6 x1 y4|8 x-1 y1|10|18", found: "0|2 s0|8 l2|10 !|12|18" } },
  photo: { fx: "twinkle 14 10,5 2", tracks: { view: "0|2 !|4 steel l2|6 steel l1|8 steel|10 gem l1|12|18", sun: "0|2 s0|6 steel|10 gold|18", hill: "0|2 s0|6 steel|10 leaf|18", "frame view+ sun+ hill+": "0|2 y1|4|18" } },
};
