import { fill } from "./cells";
import type { IconSet, Step } from "../types";

const tone = (d: number, l: number) => (d < 3.4 ? (l < -0.2 ? 2 : l > 0.9 ? 5 : 3) : l < -1.2 ? (d > 4.6 ? 6 : 5) : l < -0.5 ? 5 : l < 0.45 ? 4 : l < 1.1 ? 3 : 2);
const gear = (deg: number) => {
  const rows = [], c = 7.5, a = (deg * Math.PI) / 180;
  for (let y = 2; y < 14; y++) {
    let r = "";
    for (let x = 2; x < 14; x++) {
      let on = 0;
      for (let i = 0; i < 25; i++) {
        const X = x - c + ((i % 5) - 2) / 5, Y = y - c + (((i / 5) | 0) - 2) / 5, d = Math.hypot(X, Y);
        const k = ((((Math.atan2(Y, X) + a) / (Math.PI / 4)) % 1) + 1.5) % 1 - 0.5;
        const half = 0.98 / Math.max(d, 1) / (Math.PI / 4);
        if (d > 1.75 && (d < 4.75 || (d < 6.45 && Math.abs(k) < half * 1.15))) on++;
      }
      if (on < 13) { r += "."; continue; }
      const X = x - c, Y = y - c, d = Math.hypot(X, Y), l = (X + Y) / (d || 1);
      r += tone(d, l);
    }
    rows.push(r);
  }
  return rows;
};
// the two still poses are drawn by hand so the teeth stay square; only the in-between turns are worked out
const lit = (rows: string[]) => rows.map((r, y) => [...r].map((ch, x) => {
  if (ch === ".") return ch;
  const X = x - 5.5, Y = y - 5.5, d = Math.hypot(X, Y), l = (X + Y) / d;
  return tone(d, l);
}).join(""));
const half = (a: string[]) => [...a, ...[...a].reverse()];
const G = [
  lit(half([".....##.....", ".##..##..##.", ".##########.", "..########..", "..###..###..", "####....####"])),
  gear(11.25),
  lit(half(["...##..##...", "...##..##...", "..########..", "############", "#####..#####", "..##....##.."])),
  gear(33.75),
];
const LETTER = ["55555554", "52222254", "55555554", "52222554", "55555554", "52222254", "55555554", "55555554"];


export const basics: IconSet = {
  home: {
    label: "Home",
    parts: {
      puff1: { m: "steel", x: 10, y: 0, g: [".."], bare: true },
      chimney: { m: "clay", x: 10, y: 3, g: ["53", "43", "43", "43"] },
      walls: { m: "bone", x: 4, y: 7, g: ["22222222", "22222222", "54444433", "54444433", "54444433", "54444433", "43333332"] },
      roof: { m: "ruby", x: 2, y: 2, g: [".....54.....", "....5443....", "...564332...", "..56443322..", ".5644333322.", "564433333322"] },
      door: { m: "clay", x: 8, y: 10, g: ["111", "143", "142", "143"], bare: true },
      window: { m: "gem", x: 5, y: 10, g: ["54", "43"], bare: true },
    },
    play: [
      [90, { puff1: { g: ["44"], y: 1 }, window: { m: "gold", g: ["44", "44"] } }],
      [120, { puff1: { g: ["34", "23"], x: 11, y: 0 }, window: { m: "gold", g: ["65", "54"] } }],
      [120, { puff1: { g: [".34", "233", "22."], x: 11, y: -1 }, window: { m: "gold", g: ["65", "54"] } }],
      [120, { puff1: { g: [".3.", "3.2", ".2."], x: 12, y: -2 }, window: { m: "gold", g: ["65", "54"] } }],
      [110, { puff1: { g: ["3..", "..2"], x: 12, y: -2 }, window: { m: "gold", g: ["65", "54"] } }],
      [260, { window: { m: "gold", g: ["65", "54"] } }],
      [80, { window: { m: "gold", g: ["44", "43"] } }],
    ],
  },
  search: {
    label: "Search",
    parts: {
      handle: { m: "ruby", x: 9, y: 9, g: ["43...", "443..", ".5432", "..432", "...22"] },
      ring: { m: "steel", x: 2, y: 2, g: ["..6554..", ".65..43.", "65....43", "5......3", "5......3", "54....32", ".43..32.", "..4322.."] },
      glass: { m: "gem", x: 3, y: 3, g: [".3444.", "346644", "446443", "464433", "444333", ".4333."], bare: true },
    },
    play: [
      [80, { all: { dx: 1 }, glass: { shine: 2 } }],
      [80, { all: { dx: 1, dy: 1 }, glass: { shine: 4 } }],
      [80, { all: { dx: 0, dy: 1 }, glass: { shine: 6 } }],
      [80, { all: { dx: -1, dy: 1 }, glass: { shine: 8 } }],
      [80, { all: { dx: -1 } }],
      [80, { all: { dx: -1, dy: -1 } }],
      [80, { all: { dy: -1 } }],
    ],
  },
  settings: {
    label: "Settings",
    parts: { gear: { m: "steel", x: 2, y: 2, g: G[0] } },
    play: [70, 70, 70, 70, 80, 90, 110, 130].map((t, i): Step => [t, { gear: { g: G[(i + 1) % 4] } }]).slice(0, 7),
  },
  user: {
    label: "Profile",
    parts: {
      body: { m: "sapphire", x: 2, y: 10, g: ["..55444332..", ".5644443332.", "564444433322", "544444333322"] },
      head: { m: "bone", x: 4, y: 2, g: ["..4443..", ".444433.", "44444433", "45444433", "45544433", ".444433.", "..3332.."] },
      hair: { m: "clay", x: 4, y: 2, g: ["..5443..", ".554332.", "54333322", "43....22"], bare: true },
      eyes: { m: "coal", x: 6, y: 6, g: ["1..1"], bare: true },
    },
    play: [
      [90, { head: { dy: 1 }, hair: { dy: 1 }, eyes: { dy: 1 } }],
      [90, { body: { dy: -1 }, head: { dy: -1 }, hair: { dy: -1 }, eyes: { dy: -1 } }],
      [110, { body: { dy: -1 }, head: { dy: -1 }, hair: { dy: -1 }, eyes: { dy: -1 } }],
      [80, {}],
      [170, {}],
      [90, { eyes: { m: "bone", g: ["2..2"] } }],
      [130, {}],
      [90, { eyes: { m: "bone", g: ["2..2"] } }],
    ],
  },
  bell: {
    label: "Notifications",
    parts: {
      clapper: { m: "clay", x: 6, y: 11, g: ["5432", "4332", ".32."] },
      bell: { m: "gold", x: 3, y: 2, g: ["....54....", "...5443...", "..564433..", "..564432..", "..564432..", "..564432..", ".55644332.", ".55544332.", "5565444332"] },
    },
    play: [
      [80, { bell: { skew: -2 }, clapper: { dx: 1 } }],
      [80, { bell: { skew: -1 }, clapper: { dx: 0 } }],
      [80, { bell: { skew: 2 }, clapper: { dx: -1 } }],
      [80, { bell: { skew: 1 }, clapper: { dx: 0 } }],
      [80, { bell: { skew: -2 }, clapper: { dx: 1 } }],
      [80, { bell: { skew: -1 } }],
      [90, { bell: { skew: 1 }, clapper: { dx: -1 } }],
      [90, { clapper: { dx: -1 } }],
    ],
  },
  mail: {
    label: "Mail",
    parts: {
      flapUp: { m: "paper", x: 2, y: 0, g: [], bare: true },
      back: { m: "paper", x: 2, y: 4, g: fill(12, 9, 2) },
      letter: { m: "bone", x: 4, y: 5, g: [] },
      front: { m: "paper", x: 2, y: 4, g: [
        "555555555554", "155555555541", "515555555414", "551555554143", "555155541443", "555511114433", "555444444433", "554444444333", "444433333332"] },
      seal: { m: "ruby", x: 7, y: 8, g: ["54", "32"], bare: true },
    },
    play: (() => {
      const pocket = ["5..........4", "55........43", "555......443", "5555....4443", "555555444433", "555544444433", "555444444433", "554444444333", "444433333332"];
      const up = ["....5544....", "..55554443..", "555555444433"], hide = { g: [] };
      const f = (t: number, y: number): Step => [t, { flapUp: { g: up, y: 1, bare: false }, letter: { g: LETTER, y }, front: { g: pocket }, seal: hide }];
      return [[80, { seal: { dy: -2 } }], f(80, 4), f(80, 2), f(90, 0), f(260, -1), f(90, 0), f(80, 3), [90, { all: { dy: 1 } }]];
    })(),
  },
  heart: {
    label: "Like",
    parts: { heart: { m: "ruby", x: 2, y: 3, g: [".4554..4432.", "456654444332", "566654433332", "565544333332", "555443333322", "454433333222", ".4443333222.", "..43333222..", "...433222...", "....3222....", ".....22....."] } },
    play: (() => {
      const S = { x: 3, y: 4, g: [".454..443.", "4665444332", "5654433332", "5544333322", "4443333222", ".44333222.", "..433222..", "...3222...", "....22...."] };
      return [[90, { heart: S }], [110, { heart: { shine: 5 } }], [80, { heart: S }], [90, { heart: { shine: 7 } }], [70, { heart: { shine: 10 } }], [70, { heart: { shine: 13 } }], [70, { heart: { shine: 16 } }]];
    })(),
  },
  folder: {
    label: "Files",
    parts: {
      back: { m: "sapphire", x: 2, y: 3, g: ["55543.......", "444433333332", ...fill(12, 8, 3)] },
      sheet: { m: "paper", x: 4, y: 5, g: ["55555554", "52222254", "55555554", "52225554", "55555554"] },
      front: { m: "sapphire", x: 2, y: 7, g: ["555555555554", "564444444443", "544444444433", "544444444433", "444444444333", "443333333322"] },
    },
    play: (() => {
      const open = { y: 8, skew: 0, g: ["655555555555", "554444444443", "544444444433", "444444444333", "443333333322"] };
      const f = (t: number, dy: number): Step => [t, { sheet: { dy }, front: open }];
      return [f(80, 0), f(80, -2), f(90, -4), f(240, -5), f(90, -4), f(80, -1), [90, { all: { dy: 1 } }]];
    })(),
  },
  lock: {
    label: "Lock",
    parts: {
      shackle: { m: "steel", x: 4, y: 2, g: ["..6554..", ".655443.", "65....43", "65....43", "65....43", "55....33", "55....33"] },
      body: { m: "copper", x: 2, y: 8, g: ["555555555554", "566544444443", "565444444433", "544444444333", "544444443332", "433333333322"] },
      hole: { m: "coal", x: 7, y: 9, g: ["01", "01", "01"], bare: true },
    },
    play: [
      [90, { shackle: { dy: 1 } }],
      [80, { shackle: { dy: -1 } }],
      [260, { shackle: { dy: -2 } }],
      [70, { shackle: { dy: 0 }, body: { dy: 1 }, hole: { dy: 1 } }],
      [70, { body: { shine: 3 } }], [60, { body: { shine: 7 } }], [60, { body: { shine: 11 } }], [60, { body: { shine: 15 } }],
    ],
  },
  trash: {
    label: "Delete",
    parts: {
      knobUp: { m: "leaf", x: 11, y: 0, g: [] },
      lidUp: { m: "leaf", x: 5, y: 1, g: [] },
      ball: { m: "paper", x: 6, y: -3, g: [] },
      bin: { m: "leaf", x: 3, y: 6, g: ["2222222222", "4524424332", "5624524332", "5624524332", "5624524332", "5624524332", ".52442332.", ".43333322."] },
      knob: { m: "leaf", x: 6, y: 2, g: ["5543"] },
      lid: { m: "leaf", x: 2, y: 4, g: ["566555444433"] },
    },
    play: (() => {
      const b = (dy: number) => ({ g: ["554", "543", "432"], y: dy });
      const tilt = { x: 5, y: 1, g: ["56.........", ".5655......", "...5544....", ".....4443..", ".......433.", ".........32"] };
      const T = { lidUp: tilt, knobUp: { g: ["54", "43"] }, lid: { g: [] }, knob: { g: [] } };
      return [
        [80, { lid: { dy: -1 }, knob: { dy: -1 } }],
        [80, { ...T, ball: { ...b(-3), x: 3 } }],
        [80, { ...T, ball: { ...b(0), x: 4 } }],
        [80, { ...T, ball: { ...b(3), x: 4 } }],
        [80, { ...T, ball: { ...b(6), x: 5 } }],
        [80, { lid: { dy: -2 }, knob: { dy: -2 } }],
        [80, { bin: { dx: 1 } }], [80, { bin: { dx: -1 }, lid: { dx: -1 }, knob: { dx: -1 } }], [70, { lid: { dx: 1 }, knob: { dx: 1 }, bin: { dx: 1 } }],
      ];
    })(),
  },
};
