import type { Act } from "../act";
import { box, d, pane, s } from "../art/kit";

export const set08: Record<string, Act> = {
  folderopen: { fx: "windup 6 8,14 gold | twinkle 14 6,2 paper 2", art: { shut: box("gold", 1, 4, 12, 9) }, tracks: { "sheet text": "0|2 y1|4 s0|8 y2|10 y1|12 y-1|14", front: "0|2 y-1|4 #shut|6 #shut j.5|8 y-1|10" } },
  fileplus: { fx: "hit 8 11,11 leaf 5 | ring 10 11,11 leaf 7 | dust 6 7,13 5", tracks: { page: "@t 0|2 s0|4 b.4|5 b.7|6 b1|12", a: "@l 0|2 s0|10 a.3|12 a1 lin|14", b: "@l 0|2 s0|12 a.5|14 a1|16", "badge sign": "0|2 s0|8 !|10" } },
  gallery: { fx: "windright 6 2,8 pink | twinkle 14 9,6 2", tracks: { "front view sun hill": "0|2 x-1|4 x4 y-3 cut|6 x4 y-3 s0|10 x-3|12 x-1|14", back: "0|4 x-4 y3|10 x-4 y3|12 x-2 y1|14" } },
  movie: { fx: "twinkle 14 10,5 paper 2", extra: { cut: pane("coal", 4, 4, 8, 1, 2) }, tracks: { holes: "0|2 y1|4 y2|6 y0 cut|8 y1|10 y2|12 y0 cut|14", cut: "0|2 y4|4 y7|6 cut|8 y4|10 y7|12", who: "0|2 x1|4 x2|6 x3|8 x4|10 x3 y-1|12 x2|14 x1|16", pic: "0|6 l1|8|12 l1|14" } },
  pdf: { fx: "ring 6 8,10 ruby 8 | dust 6 8,14 7", tracks: { "tab text": "0|2 s0|4 y-7|6 !|8|12", page: "0|6 y1|8|12", a: "0|2 l1|6", text: "0|6 s0|8 j.5|10" } },
  password: { fx: "twinkle 4 3,8 paper 2 | twinkle 8 6,8 paper 2 | twinkle 12 9,8 paper 2", tracks: { a: "0|2 s0|6", b: "0|2 s0|10", c: "0|2 s0|14", caret: "0|2 x-9|6 x-6|10 x-3|14|16 s0|18|20 s0|22" } },
  twofactor: { fx: "ring 2 6,7 sapphire 7 | hit 12 11,11 leaf 5 | charge 6 6,7", tracks: { code: "@l 0|2 a0|4 a.3|6 a.6|8 a1|18", view: "0|2 l1|4|10 leaf|14 leaf|16", "badge tick": "0|2 s0|12 !|14|18", tick: "0|12 s0|14 a.5|16", phone: "0|2 j.5|6|18" } },
  shieldalert: { fx: "windleft 2 15,6 | hit 4 14,6 5 | bits 6 14,6 steel | ring 10 8,7 ruby 8", tracks: { "body bang": "0|4 x-2 !|6 x-2|8 x-1|10|18", bang: "0|10 s0|12|14 s0|16|18" } },
  accessibility: {
    fx: "dust 14 8,15 5 | rise 6 8,14 sapphire 5",
    art: { down: d("paper", 4, 6, "...55.../..5555../.5.55.5./.5.55.5./...55.../...55../"), up: d("paper", 4, 4, "5......5/.5....5./..5555../...55.../..5555../.55..55.") },
    tracks: { body: "0|2 #down y1|6 #up y-1|10 #up y-1|12 #down y1|14 #down y1|16", head: "0|2 y1|6 y-1|12 y1|16", back: "0|6 l1|10|16" },
  },
  flashlight: {
    fx: "twinkle 4 8,10 paper 2",
    draw: { beam: d("gold", 1, 0, "55555555555555/55555555555555/.555555555555./.555555555555./..4444444444../..4444444444.."), head: s("coal", 3, 6, "##########/##########/.########."), body: s("sapphire", 5, 10, "######/######/######/######/.####."), knob: d("gold", 7, 11, "33/33") },
    tracks: { knob: "0|2 y1 coal|4 gold|6|18", beam: "0|2 s0|4 d.5|6 s0|8|10 x-1|12 x-1|14 x1|16 x1|18", "head body": "0|2 y1|4|18" },
  },
};
