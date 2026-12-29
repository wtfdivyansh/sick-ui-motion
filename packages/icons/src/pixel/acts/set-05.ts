import type { Act } from "../act";
import { box, d, disc, pane, s } from "../art/kit";
import { HEAD, heart, line, ring, say } from "./shapes";

const lines = { a: box("sapphire", 2, 2, 12, 2, 0), b: box("gem", 5, 7, 6, 2, 0), c: box("sapphire", 3, 12, 10, 2, 0) };
export const set05: Record<string, Act> = {
  contactcard: {
    draw: { card: box("paper", 1, 3, 14, 11), pic: pane("gem", 3, 6, 4, 6, 3), head: d("sapphire", 4, 7, "33/33"), bust: d("sapphire", 3, 10, "3333/3333"), l1: line(8, 7, 5, "coal"), l2: line(8, 9, 4), l3: line(8, 11, 3, "leaf", 3), clip: s("sapphire", 6, 1, "####/####") },
    extra: { back: d("steel", 3, 8, "2222222222/........../..222222..") },
    fx: "twinkle 16 5,7 paper 3", tracks: { "card pic head bust l1 l2 l3 back": "@8,3 0|2 w.7 cut|4 w.3 cut|6 w.7 cut|8|12 w.7 cut|14 w.3 cut|16 w.7 cut|18", "pic head bust l1 l2 l3": "0|4 s0|14", back: "4|14" },
  },
  online: {
    extra: { ring: ring("leaf", 12, 12) },
    fx: "ring 8 12,12 leaf 7 | twinkle 12 11,11 paper 3 | rise 8 7,9", tracks: { body: "0|2 coal|10 sapphire|16", hair: "0|2 coal|10 clay|16", head: "0|2 steel|10 bone|16", dot: "0|2 coal|6 coal d.5|8 leaf !|10", eyes: "0|2 b.5|10" },
  },
  offline: {
    parts: { dot: s("gold", 9, 9, "..###./.##.../###..../###...#/.######/..####."), body: s("coal", 2, 10, "...######.../.##########./############/############") },
    fx: "twinkle 12 10,10 paper 2 | bits 8 13,4 gold 2", tracks: { body: "0|2 sapphire|12 coal|20", dot: "0|2 s0|4 y6 x3|6 y4 x2|8 y2 x1|10 lin|20", eyes: "0|2|12 b.5|16 b.5|20", [HEAD]: "0|12 y1|16|18 y1|20" },
  },
  reactions: {
    draw: { bubble: say("sapphire", 1, 1, 13, 9), l1: d("paper", 3, 3, "555555555"), l2: d("paper", 3, 6, "55555"), heart: heart(8, 8) },
    extra: { h1: d("ruby", 8, 5, "4.4/444/.4."), h2: d("pink", 12, 6, "4.4/444/.4.") },
    fx: "hit 6 11,11 ruby 5 | bits 8 11,8 ruby", tracks: { heart: "0|2 d.5|4 s0|6 !|8 y-1|10|12 g3|14 g8|16", h1: "8|10 y-2|12 y-4|14 y-6 d.5|16", h2: "10|12 y-3|14 y-5|16 y-7 d.5|18", "bubble l1 l2": "0|6 y1|8" },
  },
  language: {
    draw: { ball: disc("gem", 0, 4, 12), web: d("paper", 0, 4, "....5..5..../...5....5.../..5......5../..5......5../.555555555../.5........5./.5........5./..555555555./..5......5../..5......5../...5....5.../....5..5...."), bub: say("gold", 8, 1, 7, 5), txt: d("coal", 9, 2, "22222/...../222") },
    parts: { web: d("paper", 0, 4, "....5..5..../...5....5.../..5......5../555555555555/.5........5./.5........5./.5........5./.5........5./555555555555/..5......5../...5....5.../....5..5....") },
    art: { b: say("leaf", 8, 1, 7, 5), c: say("amethyst", 8, 1, 7, 5), tb: d("paper", 9, 2, ".5..../5.5.5/...5."), tc: d("paper", 9, 3, "5.5.5") },
    fx: "puff 6 11,3 leaf 3 | puff 14 11,3 amethyst 3 | puff 22 11,3 gold 3", tracks: { bub: "0|2 #b|6 #b s0|8 #b|14 #c s0|16 #c|22 s0|24", txt: "0|2 #tb|6 #tb s0|8 #tb|14 #tc s0|16 #tc|22 s0|24", web: "0|2 x1 a.9|4|10 x1 a.9|12|18 x1 a.9|20" },
  },
  aligncenter: { draw: { mid: d("ruby", 7, 0, Array(16).fill("33").join("/")), ...lines }, fx: "hit 10 8,8 ruby 3 | twinkle 12 7,1 paper 2", tracks: { a: "0|2 x1|4 x2|8 x2|10 in|14", b: "0|2 x-2|4 x-4|8 x-4|10 in|14", c: "0|2 x2|4 x3|8 x3|10 in|14", mid: "@t 0|2 b.5|4 s0|8 b.3|10 b1 ! cut|12" } },
  alignright: { fx: "hit 8 14,3 ruby 2 | hit 10 14,8 ruby 2 | hit 12 14,13 ruby 2", tracks: { a: "0|2 x-2|6 x-2|8 in|14", b: "0|2 x-3|4 x-5|8 x-5|10 in|14", c: "0|2 x-3|10 x-3|12 in|14", edge: "0|8 x1|9|10 x1|11|12 x1|14" } },
  justify: { fx: "windright 6 10,3 sapphire | windright 8 10,8 sapphire | windright 10 10,13 sapphire", tracks: { a: "@l 0|2 w.8|4 w.6|6 w.6|8|12", b: "@l 0|2 w.7|4 w.4|8 w.4|10|12", c: "@l 0|2 w.7|10 w.7|12" } },
  bullets: {
    parts: { a: disc("leaf", 1, 1, 4), b: disc("gold", 1, 6, 4), c: disc("ruby", 1, 11, 4) },
    fx: "hit 4 3,3 leaf 3 | hit 10 3,8 gold 3 | hit 16 3,13 ruby 3", tracks: { a: "0|2 s0|4 !|6", b: "0|2 s0|10 !|12", c: "0|2 s0|16 !|18", l1: "@l 0|2 s0|6 a.4|8 a.7 lin|10", l2: "@l 0|2 s0|12 a.4|14 a.7 lin|16", l3: "@l 0|2 s0|18 a.4|20 a.7 lin|22" },
  },
  ordered: { fx: "dust 6 3,5 2 | dust 12 3,10 2 | dust 18 3,15 2", tracks: { n1: "0|2 y-1|4 y-1|6", n2: "0|8 y-2|10 y-2|12", n3: "0|14 y-2|16 y-2|18", l1: "@l 0|6 l1|8", l2: "@l 0|12 l1|14", l3: "@l 0|18 l1|20" } },
};
