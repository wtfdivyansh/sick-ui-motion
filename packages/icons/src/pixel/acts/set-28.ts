import type { Act } from "../act";
import { d, pane } from "../art/kit";

export const set28: Record<string, Act> = {
  computeruse: { fx: "hit 6 5,4 leaf 4", extra: { win: pane("paper", 1, 1, 14, 10, 6), bar: pane("amethyst", 1, 1, 14, 2, 4) }, tracks: { hand: "0|2 x-2 y-1|4 x-5 y-1|6 x-5 y0|8 x-5|12 x-3|14|18", button: "0|6 !|8 y1|10|18", win: "8 d.4|10|14|16 d.4|18", bar: "10|14|16 d.4|18" } },
  artifact: { fx: "puff 6 8,7 paper 5 | twinkle 12 14,2 2", tracks: { win: "@5,9 0|2 s0|4 w.4 h.4 cut|6 w.7 h.7 cut|8 ! w1 h1 cut|10|18", "bar text": "0|2 s0|10|18", text: "@l 0|10 a.3|12 a.7|14 a1|18", bubble: "0|2 y1|4 l1|6|18" } },
  streaming: {
    fx: "bits 6 13,3 amethyst 2 | bits 12 12,7 amethyst 2 | hit 18 10,11 amethyst 4",
    tracks: { a: "@l 0|2 a.1|4 a.5|6 a1|22", b: "@l 0|2 s0|8 a.1|10 a.5|12 a1|22", c: "@l 0|2 s0|14 a.2|16 a.6|18 a1 cut|22", dot: "0|2 x-8 y-8|4 x-2 y-8|6 x4 y-8|8 x-8 y-4|10 x-3 y-4|12 x3 y-4|14 x-7|16 x-4|18 !|20|22" },
  },
  codegeneration: { fx: "zap 2 8,3 gold 3 | charge 10 8,7 gold 6 | hit 14 8,7 gold 5", extra: { p: pane("pink", 5, 4, 4, 1, 4), q: pane("gem", 6, 7, 5, 1, 4), v: pane("sapphire", 5, 10, 3, 1, 5) }, tracks: { star: "0|2 !|4 s0|14 !|16|20", p: "@l 4 a.5|6 a1|12", q: "@l 6 a.5|8 a1|12", v: "@l 8 a.5|10 a1|12", l: "0|4 x-1|6|14 x-1|16|20", r: "0|4 x1|6|14 x1|16|20" } },
  imagegeneration: {
    fx: "twinkle 14 4,6 2",
    extra: { mess: d("paper", 1, 4, "4.2.13.4.2.3/.3.4.2..1.4./2..1.4.3..2.4/.4.2..1.4.3../1..4.3.2..4.2/.2.3..4.1.3../4..1.2..3.4.1/.3.4..2.1..2./2.1..4.3..4.3/.4..3.1.2.3..") },
    tracks: { mess: "2 l-1|4 x1|6 l1|8 x1 d.6|10 d.4|12 d.15|14", "sun hill": "0|2 s0|8 d.4|12 d.7|14|18", star: "0|2 !|4 g4|6 g8|14 !|16|18" },
  },
  speechtotext: { fx: "ring 2 10,7 ruby 5 | ring 8 10,7 ruby 5", tracks: { mic: "0|2 y-1 l1|4|6 l1|8 y-1 l1|10|12 l1|14|18", a: "@l 0|2 a0|4 a.5|6 a1|18", b: "@l 0|2 a0|6 a.2|8 a.6|10 a1|18", c: "@l 0|2 a0|10 a.4|12 a1|18" } },
  texttospeech: { fx: "windright 6 1,8 sapphire | hit 8 5,8 amethyst 3", tracks: { a: "0|2 x-1|4 x2|6 x4 s0|14 x-1 d.5|16|18", b: "0|2 x-1|4 x2|6 x4 s0|14 x-1 d.5|16|18", c: "0|2 x-1|4 x2|6 x4 s0|14 x-1 d.5|16|18", cone: "0|2|6 x-1|8 x1 l1|10|12 x1 l1|14|18", near: "0|2 s0|8 !|10|12 !|14|18", far: "0|2 s0|10 !|12|14 !|16|18" } },
  aicodereview: {
    fx: "hit 14 10,9 leaf 5",
    tracks: { "rim fill grip": "0|2 x-6 y-6|4 x-3 y-6|6 x-6 y-3|8 x-3 y-3|10 x-5 y-1|12 x-2|14|18", tick: "0|2 s0|14 !|16|18", a: "0|4 !|6|18", b: "0|8 !|10|18", c: "0|10 !|12|18" },
  },
  upscale: { fx: "windup 6 11,14 gold | hit 8 12,4 5 | twinkle 14 11,3 2", tracks: { "sky sun hill": "@2,14 0|2 x1 y-1|4 w1.3 h1.3 cut|6 w1.7 h1.7 cut|8 w2.33 h2.33 cut !|10 w2.33 h2.33|16 w2.33 h2.33|18 w1.4 h1.4 cut|20|22", arrow: "0|2 x-1 y1|4 x1 y-1|6 s0|20|22", frame: "0|8 !|10|22" } },
  removebackground: {
    fx: "bits 6 13,8 gem 4 | bits 10 5,8 leaf 4",
    extra: { sky: pane("gem", 1, 1, 14, 9, 5), land: pane("leaf", 1, 10, 14, 5, 3), hd: "head", bd: "body" },
    tracks: { sky: "@l 2 a1|4 a1|6 a.75|8 a.5|10 a.25|12", land: "@l 2 a1|4 a1|6 a.75|8 a.5|10 a.25|12", hd: "2|12", bd: "2|12", "head body": "0|12 y-1 l1|14|18" },
  },
};
