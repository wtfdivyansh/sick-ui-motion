import type { Act } from "../act";
import { d, disc } from "../art/kit";

export const set17: Record<string, Act> = {
  record: { fx: "ring 2 8,8 ruby 10 | ring 10 8,8 ruby 10", tracks: { dot: "0|2 l2|4|6 l-2|10 l2|12|14 l-2|18", ring: "0|2 l1|4|10 l1|12|18" } },
  rewind: { fx: "windleft 4 16,8 sapphire | windleft 10 16,8 sapphire", extra: { _g: "b" }, tracks: { "a b": "0|2 x1|4 x-2 cut|6 x-2|8 x1|10 x-2 cut|12 x-1|14|16", _g: "4 x3 d.5|6 x2 d.25|8|10 x3 d.5|12 x2 d.25|14" } },
  captions: { fx: "twinkle 18 12,10 gold 2", tracks: { a: "@l 0|2 a0|4 a.25|6 a.5 cut|8 a.8 cut|10 a1 cut|20", b: "@l 0|2 a0|10 a0|12 a.35|14 a.6 cut|16 a.8 cut|18 a1 cut|20", card: "0|2 l-1|4|20" } },
  playonscreen: { fx: "hit 6 8,6 amethyst 5", tracks: { view: "0|2 coal|4 paper d.5|6 gem l1|8|16", play: "0|2 s0|6 !|8 x1|12|16", frame: "0|2 y1|4|16" } },
  speakerlow: { fx: "windright 4 11,3 amethyst", extra: { b: d("amethyst", 13, 4, "3./.3/.3/.3/.3/.3/.3/3.") }, tracks: { b: "2|4 d.5|6 s0|7", a: "0|2 l2|6|8 d.6|10 s0|12|16", "cone back": "0|2 x-1|4|6 x-1 y0|8|16" } },
  voicemode: { fx: "ring 6 8,8 amethyst 11 | ring 14 8,8 sapphire 11", tracks: { wave: "@8,8 0|2 h.5 cut|4 h1.2 cut|6 h.7 cut|8 h.1 cut|10 h.8 cut|12 h.4 cut|14 h1.2 cut|16 h.6 cut|18", orb: "0|8 sapphire l1|10 sapphire|16 amethyst|18" } },
  magicwand: { fx: "windright 2 6,3 paper | hit 6 9,6 gold 5 | bits 8 11,6 gem 4 | twinkle 14 8,2 amethyst 2", tracks: { "stick tip": "@2,14 0|2 r-22 cut|4 r-22|6 r8 cut|8 r8|10|18", a: "0|2 s0|8 !|10|18", b: "0|2 s0|10 !|12|18", c: "0|2 s0|12 !|14|18" } },
  brain: { fx: "zap 4 4,8 | zap 10 11,8 | twinkle 14 8,2 paper 3", tracks: { a: "0|4 !|6 l1|8|18", b: "0|10 !|12 l1|14|18", fa: "0|4 gold|8 ruby|18", fb: "0|10 gold|14 ruby|18", "a b fa fb": "0|14 y-1|16|18" } },
  waveform: { fx: "twinkle 16 8,8 paper 2", tracks: { "w0 w6": "@8,8 0|2 h.5 cut|8 h2 cut|10 h3 cut|12 h1 cut|18", "w1 w5": "@8,8 0|2 h.2 cut|6 h.8 cut|8 h1.4 cut|10 h.5 cut|12 cut|18", "w2 w4": "@8,8 0|2 h.1 cut|4 h.5 cut|6 h1.1 cut|8 h.6 cut|10 h1 cut|12 h.7 cut|14 cut|18", w3: "@8,8 0|2 h.2 cut|4 h1.6 cut|6 h2 cut|8 h.5 cut|10 h1.6 cut|12 h.6 cut|14 cut|18" } },
  scansearch: {
    fx: "hit 14 8,8 4 | twinkle 16 6,6 paper 2",
    draw: { corners: d("sapphire", 0, 0, "4444........4444/4..............4/4..............4/4..............4/................/................/................/................/................/................/................/................/3..............3/3..............3/3..............3/3333........3333"), grip: d("gold", 10, 10, "33../.33./..33"), lens: disc("amethyst", 3, 3, 8), glass: d("gem", 5, 5, "5555/5444/4444/4443") },
    tracks: { "lens glass grip": "0|2 x-1 y-1|4 x3 y-1|6 x3 y-1|8 x-1 y2|10 x-1 y2|12 x2 y2|14 cut|20", corners: "@c 0|14 w.8 h.8 l1 cut|16 w.8 h.8|18|20" },
  },
};
