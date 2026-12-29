import type { Act } from "../act";

export const set71: Record<string, Act> = {
  bank: { fx: "dust 10 8,15 7 | twinkle 14 8,5 gold 4", tracks: { steps: "0|2 y0|10 y1|12|20", posts: "@b 0|2 s0|4 h.3 cut|6 h.7 cut|8 cut|20", "roof seal": "0|2 s0|6 y-4|8 y-3|10 y1|12|20", seal: "0|2 s0|12 !|14|20" } },
  card: { fx: "ring 8 5,7 leaf 8", tracks: { all: "0|2 y-1|4 y-1|6 y1|10 y1|12|20", chip: "0|6 !|8 leaf|12 leaf !|14 leaf|16 gold|20", body: "0|2 g|6|20", dots: "@l 0|2 a.3 cut|4 a.6 cut|6 a1 cut|20", "disc disc2": "0|14 !|16|20" } },
  cash: { fx: "windup 4 8,15 leaf", extra: { fly: "note" }, tracks: { fly: "2|4 y-2|6 y-4|7 y-4 d.4|8", "note amount": "0|2 l1|4|8 !|10 y1|12|20", stack: "0|10 y1|12|20" } },
  receipt: { fx: "bits 16 5,11 leaf 4", tracks: { bill: "0|1 s0|2 b-.2 cut|4 b-.35 cut|6 b-.35|8 b-.6 cut|10 b-.6|12 cut|14 y1|16|22", lines: "0|1 s0|14 b.35 cut|15 b.7 cut|16 b1 cut|22", total: "0|1 s0|18 !|20|22" } },
  growth: { fx: "twinkle 14 12,3 leaf 4", tracks: { bars: "@b 0|2 h.2 cut|4 h.45 cut|6 h.75 cut|8 cut !|10|20", trend: "0|2 s0|8 a.25 cut|10 a.6 cut|12 a1 cut|20", tip: "0|2 s0|12 x-1 y1|14 !|16|20" } },
  safe: { fx: "hit 18 8,8 gold 5", tracks: { dial: "@8,8 0|2 r45 cut|4 r90 cut|6 r45 cut|8 cut !|9 s0|18|24", handle: "0|6 y1|8 !|9 s0|18|24", door: "@l 0|6|8 w.6 cut|10 w.15 cut|16 w.15|17 w.6 cut|18 w1 cut|24", gold: "0|10 !|12 g|16|24", case: "0|18 x1|19 x-1|20|24" } },
  calculator: { tracks: { keys: "0|2 !|4|6 !|8|20", digits: "0|2 s0|4 a.4 cut|8 a1 cut|12 s0|14|20", plus: "0|10 y1 !|12|20", lcd: "0|12 !|14 l1|16|20", body: "0|2 y1|3|6 y1|7|10 y1|12|20" }, fx: "twinkle 14 11,4 leaf 3" },
  budget: { fx: "bits 6 9,7 gold 5 | hit 14 9,7 gold 5", tracks: { slice: "0|2 !|4 x1 y-1|6 x2 y-2|10 x2 y-2|12 x1 y-1|14 !|16|20", half: "0|6 l1|8|10 y1 x1|12 y1 x1|14|20", pie: "0|2 x1|4|14 l1|16|20" } },
  exchange: { fx: "windright 2 0,3 ruby | windleft 2 15,11 sapphire", tracks: { red: "0|2 x-1|4 x2|6 x1|8|12|18", blue: "0|2 x1|4 x-2|6 x-1|8|18", gold: "0|2 y1|4 x-3 y3|6 x-6 y6|8 x-9 y9|10 x-9 y9 steel !|12 steel x-9 y9|14 cut|18", silver: "0|2 y-1|4 x3 y-3|6 x6 y-6|8 x9 y-9|10 x9 y-9 gold !|12 gold x9 y-9|14 cut|18" } },
  atm: { fx: "bits 16 8,13 leaf 5", tracks: { lights: "@l 0|2 a.25 cut|4 a.5 cut|6 a1 cut|8 gold !|10 gold|14 gold !|16 gem|22", bill: "0|2 s0|8 b-.25 cut|10 b-.5 cut|12 b-.75 cut|14 b1 cut y1|16|22", center: "0|2 s0|10 b-.4 cut|12 b1 cut|14 y1|16|22", box: "0|8 x1|9 x-1|10 x1|11 x-1|12|22" } },
};
