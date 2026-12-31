import { group, path } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { dent, eased, knock, ramp } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { told } from "../illustrated/told";
import { tools } from "../illustrated/tool-paths";
import { box, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff";
const fine = (pen: number, shape: ReturnType<typeof path>) => ({ ...shape, pen });

/** Tools for data, errors and hosting. The marks are the companies' own and are not repainted. */
export const appsThree: FreshSet = {
  // An error lands in the corner, and the warning runs out through every arc
  sentrylogo: {
    label: "Sentry",
    draw: () => [dark("#362d59"), fine(0.6, path(tools.sentry[0], white))],
    score: {
      ms: 1350,
      tracks: (how) => {
        const z = zest[how];
        const push = (r: number, ms: number) => [120, 520].reduce((n, at, i) => { const u = (ms - at - r * 9) / 260; return n + (u > 0 && u < 1 ? Math.sin(Math.PI * u) ** 2 * (i ? 0.7 : 1) : 0); }, 0);
        return { "1": { at: () => ({}), bend: (x, y, ms) => { const dx = x - 15, dy = y - 49, r = Math.hypot(dx, dy) || 1, by = (3.6 * z * push(r, ms)) / r; return [x + dx * by, y + dy * by]; } } };
      },
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), big: d("paper", 5, 2, "..55...../.5..5..../.5..5..../.....5.../.....5.../......5../......5../.......5./.......5./........5/......555"), wide: d("paper", 4, 5, ".55.../5..5../....5./....5./.....5/.....5/.....5/.....5"), arc: d("paper", 2, 9, ".5../5.5./5..5/5555") },
    act: { fx: "hit 2 3,12 ruby 3", tracks: { arc: "0|4 x1 y-1|6|18", wide: "0|6 x1 y-1|8|18", big: "0|8 x1 y-1|10|18" } },
  },
  // The dog watches the graph jump, blinks, and barks twice
  datadoglogo: {
    label: "Datadog",
    draw: () => [group("translate(0)", path("M51.4 4.2L6.2 9.4L11.8 54.6L55.6 49Z", white), fine(0.5, path(tools.datadog[0], "#632ca6")), fine(0.5, path(tools.datadog[1], white)), fine(0.5, path(tools.datadog[2], "#632ca6")), ...[3, 4, 5].map((i) => ({ ...path(tools.datadog[i], "#632ca6"), solid: true })))],
    score: told(1500, {
      "0": "@32,56 0 | 520 | 600 h.95 | 700 y-4 r-5 out | 800 y0 h.94 in | 880 h.95 | 980 y-4.5 r-6 out | 1090 y0 h.94 in | 1280 bounce", "0.3": "@43.5,56 0 | 100 h.35 | 230 h1.12 out | 320 h.6 | 430 h1.15 out | 600 bounce", "0.4 0.5": "@35,22 0 | 420 | 470 h.1 | 540 | 1090 | 1140 h.1 | 1220",
    }),
    art: { sheet: s("amethyst", 0, 0, "################/################/################/################/################/################/################/################/################/################/################/################/################/################/################"), dog: d("paper", 2, 2, "..555555.../.555555555./.555555555./.555555555./.5555555555/.5555555555/.555555555./.55555...../5555......./.555......."), ears: d("coal", 2, 2, "22......22/222.....22/22.......2/2"), eyes: d("coal", 6, 5, "1...1"), nose: d("coal", 9, 7, "11"), graph: pane("paper", 7, 9, 8, 5, 5), bars: d("amethyst", 8, 10, ".....3/.3..33/333333") },
    act: { tracks: { bars: "@b 0|2 h.4 cut|4 cut|6 h.4 cut|8 cut|20", eyes: "0|10 s0|12|20", "dog ears eyes nose": "0|14 y-1|15|16|18 y-1|19|20", nose: "0|14 l1|20" } },
  },
  // The flame flares up in a gust and settles
  firebaselogo: {
    label: "Firebase",
    draw: () => [path(tools.firebase[0], "#ff9100"), path(tools.firebase[1], "#ffc400"), path(tools.firebase[2], "#ff9100"), path(tools.firebase[3], "#dd2c00")],
    score: {
      ms: 1400,
      tracks: (how) => {
        const z = zest[how];
        const flame = { at: () => ({}), bend: (x: number, y: number, ms: number): [number, number] => {
          const up = Math.max(0, (60 - y) / 56), on = ramp(ms, 0, 160) * (1 - ramp(ms, 800, 1250)), high = 1 + z * (0.17 * (dent(ms, 120, 460) + 0.7 * dent(ms, 460, 800)) - 0.13 * dent(ms, 0, 220));
          return [x + z * on * up ** 1.4 * 7.5 * Math.sin(ms / 78 - up * 2.6), 60 - (60 - y) * high];
        } };
        return { "0": flame, "1": flame, "2": flame, "3": flame };
      },
    },
    art: { red: s("ruby", 5, 1, "..##...../.####..../.#####.../#######../########./########./..#######/...######/...######/...######/...######/...#####./...#####./....###.."), gold: s("gold", 2, 6, ".##.../###.../###.../###.../####../####../.####./.#####/..###."), mid: d("copper", 5, 7, "##../###./###./.###/.###/..#."), low: d("copper", 6, 14, "5444") },
    act: { tracks: { "red mid": "0|2 k1|4 k-1 y-1|6 k-1|8 k2 y-1|10 k1|12 k-1|14|18", gold: "0|2 k-1|4 k1 y-1|6 k1|8 k-1|10|12 k1|14|18" } },
  },
  // The leaf goes back to a seed, grows out of its stem, and sways
  mongodblogo: {
    label: "MongoDB",
    draw: () => [path(tools.mongodb.join(""), "#00d15c")],
    score: {
      ms: 1450,
      tracks: (how) => {
        const z = zest[how], grow = 330;
        const tall = (ms: number) => 1 - 0.72 * (ramp(ms, 60, grow, eased.in) - ramp(ms, grow + 40, grow + 330, eased.out)) + 0.09 * z * knock(ms, grow + 300, 2.4, 0.24);
        const sway = (ms: number) => 9 * z * knock(ms, grow + 160, 1.9, 0.17) * (1 - ramp(ms, 1100, 1450));
        return { "0": { at: () => ({}), bend: (x, y, ms) => { const up = (61 - y) / 58, h = tall(ms); return [32 + (x - 32) * (0.45 + 0.55 * h) + sway(ms) * up ** 1.7, 61 - (61 - y) * h]; } } };
      },
    },
    art: { leaf: s("leaf", 4, 0, "...##.../..####../..####../.######./.######./########/########/########/########/.######./.######./..####../..####../...##..."), vein: d("leaf", 7, 6, "2/2/2/2/2/2/2/2/2/2") },
    act: { tracks: { leaf: "@8,15 0|2 h.7 w.8|4 h.3 w.5 cut|6 h.7 w.7 cut|8 h1.1 cut|10 k2|12 k-1|14 k1|16|20", vein: "0|2 s0|9 s0|10 x0|20" } },
  },
  // The elephant rears, trumpets, and puts its feet down
  postgreslogo: {
    label: "PostgreSQL",
    draw: () => [group("translate(0)", fine(0, path(tools.postgres[0], "#1d3a50")), path(tools.postgres[1], "#336791"), { ...path(tools.postgres[4], white), solid: true }, { ...path(tools.postgres[2], white), solid: true }, { ...path(tools.postgres[3], white), solid: true })],
    score: told(1500, {
      "0": "@32,20 0 | 130 y2 h.96 k2 | 340 y-4 r8 k-9 h1.03 out | 430 y-4 r7 k-5 | 520 y-4.5 r8 k-10 | 610 y-4 r7 k-5 | 700 y-4 r8 k-9 | 840 y2 r0 k5 h.93 in | 980 k-3 h1.01 | 1200 bounce", "0.3 0.4": "@24,20 0 | 300 | 350 h.2 | 720 h.2 | 800 | 1200",
    }),
    art: { head: s("sapphire", 2, 2, ".##########./############/############/############/############/###########./###########./.#########../.##..#######/......###.../......###.../......###.../......##...."), fold: d("sapphire", 4, 3, "2...../2...../2...../2...../.2..../..2..."), eyes: d("paper", 6, 4, "5.....5"), tusk: d("paper", 5, 9, "55......55/.55......5"), ear: d("paper", 11, 3, "5/.5/.5/.5/5") },
    act: { tracks: { all: "@8,5 0|2 y1|4 r12 y-1 cut|6 r8 y-1 cut|8 r12 y-1 cut|10 r8 y-1 cut|12 y1 cut|14|20", eyes: "0|4 s0|12|20" } },
  },
  // Kept in layers, and quick: they fly apart and are back in a clap, one, two, three
  redislogo: {
    label: "Redis",
    draw: () => [group("translate(0)", fine(0.6, path(tools.redis[0], "#912626")), fine(0.6, path(tools.redis[1], "#c6302b"))), group("translate(0)", fine(0.6, path(tools.redis[2], "#912626")), fine(0.6, path(tools.redis[3], "#c6302b"))), group("translate(0)", fine(0.6, path(tools.redis[4], "#912626")), fine(0.6, path(tools.redis[5], "#c6302b")), { ...path(tools.redis[6], white), solid: true }, { ...path(tools.redis[7], white), solid: true }, { ...path(tools.redis[8], white), solid: true }, fine(0.6, path(tools.redis[9], "#621b1c")), fine(0.6, path(tools.redis[10], "#9a2928")))],
    score: told(1300, {
      "0": "@32,55 0 | 100 h.94 | 270 y4 out | 560 y4 | 640 y0 in | 700 h.93 | 790 h.96 | 860 h.92 | 1050 bounce", "1": "@32,40 0 | 100 y1.4 | 280 y-3 r-3 out | 620 y-3.6 r2 | 720 y0 in | 790 y1 h.95 | 860 y1.6 h.94 | 1050 bounce", "2": "@32,30 0 | 100 y2.8 | 290 y-10 r4 out | 680 y-11 r-3 | 800 y0 in | 860 y3 h.93 | 1050 bounce",
    }),
    art: { low: s("ruby", 0, 9, "...##########.../################/################/################/..############../.....######....."), middle: s("ruby", 0, 6, "...##########.../################/################/################/..############../.....######....."), top: s("ruby", 0, 2, ".....######...../..############../################/################/################/..############../.....######....."), signs: d("paper", 3, 4, "......5555/555....5../.555.55...") },
    act: { tracks: { "top signs": "0|2 y-2 out|8 y-3|10 cut !|12|18", middle: "0|2 y0|6 y-1|8 cut|10 y1|12|18", low: "0|2 y1|6 y1|7|10 y1|12|18" } },
  },
  // The helm is put hard over, and comes back on course
  kuberneteslogo: {
    label: "Kubernetes",
    draw: () => [path(tools.kubernetes[0], "#326ce5"), fine(0.5, path(tools.kubernetes[1], white))],
    score: told(1550, { "1": "@32,33 0 | 120 r8 | 480 r-103 | 640 r-96 | 1000 r9 | 1200 bounce", "0": "@32,34 0 | 180 r2 | 460 r-7 | 640 r-6 | 960 r5 | 1200 bounce" }),
    art: { ship: s("sapphire", 0, 1, "......####....../....########..../..############../.##############./.##############./.##############./.##############./.##############./################/.##############./.##############./..############../...##########.../....########..../.....#.........."), helm: d("paper", 2, 2, "......5...../.5....5....5/..5.5555.5../...5..5.5.../..5...5..5../..5.555555../5555..5..555/..5...5..5../...5.5.55.../....5555..../...5....5.../..5......5..") },
    act: { tracks: { helm: "@8,8 0|2 r-15 cut|4 r-30 cut|6 r-51 cut|8 r-51|10 r-25 cut|12 r12 cut|14 cut|20" } },
  },
  // The flow runs: every step lights up in turn, and the last one splits in two
  n8nlogo: {
    label: "n8n",
    draw: () => [fine(0.45, path(tools.n8n[0], "#ea4b71"))],
    score: {
      ms: 1500,
      cast: () => ([[8.15, 31.75], [23.53, 31.75], [55.84, 23], [49.69, 41]] as const).map(([x, y]) => path(`M${x - 3.6} ${y}A3.6 3.6 0 1 1 ${x + 3.6} ${y}A3.6 3.6 0 1 1 ${x - 3.6} ${y}Z`, "#ea4b71")),
      tracks: (how) => {
        const z = zest[how], steps = [[8.15, 31.75, 90], [23.53, 31.75, 330], [55.84, 23, 640], [49.69, 41, 640]];
        const run = steps.map(([x, y, at]) => ({ pivot: [x, y] as [number, number], at: (ms: number) => ({ wide: 0.3 + 0.7 * ramp(ms, at, at + 90, eased.out) + 0.25 * z * dent(ms, at, at + 240), seen: ramp(ms, at, at + 50) * (1 - ramp(ms, 1000, 1200)) }) }));
        return { "0": { at: () => ({}), bend: (x, y, ms) => {
          for (const [cx, cy, at] of steps) { const r = Math.hypot(x - cx, y - cy); if (r < 7) { const k = 1 + 0.3 * z * dent(ms, at - 10, at + 260); return [cx + (x - cx) * k, cy + (y - cy) * k]; } }
          // and the lines between them swell as it goes by
          const near = Math.max(0, 1 - Math.abs(x - (8 + (ms - 90) * 0.0865)) / 7), low = x > 35 ? (y > 32 ? 38 : 23) : 31.75;
          return [x, y + Math.sign(y - low) * Math.min(1, Math.abs(y - low)) * 1.3 * near * (ms < 700 ? 1 : 0)];
        } }, a: run[0], b: run[1], c: run[2], d: run[3] };
      },
    },
    art: { links: d("pink", 3, 5, ".......44/......4../444..4.../......4../.......4."), one: d("pink", 0, 6, "444/4.4/444"), two: d("pink", 5, 6, "444/4.4/444"), high: d("pink", 12, 4, "444/4.4/444"), low: d("pink", 12, 8, "444/4.4/444") },
    act: { art: Object.fromEntries([["a", 0, 6], ["b", 5, 6], ["c", 12, 4], ["e", 12, 8]].map(([name, x, y]) => [name, d("pink", Number(x), Number(y), "555/555/555")])), tracks: { one: "0|2 #a !|4 #a|16 #a|18 cut|20", two: "0|6 #b !|8 #b|16 #b|18 cut|20", high: "0|10 #c !|12 #c|16 #c|18 cut|20", low: "0|10 #e !|12 #e|16 #e|18 cut|20", links: "0|4 l1|6|8 l1|10|20" } },
  },
  // Deployed: the lines go in to the middle, and shoot out to every corner
  netlifylogo: {
    label: "Netlify",
    draw: () => [dark("#014847"), ...tools.netlify.slice(0, 6).map((d) => ({ ...path(d, "#32e6e2"), solid: true })), { ...path(tools.netlify[6], white), solid: true }],
    score: told(1350, {
      "3": "@28,32 0 | 180 x16 w.2 s0 in | 420 x16 w.2 s0 | 580 x-3 w1.12 s1 out | 780 bounce", "4": "@36,32 0 | 180 x-16 w.2 s0 in | 420 x-16 w.2 s0 | 580 x3 w1.12 s1 out | 780 bounce", "5": "@32,28 0 | 200 y14 h.2 s0 in | 490 y14 h.2 s0 | 650 y-3 h1.12 s1 out | 850 bounce", "6": "@32,36 0 | 200 y-14 h.2 s0 in | 490 y-14 h.2 s0 | 650 y3 h1.12 s1 out | 850 bounce",
      "1": "@20,44 0 | 200 x11 y-11 z.3 s0 in | 560 x11 y-11 z.3 s0 | 720 x-2 y2 s1 out | 920 bounce", "2": "@20,20 0 | 200 x11 y11 z.3 s0 in | 560 x11 y11 z.3 s0 | 720 x-2 y-2 s1 out | 920 bounce", "7": "@32,32 0 | 180 z1.08 | 340 z.82 | 480 z1.14 out | 700 bounce", "0": "@32,32 0 | 340 z.97 | 480 z1.03 out | 700 bounce",
    }),
    art: { tile: box("coal", 0, 0, 16, 16, 2), n: d("paper", 6, 6, "5555/5..5/5..5/5..5"), left: pane("gem", 1, 7, 3, 2, 5), right: pane("gem", 12, 7, 3, 2, 5), up: pane("gem", 7, 1, 2, 3, 5), down: pane("gem", 7, 12, 2, 3, 5), a: d("gem", 3, 3, "5./.5"), b: d("gem", 3, 11, ".5/5.") },
    act: { tracks: { left: "0|2 x2|3 s0|6 s0|7 x1 s1|8 x-1|10|18", right: "0|2 x-2|3 s0|6 s0|7 x-1 s1|8 x1|10|18", up: "0|2 y2|3 s0|8 s0|9 y1 s1|10 y-1|12|18", down: "0|2 y-2|3 s0|8 s0|9 y-1 s1|10 y1|12|18", "a b": "0|2 s0|11 s0|12 !|14|18", n: "0|4 y1|6 !|8|18" } },
  },
  // A press: the type is lifted, comes down hard, and the page is printed
  wordpresslogo: {
    label: "WordPress",
    draw: () => [fine(0, path(tools.wordpress[0], white)), group("translate(0)", ...tools.wordpress.slice(2).map((d) => fine(0.5, path(d, "#21759b")))), fine(0.5, path(tools.wordpress[1], "#21759b"))],
    score: told(1400, {
      "1": "@32,32 0 | 90 z.98 | 340 y-7 z1.12 r-5 out | 440 y-8 z1.13 r-5 | 560 y1.5 z.95 in | 680 z.93 | 860 z1.03 out | 1060 bounce", "0 2": "@32,60 0 | 340 | 540 | 610 h.92 w1.05 | 760 h1.03 w.98 | 960 bounce",
      "1.0": "@14,32 0 | 560 | 640 x-1.6 | 820 bounce", "1.2": "@32,45 0 | 560 | 640 y1.6 | 820 bounce", "1.3": "@50,32 0 | 560 | 640 x1.6 | 820 bounce",
    }),
    art: { ring: disc("sapphire", 0, 0, 16), page: { ...disc("paper", 1, 1, 14), bare: true, g: disc("paper", 1, 1, 14).g.map((row) => row.replace(/\d/g, "5")) }, w: d("sapphire", 2, 2, "...333333.../..33333333../.33333333.../..33..33..../3.33..333..3/3..33..33..3/3..33..33..3/33..3...3.33/33..3.3.3.33/.33...3...3./..3..333..../.....333....") },
    act: { tracks: { w: "0|2 y-2 out|6 y-3|8 y1 in|10|18", "ring page": "0|8 y1|10|18", ring: "0|8 !|9|18" } },
  },
};
