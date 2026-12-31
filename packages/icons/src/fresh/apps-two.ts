import { dot, group, line, oval, path } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { dent, eased, knock, ramp, type Frame } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { told } from "../illustrated/told";
import { tools } from "../illustrated/tool-paths";
import { box, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff";
/** A finer line in the outline look, for marks with narrow parts. */
const fine = (pen: number, shape: ReturnType<typeof path>) => ({ ...shape, pen });

/** Tools for meeting, writing and code. The marks are the companies' own and are not repainted. */
export const appsTwo: FreshSet = {
  // Someone is talking: the light swells with every word, and the lens zooms in on them
  gmeetlogo: {
    label: "Google Meet",
    draw: () => [path(tools.meet[1], "#f59b1c"), path(tools.meet[0], "#fcc934"), path(tools.meet[2], white)],
    score: told(1500, {
      "0": "@40,33 0 | 110 w.8 x-1 | 300 w1.14 out | 460 w1 | 620 w.9 | 780 w1.12 out | 1000 w1.08 | 1200 bounce", "1": "@24,54 0 | 110 w.98 | 300 r-2 | 620 r1 | 780 r-2 | 1000 | 1200", "2": "@12.9,44.8 0 | 120 z.7 | 240 z1.7 out | 330 z1.2 | 430 z1.9 | 540 z.8 | 680 z1.6 | 790 z1.15 | 900 z1.8 | 1040 z.8 | 1220 bounce",
    }),
    art: { lens: s("copper", 9, 4, "....###/...####/.######/#######/#######/.######/..#####/....###/.....#."), body: s("gold", 0, 2, "..#########./.###########/############/############/############/############/############/############/############/############/############/.##########."), light: pane("paper", 2, 10, 2, 2, 5) },
    act: { art: { loud: d("paper", 1, 9, ".55./5555/5555/.55.") }, tracks: { light: "0|2 #loud|4 cut|6 #loud|8 #loud|10 cut|12 #loud|14 cut|18", lens: "@l 0|2 x-1|4 x1|6|10 x-1|12 x1|14|18" } },
  },
  // The others join the call, one after the other, and look out from behind
  teamslogo: {
    label: "Microsoft Teams",
    draw: () => [group("translate(0)", path(tools.teams[0], "#5059c9"), path(tools.teams[1], "#5059c9")), group("translate(0)", path(tools.teams[2], "#7b83eb"), path(tools.teams[3], "#7b83eb")), path(tools.teams[4], "#4b53bc"), path(tools.teams[5], white)],
    score: told(1500, {
      "1": "@36,58 0 | 160 x-9 y13 z.7 s0 in | 340 x-9 y13 z.7 s0 | 560 x1 y-4 z1 s1 out | 740 bounce", "0": "@50,50 0 | 100 x-16 y9 z.7 s0 in | 620 x-16 y9 z.7 s0 | 840 x2 y-4 z1 s1 out | 1020 bounce",
      "2 3": "@16,32 0 | 120 z.96 | 330 | 410 z.94 | 560 z1.04 | 640 | 700 z.94 | 840 z1.03 | 1040 bounce", "1.1": "@34,14 0 | 760 | 850 y1.5 r-8 | 980 y-1 | 1120",
    }),
    art: { rbody: s("amethyst", 11, 5, "#####/#####/#####/#####/#####/####./.###."), rhead: s("amethyst", 13, 1, ".#./###/.#."), body: s("sapphire", 5, 5, "#######./########/########/########/########/#######./#######./#######./..###..."), head: disc("sapphire", 6, 0, 5), tile: s("amethyst", 0, 4, "########/########/########/########/########/########/########/########"), t: d("paper", 2, 6, "5555/.55./.55./.55.") },
    act: { tracks: { "rbody rhead": "0|2 x-4 y2 s0|10 s0|11 x-3 y1 s1|12 y-1|14|18", "body head": "0|2 y3 s0|5 y3 s0|6 y2 s1|8 y-2|10|18", "tile t": "0|2 y1|4|18" } },
  },
  // Recording: the rays go in, the light in the middle blinks, and the film bursts out
  loomlogo: {
    label: "Loom",
    draw: () => [fine(0.75, path(tools.loom[0], "#625df5"))],
    score: {
      ms: 1550,
      cast: () => [dot(32, 32, 7, "#625df5")],
      tracks: (how) => {
        const z = zest[how];
        const shut = (ms: number) => ramp(ms, 60, 330, eased.in) - ramp(ms, 860, 1060, eased.out) - 0.13 * z * knock(ms, 1060, 3, 0.24);
        const turn = (ms: number) => (ms < 330 ? 0.5 * ramp(ms, 60, 330, eased.in) : -0.55 * (1 - ramp(ms, 860, 1160, eased.out)));
        return {
          "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.06 * z * (dent(ms, 400, 520) + dent(ms, 620, 740)) }), bend: (x, y, ms) => {
            const dx = x - 32, dy = y - 32, r = Math.hypot(dx, dy), to = r <= 12 ? r : 12 + (r - 12) * (1 - shut(ms)), a = r <= 9 ? 0 : turn(ms), k = to / (r || 1);
            return [32 + k * (dx * Math.cos(a) - dy * Math.sin(a)), 32 + k * (dx * Math.sin(a) + dy * Math.cos(a))];
          } },
          a: { pivot: [32, 32], at: (ms) => ({ wide: 0.3 + 0.7 * ramp(ms, 330, 430) + 0.3 * ramp(ms, 860, 960), seen: Math.min(ramp(ms, 330, 400), 1 - 0.75 * (dent(ms, 470, 620) + dent(ms, 680, 830)), 1 - ramp(ms, 860, 980)) }) },
        };
      },
    },
    art: { sun: d("amethyst", 0, 0, ".......44......./...4...44...4.../...44..44..44.../.44..4.44.4..44./..44.444444.44../....44....44..../...44......44.../44444......44444/44444......44444/...44......44.../....44....44..../..44.444444.44../.44..4.44.4..44./...44..44..44.../...4...44...4.../.......44.......") },
    act: { extra: { rec: disc("amethyst", 5, 5, 6) }, art: { ring: d("amethyst", 3, 3, "...4444.../..444444../.44....44./44......44/44......44/44......44/44......44/.44....44./..444444../...4444...") }, tracks: { sun: "@c 0|2 w.8 h.8|4 #ring|14 #ring|16 l1|18|20", rec: "4 !|6|8 l-2|10|12 l-2|14 !|15" } },
  },
  // It says something: the bars move like a voice, and the smile grows
  intercomlogo: {
    label: "Intercom",
    draw: () => [dark(), ...tools.intercom.map((d) => ({ ...path(d, white), solid: true }))],
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how], calm = (ms: number) => ramp(ms, 40, 200) * (1 - ramp(ms, 880, 1200));
        const bar = (i: number, x: number) => ({ pivot: [x, 27] as [number, number], at: (ms: number): Frame => ({ wide: 1, tall: 1 + calm(ms) * z * 0.34 * (Math.sin(ms / 62 - i * 1.5) - 0.35 + 0.3 * Math.sin(ms / 37 + i * 2.1)) }) });
        return { ...Object.fromEntries([15.2, 23.6, 32, 40.4, 48.8].map((x, i) => [String(i + 1), bar(i, x)])), "6": { pivot: [32, 43], at: (ms) => ({ wide: 1 + 0.07 * z * dent(ms, 700, 1250), tall: 1 + 0.6 * z * dent(ms, 700, 1250) - 0.3 * dent(ms, 60, 700), y: -1.5 * dent(ms, 700, 1250) }) }, "0": { pivot: [32, 60], at: (ms) => ({ wide: 1 + 0.02 * z * calm(ms) * Math.sin(ms / 62) }) } };
      },
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), a: pane("paper", 2, 4, 1, 5, 5), b: pane("paper", 5, 3, 1, 7, 5), c: pane("paper", 8, 2, 1, 8, 5), e: pane("paper", 10, 3, 1, 7, 5), f: pane("paper", 13, 4, 1, 5, 5), smile: d("paper", 2, 11, "5..........5/.55......55./...555555...") },
    act: { tracks: { "a f": "@c 0|2 h.5 cut|4 h1.3 cut|6 h.7 cut|8 h1.2 cut|10 h.6 cut|12 cut|18", "b e": "@c 0|2 h1.2 cut|4 h.5 cut|6 h1.2 cut|8 h.6 cut|10 h1.1 cut|12 cut|18", c: "@c 0|2 h.6 cut|4 h1.1 cut|6 h.5 cut|8 h1.1 cut|10 h.7 cut|12 cut|18", smile: "0|10 y1|14|18" } },
  },
  // Freddie opens the eye he winks with, and winks
  mailchimplogo: {
    label: "Mailchimp",
    draw: () => [dark("#ffe01b"), group("translate(0)", fine(0.7, path(tools.mailchimp[0], "#241c15")), ...[1, 2, 3, 4].map((i) => fine(0.45, path(tools.mailchimp[i], white))), ...[5, 6, 7, 8, 9, 10].map((i) => ({ ...path(tools.mailchimp[i], "#241c15"), solid: true })))],
    score: {
      ms: 1500,
      cast: () => [oval(39, 30.4, 1.25, 2.5, "#241c15")],
      tracks: (how) => {
        const z = zest[how], open = 200, wink = 760;
        const head = (ms: number): Frame => ({ turn: z * (-7 * (ramp(ms, 60, 330) - ramp(ms, wink - 40, wink + 160)) + 8 * dent(ms, wink, wink + 520)), y: -1.6 * z * dent(ms, 60, 420) + 2.2 * z * dent(ms, wink - 30, wink + 260), wide: 1 });
        const shut = (ms: number) => (ms > open && ms < wink ? 0 : 1);
        return { "1": { pivot: [32, 54], at: head }, "1.6": { pivot: [39, 31], at: (ms) => ({ seen: shut(ms), wide: 1 + 0.25 * z * dent(ms, wink, wink + 260) }) }, "1.7": { at: (ms) => ({ seen: shut(ms) }) }, a: { pivot: [32, 54], at: (ms) => ({ ...head(ms), seen: 1 - shut(ms) }) } };
      },
    },
    art: { tile: box("gold", 0, 0, 16, 16, 2), hair: d("coal", 2, 1, "....#######.../...#########../..##########../.##########.../###########.../###########.../############../#############./.############./.#############/.#############/...##########./....#########./.....######..."), cap: d("paper", 2, 1, ".....##/....###/...##../..##.../.##..../.##..../##....."), face: d("paper", 8, 5, "...##../#####../#####../.######/.#####./#######/#######/.#####./..###.."), eyes: d("coal", 9, 7, "1.1"), ear: d("paper", 3, 8, ".#./###/###") },
    act: { extra: { lid: d("coal", 9, 6, "1") }, tracks: { "hair cap face eyes ear": "0|2 y-1|10 y-1|11 y1|14|18", eyes: "0|10 #wink|14 #wink|15 cut|18", lid: "2 y-1|10 y-1|11" }, art: { wink: d("coal", 8, 7, "11.1") } },
  },
  // The two arms snap like a bracket being typed, twice, and the panel answers
  vscodelogo: {
    label: "VS Code",
    draw: () => [path(tools.vscode[0], "#0065a9"), path(tools.vscode[1], "#007acc"), path(tools.vscode[2], "#1f9cf0")],
    score: told(1350, {
      "0": "@55,9 0 | 100 r-3 | 250 r13 in | 420 r-4 out | 520 | 640 r13 in | 820 r-4 out | 1020 bounce", "1": "@55,55 0 | 100 r3 | 250 r-13 in | 420 r4 out | 520 | 640 r-13 in | 820 r4 out | 1020 bounce", "2": "@60,32 0 | 220 | 290 x2 w.9 | 440 | 610 | 680 x2.6 w.86 | 900 bounce",
    }),
    art: { a: s("sapphire", 1, 1, ".........####./........######/.......#####../......#####.../.....#####..../....####....../...####......./.#####......../####........../###.........../##............"), b: s("sapphire", 1, 4, "##............/###.........../####........../.#####......../...####......./....####....../.....#####..../......#####.../.......#####../........######/.........####."), panel: s("gem", 12, 1, "##./###/###/###/###/###/###/###/###/###/###/###/###/##.") },
    act: { tracks: { a: "@14,2 0|2 r12 cut|4 cut|6 r12 cut|8 cut|18", b: "@14,14 0|2 r-12 cut|4 cut|6 r-12 cut|8 cut|18", panel: "0|2 x1 l1|4|6 x1 l1|8|18" } },
  },
  // The pointer looks about, and clicks
  cursorlogo: {
    label: "Cursor editor",
    draw: () => [path(tools.cursor[0], "#14120b"), path(tools.cursor[1], "#edecec")],
    score: told(1350, {
      "1": "@42,24 0 | 200 x-7 y9 z.7 r-12 | 420 x-10 y4 z.7 r-18 | 620 x3 y-1 z.78 r4 | 720 x1.5 y1 z.62 in | 860 z1.07 out | 1040 bounce", "0": "@32,32 0 | 120 z.98 | 200 r-3 | 420 r-5 | 640 r2 | 720 z.9 in | 860 z1.04 out | 1040 bounce",
    }),
    art: { cube: s("coal", 1, 1, ".....####...../...########.../.############./##############/##############/##############/##############/##############/##############/##############/##############/.############./...########.../.....####....."), tip: d("paper", 3, 5, "55555555555/..55555555./....555555./.....5555../.....5555../.....555.../.....55..../.....5.....") },
    act: { tracks: { tip: "@11,6 0|2 x-2 y2 w.7 h.7 cut|4 x-3 y1 w.7 h.7|6 x-1 y0 w.7 h.7|8 w.6 h.6 cut|10 cut !|12|18", cube: "0|8 y1|10|18" } },
  },
  // Sent: the runner is off with the message, and is back with the answer
  postmanlogo: {
    label: "Postman",
    draw: () => [path(tools.postman[0], "#ff6c37"), { ...path(tools.postman[1], white), solid: true }],
    score: told(1200, {
      "1": "@32,32 0 | 130 x-3 y3 r-6 | 300 x15 y-15 s1 in | 360 x20 y-20 z.8 s0 | 400 x-19 y19 z.8 s0 cut | 440 x-19 y19 z.8 s0 | 520 x-14 y14 z1 s1 | 740 x2.5 y-2.5 r5 out | 940 bounce", "0": "@32,60 0 | 130 h.97 | 300 x-1.5 y1 | 460 | 720 | 780 x1.5 y-1 | 960 bounce",
    }),
    art: { disc: { ...disc("copper", 0, 0, 16), bare: true, g: disc("copper", 0, 0, 16).g.map((row) => row.replaceAll("6", "5")) }, man: d("paper", 4, 3, ".......55/.......55/.....55../....555../...555.../...55..../..55...../.5......./5........") },
    act: { tracks: { man: "0|2 x-1 y1|4 x2 y-2 in|6 x4 y-3 a.6 cut|7 s0|8 s0|10 x-3 y3 cut|12 x1 y-1|14|18", disc: "0|12 l1|14|18" } },
  },
  // Launched: the key goes down in the middle, and the stripes shoot out from it
  raycastlogo: {
    label: "Raycast",
    draw: () => [dark("#ff6363"), ...tools.raycast.map((d) => fine(0.6, path(d, white)))],
    score: told(1250, {
      "1": "@33,30 0 | 130 z.8 in | 280 z1.12 out | 460 z.98 | 620 bounce", "0": "@32,32 0 | 130 z.97 | 280 z1.03 out | 520 bounce",
      "2": "@32,32 0 | 130 x3 y-3 | 300 x-7 y7 out | 480 x-6 y6 | 680 bounce", "3": "@32,32 0 | 150 x3 y-3 | 330 x-7 y7 out | 510 x-6 y6 | 710 bounce", "4": "@32,32 0 | 130 x3 y3 | 300 x-6 y-6 out | 480 x-5 y-5 | 680 bounce", "5": "@32,32 0 | 130 x-3 y-3 | 300 x6 y6 out | 480 x5 y5 | 680 bounce", "6": "@32,32 0 | 170 x3 y1 | 350 x-6 y0 out | 530 x-5 | 730 bounce", "7": "@32,32 0 | 170 x-1 y-3 | 350 y6 out | 530 y5 | 730 bounce",
    }),
    art: { tile: box("ruby", 0, 0, 16, 16, 2), core: d("paper", 5, 5, "555555/555555/555555/555555/555555/555555"), high: d("paper", 5, 1, "..5....../...5...../5...5..../.5...5.../......5../.......5./........5/....5...../.....5..."), low: d("paper", 1, 5, "..5....../...5...../5......../.5......./..5....../...5...../....5...5/.....5...5/......5..") },
    act: { tracks: { core: "@c 0|2 w.7 h.7 cut|4 cut !|6 cut|18", low: "0|2 x1 y-1|4 x-2 y2 cut|6 x-1 y1|8|18", high: "0|2 x-1 y1|4 x2 y-2 cut|6 x1 y-1|8|18" } },
  },
  // A note is a crystal of smaller ones: it opens along its edges, glints, and closes
  obsidianlogo: {
    label: "Obsidian",
    draw: () => [path(tools.obsidian[0], "#6c31e3"), path(tools.obsidian[4], "#5823c0"), path(tools.obsidian[1], "#7c45ea"), path(tools.obsidian[2], "#966df0"), path(tools.obsidian[3], "#b9a2fb")],
    score: told(1400, {
      "0": "@32,34 0 | 100 z1 | 280 z.72 out | 640 z.72 | 780 z1 in | 1000 bounce", "4": "@28,18 0 | 100 x.6 y.8 | 290 x-3 y-5 r-5 out | 640 x-3 y-5 r-3 | 780 y1 in | 980 bounce", "3": "@40,20 0 | 100 x-.6 | 290 x6 y-2 r5 out | 640 x6 y-2 r3 | 780 x-1 in | 980 bounce", "2": "@18,42 0 | 100 x.6 | 290 x-6 y3 r-4 out | 640 x-6 y3 r-2 | 780 x1 in | 980 bounce", "1": "@36,50 0 | 100 y-.6 | 290 x2 y6 r4 out | 640 x2 y6 r2 | 780 y-1 in | 980 bounce",
    }),
    art: { rock: s("amethyst", 2, 0, "......#...../.....###..../....#####.../...######.../..########../..########../..########../..#########./.##########./.###########/############/###########./.#########../..########../...#######../........#..."), light: { ...d("amethyst", 4, 0, "....#/...##/..###/.####/####./####./####./.###./..##./..##."), g: d("amethyst", 4, 0, "....#/...##/..###/.####/####./####./####./.###./..##./..##.").g.map((row) => row.replace(/\d/g, "6")) }, side: { ...d("amethyst", 8, 1, ".#..../.##.../.##.../####../####../####../#####./#####./.#####/...###/....#."), g: d("amethyst", 8, 1, ".#..../.##.../.##.../####../####../####../#####./#####./.#####/...###/....#.").g.map((row) => row.replace(/\d/g, "4")) }, left: { ...d("amethyst", 2, 7, "..#./.###/.###/####/####/.###/..##"), g: d("amethyst", 2, 7, "..#./.###/.###/####/####/.###/..##").g.map((row) => row.replace(/\d/g, "3")) } },
    act: { tracks: { light: "0|2 x-1 y-1 out|10 x-1 y-1|12 cut !|14|18", side: "0|2 x1 y-1 out|10 x1 y-1|12 cut !|14|18", left: "0|2 x-1 y1 out|10 x-1 y1|12 cut !|14|18", rock: "@c 0|2 w.8 h.8 cut|10 w.8 h.8|12 cut|18" } },
  },
};
