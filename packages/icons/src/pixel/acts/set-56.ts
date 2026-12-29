import type { Act } from "../act";
import { d, s } from "../art/kit";
import { slash, sweep } from "./shapes";

export const set56: Record<string, Act> = {
  play: { fx: "windright 6 2,8 leaf | hit 8 13,8 leaf 4", tracks: { tri: "0|2 x-2|4 x-2 l-1|6 x2 !|8 x1|10|18" } },
  pause: { fx: "hit 10 8,8 5", extra: { tri: s("gold", 4, 2, "##......../####....../######..../########../##########/##########/##########/########../######..../####....../##........") }, tracks: { a: "0|2 x1|4 s0|10 x-1 !|12|18", b: "0|2 x-2|4 s0|10 x1 !|12|18", tri: "4|6|8 x1|10" } },
  previous: { fx: "windleft 6 15,8 sapphire | hit 8 4,8 sapphire 4", tracks: { tri: "0|2 x1|4 x1|6 x-3 ~|8 x-2|10 x4 s0|11 x3|13|18", bar: "0|6|8 x-1 !|10|18" } },
  next: { fx: "windright 6 1,8 sapphire | hit 8 12,8 sapphire 4", tracks: { tri: "0|2 x-1|4 x-1|6 x3 ~|8 x2|10 x-4 s0|11 x-3|13|18", bar: "0|6|8 x1 !|10|18" } },
  mute: { fx: "hit 10 8,8 ruby 5", parts: { bar: slash() }, extra: { w: d("gold", 13, 5, "5./.5/.5/.5/5.") }, tracks: { box: "0|2 x-1|4 x1|6 x-1|8|10 l-1|18 l-1|20", w: "2|4 s0|6|8", bar: "@t 0|2 s0|8 b.4|10 b1 !|12|20" } },
  wifi: { fx: "ring 2 8,12 gem 4", tracks: { dot: "0|2 !|4|18", mid: "0|2 s0|6 !|8|18", far: "0|2 s0|10 !|12|18", "far mid dot": "0|14 l1|16|18" } },
  bluetooth: { fx: "zap 6 2,5 sapphire 4 | zap 10 13,5 sapphire 4", parts: { rune: d("paper", 5, 4, "..5../..55./5.5.5/.555./..5../.555./5.5.5/..55./..5..") }, tracks: { rune: "@t 0|2 b0|4 b.5|6 b1 !|8|18", body: "0|6 l1|8|10 l1|12|18" } },
  history: { fx: "windleft 6 15,3 sapphire", tracks: { arc: "@7.5,7.5 0|2 r15 cut|4 r-60 cut|6 r-150 cut|8 r-240 cut|10 r-330 cut|12|18", long: sweep(0, 3, 7, 7, 2, 12, -720, 1), short: sweep(90, 2, 7, 7, 2, 12, -180, 3) } },
  info: { fx: "hit 6 8,4 sapphire 4 | ring 12 8,8 sapphire 8", tracks: { dot: "0|2 y-3 s0|3 y-3|5 y1|6 !|8|18", stem: "0|2 y1|6 y1|8 y-1|10|18", body: "0|6 l1|8|18" } },
  help: { fx: "hit 10 8,11 amethyst 3", tracks: { hook: "@t 0|2 b.2|4 b.5|6 b.8|8 b1|18", dot: "0|2 s0|8 y-1|10 !|12|18", body: "0|10 l1|12|18" } },
};
