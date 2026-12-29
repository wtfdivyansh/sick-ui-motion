import type { Act } from "../act";
import { d, s } from "../art/kit";

export const set66: Record<string, Act> = {
  tv: { fx: "twinkle 12 7,8 gem 4", extra: { snowA: d("paper", 3, 6, "5.3.5.3/.5.3.5./3.5.3.5/.3.5.3./5.3.5.3"), snowB: d("paper", 3, 6, ".3.5.3./5.3.5.3/.5.3.5./3.5.3.5/.3.5.3.") }, tracks: { snowA: "4|6 s0|8|10", snowB: "6|8 s0|10|12", "screen pic": "@c 0|2 h.2 cut !|4|18", pic: "0|2 s0|12 !|14|18", knobs: "0|2 y1|4|18", ears: "0|4 x-1|6 x1|8 x-1|10 x1|12|18" } },
  sleep: { tracks: { z1: "0|2 s0|6 x-2 y3|8 x-1 y2|10 y1|12|24", z2: "0|2 s0|12 x-3 y3|14 x-1 y1|16|18 y-1|20|24", cover: "0|2 y0|4 y-1|8 y-1|10|14 y-1|18 y-1|20|24", "face hair": "0|4 y-1|8 y-1|10|14 y-1|18 y-1|20|24" } },
  train: { fx: "windleft 2 1,6 | windright 2 15,6 | dust 14 8,14 7", tracks: { "body plow glass stripe lamps": "0|2 x-1|4 x1 y-1|6 x-1|8 x1 y-1|10 x-1|12 y1|14|18", lamps: "0|2 !|4 l2|6 !|8 l2|10 !|12 l1|14|18", rails: "0|2 l2|4|6 l2|8|10 l2|12|18" } },
  fuel: { fx: "bits 12 6,10 gold 5", extra: { p: d("gold", 12, 11, "55/44") }, tracks: { p: "1|2 y-2|4 y-5|5 y-7|6 s0|7 y0|8 y-2|10 y-5|11 y-7|12", drop: "@b 0|1 h.3 cut|6 h.65 cut|12 h1 cut !|14|18", digits: "0|2 l3|4|6 l3|8|10 l3|12|18", nozzle: "0|2 y1|4|18", hose: "0|2 l2|4|6 l2|8|10 l2|12|18" } },
  dessert: { fx: "dust 6 8,9 pink 5 | hit 12 8,3 ruby 4", tracks: { cone: "0|6 y1|8|18", waffle: "0|6 y1|8|18", "scoop sprinkles": "0|2 s0|3 y-6|4 y-4|6 y1|8|18", sprinkles: "0|2 s0|8 !|10|18", cherry: "0|2 s0|10 y-3|12 y1|14|18" } },
  drink: { fx: "bits 6 8,6 gold 5 | rise 10 8,8 gold 3", extra: { cube: s("gem", 7, -1, "##/##") }, tracks: { cube: "1|2 y1|4 y4|6 y6|7", "cup soda ice": "0|6 y1|8|18", soda: "0|6 !|8|18", ice: "0|6 y-1|8 y1|10 y-1|12|18", straw: "0|6 x-1|8|18", lemon: "0|6 y-1|8|18" } },
  sport: { fx: "dust 6 8,15 7 | dust 12 8,15 5", tracks: { skin: "0|2 y-3 cut|4 y-4 cut|6 y1 cut|8 y-2 cut|10 y-2 cut|12 y1 cut|14 cut|18", patch: "@8,8 0|2 y-3 r30 cut|4 y-4 r60 cut|6 y1 r90 cut|8 y-2 r120 cut|10 y-2 r210 cut|12 y1 r270 cut|14 cut|18" } },
  listen: { fx: "ring 4 8,10 ruby 8 | ring 10 8,10 ruby 8", extra: { n1: d("gold", 6, 8, "..5/..5/.45/44."), n2: d("gem", 7, 8, "..5/..5/.45/44.") }, tracks: { n1: "2|4 y-1|6 y-3|8", n2: "8|10 y-1|12 y-3|14", left: "0|4 x-1 !|6|10 x-1 !|12|18", right: "0|4 x1 !|6|10 x1 !|12|18", band: "0|4 y-1|6|10 y-1|12|18" } },
  phone: { fx: "twinkle 14 8,6 gem 4", tracks: { screen: "0|2 l-3|4 l-3|6 !|8|20", apps: "0|2 s0|8 !|10|20", apps3: "0|2 s0|10 !|12|20", apps2: "0|2 s0|12 !|14|20", home: "0|4 l3|6|20", all: "0|2 x1|3 x-1|4 x1|5 x-1|6|20" } },
  work: { fx: "rise 6 8,7 gold 5 | hit 14 8,8 gold 5", extra: { _glow: d("gold", 3, 5, "6666666666/5555555555/4444444444") }, tracks: { "lid grip": "0|2 y1|4 y-2|6 y-3|12 y-3|14 y1|16|20", clasp: "0|2 !|4 y-1|6 y-2|12 y-2|14 !|16|20", box: "0|2 y1|4|6 l1|12 l1|14 y1|16|20", _glow: "4|6 y-1 !|8 y-1|10 y-1 !|12 y-1|14" } },
};
