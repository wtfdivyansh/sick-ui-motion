import type { Act } from "../act";
import { d } from "../art/kit";
import { gear, gearTurned } from "./shapes";

export const set30: Record<string, Act> = {
  modelpicker: { fx: "puff 6 5,8 leaf 5 | puff 12 5,8 amethyst 5", tracks: { cube: "0|2 y-1|4 y-3 d.4|6 leaf y2|8 leaf|10 leaf y3 d.4|12 amethyst y-2|14 amethyst|18", up: "0|2 y-1 !|4 y-1|6|18", down: "0|8 y1 !|10 y1|12|18" } },
  aichat: { fx: "hit 12 8,5 5", extra: { p: d("paper", 4, 5, "55/55"), q: d("paper", 7, 5, "55/55"), r: d("paper", 10, 5, "55/55") }, tracks: { star: "0|2 s0|12 !|14|18", p: "2 y-1|4|8 y-1|10|12", q: "4 y-1|6|10|12", r: "6 y-1|8|10|12", bubble: "0|12 l1|14|18" } },
  summarise: { fx: "windup 6 8,14 amethyst | hit 10 8,8 amethyst 5", extra: { long: d("steel", 4, 3, "33333333/......../33333333/......../33333333/......../33333333/......../33333333/......../33333...") }, tracks: { long: "@t 2 b.3|4 b.6|6 b1 cut|8|10", "a b c": "0|2 s0|10 !|12|18", page: "0|8 y-1|10 y1|12|18" } },
  contextlimit: { fx: "hit 12 1,8 ruby 3", tracks: { used: "@t 0|2 b0|4 b.25|6 b.6|8 b1|18", hot: "@b 0|2 s0|10 b-.5|12 ! b-1|14|16 l1|18|20", "page text": "0|12 x1|14 x-1|16|20" } },
  websearch: { fx: "twinkle 12 4,3 paper 2", tracks: { "rim grip": "0|2 x-5 y-5|4 x-5 y-4|6 x-1 y-6|8 x0 y-5|10 x-3 y-1|12|18", land: "0|4 x-1|6 x1|8 x2|10 x1|12|18" } },
  systemprompt: {
    fx: "bits 6 11,11 sapphire 5 | bits 12 11,11 sapphire 5",
    parts: { gear: gear("sapphire", 11, 11) }, art: { half: gearTurned("sapphire", 11, 11) },
    tracks: { gear: "0|2 #half|4|6 #half|8|10 #half|12|14 #half|16|18", mark: "@l 0|2 a0|4 a.5|6 a1|18", under: "0|2 s0|8|10 s0|12|18" },
  },
  suggestedprompts: { fx: "hit 12 9,8 sapphire 6", tracks: { "a at": "0|2 s0|4 x-3|6|18", "b bt": "0|2 s0|6 x3|8|10 y-1|12 !|14|18", "c ct": "0|2 s0|8 x-3|10|18" } },
  promptlibrary: { fx: "twinkle 6 12,1 paper 2 | dust 12 8,15 8", tracks: { "card note": "0|2 y1|4 y-3|6 y-4|8 y-4 l1|10 y-1|12|18", back: "0|4 y-1|6|18", "front text": "0|4 y1|10 y1|12|18", tray: "0|12 y1|14|18" } },
  reasoningeffort: { fx: "zap 4 5,1 sapphire 3 | zap 8 8,1 amethyst 3 | zap 12 11,1 gold 3", tracks: { a: "0|2 s0|4 !|6|18", b: "0|2 s0|8 !|10|18", c: "0|2 s0|12 !|14|18", "brain folds": "0|4 y-1|6|8 y-1|10|12 y-1|14|18", brain: "0|4 l1|6|8 l1|10|12 l1|14|18" } },
  modelrouting: { fx: "hit 6 13,2 amethyst 4 | hit 12 13,14 leaf 4", tracks: { ball: "0|2 x4 y-3|4 x7 y-5|6 s0|8 x4 y3|10 x7 y5|12 s0|14 d.5|16|18", a: "0|6 x1 !|8|18", c: "0|12 x1 !|14|18" } },
};
