import type { Act } from "../act";
import { d } from "../art/kit";

export const set38: Record<string, Act> = {
  notebook: { fx: "windright 4 1,8 amethyst", tracks: { "cover label": "@3,8 0|2 w.7 cut|4 w.2 cut|6 s0|14 w.2 cut|16 w.7 cut|18 !|20|22", text: "@l 0|2 a0|6 a.4|8 a.7|10 a1|22" } },
  commandkey: { fx: "hit 8 8,8 amethyst 5 | twinkle 12 13,3 paper 2", tracks: { a: "@t 0|2 b.25 cut|4 b.5 cut|6 b.75 cut|8 b1 cut !|10 g8|12 g16|14 g22|16" } },
  pinoff: { fx: "hit 10 8,8 ruby 6", tracks: { "pin needle": "0|2 y-2|4 y-3|6 y1|8|18", bar: "@t 0|2 b0|6 b.1|8 b.6 cut|10 b1 cut !|12|14 x1|15 x-1|16|18" } },
  lifebuoy: {
    fx: "dust 6 8,14 gem 7",
    extra: { sea: d("sapphire", 0, 13, ".44..44..44..44./4444444444444444/3333333333333333") },
    tracks: { sea: "4 y3|6 y0|8 x1|10 x-1|12 x1|14 x-1|16 y3|18", "ring bands": "0|2 y-3|4 y-1|6 y2|8 y-1|10 y0|12 y1|14 y0|16|20" },
  },
  hammer: {
    fx: "hit 6 2,10 5 | dust 8 3,15 4 | hit 14 2,12 5",
    extra: { nail: d("steel", 1, 10, "444/.3./.3./.3.") },
    tracks: { nail: "2|6 y1|8 y1|14 y3|16 y3|18 d.5|20", "shaft head": "@9,14 0|2 r20 x2 cut|4 r28 x2|6 r-45 x4 cut|8 r-45 x4|10 r15 x3 cut|12 r25 x3|14 r-55 x4 cut|16 r-55 x4|18 r-10 x1 cut|20|22" },
  },
  paintbucket: { fx: "dust 12 8,15 amethyst 6", tracks: { "pail top run handle": "0|2 y-1|4 y1|6|20", run: "@t 0|2 b0|6 b.3|8 b.55|10 b.8|12 b1|20", top: "0|2 y1|4 y-1|6|20", handle: "0|2 x1|4 x-1|6|20" } },
  leaf: { fx: "windright 4 1,6 leaf | windright 10 2,12 leaf", tracks: { "leaf vein": "@2,14 0|2 r-10 cut|4 r12 cut|6 r18|8 r5 cut|10 r-10 cut|12 r8 cut|14|18" } },
  stethoscope: { fx: "ring 4 12,6 ruby 5 | ring 8 12,6 ruby 5 | ring 14 12,6 ruby 5", tracks: { cup: "0|4 !|6|8 !|10|14 !|16|20", tube: "0|6 l1|8|10 l1|12|16 l1|18|20", ears: "0|8 !|10|12 !|14|18 !|19|20" } },
  testtube: { fx: "rise 6 8,8 gem 4 | rise 12 7,8 pink 4", tracks: { all: "@8,1 0|2 r10 cut|4 r-10 cut|6 r8 cut|8|20", water: "0|2 y1|4 y-1|6 pink !|8 pink|12 pink|14 amethyst !|16|20" } },
  magnet: {
    fx: "hit 8 3,12 4 | hit 8 13,12 4",
    extra: { nail: d("coal", 1, 14, "4444/3333"), nut: d("coal", 11, 14, "4444/3333") },
    tracks: { nail: "2 x-2 y0|4 x-1|6 y-1|8 y-2|14 y-2|16 y0 d.5|18", nut: "2 x2 y0|4 x1|6 y-1|8 y-2|14 y-2|16 y0 d.5|18", "body l r": "0|2 y1|4 y1 j.5|8 !|10|14|18" },
  },
};
