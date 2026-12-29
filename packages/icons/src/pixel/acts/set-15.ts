import type { Act } from "../act";
import { d, pane, ray } from "../art/kit";
import { slash } from "./shapes";

export const set15: Record<string, Act> = {
  containers: { fx: "dust 10 8,9 5 | hit 10 8,9 3", extra: { rope: d("steel", 7, -4, "2/2/2/2/2/2/2") }, tracks: { "c rope": "0|2 y-1|4 y-3 x1|6 y-3 x-1|8 y-2|10 y1|12|16", rope: "0|10 d.5|12", "a b": "0|10 y1|12|16" } },
  broadcast: { fx: "ring 10 8,8 ruby 10", tracks: { near: "0|2 s0|6 l1|8|10 s0|12|18", far: "0|2 s0|8 l1|10|12 s0|14|18", dot: "0|2|4 !|6|10 !|12|18" } },
  blocks: { fx: "hit 8 10,6 5 | dust 8 11,8 3", tracks: { e: "0|2 y-3 x1|4 y-3 x-2|6 y-1 x-2|8 y2 x-2 !|10 y2 x-2|14 y2 x-2|16 y1 x-1|18", "a b c": "0|8 l2|10 l1|12|18" } },
  unplug: { fx: "zap 8 8,8 | hit 6 8,8 5 | puff 12 8,8 3", tracks: { "plug pins": "0|2 x1 y-1|4 x1 y-1 j.5|6 x-1 y1 cut|8 x-1 y1|12 x-1 y1|14|18", socket: "0|2 x-1 y1|4 x-1 y1 j.5|6 x1 y-1 cut|8 x1 y-1|10 coal l1 x1 y-1|14 amethyst|18" } },
  fork: { fx: "ring 2 8,13 gold 5 | hit 10 4,3 sapphire 4 | hit 10 12,3 amethyst 4", extra: { p: pane("gold", 7, 9, 2, 2, 5), q: pane("gold", 7, 9, 2, 2, 5) }, tracks: { p: "2|4 y-2|6 x-3 y-2|8 x-4 y-3|10", q: "2|4 y-2|6 x3 y-2|8 x4 y-3|10", c: "0|2 !|4|18", "a b": "0|10 !|12|18", rail: "0|4 l1|8|18" } },
  cloudoff: { fx: "hit 6 8,8 ruby 5 | sweat 10 5,14 gem", parts: { bar: slash() }, tracks: { bar: "0|4 x-2 y-2|6 ! x0|8|16", sky: "0|6 y1 coal|8 j.5 coal|12 coal|14 gem|16" } },
  databasesync: { fx: "windright 4 0,6 sapphire | twinkle 14 12,11 paper 3", tracks: { "a lid": "0|2 x1|4 x2|6|18", b: "0|4 x1|6 x2|8|18", c: "0|6 x1|8 x2|10|18", mark: "@11.5,11.5 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|10 r270 cut|12 r360 cut|14", badge: "0|12 !|14|18" } },
  radar: { fx: "ring 6 12,11 ruby 4 | ring 12 4,6 gold 4", tracks: { hand: (step) => (step < 2 || step > 16 ? 0 : { ...ray((step - 2) * 26, 6, 5, 7, 7) }), a: "0|2 d.3|6 !|8|18", b: "0|2 d.3|12 !|14|18" } },
  cloudsync: { fx: "windleft 4 15,8 gem | windright 10 1,8 gem | twinkle 14 8,8 paper 2", tracks: { mark: "@7.5,8.5 0|2 r45 cut|4 r90 cut|6 r135 cut|8 r180 cut|10 r225 cut|12 r270 cut|14 r360 cut|16", sky: "0|4 x-1|8|10 x1|14|16" } },
  serverstack: { fx: "dust 14 8,15 7", tracks: { "a la": "0|2 y-2|4 y-2|12 y-2|14|20", "c lc": "0|2 y1|12 y1|14|20", la: "0|4 ruby|6 leaf|8 gold|10 leaf l2|12 leaf|20", lb: "0|4 leaf l2|6 ruby|8 leaf|10 gold|12 leaf l2|14 leaf|20", lc: "0|4 gold|6 leaf l2|8 leaf|10 ruby|12 leaf|20", "a b c la lb lc": "0|14 y1|16|20" } },
};
