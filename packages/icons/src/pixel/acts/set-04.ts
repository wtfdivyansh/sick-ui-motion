import type { Act } from "../act";
import { box, d, disc, s } from "../art/kit";
import { BELL, bust, hand, line, mail, pencil, PENCIL, slash, sweep } from "./shapes";

const mini = (m: "paper" | "gold" | "gem") => s(m, 0, 6, "####/####/####");
export const set04: Record<string, Act> = {
  sendlater: {
    draw: { ...mail("gold", 3), rim: disc("amethyst", 7, 7, 8), face: d("paper", 8, 8, ".5555./555555/555555/555555/555555/.5555."), long: hand("coal", 0, 2, 11, 11, 2), short: hand("coal", 90, 1, 11, 11, 2) },
    fx: "dust 22 8,13 6 | windup 18 8,15 gold | ring 14 11,11 amethyst 6", tracks: { long: sweep(0, 2, 11, 11, 1, 14, 720, 2), short: sweep(90, 1, 11, 11, 1, 14, 360, 2), "back flap rim face long short": "0|14 y1|16 y1|18 y-3 lin|20 y-3|22 y1 in|24", rim: "0|14 !|16" },
  },
  drafts: {
    draw: { ...mail("gem", 3), a: line(3, 9, 6, "coal"), b: line(3, 11, 4, "coal"), ...pencil(8, 5) },
    fx: "bits 18 8,10 coal 2", tracks: { a: "@l 0|2 a0|4 a0|8 a1 lin", b: "@l 0|2 a0|12 a0|16 a1 lin", [PENCIL]: "0|2 x-5 y-2|4 x-5 y-3|6 x-2 y-2 cut|8 x1 y-2|10 x-5 y1|12 x-5|14 x-3 y1 cut|16 x-1|18" },
  },
  spam: {
    draw: { sign: s("ruby", 5, 3, "...####.../..######../.########./##########/##########/##########/##########/.########./..######../...####..."), bang: d("paper", 9, 5, "55/55/55/55/../55") },
    extra: { a: mini("paper"), b: mini("gold"), c: mini("gem") },
    fx: "hit 2 4,6 3 | hit 10 4,8 3 | hit 18 4,7 3", tracks: { a: "@c 0 x-3 y-1|2 x1 y-1 lin|4 x-1 y-3 r-90 cut|6 x-2 y-3 r-180 d.5 cut|8", b: "@c 8 x-3 y1|10 x1 y1 lin|12 x-1 y4 r90 cut|14 x-2 y6 r180 d.5 cut|16", c: "@c 16 x-3|18 x1 lin|20 x-1 y-2 r-90 cut|22 x-2 y-3 r-180 d.5 cut|24", sign: "0|2 !|4|10 !|12|18 !|20", "sign bang": "0|2 x1|4|10 x1|12|18 x1|20" },
  },
  belloff: {
    draw: { clapper: s("clay", 6, 11, "####/.##."), bell: s("gold", 2, 2, BELL), bar: slash() },
    fx: "windright 14 5,5 ruby | hit 16 8,8 ruby 5 | ring 2 8,8 gold 9 | ring 8 8,8 gold 9", tracks: { bar: "0|2 s0|14 a.4|16 a1 cut|18", "bell clapper": "@8,2 0|2 r-14 cut|4 r14 cut|6 r-14 cut|8 r14 cut|10 r-14 cut|12 r14 cut|14|16 j.5|20" },
  },
  micoff: {
    draw: { stand: d("steel", 3, 6, "3........3/3........3/3........3/.3......3./..333333../....33..../....33..../..333333.."), mic: s("sapphire", 6, 1, ".##./####/####/####/####/####/####/.##."), bar: slash() },
    fx: "hit 10 7,6 ruby 4 | sweat 4 8,3", tracks: { mic: "0|2 y1|4 y-1|6 y-1 j.5|8 y1|10 y1|12", bar: "0|4 y-1|8 x-1 y-1|10 x1 y1 in|12|14", stand: "0|10 y1|12" },
  },
  videocall: {
    draw: { lens: s("amethyst", 11, 4, "...#/..##/.###/####/####/####/.###/..##/...#"), body: box("sapphire", 1, 3, 10, 10), rec: d("ruby", 9, 4, "3") },
    extra: { head: d("bone", 4, 5, ".44./4444/4444/.44."), bod: d("gold", 3, 10, ".4444./444444/444444") },
    fx: "ring 4 9,4 ruby 4 | twinkle 6 5,5 paper 2", tracks: { lens: "0|2 x-1|4|20 x-1|22", rec: "0|4 l3|6|10 l3|12|16 l3|18|22 l3|24", "head bod": "6 d.3|8 d.6|10|12 x-1|14|16 x1|18|20 d.5|22", body: "0|4 y1|6" },
  },
  hangup: { fx: "hit 10 3,11 ruby 3 | hit 10 12,11 ruby 3 | dust 10 8,12 7", tracks: { phone: "@c 0|2 y-2|4 y-4 r-45 cut|8 y-4 r-45|10 y1 cut|12 y1 j.5|14|16" } },
  incoming: { parts: { go: s("gold", 8, 2, "....##/...###/#.###./####../###.../####..") }, fx: "hit 6 7,9 4 | ring 6 7,9 leaf 7", tracks: { go: "0|2 s0|4 x4 y-4|6 x-1 y1 lin ~|8|14", phone: "@c 0|6 x-1 y1|8 x-1 j1|12 j1|14" } },
  outgoing: {
    parts: { phone: s("sapphire", 1, 4, "####......../#####......./#####......./####......../.###......../.####......./..####..#.../...########./....########/.....#######/......####.."), go: s("gold", 8, 2, "..####/...###/..####/.###.#/###.../##....") },
    fx: "twinkle 14 14,2 | windup 6 10,8", tracks: { go: "0|2 s0|4 x-3 y3|6 x-3 y3 !|8 lin|10|12 s0|14 x-3 y3|16 x-3 y3 !|18 lin|20", phone: "0|6 x-1 y1|8|16 x-1 y1|18" },
  },
  groupchat: {
    draw: { a: bust("sapphire", 1, 11), c: bust("amethyst", 11, 11), b: bust("leaf", 6, 10), say: s("gem", 1, 1, "########/########/########/########/..##...."), dots: d("coal", 3, 3, "2.2.2"), re: s("gold", 11, 3, "####/####/####/..#.") },
    parts: { a: s("sapphire", 1, 11, ".##./.##./####/####"), c: s("amethyst", 11, 11, ".##./.##./####/####") },
    fx: "puff 4 5,4 gem 3 | puff 14 13,5 gold 2", tracks: { "say dots": "0|2 s0|6 y1|8|20", dots: "@l 0|6 a0|8 a.3 cut|10 a.7 cut|12", re: "0|2 s0|16 y1|18|20", b: "0|6 y-1|8", a: "0|10 y-1|12", c: "0|16 y-1|18" },
  },
};
