import type { Act } from "../act";
import { box, d, disc, mirror, s } from "../art/kit";
import { badge, FLAP, line, mail, page, TICK } from "./shapes";

const arm = "####.../###..../####.../#.###../...###./....###";
export const set03: Record<string, Act> = {
  retry: { parts: { mark: d("leaf", 6, 5, "4.../444./4444/444./4...") }, fx: "charge 4 8,8 leaf 7 | hit 14 8,8 leaf 4", tracks: { loop: "@8,8 0|2 r20|4 r20|6 r-90 cut|8 r-180 cut|10 r-270 cut|12 r-360 cut|14", mark: "0|4 s0|12 !|14 x1|16" } },
  import: {
    draw: { page: page(1, 1), a: line(3, 4, 4), b: line(3, 11, 6), arrow: s("leaf", 5, 5, "...#..../..##..../.#######/########/.#######/..##..../...#....") },
    fx: "windleft 8 14,8 leaf | hit 10 5,8 leaf 3 | twinkle 16 8,4 2", tracks: { arrow: "0|2 d.5|4 s0|6 x5|8 x5|10 x-2 in ~|12 x-1|14", "page a b": "0|10 x-1 j.5|14", a: "@l 0|4 a0|12 a0|16 a1 lin", b: "@l 0|4 a0|14 a0|18 a1 lin" },
  },
  split: {
    draw: { stem: s("amethyst", 7, 6, "##/##/##/##/##/##/##/##/##"), b: s("gem", 7, 1, mirror(arm)), a: s("amethyst", 2, 1, arm) },
    fx: "hit 10 8,6 3 | windup 6 8,14 amethyst | twinkle 14 3,2 | twinkle 14 12,2", tracks: { a: "@8,7 0|2 r45 cut|8 r45|10 r-14 cut|12", b: "@8,7 0|2 r-45 cut|8 r-45|10 r14 cut|12", "stem a b": "0|4 y1|6 y1|8 y-1|10 !|12" },
  },
  timeline: {
    draw: { beam: box("coal", 1, 7, 14, 1, 0), pa: d("coal", 3, 5, "2/2"), pb: d("coal", 8, 9, "2/2"), pc: d("coal", 12, 5, "2/2"), a: disc("ruby", 2, 1, 4), b: disc("leaf", 7, 11, 4), c: disc("sapphire", 11, 1, 4) },
    fx: "hit 6 4,3 ruby 3 | hit 12 9,13 leaf 3 | hit 18 13,3 sapphire 3", tracks: { beam: "@l 0|2 a.1|4 a.25|10 a.65 lin|16 a1 lin|20", "a pa": "0|2 s0|6 !|8", "b pb": "0|2 s0|12 !|14", "c pc": "0|2 s0|18 !|20" },
  },
  milestone: {
    draw: { a: box("sapphire", 1, 2, 6, 2, 0), b: box("gem", 4, 7, 7, 2, 0), c: box("amethyst", 1, 12, 7, 2, 0), gem: s("gold", 7, 8, "...#.../..###../.#####./#######/.#####./..###../...#..."), tick: d("paper", 8, 9, "....5/...5./5.5../.5.../.....") },
    fx: "hit 16 10,11 4 | twinkle 20 8,9 paper 2", tracks: { a: "@l 0|2 a0|4 a.5|6 a1", b: "@l 0|2 a0|6 a0|8 a.5|10 a1", c: "@l 0|2 a0|10 a0|12 a.5|14 a1", gem: "0|2 s0|14 y-4|16 !|18|22", tick: "@l 0|2 a0|18 a0|20 a.5|22" },
  },
  repost: { parts: { card: d("paper", 6, 6, "555/335/555") }, fx: "ring 10 8,8 leaf 8 | twinkle 12 7,7 paper 3", tracks: { "a b": "@7.5,7.5 0|2 r-12|4 r-12|6 r90 cut|8 r180 cut|10 r270 cut|12 r360 cut|14", card: "0|10 s0|12" } },
  unfollow: { fx: "puff 8 8,9 6 | hit 4 11,11 ruby 5 | charge 16 8,8 sapphire 8", tracks: { "body head hair eyes": "0|4 j.5|8 !|10 s0|18 d.25 cut|20 d.6 cut|22", "badge sign": "0|2 y-1|4 y1|6" } },
  verified: { fx: "twinkle 14 12,3 paper 3 | ring 12 8,8 sapphire 9", tracks: { seal: "@c 0|2 g4|4 g10|6 g16|8 g22|10|12 !|14|22", tick: "@l 0|2 s0|10 a.3 cut|12 a.6 cut|14 a1" } },
  unread: { draw: { ...mail("sapphire", 5), dot: disc("ruby", 10, 1, 6) }, fx: "hit 6 13,4 ruby 4 | hit 14 13,4 ruby 4 | dust 6 8,14 7", tracks: { dot: "0|2 y-3|4 y-3|6 y1 in|8|10 y-2|12 y-2|14 y1 in|16|18", "back flap": "0|6 y1|8|14 y1|16" } },
  read: {
    draw: { ...mail("leaf", 5), ...badge("sapphire", TICK, 9, 9) },
    extra: { _flap: s("leaf", 1, 1, FLAP), _sheet: box("paper", 3, 5, 10, 8, 0), _txt: d("steel", 5, 7, "222222/....../2222") },
    fx: "twinkle 20 12,12 paper 3 | hit 18 12,12 leaf 4 | windup 8 8,12", tracks: { "badge sign": "0|2 d.5|4 s0|18 !|20", flap: "0|4 s0|16 s1", _flap: "4 h.5|6 h1 cut|14|15 h.5", "_sheet _txt": "6 y-1|8 y-4 cut|10 y-6 cut|12 y-6|14 y-3 cut|16", back: "0|16 y1|18" },
  },
};
