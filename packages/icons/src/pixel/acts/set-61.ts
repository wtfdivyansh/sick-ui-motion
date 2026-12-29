import type { Act } from "../act";
import { box, d, disc, s } from "../art/kit";

export const set61: Record<string, Act> = {
  stop: { fx: "hit 6 8,8 5", tracks: { mark: "@c 0|2 w1.17 h1.17 cut|4 w1.17 h1.17|6 w.67 h.67 cut !|8 w.67 h.67|10|18", disc: "0|6 l-1|8 l-1|10|18" } },
  temperature: { fx: "bits 12 8,3 ruby 3", tracks: { rise: "@b 0|2 b-.25|4 b-.25|6 h1.25 cut|8 h1.5 cut|10 h1.75 cut !|12 h1.75|14 h1.25 cut|16|18", bulb: "0|2 l-1|6|10 l1|14|18", tube: "0|10 x1|11 x-1|12 x1|13|18" } },
  deploy: { fx: "dust 6 8,15 7 | winddown 6 8,13 gold", tracks: { "flame fins hull nose port": "0|2 y1|3 y1 x1|4 y1 x-1|5 y1 x1|6 y-2|8 y-7|10 y-15 s0|12 y14|14 y3|16 y-1|18|20", flame: "@t 0|2 h.5 cut|4 h1.4 cut|6 h2 cut|8 h2|12 h1.5 cut|16|20" } },
  plan: { fx: "hit 4 5,6 leaf 2 | hit 8 5,9 leaf 2 | hit 12 5,12 leaf 2", tracks: { ticks: "@t 0|2 s0|4 b.26 cut|6 b.26|8 b.63 cut|10 b.63|12 b1 cut !|14|18", clip: "0|2 y-1|4|18" } },
  workflow: { fx: "hit 8 11,4 leaf 4 | hit 8 11,12 amethyst 4", extra: { p: disc("gold", 6, 6, 3), q: disc("gold", 6, 6, 3) }, tracks: { a: "0|2 !|4|18", p: "2 x-2|4|6 y-3|8 x4 y-3|9", q: "2 x-2|4|6 y4|8 x4 y4|9", b: "0|8 x1 !|10|18", c: "0|8 x1 !|10|18", pipe: "0|2 l1|10|18" } },
  vision: { fx: "twinkle 14 12,4 2", extra: { beam: d("leaf", 1, 3, "44444444444444/55555555555555") }, tracks: { beam: "2|4 y2|6 y5|8 y7|10 y3|12 y0|13", "iris pupil glint": "0|4 x-1|6 x-1|8 x1|10 x1|12|18", iris: "0|6 leaf|12 sapphire !|14|18" } },
  connect: { fx: "zap 8 5,2 gold 4 | zap 10 11,2 gold 4", extra: { wall: box("paper", 2, -1, 12, 4) }, tracks: { "cord prongs plug": "0|2 y2|4 y3|6 y0|8 y0|14 y2|16|18", wall: "2 y-2|4|14|16 d.5|18", plug: "0|8 !|10|18" } },
  idea: { fx: "boom 6 8,6 gold 6", tracks: { glass: "0|2 steel l1|4 steel l1|6 gold !|8 l1|10|18", wire: "0|2 l-3|4 l1|5 l-2|6 l2|8|18", screw: "0|2 y1|4|18" } },
  waiting: {
    fx: "dust 12 8,15 5",
    draw: { bars: s("clay", 3, 2, "##########/#......../........./........./........./........./........./........./........./........./........./##########"), glass: s("steel", 4, 3, "########/########/.######./..####../...##.../...##.../..####../.######./########/########"), up: d("gold", 5, 4, "555555/.4444./..44.."), low: d("gold", 5, 9, "..44../.5444./555544") },
    tracks: { up: "@b 0|2 b1|4 b-.67|6 b-.34|8 s0|14 s0|15|18", low: "@b 0|2 s0|4 b-.34|6 b-.67|8 b-1|14 s0|15|18", "bars glass up+ low+": "@8,8 0|8|10 r45 cut|12 r90 cut|14 r135 cut|16 cut|18" },
  },
  feedback: { fx: "hit 8 9,2 5 | rise 10 13,3 gold 4", tracks: { "cuff hand": "0|2 y2|4 y2|6 y-1|8 y-1|10 y1|12|18", hand: "0|8 !|10|18" } },
};
