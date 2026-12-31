import { dot, group, line, oval, path, rect } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { code } from "../illustrated/code-paths";
import type { Shape } from "../illustrated/drawing";
import { dent, eased, ramp } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { told } from "../illustrated/told";
import { box, d, disc, geo, geoPart, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff", cyan = "#61dafb";
const turned = (by: number) => group(`rotate(${by} 32 32)`, oval(32, 32, 26.8, 10.2, "none", cyan, 2.5));

const orbit = (by: number) => geo(by, (u, v) => (Math.abs(Math.hypot(u / 7.2, v / 2.7) - 1) < 0.17 ? 3 : false), 7.5, 7.5);

/** A mark that stays filled in the outline version, where its edges would run together. */
const firm = (outline: string, colour: string): Shape => ({ ...path(outline, colour), solid: true });

/** Frameworks and languages for the web. The marks are their owners' own and are not repainted. */
export const codeOne: FreshSet = {
  // State changes in the nucleus, and each orbit turns right over once, one after the other
  reactlogo: {
    label: "React",
    draw: () => [turned(0), turned(60), turned(120), dot(32, 32, 5, cyan)],
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how];
        const orbit = (at: number) => ({ pivot: [32, 32] as [number, number], at: (ms: number) => ({ wide: 1, tall: Math.cos(2 * Math.PI * ramp(ms, at, at + 760)) }) });
        return {
          "0.0": orbit(130), "1.0": orbit(260), "2.0": orbit(390),
          "3": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.3 * z * dent(ms, 0, 230) + 0.4 * z * dent(ms, 130, 480) + 0.18 * z * dent(ms, 1020, 1260) }) },
        };
      },
    },
    art: { flat: geoPart("gem", orbit(0), { bare: true }), up: geoPart("gem", orbit(60), { bare: true }), down: geoPart("gem", orbit(120), { bare: true }), core: s("gem", 6, 6, ".##./####/####/.##.") },
    act: { fx: "ring 5 8,8 gem 5", tracks: { core: "@c 0|2 l1|4 !|6|22", flat: "@c 0|6 h.5 cut|8 h.2 cut|10 h.6 cut|12|22", up: "@c 0|9 w.6 cut|11 w.3 cut|13 w.7 cut|15|22", down: "@c 0|12 w.6 cut|14 w.3 cut|16 w.7 cut|18|22" } },
  },
  // Both letters are deleted and typed again, behind a blinking caret
  typescriptlogo: {
    label: "TypeScript",
    draw: () => [dark("#3178c6"), firm(code.typescript[1], white), firm(code.typescript[2], white)],
    score: told(1650, {
      "2": "0 | 200 | 201 s0 cut | 950 s0 | 951 y3 w.8 s1 cut | 1140 bounce", "1": "@23,54.8 0 | 330 | 331 s0 cut | 690 s0 | 691 y3 w.8 s1 cut | 880 bounce",
      "a": "60 | 200 | 201 x-19.5 cut | 330 x-19.5 | 331 x-43 cut | 440 x-43 | 441 x-43 s0 cut | 560 x-43 s0 | 561 x-43 cut | 690 x-43 | 691 x-19.5 cut | 950 x-19.5 | 951 cut | 1080 | 1081 s0 cut | 1200 s0 | 1201 cut | 1330 | 1331 s0 cut",
    }, () => [rect(55.3, 26.6, 2, 28.2, 1, white)]),
    art: { tile: box("sapphire", 0, 0, 16, 16, 2), t: d("paper", 2, 7, "55555/..5../..5../..5../..5../..5../..5.."), s: d("paper", 9, 7, ".5555/5..../5..../.555./....5/....5/5555.") },
    act: { extra: { caret: pane("gem", 14, 7, 1, 7, 6) }, tracks: { s: "0|5 s0 cut|24 cut !|26|32", t: "0|8 s0 cut|17 cut !|19|32", caret: "1|5 x-6 cut|8 x-13 cut|11 x-13 s0 cut|14 x-13 cut|17 x-6 cut|24 cut|27 s0 cut|30 cut|32" } },
  },
  // Loose and quick: one letter jumps while the other is still in the air
  javascriptlogo: {
    label: "JavaScript",
    draw: () => [dark("#f7df1e"), firm(code.javascript[1], "#000000"), firm(code.javascript[2], "#000000")],
    score: told(1400, {
      "1": "@27,55 0 | 110 h.8 w1.12 | 330 y-15 r-16 h1.08 out | 540 h.78 w1.14 in | 660 y-4 h1.05 out | 780 h.92 in | 960 bounce",
      "2": "@46,41 0 | 230 y2 h.84 w1.1 | 400 y-13 r130 out | 660 y1 r360 h.84 w1.1 in | 780 y-3 r360 h1.05 out | 900 r360 h.94 in | 1080 r360 bounce",
    }),
    art: { tile: box("gold", 0, 0, 16, 16, 1), j: d("coal", 4, 7, "...2/...2/...2/...2/...2/2..2/.22."), s: d("coal", 10, 7, ".222/2.../2.../.22./...2/...2/222.") },
    act: { tracks: { j: "0|2 h.8 cut|4 y-3|6 y-4|8 y-2|10 y0 h.8 cut|12|26", s: "0|5 h.8 cut|7 y-3|9 y-4|11 y-2|13 y0 h.8 cut|15|26" } },
  },
  // The bars spring across one after another, and the last one flicks the ball
  motionlogo: {
    label: "Framer Motion",
    draw: () => [dark("#fff312"), ...code.motion.map((mark) => firm(mark, "#0a0a0a"))],
    score: told(1500, {
      "1": "@15,32 0 | 170 x-3 k7 w.86 | 330 x3.4 k-12 out | 760 bounce", "2": "@28,32 0 | 210 x-3 k7 w.86 | 380 x3.8 k-12 out | 810 bounce", "3": "@38,32 0 | 250 x-3 k7 w.86 | 430 x4.6 k-12 out | 860 bounce",
      "4": "0 | 390 | 560 x3 y-12 w.9 h1.08 out | 760 y2.6 in w1.14 h.84 | 900 y-4 out | 1010 in | 1200 bounce",
    }),
    art: { tile: box("gold", 0, 0, 16, 16, 2), a: d("coal", 1, 6, "..22/.22./22../2..."), b: d("coal", 5, 6, "..22/.22./22../2..."), c: d("coal", 8, 6, "..22/.22./22../2..."), dot: d("coal", 13, 6, "22/22") },
    act: { tracks: { a: "0|3 x-1|5 x1|7|26", b: "0|4 x-1|6 x1|8|26", c: "0|5 x-1|7 x1|9|26", dot: "0|6|8 y-2|10 y-4|12 y-2|14 y0 !|16 y-1|18|26" } },
  },
  // The next page: the N is drawn stroke by stroke, stem, diagonal, stem
  nextlogo: {
    label: "Next.js",
    draw: () => [dot(32, 32, 28, "#000000"), path("M20.8 43.2V20.8H24.6V43.2Z", white), path("M20.8 20.8H25.5L50.5 53L47.6 55.3L20.8 20.8Z", white), path("M39.8 35.4V20.8H43.5V40.2Z", white)],
    score: told(1400, {
      "0": "@32,32 0 | 110 z.95 | 330 z1.03 out | 520 z1", "1": "@22.7,43.2 0 | 90 | 260 h.02 in | 261 h.02 s0 cut | 330 h.02 s0 | 331 h.02 s1 cut | 540 out",
      "2": "@21,20.8 0 | 90 | 250 z.02 in | 251 z.02 s0 cut | 500 z.02 s0 | 501 z.02 s1 cut | 760 z1.02 out | 900", "3": "@41.6,20.8 0 | 90 | 230 h.02 in | 231 h.02 s0 cut | 690 h.02 s0 | 691 h.02 s1 cut | 860 h1.12 out | 1080 bounce",
    }),
    art: { disc: disc("coal", 0, 0, 16), l: pane("paper", 4, 4, 1, 8, 5), m: d("paper", 5, 5, "5......./.5....../..5...../...5..../....5.../.....5../......5./.......5"), r: pane("paper", 10, 4, 1, 5, 5) },
    act: { tracks: { l: "0|2 b-.5 cut|4 s0 cut|6 b-.4 s1 cut|8 b-.7 cut|10 cut|28", m: "0|2 b.5 cut|4 s0 cut|11 b.3 s1 cut|13 b.6 cut|15 cut|28", r: "0|2 b.5 cut|4 s0 cut|16 b.4 s1 cut|18 cut !|20|28" } },
  },
  // A tail wind: it runs through the upper wave and then the lower one
  tailwindlogo: {
    label: "Tailwind CSS",
    draw: () => code.tailwind.map((mark) => path(mark, "#06b6d4")),
    score: {
      ms: 1500,
      tracks: (how) => {
        const blown = (after: number) => ({ at: () => ({}), bend: (x: number, y: number, ms: number): [number, number] => {
          const t = Math.min(1, Math.max(0, (ms - after) / 1080)), gust = zest[how] * Math.sin(Math.PI * t) ** 1.4;
          return [x + 3.4 * gust, y + 3.6 * gust * Math.sin(x / 7.5 - t * 13)];
        } });
        return { "0": blown(0), "1": blown(130) };
      },
    },
    art: { a: s("gem", 5, 4, "######..../#.#####.../...#######/.....####."), b: s("gem", 1, 8, ".####...../#######.../...#####.#/....######") },
    act: { fx: "windright 4 2,4 gem 4 | windright 9 1,11 gem 4", tracks: { a: "0|3 x1|5 x2 y-1|7 x1|9 y1|11|24", b: "0|6 x1|8 x2 y-1|10 x1|12 y1|14|24" } },
  },
  // The inner V is lifted out of the outer one and dropped back in, and the outer one takes the knock
  vuelogo: {
    label: "Vue.js",
    draw: () => [path(code.vue[0], "#41b883"), path(code.vue[1], "#35495e")],
    score: told(1350, { "1": "@32,37 0 | 120 y2 h.95 | 370 y-13 h1.05 out | 500 y-13.6 | 660 y2.5 h.92 in | 940 bounce", "0": "@32,57 0 | 120 y1 | 340 y2.4 out | 610 y2.4 | 690 y4 h.9 w1.06 | 1000 bounce" }),
    art: { out: s("leaf", 0, 1, "###..........###/####........####/.####......####./.####......####./..####....####../...####..####.../...####..####.../....########..../.....######...../.....######...../......####....../.......##......./.......##......."), in: s("steel", 4, 1, "##....##/###..###/.######./.######./..####../..####../...##...") },
    act: { tracks: { in: "0|2 y1|4 y-2|6 y-4|10 y-4|12 y1 !|14|24", out: "0|12 y1|14|24" } },
  },
  // Slim: the S spins round, thin as a ribbon halfway
  sveltelogo: {
    label: "Svelte",
    draw: () => [path(code.svelte[0], "#ff3e00"), firm(code.svelte[1], white)],
    score: told(1400, { "0 1": "@32,32 0 | 170 r-22 z.95 | 470 r170 w.7 h1.12 in | 760 r372 w1.05 out | 1010 r360 bounce" }),
    art: { body: s("copper", 2, 1, "......###.../....#######./..#########./.###########/.###########/############/###########./.###########/############/###########./###########./.#########../.#######..../...###......"), s: d("paper", 5, 4, ".5555./55..55/55..../.5555./....55/55..55/.5555.") },
    act: { tracks: { "body s": "@c 0|2 r-20 cut|4 w.7 cut|6 w.4 cut|8 w.7 cut|10 w1.1 cut !|12|24" } },
  },
  // Four plates come apart and lock back into the shield
  angularlogo: {
    label: "Angular",
    draw: () => [path(code.angular[0], "#8a14ee"), path(code.angular[1], "#f0165a"), path(code.angular[2], "#d10fa0"), path(code.angular[3], "#c40bb4")],
    score: told(1450, {
      "0": "@48,24 0 | 100 x-1.2 | 330 x6 y-2 r12 out | 560 x6.5 y-2.5 r14 | 720 x-1.4 in | 940 bounce", "1": "@16,24 0 | 100 x1.2 | 330 x-6 y-2 r-12 out | 560 x-6.5 y-2.5 r-14 | 720 x1.4 in | 940 bounce",
      "3": "@32,52 0 | 100 y-1 | 330 y6 out | 560 y6.6 | 720 y-1.6 in | 940 bounce", "2": "@32,30 0 | 100 z.94 | 420 z.62 r180 | 720 z1.16 r360 | 960 r360 bounce",
    }),
    art: { l: s("ruby", 1, 1, "...##/.###./####./####./###../###../##.../##.../#...."), r: s("amethyst", 10, 1, "##.../.###./.####/.####/..###/..###/...##/...##/....#"), t: s("pink", 6, 6, ".##./.##./####"), b: s("pink", 5, 12, "######/######/.####.") },
    act: { fx: "ring 14 8,8 pink 7", tracks: { l: "0|2 x-1|4 x-2 y-1|10 x-2 y-1|12 !|14|24", r: "0|2 x1|4 x2 y-1|10 x2 y-1|12 !|14|24", b: "0|2 y1|4 y2|10 y2|12 !|14|24", t: "@c 0|5 l1|12 !|14|24" } },
  },
  // Lift-off: it crouches, the flame stretches, it climbs out of the tile's middle and settles
  astrologo: {
    label: "Astro",
    draw: () => [dark("#17191e"), path(code.astro[1], "#ff5d3b"), path(code.astro[0], white)],
    score: {
      ms: 1500,
      tracks: (how) => {
        const z = zest[how];
        const up = (ms: number) => 2.4 * ramp(ms, 0, 150) - 9.4 * ramp(ms, 170, 470, eased.out) + 7 * ramp(ms, 760, 1080);
        const burn = (ms: number) => ramp(ms, 140, 320) * (1 - ramp(ms, 820, 1100));
        const shake = (ms: number) => 0.7 * z * burn(ms) * Math.sin(ms / 17);
        return {
          "2": { at: (ms) => ({ x: shake(ms), y: up(ms) }) },
          "1": { at: (ms) => ({ x: shake(ms), y: up(ms) }), bend: (x, y, ms) => { const low = Math.max(0, y - 40) / 13, b = burn(ms) * low; return [x + 1.5 * z * b * Math.sin(ms / 38 + y / 4), y + b * (5.4 + 1.6 * Math.sin(ms / 45))]; } },
        };
      },
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), body: s("paper", 4, 2, "..####../..####../.######./.######./.##..##./###..###/###..###"), fire: s("copper", 6, 10, "####/####/..#.") },
    act: { tracks: { body: "0|2 y1|4 y-1|6 y-2 j1|14 y-2 j1|17 y-1|19|26", fire: "@t 0|2 y1|4 y-1 h1.3 cut|6 y-2 h1.6 cut|8 y-2 h1.3 cut|10 y-2 h1.7 cut|12 y-2 h1.3 cut|14 y-2 h1.6 cut|17 y-1 cut|19|26" } },
  },
};
