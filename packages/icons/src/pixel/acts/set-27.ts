import type { Act } from "../act";
import { s } from "../art/kit";
import { sweep } from "./shapes";

export const set27: Record<string, Act> = {
  agentskill: { fx: "zap 6 11,6 gold 5 | hit 8 11,11 gold 6", tracks: { "badge bolt": "0|2 s0|8 ! y1|10|12 l1|14|18", text: "@l 0|2 a0|4 a.5|6 a1 cut|18", card: "0|8 y1|10|18" } },
  toolcall: { fx: "hit 4 8,3 gold 5 | hit 10 8,3 gold 5", tracks: { all: "@8,13 0|2 k3 cut|4 k-4 cut|6 k-4 j.5|8 k3 cut|10 k-4 cut|12 k-4 j.5|14 k-1 cut|16", tool: "0|4 l1|6|10 l1|12|16" } },
  handoff: { fx: "windright 4 4,7 amethyst | hit 6 13,8 leaf 3", tracks: { file: "0|2 x-2|4 x-1|6 x2|8 x1|10|16", "lc la": "0|2 x-1|4 x1|6 x-1|10|16", "rc ra": "0|2 x1|4 x1|6 x-1 !|8 x1|10|16", under: "0|6 x1|10|16" } },
  orchestrator: { fx: "twinkle 2 2,1 paper 2 | rise 6 3,8 sapphire 3 | rise 10 8,8 amethyst 3 | rise 14 13,8 leaf 3", tracks: { "stick grip": "@13,7 0|2 r14 cut|4 r-10 cut|6 r-16 cut|8 r-4 cut|10 r-16 cut|12 r-4 cut|14 r-16 cut|16|20", a: "0|6 y-3 !|8 y-3|10|20", b: "0|10 y-3 !|12 y-3|14|20", c: "0|14 y-3 !|16 y-3|18|20" } },
  subagent: { fx: "winddown 6 8,9 leaf | dust 8 8,15 6", tracks: { "kid kidvisor kideyes": "0|2 s0|4 y-5|6 y-2|8 y1|10|18", "head ears visor eyes": "0|2 y1|4 y-1|6 y-1|8|18", eyes: "0|2 b.4|4|8 y1|14 y1|16|18" } },
  scheduledagent: { fx: "rise 4 5,4 paper 3 | hit 14 11,11 gold 6", tracks: { eyes: "0|2 b.4|4 b.4 y1|14 y-1|16 y-1|18|20", "head ears visor eyes+": "0|2 y1|6 y1|8 y0|10 y1|12 y1|14 y-1|16|20", hand: sweep(0, 2, 11, 11, 2, 14, 720, 2), "clock face": "0|14 x1|15 x-1|16|20" } },
  permissionrequest: { fx: "hit 10 13,13 leaf 5 | twinkle 4 13,2 2", tracks: { "badge tick": "0|2 s0|10 !|12|18", key: "0|2 y2|4 y-1|6|10 y1|12|18", eyes: "0|2 y1|4 y-1 x1|8 y-1 x1|10 b.4|12|18" } },
  automode: { fx: "windright 4 1,1 steel | windleft 10 15,14 steel | twinkle 16 8,8 paper 2", tracks: { "wheel hub": "@7.5,7.5 0|2 r-20 cut|4 r-45 cut|6 r-45|8 r-20 cut|10 r25 cut|12 r45 cut|14 r20 cut|16|18", star: "0|4 !|6|12 !|14|18" } },
  browseragent: { fx: "hit 8 12,10 gem 4", extra: { cur: s("gold", 10, 9, "#..../##.../###../####./##...") }, tracks: { cur: "2 x-7 y3|4 x-4 y2|6 x-1 y1|8 !|10|12 d.4|14", eyes: "0|2 x-2 y1|4 x-1|6 x1|8 x2 b.5|10 x2|12|16", visor: "0|2 x-1|4|6 x1|12 x1|14|16", bar: "0|8 l2|10|16" } },
  agentteam: { fx: "rise 4 3,1 amethyst 2 | rise 8 12,1 leaf 2 | rise 12 7,8 sapphire 2", tracks: { "ah av ae": "0|2 y1|4 y-1|6 y-1|8|18", "bh bv be": "0|6 y1|8 y-1|10 y-1|12|18", "ch cv ce": "0|10 y1|12 y-1|14 y-1|16|18", ae: "0|2 b.1|4|18", be: "0|6 b.1|8|18", ce: "0|10 b.1|12|18" } },
};
