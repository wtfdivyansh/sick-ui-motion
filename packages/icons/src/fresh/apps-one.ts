import { group, line, path, rect } from "../illustrated/parts";
import { dark } from "../illustrated/brands";
import { dent, eased, hop, knock, ramp } from "../illustrated/score";
import { zest } from "../illustrated/stories/post";
import { behind } from "../illustrated/stories/props";
import { told } from "../illustrated/told";
import { tools } from "../illustrated/tool-paths";
import { box, d, disc, pane, s } from "../pixel/art/kit";
import type { FreshSet } from "./kind";

const white = "#ffffff";

/** Tools for planning, drawing and files. The marks are the companies' own and are not repainted. */
export const appsOne: FreshSet = {
  // Tickets move up the board: each takes the next place, and the one at the top is done and comes round as a new one
  jiralogo: {
    label: "Jira",
    draw: () => tools.jira.map((d) => path(d, "#2684ff")),
    score: {
      ms: 1350,
      tracks: (how) => {
        const done = (ms: number) => [90, 420, 750].reduce((n, at) => n + ramp(ms, at, at + 300, zest[how] > 1 ? eased.over : eased.both), 0);
        const ticket = (place: number) => ({ at: (ms: number) => {
          const now = place - done(ms), round = now + 3 * Math.ceil(-(now + 0.5) / 3), by = place - round;
          return { x: 12.9 * by, y: -12.95 * by, seen: round < 0 ? 1 + 2 * round : round > 2 ? 1 - 2 * (round - 2) : 1 };
        } });
        return { "0": ticket(0), "1": ticket(1), "2": ticket(2) };
      },
    },
    art: { c: s("sapphire", 1, 8, "#######/#######/.######/....###/....###/.....##/.....##"), b: s("sapphire", 4, 4, "########/########/.#######/....####/.....###/.....###/.....###/.......#"), a: s("sapphire", 8, 1, "#######/#######/.######/....###/....###/....###/.....##") },
    act: { tracks: { all: "0|20", ...Object.fromEntries(["a", "b", "c"].map((name, i) => [`${name}+`, (step: number) => { const n = Math.min(3, Math.floor((step + 3) / 6)), place = (i - n + 3) % 3, by = i - place; return (step + 3) % 6 < 2 && place === 2 && n > 0 && n < 4 && step < 17 ? null : { dx: 4 * by, dy: -4 * by }; }])) } },
  },
  // A card is dragged from one list to the other, and back
  trellologo: {
    label: "Trello",
    draw: () => [dark("#0079bf"), rect(35.6, 11.3, 17.1, 24.5, 2.6, white), rect(11.3, 11.3, 17.1, 38.5, 2.6, white)],
    score: told(1500, {
      "2": "@19.8,11.3 0 | 90 | 220 h.6 | 700 h.6 | 860 h.6 | 960 h1.04 | 1100", "1": "@44.2,11.3 0 | 420 | 520 h1.61 | 640 h1.571 | 700 h1.571 | 830 h1 | 1100",
      "a": "@19.8,43 80 | 150 x2 y-3 r-7 | 430 x24.4 y0 r5 hop9 | 480 x24.4 | 520 x24.4 s0", "b": "@44.2,43 690 | 760 x-2 y-3 r7 | 1000 x-24.4 r-5 hop9 | 1040 x-24.4 | 1080 x-24.4 s0",
    }, () => [rect(11.3, 36.4, 17.1, 13.4, 2.6, "#cdeafb"), rect(35.7, 36.4, 17.1, 13.4, 2.6, "#cdeafb")]),
    art: { tile: box("sapphire", 0, 0, 16, 16, 2), left: pane("paper", 2, 2, 5, 11, 5), right: pane("paper", 9, 2, 5, 7, 5) },
    act: { extra: { card: pane("gem", 2, 10, 5, 3, 5) }, tracks: { left: "@t 0|2 b.64 cut|16 b.64|18 b1 cut|20", right: "@t 0|8 #long|14 b.64 cut|20", card: "2 y-1|4 x3 y-3|6 x6 y-2|8 x7|9 s0|11 s0|12 x7 s1 y-1|14 x4 y-3|16 x1 y-2|18" }, art: { long: pane("paper", 9, 2, 5, 11, 5) } },
  },
  // The work goes round the team: every dot hands over to the next, three times, and each is home again
  asanalogo: {
    label: "Asana",
    draw: () => tools.asana.map((d) => path(d, "#f06a6a")),
    score: {
      ms: 1450,
      tracks: (how) => {
        const z = zest[how], turns = [80, 440, 800], cx = 32, cy = 36.1;
        const went = (ms: number) => turns.reduce((n, at) => n + ramp(ms, at, at + 300), 0), close = (ms: number) => turns.reduce((n, at) => n + dent(ms, at, at + 300), 0);
        const dot = (x: number, y: number) => ({ at: (ms: number) => {
          const a = (went(ms) * 2 * Math.PI) / 3, by = 1 - 0.3 * z * close(ms), dx = (x - cx) * by, dy = (y - cy) * by;
          return { x: cx + dx * Math.cos(a) - dy * Math.sin(a) - x, y: cy + dx * Math.sin(a) + dy * Math.cos(a) - y, wide: 1 - 0.14 * z * close(ms) + 0.06 * z * turns.reduce((n, at) => n + dent(ms, at + 270, at + 380), 0) };
        } });
        return { "0": dot(47.33, 45.0), "1": dot(16.67, 45.0), "2": dot(32, 18.6) };
      },
    },
    art: { a: disc("pink", 5, 0, 6), b: disc("pink", 10, 8, 6), c: disc("pink", 0, 8, 6) },
    act: { tracks: { a: "0|2 x3 y3|4 x5 y8|6|8 x1 y9|10 x-5 y8|12|14 x-3 y3|16 !|20".replace("|6|", "|6 x5 y8|").replace("|12|", "|12 x-5 y8|"), b: "0|2 x-4 y1|4 x-10|6 x-10|8 x-8 y-5|10 x-5 y-8|12 x-5 y-8|14 x-2 y-5|16|20", c: "0|2 x2 y-5|4 x5 y-8|6 x5 y-8|8 x8 y-5|10 x10|12 x10|14 x6 y1|16|20" } },
  },
  // The base is a box of records: its lid lifts, its sides part, and it clicks shut
  airtablelogo: {
    label: "Airtable",
    draw: () => [path(tools.airtable[1], "#18bfff"), group("translate(0)", path(tools.airtable[2], "#f82b60"), path(tools.airtable[3], "#ba1e45")), path(tools.airtable[0], "#fcb400")],
    score: told(1300, {
      "2": "@32,27 0 | 90 y2 h.92 | 330 y-7 r-5 h.94 out | 480 y-6 r4 | 620 y-7 r-2 | 780 y0 in | 860 y1.6 h.94 | 1040 bounce", "0": "@34,58 0 | 90 y.8 | 350 x5 y1.5 r3 out | 660 x5 y1.5 r3 | 810 x0 in | 860 x-.8 | 1040 bounce", "1": "@30,58 0 | 90 y.8 | 350 x-5 y1.5 r-3 out | 660 x-5 y1.5 r-3 | 810 x0 in | 860 x.8 | 1040 bounce",
    }),
    art: { lid: s("gold", 2, 2, "....####..../.##########./############/.##########./....####...."), right: s("gem", 8, 6, "....####/..######/########/########/########/#######./######../###....."), left: s("ruby", 0, 6, "####.../######./#######/#####../###...."), fold: d("ruby", 2, 6, "##.../.###./..###") },
    act: { tracks: { lid: "0|2 y1|4 y-2 out|6 y-3|10 y-3|12 y1 in !|14|18", right: "0|4 x1 out|10 x1|12 cut|18", "left fold": "0|4 x-1 out|10 x-1|12 cut|18" } },
  },
  // Clicked up: the arrow is pressed, shoots out of the top, and comes up again from below into the smile
  clickuplogo: {
    label: "ClickUp",
    draw: () => [path(tools.clickup[1], "#7b68ee"), path(tools.clickup[0], "#fd71af")],
    score: told(1200, {
      "1": "@32,31 0 | 130 y5 h.84 w1.07 | 310 y-26 h1.12 w.95 s1 in | 350 y-32 s0 | 380 y25 z.7 s0 cut | 450 y16 z.8 s1 | 640 y-5 h1.05 out | 780 y2 h.95 in | 960 bounce", "0": "@32,58 0 | 130 y1.6 h.9 w1.04 | 270 y-1.5 h1.04 | 420 | 500 y2 h.86 w1.05 | 760 | 830 y1.4 h.93 | 1000 bounce",
    }),
    art: { up: s("pink", 3, 1, "....##..../...####.../..######../.########./####..####/###....###/.#......#."), smile: s("amethyst", 3, 10, ".#......#./###....###/##########/.########./...####...") },
    act: { tracks: { up: "0|2 y2|4 y-4 in|6 y-10 s0|8 y6 cut s0|10 y3 s1|12 y-1 out|14 y1|16|20", smile: "0|2 y1|4|8 y1|10|14 y1|16|20" } },
  },
  // Drawn on the board: one stroke after the other, each from the top down
  mirologo: {
    label: "Miro",
    draw: () => [dark("#ffd02f"), path("M20.9 14.67H15.81L20.9 26.25L15.81 49.41H20.9L30.64 24.6V23.77Z", "#050038"), path("M31.06 14.67H25.98L30.64 23.77V24.6L25.98 49.41H31.06L40.38 22.95V22.12Z", "#050038"), path("M41.23 14.67H36.15L40.38 22.12V22.95L36.15 49.41H41.23L50.55 20.46Z", "#050038")],
    score: told(1300, {
      "1": "@20,14.7 0 | 110 h.02 s0 in | 160 h.02 s0 | 330 h1.05 out | 450 bounce", "2": "@30,14.7 0 | 60 | 160 h.02 s0 in | 330 h.02 s0 | 510 h1.05 out | 630 bounce", "3": "@40,14.7 0 | 110 | 210 h.02 s0 in | 510 h.02 s0 | 690 h1.05 out | 860 bounce", "0": "@32,32 0 | 330 | 370 y.7 | 510 | 550 y.7 | 690 | 740 y1.4 | 960 bounce",
    }),
    art: { tile: box("gold", 0, 0, 16, 16, 2), a: d("coal", 3, 3, "11.../.11../..11./..11./..11./.11../.11../.11../11.../11..."), b: d("coal", 6, 3, "11.../.11../..11./..11./..11./.11../.11../.11../11.../11..."), c: d("coal", 9, 3, "11.../.11../..11./..11./..11./.11../.11../.11../11.../11...") },
    act: { tracks: { a: "0|2 s0|3 b.3 cut|5 b.7 cut|6 b1 cut|18", b: "0|2 s0|6 s0|7 b.3 cut|8 b.7 cut|10 b1 cut|18", c: "0|2 s0|10 s0|11 b.3 cut|12 b.7 cut|14 b1 cut|18" } },
  },
  // It is one folded strip: it folds up from the bottom, and falls open again
  framerlogo: {
    label: "Framer",
    draw: () => [dark(), path(tools.framer[0], white), path(tools.framer[1], white)],
    score: {
      ms: 1400,
      tracks: (how) => {
        const z = zest[how], h = 12.67, top = 13;
        const low = (ms: number) => 1 - ramp(ms, 60, 270, eased.in) + ramp(ms, 700, 900, eased.in) + 0.22 * z * knock(ms, 900, 3, 0.24);
        const middle = (ms: number) => 1 - ramp(ms, 220, 430, eased.in) + ramp(ms, 520, 720, eased.in) + 0.16 * z * knock(ms, 720, 3, 0.3);
        const drop = (ms: number) => (h * (2 - Math.max(0, low(ms)) - Math.max(0, middle(ms)))) / 2;
        const strip = { at: () => ({}), bend: (x: number, y: number, ms: number): [number, number] => [x, drop(ms) + (y <= top + h ? y : y <= top + 2 * h ? top + h + (y - top - h) * middle(ms) : top + h + h * middle(ms) + (y - top - 2 * h) * low(ms))] };
        return { "1": strip, "2": strip };
      },
    },
    art: { tile: box("coal", 0, 0, 16, 16, 2), top: d("paper", 5, 3, "######/.#####/..####"), low: d("paper", 5, 6, "###.../####../#####./######/###.../.##.../..#...") },
    act: { tracks: { top: "0|4 y1|6 y3|10 y3|12 y1|14|18", low: "@t 0|2 b.7 cut|4 y1 b.5 cut|6 s0|10 s0|12 y1 b.5 cut|14 b1 cut|18" } },
  },
  // A wave flows through the letter from left to right
  webflowlogo: {
    label: "Webflow",
    draw: () => [path(tools.webflow[0], "#146ef5")],
    score: {
      ms: 1350,
      tracks: (how) => {
        const z = zest[how];
        const wave = (x: number, ms: number) => { const u = (ms - 60) / 560 - (x - 3) / 58 * 0.75; return u <= 0 || u >= 1.25 ? 0 : Math.sin((u / 1.25) * Math.PI * 2) * Math.sin((u / 1.25) * Math.PI); };
        return { "0": { at: () => ({}), bend: (x, y, ms) => [x + 2.2 * z * wave(x, ms), y - 9 * z * wave(x, ms)] } };
      },
    },
    art: { w: s("sapphire", 0, 3, "####..###..####/####.####.#####/####.####.#####/##############./...###########./..###########../#############../############.../#####..#####.../##....#####....") },
    act: { tracks: { all: "0|18", w: (step, part) => {
      if (step < 1 || step > 16) return 0;
      const w = part.g[0].length, rows = Array.from({ length: part.g.length + 4 }, () => Array(w).fill("."));
      part.g.forEach((row, y) => [...row].forEach((c, x) => { const u = (step - x * 0.55) / 8; if (c !== ".") rows[y + 2 - (u > 0 && u < 1 ? Math.round(1.9 * Math.sin(u * 2 * Math.PI)) : 0)][x] = c; }));
      return { x: part.x, y: part.y - 2, g: rows.map((row) => row.join("")) };
    } } },
  },
  // The three sides open, a file drops in, and they close round it
  drivelogo: {
    label: "Google Drive",
    draw: () => [path(tools.drive[1], "#00ac47"), path(tools.drive[0], "#ffba00"), path(tools.drive[2], "#2684fc")],
    score: told(1350, {
      "0": "@32,34 0 | 100 x1 | 300 x-6 y-3 out | 600 x-6 y-3 | 740 x1 y.5 in | 940 bounce", "1": "@32,34 0 | 100 x-1 | 300 x6 y-3 out | 600 x6 y-3 | 740 x-1 y.5 in | 940 bounce", "2": "@32,34 0 | 100 y-1 | 300 y5 out | 560 y5 | 620 y7 | 740 y-1 in | 940 bounce",
      "a": "@32,40 180 y-34 s0 | 260 y-30 s1 r-8 | 520 y1 r4 in | 600 y0 h.9 | 740 z.2 s1 in | 760 z.1 s0",
    }, () => [group("translate(0)", path("M24 21Q24 19 26 19H34L40 25V43Q40 45 38 45H26Q24 45 24 43Z", "#eef1f6"), line("M28.5 31H35.5M28.5 37H33.5", "#a9b3c2", 2.4))]),
    art: { left: s("leaf", 1, 3, "...##./...##./..####/..####/.#####/.####./#####./####../####../.##.../.#...."), right: s("gold", 6, 1, "####...../#####..../.#####.../.#####.../..#####../..#####../...#####./....####./....#####"), low: s("sapphire", 5, 10, "..########/.#########/#########./#########./########..") },
    act: { extra: { file: d("paper", 5, 4, "5555../55555./555555/533335/555555/533355/555555") }, tracks: { left: "0|2 x-1 y-1|12 x-1 y-1|14 cut !|16|18", right: "0|2 x1 y-1|12 x1 y-1|14 cut !|16|18", low: "0|2 y1|10 y1|11 y2|14 cut !|16|18", file: "2 y-10|8 y0 in|10 y1|12 y0|14" } },
  },
  // The weeks go by: the 7th, the 14th, and it is the 31st again
  gcalendarlogo: {
    label: "Google Calendar",
    draw: () => [path(tools.gcalendar[0], "#bbe2ff"), path(tools.gcalendar[1], "#3c90ff"), group("translate(0)", { ...path(tools.gcalendar[2], white), solid: true }, { ...path(tools.gcalendar[3], white), solid: true })],
    score: told(1450, {
      "2": "@32,37 0 | 90 y1.5 | 230 y-11 h.5 s0 in | 231 y12 h.5 s0 cut | 880 y12 h.5 s0 | 1040 y-1.4 s1 out | 1160 bounce", "a": "@32,37 200 y12 h.5 s0 | 340 y0 s1 out | 470 | 590 y-11 h.5 s0 in", "b": "@32,37 540 y12 h.5 s0 | 680 y0 s1 out | 810 | 930 y-11 h.5 s0 in",
      "0": "0 | 90 | 210 y-2.6 out | 330 | 450 | 570 y-2.6 out | 690 | 790 | 910 y-2.6 out | 1100", "1": "@32,58 0 | 90 h.98 | 240 h1.015 | 360 | 450 h.98 | 600 h1.015 | 720 | 790 h.98 | 940 h1.015 | 1120",
    }, () => [line("M25 28.5H38.5L30 46", white, 4), group("translate(0)", line("M20.5 32L25.5 28.5V46", white, 4), line("M41 46V28.5L31.5 40.5H44.5", white, 4))]),
    art: { back: s("gem", 2, 0, "############/############/############"), page: box("sapphire", 1, 2, 14, 14, 1), date: d("paper", 4, 5, "555..5./..5.55./..5..5./.55..5./..5..5./..5..5./555..5.") },
    act: { art: { seven: d("paper", 5, 5, "55555/....5/...5./...5./..5../..5../..5.."), fourteen: d("paper", 4, 5, ".5..5.5/55..5.5/.5..5.5/.5..555/.5....5/.5....5/.5....5") }, tracks: { date: "0|2 y-1|3 s0|4 #seven y1 cut|6 #seven|8 #seven y-1|9 s0|10 #fourteen y1 cut|12 #fourteen|14 #fourteen y-1|15 s0|16 y1 cut|18|20", back: "0|2 y-1|4|8 y-1|10|14 y-1|16|20" } },
  },
};
