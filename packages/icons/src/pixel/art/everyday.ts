import { ball, fill, none, plot } from "./cells";
import type { IconSet, Pose, Step } from "../types";

// the globe: land painted on a strip that turns under the light
const LAND = [
  "........................",
  "...####.......#######...",
  ".#######...##.#########.",
  "..######...############.",
  "...####...##.#########..",
  "....##....#####.####.#..",
  ".....##...######.##.....",
  ".....####..#####....##..",
  ".....#####..###......#..",
  "......###...##.#....###.",
  "......##............##..",
  ".......#................",
];
const ocean = ball(12);
const land = (turn: number) => plot(12, 12, (x, y) => {
  if (ocean[y][x] === ".") return ".";
  const half = Math.sqrt(Math.max(0.1, 36 - (y - 5.5) ** 2)), lon = Math.asin(Math.max(-1, Math.min(1, (x - 5.5) / half))) / Math.PI;
  const u = (((Math.round(lon * 12) + turn) % 24) + 24) % 24;
  return LAND[y][u] === "#" ? Math.max(2, Math.min(5, +ocean[y][x])) : ".";
});
// the pencil lies on the diagonal; "a" runs from the rubber (-11) to the tip (11)
const pencil = (from: number, to: number) => plot(12, 12, (x, y) => {
  const a = y - x, p = x + y - 11, r = a > 9 ? 11 - a : a < -9 ? 1 : 2;
  if (Math.abs(p) > r || a < from || a > to) return ".";
  return [5, 5, 4, 3, 2][p + 2];
});
const plane = plot(12, 12, (x, y) => {
  const L = [10, 8, 6, 4, 2, 0, 1, 4, 5, 6, 7, 7][y], R = [11, 11, 11, 10, 10, 10, 9, 9, 9, 8, 8, 7][y], f = 11 - y;
  if (x < L || x > R) return ".";
  return x === f && y > 0 && y < 8 ? 1 : x < f ? (x < L + 2 ? 6 : 5) : y > 6 && x < 6 ? 2 : x > R - 1 ? 2 : 3;
});
const hand = (deg: number) => plot(8, 8, (x, y) => {
  const a = ((deg - 90) * Math.PI) / 180;
  for (const r of [0, 1, 2, 3]) if (Math.round(3.5 + Math.cos(a) * (r + 0.3)) === x && Math.round(3.5 + Math.sin(a) * (r + 0.3)) === y) return 3;
  return ".";
});

export const everyday: IconSet = {
  calendar: {
    label: "Calendar",
    parts: {
      page: { m: "paper", x: 2, y: 6, g: ["555555555554", "555555555554", "525252525254", "555555555554", "525252525254", "555555555544", "525252555444", "444444444433"] },
      today: { m: "ruby", x: 8, y: 9, g: ["54", "32"], bare: true },
      sheet: { m: "paper", x: 2, y: 6, g: [] },
      head: { m: "ruby", x: 2, y: 3, g: ["555555544443", "564444444433", "444443333332"] },
      rings: { m: "steel", x: 4, y: 1, g: ["3......3", "6......6", "4......4"], bare: true },
    },
    play: (() => {
      const s = (n: number) => ({ g: [...fill(12, n, 5), "444444443333"] });
      return [
        [80, { all: { dy: 1 }, sheet: s(6) }], [70, { sheet: s(5) }], [70, { sheet: s(3) }], [70, { sheet: s(1) }], [90, { sheet: none, all: { dy: -1 }, today: { x: 5 } }],
        [110, { today: { x: 5 } }], [80, { today: { x: 6, dy: -1 } }], [80, { today: { x: 7, dy: -1 } }], [80, { today: { m: "gold" } }],
      ];
    })(),
  },
  download: {
    label: "Download",
    parts: {
      tray: { m: "sapphire", x: 2, y: 10, g: ["55........43", "54........43", "555555544433", "444444333322"] },
      arrow: { m: "leaf", x: 4, y: 2, g: ["...54...", "...54...", "...54...", "55554433", ".555443.", "..5443..", "...43..."] },
    },
    play: [
      [80, { arrow: { dy: -1 } }], [70, { arrow: { dy: 1 } }], [70, { arrow: { dy: 3 } }], [100, { arrow: { dy: 5, g: ["55554433", ".555443.", "..5443.."] }, tray: { dy: 1 } }],
      [80, { arrow: none, tray: { shine: 4 } }], [70, { arrow: none, tray: { shine: 9 } }], [70, { arrow: { dy: -5 } }], [70, { arrow: { dy: -2 } }], [80, { arrow: { dy: 1 } }],
    ],
  },
  camera: {
    label: "Camera",
    parts: {
      button: { m: "ruby", x: 3, y: 4, g: ["54"] },
      hump: { m: "steel", x: 6, y: 3, g: ["5544", "5443"] },
      body: { m: "clay", x: 2, y: 5, g: ["555555555544", "544444444443", "444444444433", "444444444433", "444444444433", "433333333332", "333333333322", "222222222222"] },
      top: { m: "steel", x: 2, y: 5, g: ["655555544443", "544444433332"], bare: true },
      ring: { m: "steel", x: 5, y: 6, g: [".5544.", "5....3", "5....3", "4....2", "4....2", ".3322."] },
      glass: { m: "gem", x: 6, y: 7, g: ["3443", "4643", "4433", "3335"], bare: true },
      flash: { m: "gold", x: 5, y: -1, g: [], bare: true },
    },
    play: [
      [90, { button: { dy: 1 } }],
      [70, { button: { dy: 1 }, glass: { m: "coal", g: ["1111", "1331", "1331", "1111"] }, flash: { g: ["..66..", ".6666.", "..66.."], y: 1 } }],
      [90, { button: { dy: 1 }, glass: { m: "coal", g: ["1111", "1111", "1111", "1111"] }, flash: { g: ["5..66..5", ".5.66.5.", "..6666..", "55666655", "..6666.."], x: 4 } }],
      [80, { glass: { m: "coal", g: ["1111", "1331", "1331", "1111"] }, flash: { g: ["4......4", "........", "........", "4......4"], x: 4 } }],
      [80, { glass: { shine: 1 } }], [80, { glass: { shine: 3 } }], [80, { glass: { shine: 5 } }],
    ],
  },
  cart: {
    label: "Cart",
    parts: {
      item: { m: "gold", x: 6, y: 2, g: [] },
      handle: { m: "steel", x: 2, y: 3, g: ["54.", ".43"] },
      frame: { m: "steel", x: 5, y: 11, g: ["54444433"] },
      basket: { m: "sapphire", x: 4, y: 5, g: ["6555554443", "5424424332", "5424424332", ".52442432.", ".44433332."] },
      wheels: { m: "coal", x: 5, y: 13, g: ["454..454", ".2....2."], bare: true },
    },
    play: (() => {
      const it = (y: number) => ({ g: ["6544", "5443", "4332"], y });
      const w = { g: ["343..343", ".4....4."] };
      return [
        [70, { item: it(-3) }], [70, { item: it(0) }], [80, { item: it(3), basket: { dy: 1 } }], [90, { item: it(2) }],
        [70, { all: { dx: 1 }, item: it(2), wheels: w }], [70, { all: { dx: 2 }, item: it(2) }], [120, { all: { dx: 2 }, item: it(2), wheels: w }],
        [70, { all: { dx: 1 }, item: it(3) }], [70, { all: { dx: 0 }, item: it(5), wheels: w }], [80, { all: { dx: -1 } }],
      ];
    })(),
  },
  star: {
    label: "Star",
    parts: { star: { m: "gold", x: 2, y: 2, g: [".....54.....", ".....54.....", "....5543....", "....5643....", "555566443333", ".5566644333.", "..56644433..", "...544433...", "..55444333..", "..55444333..", ".5554..3332.", ".55......22."] } },
    play: (() => {
      const rest = "star", mid = { x: 5, g: ["..54..", "..54..", "..54..", ".5543.", "556433", "555433", ".5443.", ".5443.", ".5443.", "555333", "55..33", "5....3"] };
      const thin = { x: 7, y: 2, g: fill(1, 12, "54") };
      const w = (t: number, o: Pose): Step => [t, { [rest]: o }];
      return [w(80, { dy: 1 }), w(70, { ...mid, dy: -1 }), w(60, { ...thin, dy: -1 }), w(60, { ...mid, dy: -2 }), w(70, { dy: -2 }), w(60, { ...mid, dy: -1 }), w(60, thin), w(70, mid), w(90, { dy: 1 }), w(60, { shine: 6 }), w(60, { shine: 10 }), w(60, { shine: 14 })];
    })(),
  },
  gift: {
    label: "Gift",
    parts: {
      gem: { m: "gem", x: 5, y: 3, g: [] },
      box: { m: "amethyst", x: 3, y: 8, g: ["2222222222", "5544444332", "5544444332", "5544444332", "5444443332", "4433333222"] },
      band: { m: "trim", x: 7, y: 9, g: ["54", "54", "54", "43", "32"], bare: true },
      lid: { m: "amethyst", x: 2, y: 6, g: ["655555444433", "444444333332"] },
      knot: { m: "trim", x: 7, y: 6, g: ["65", "43"], bare: true },
      bow: { m: "trim", x: 4, y: 3, g: ["555..444", "5.5543.3"] },
    },
    play: (() => {
      const up = (d: number, x = 0) => ({ lid: { dy: d, dx: x }, knot: { dy: d, dx: x }, bow: { dy: d, dx: x } });
      const gm = (y: number, s?: number) => ({ gem: { g: [".5554.", "565443", ".5443.", "..43.."], y, shine: s } });
      return [
        [80, { all: { dx: 1 } }], [70, { all: { dx: -1 } }], [70, { all: { dx: 1 } }], [70, up(1)],
        [70, { ...up(-3), ...gm(6) }], [80, { ...up(-5, 1), ...gm(4) }], [90, { ...up(-6, 1), ...gm(3, 2) }], [90, { ...up(-6, 1), ...gm(3, 5) }], [80, { ...up(-4), ...gm(5) }], [70, up(-1)], [80, up(1)],
      ];
    })(),
  },
  location: {
    label: "Location",
    parts: {
      dust: { m: "steel", x: 2, y: 13, g: [], bare: true },
      pin: { m: "ruby", x: 3, y: 2, g: ["..555444..", ".56544433.", "5654444433", "5544444433", "5544444332", "5444443332", ".44444332.", ".54444332.", "..544332..", "...4432...", "...4332...", "....32...."] },
      eye: { m: "paper", x: 6, y: 4, g: [".55.", "5554", "5544", ".43."], bare: true },
    },
    play: (() => {
      const h = (t: number, d: number, g?: string[], x?: number): Step => [t, { pin: { dy: d }, eye: { dy: d }, dust: g ? { g, x } : none }];
      return [h(80, 1), h(70, -2), h(80, -4), h(100, -5), h(70, -3), h(60, 0), h(90, 1, ["3..........3", ".3........3."], 2), h(80, 0, ["3.............3", "..............."], 1), h(80, 0)];
    })(),
  },
  wallet: {
    label: "Wallet",
    parts: {
      note: { m: "leaf", x: 3, y: 4, g: ["555555554", "543333344", "533553344", "533553344", "543333344"] },
      body: { m: "clay", x: 2, y: 6, g: ["555555555543", "544444444433", "543434343433", "544444444433", "444444444332", "443434343432", "444444433332", "433333333322"] },
      strap: { m: "clay", x: 10, y: 8, g: ["5555", "5444", "4433"] },
      snap: { m: "gold", x: 11, y: 9, g: ["5"], bare: true },
    },
    play: [
      [80, { note: { dy: 1 } }], [70, { note: { dy: -1 } }], [80, { note: { dy: -2 } }], [90, { note: { dy: -3, shine: 4 } }], [90, { note: { dy: -3, shine: 7 } }], [90, { note: { dy: -3, shine: 10 } }],
      [70, { note: { dy: -1 } }], [80, { note: { dy: 1 }, strap: { dx: -1 }, snap: { dx: -1 } }], [80, { snap: { g: ["6"] } }],
    ],
  },
  music: {
    label: "Music",
    parts: {
      tune: { m: "gem", x: 12, y: 0, g: [], bare: true },
      note: { m: "amethyst", x: 2, y: 2, g: ["....65555444", "....55444433", "....55333343", "....54....43", "....54....43", "....54....43", "....54....43", "..5543..5443", ".56543.56433", ".55443.54432", "..443...432."] },
    },
    play: (() => {
      const t = (x: number, y: number) => ({ tune: { g: [".44", ".4.", "44."], x, y } });
      return [
        [90, { note: { skew: -1, dy: 1 } }], [90, { note: { skew: 1, dy: -1 }, ...t(-1, 6) }], [90, { note: { skew: 0, dy: 1 }, ...t(-2, 4) }], [90, { note: { skew: -1, dy: -1 }, ...t(-1, 2) }],
        [90, { note: { dy: 1 }, ...t(0, 0) }], [90, { note: { skew: 1, dy: -1 }, ...t(1, -2) }], [90, { note: { dy: 1 }, tune: { g: ["4..", "..4"], x: 1, y: -3 } }],
      ];
    })(),
  },
  mic: {
    label: "Voice",
    parts: {
      wave: { m: "ruby", x: 0, y: 3, g: [], bare: true },
      stand: { m: "steel", x: 3, y: 6, g: ["5........3", "5........3", "5........3", "54......33", ".54....32.", "...5432...", "....43....", "..554433.."] },
      grip: { m: "ruby", x: 5, y: 7, g: ["554433", "554433", ".4433."] },
      head: { m: "steel", x: 5, y: 2, g: [".6554.", "652423", "524243", "542422", "424232"] },
    },
    play: (() => {
      const a = (n: number) => ({ wave: { g: n === 1 ? ["3..............3", "3..............3", "3..............3"] : [".3..............3.", "3................3", "3................3", "3................3", "3................3", ".3..............3."], x: n === 1 ? 0 : -1, y: n === 1 ? 3 : 2 } });
      return [
        [80, { head: { dy: 1 }, grip: { dy: 1 } }], [90, { ...a(1), grip: { shine: 3 } }], [90, { ...a(2), grip: { shine: 5 } }], [80, { head: { dy: 1 }, grip: { dy: 1 } }], [90, a(1)], [90, a(2)], [80, { wave: { g: ["3................3"], x: -1, y: 4 } }],
      ];
    })(),
  },
  agent: {
    label: "Agent",
    parts: {
      ears: { m: "sapphire", x: 1, y: 8, g: ["5............4", "4............3", "3............2"], bare: true },
      stalk: { m: "steel", x: 7, y: 4, g: ["43"] },
      lamp: { m: "ruby", x: 7, y: 2, g: ["65", "43"] },
      head: { m: "steel", x: 3, y: 6, g: [".55555443.", "5655444433", "5544444433", "5544444433", "5444444332", "5444443332", "4444333322", ".43333322."] },
      face: { m: "coal", x: 4, y: 7, g: [".111111.", "11111111", "11111111", "11111111", ".111111."], bare: true },
      eyes: { m: "gem", x: 5, y: 8, g: ["55..55", "53..53"], bare: true },
    },
    play: [
      [120, { eyes: { dx: -1 } }], [160, { eyes: { dx: -1 }, lamp: { m: "gold" } }], [70, { eyes: { g: ["......", "33..33"] } }], [120, { eyes: { dx: 1 }, lamp: { m: "gold" } }], [160, { eyes: { dx: 1 } }],
      [80, { eyes: { g: ["......", "33..33"] } }], [80, { all: { dy: -1 }, eyes: { g: [".4..4.", "4.44.4"] }, lamp: { m: "gold", dy: -1 } }], [180, { all: { dy: -1 }, eyes: { g: [".4...4.", "4.4.4.4"] }, lamp: { m: "leaf" } }], [80, { all: { dy: 1 } }],
    ],
  },
  chat: {
    label: "Chat",
    parts: {
      bubble: { m: "leaf", x: 2, y: 3, g: [".5555554443.", "566554444433", "565444444433", "554444444433", "544444444333", "544444443332", "444443333332", ".4433333322.", "..443.......", "..43........", "..3........."] },
      a: { m: "paper", x: 4, y: 6, g: ["55", "54"], bare: true }, b: { m: "paper", x: 7, y: 6, g: ["55", "54"], bare: true }, c: { m: "paper", x: 10, y: 6, g: ["55", "54"], bare: true },
    },
    play: [
      [70, { a: { dy: 1 } }], [70, { a: { dy: -1 }, b: { dy: 1 } }], [80, { a: { dy: -2 }, b: { dy: -1 }, c: { dy: 1 } }], [80, { a: { dy: -1 }, b: { dy: -2 }, c: { dy: -1 } }], [80, { b: { dy: -1 }, c: { dy: -2 } }], [70, { c: { dy: -1 }, a: { dy: 1 } }],
      [70, { a: { dy: -1 }, b: { dy: 1 } }], [80, { a: { dy: -2 }, b: { dy: -1 }, c: { dy: 1 } }], [80, { a: { dy: -1 }, b: { dy: -2 }, c: { dy: -1 } }], [80, { b: { dy: -1 }, c: { dy: -2 } }], [70, { c: { dy: -1 } }],
    ],
  },
  edit: {
    label: "Edit",
    parts: {
      line: { m: "sapphire", x: 1, y: 14, g: [], bare: true },
      body: { m: "gold", x: 2, y: 2, g: pencil(-11, 11) },
      rubber: { m: "ruby", x: 2, y: 2, g: pencil(-11, -7), bare: true },
      band: { m: "steel", x: 2, y: 2, g: pencil(-6, -4), bare: true },
      wood: { m: "bone", x: 2, y: 2, g: pencil(6, 11), bare: true },
      lead: { m: "coal", x: 2, y: 2, g: pencil(10, 11), bare: true },
    },
    play: (() => {
      const f = (t: number, dx: number, dy: number, n: number): Step => { const p = { dx, dy }; return [t, { body: p, rubber: p, band: p, wood: p, lead: p, line: n ? { g: ["3".repeat(n)] } : none }]; };
      return [f(80, 0, -1, 0), f(70, 0, 0, 2), f(70, 1, -1, 3), f(70, 2, 0, 4), f(70, 3, -1, 5), f(150, 4, 0, 6), f(80, 3, -2, 6), f(80, 2, -3, 6), f(70, 1, -2, 0), f(80, 0, 1, 0)];
    })(),
  },
  image: {
    label: "Image",
    parts: {
      frame: { m: "paper", x: 2, y: 3, g: ["555555555555", ...fill(12, 9, 5), "444444444444"] },
      sky: { m: "sapphire", x: 3, y: 4, g: ["4444444444", "4444444444", "4444444444", "5555555555", "5555555555", "5555555555", "5555555555", "5555555555", "5555555555"], bare: true },
      sun: { m: "gold", x: 10, y: 5, g: ["65", "54"], bare: true },
      far: { m: "leaf", x: 3, y: 8, g: ["...2......", "..222...2.", ".222222222", "2222222222", "2222222222"], bare: true },
      near: { m: "leaf", x: 3, y: 10, g: ["......4...", "44...4443.", "4444444433"], bare: true },
    },
    play: (() => {
      const dusk: Pose = { m: "amethyst" };
      return [
        [90, { sun: { dy: 1 } }], [90, { sun: { dy: 2, m: "copper" }, sky: dusk }], [90, { sun: { dy: 4, m: "copper" }, sky: dusk }],
        [240, { sun: { m: "paper", x: 5, y: 5, g: ["5."] }, sky: { m: "amethyst", g: fill(10, 9, 2) } }],
        [90, { sun: { x: 4, dy: 4, m: "copper" }, sky: dusk }], [90, { sun: { x: 6, dy: 1 } }], [90, { sun: { x: 8, dy: -1 } }], [90, { sun: { x: 9, dy: -1 } }],
      ];
    })(),
  },
  globe: {
    label: "World",
    parts: { sea: { m: "sapphire", x: 2, y: 2, g: ocean }, land: { m: "land", x: 2, y: 2, g: land(5), bare: true } },
    play: Array.from({ length: 11 }, (_, i) => [i < 8 ? 80 : 80 + (i - 7) * 25, { land: { g: land(5 - (i + 1) * 2) } }]),
  },
  timer: {
    label: "Timer",
    parts: {
      stem: { m: "steel", x: 7, y: 3, g: ["43"] },
      button: { m: "ruby", x: 6, y: 1, g: ["5543"] },
      side: { m: "ruby", x: 12, y: 4, g: ["4"] },
      rim: { m: "steel", x: 3, y: 4, g: ball(10) },
      face: { m: "paper", x: 4, y: 5, g: ["..5555..", ".555555.", "55555554", "55555554", "55555554", "55555544", ".555544.", "..4444.."], bare: true },
      hand: { m: "ruby", x: 4, y: 5, g: hand(0), bare: true },
    },
    play: [
      [90, { button: { dy: 1 } }], ...[45, 90, 135, 180, 225, 270, 315].map((d): Step => [80, { hand: { g: hand(d) } }]),
      [70, { all: { dx: 1 }, button: { dy: 1 } }], [70, { all: { dx: -1 } }], [70, { all: { dx: 1 } }], [70, { all: { dx: -1 } }],
    ],
  },
  weather: {
    label: "Weather",
    parts: {
      rays: { m: "gold", x: 5, y: 0, g: [], bare: true },
      sun: { m: "gold", x: 7, y: 2, g: ball(7) },
      cloud: { m: "paper", x: 2, y: 6, g: ["...5554.....", "..5555544...", ".55555554443", "555555555443", "555555555443", "555555554433", "444444443333", ".3333333322."] },
    },
    play: (() => {
      return [
        [90, { cloud: { dx: -1 } }], [90, { cloud: { dx: -2 }, sun: { dy: -1 } }], [90, { cloud: { dx: -2, dy: 1 }, sun: { dy: -1, shine: 4 } }], [90, { cloud: { dx: -2, dy: 1 }, sun: { dy: -1, shine: 7 } }],
        [90, { cloud: { dx: -2, dy: 1 }, sun: { dy: -1, shine: 10 } }], [90, { cloud: { dx: -1 }, sun: { dy: -1 } }], [90, { cloud: { dx: 0 } }], [90, { cloud: { dx: 1 }, sun: { dy: 1 } }],
      ];
    })(),
  },
  key: {
    label: "Key",
    parts: {
      spark: { m: "gold", x: 12, y: 2, g: [], bare: true },
      shaft: { m: "copper", x: 7, y: 8, g: ["54...", "54...", "54443", "54...", "5443.", "43..."] },
      bow: { m: "copper", x: 4, y: 2, g: [".555544.", "56555443", "565..443", "555..433", "55444433", ".444333."] },
      gem: { m: "gem", x: 7, y: 4, g: ["54", "43"], bare: true },
    },
    play: (() => {
      // half a turn in the lock, and back: the bow narrows, the teeth pass behind and come out on the left
      const B = { x: 5, g: [".5543.", "565443", "555443", "555433", "554433", ".4433."] }, N = { x: 6, g: [".54.", "5543", "5543", "5443", "5433", ".43."] };
      const S = { g: ["54.", "54.", "544", "54.", "544", "43."] }, T = { g: ["54", "54", "54", "54", "54", "43"] };
      const L = { x: 4, g: ["...54", "...54", "55554", "...54", ".5554", "...43"] }, SL = { x: 6, g: [".54", ".54", "554", ".54", "554", ".43"] };
      const thin = { x: 7, g: ["5", "4"] };
      return [
        [90, { all: { dy: 1 } }], [70, { shaft: S, bow: B }], [70, { shaft: T, bow: N, gem: thin }], [70, { shaft: SL, bow: B }], [80, { shaft: L }],
        [140, { shaft: L, gem: { g: ["66", "66"] }, spark: { g: ["5.5", "...", "5.5"] } }],
        [80, { shaft: L, spark: { g: ["....4", ".....", ".....", "....4"] } }], [70, { shaft: SL, bow: B }], [70, { shaft: T, bow: N, gem: thin }], [70, { shaft: S, bow: B }], [80, { bow: { shine: 5 } }], [70, { bow: { shine: 9 } }],
      ];
    })(),
  },
  send: {
    label: "Send",
    parts: { trail: { m: "sapphire", x: 0, y: 0, g: [], bare: true }, plane: { m: "paper", x: 2, y: 2, g: plane, clip: true } },
    play: (() => {
      const f = (t: number, d: number, tr = false): Step => [t, { plane: { dx: d, dy: -d }, trail: tr ? { g: ["....4", "...4.", ".....", ".4...", "4...."], x: d - 1, y: 11 - d } : none }];
      return [f(90, -1), f(70, 1, true), f(60, 4, true), f(60, 8, true), f(60, 12, true), [140, { plane: none }], f(60, -10), f(60, -7), f(60, -4), f(70, -1), f(80, 1)];
    })(),
  },
  bookmark: {
    label: "Bookmark",
    parts: {
      ribbon: { m: "ruby", x: 4, y: 2, g: ["55555443", "56544433", "56544433", "55444433", "55444433", "54444433", "54444333", "54444332", "54444332", "544..332", "54....32"] },
      star: { m: "trim", x: 5, y: 5, g: ["..65..", "655444", ".5544.", ".4..4."], bare: true },
    },
    play: (() => {
      const R = ["55555443", "56544433", "56544433", "55444433", "55444433", "54444433", "54444333", "54444332", "54444332"], T = ["544..332", "54....32"];
      const r = (n: number) => ({ ribbon: { g: [...R.slice(0, n), ...T] } }), long = { ribbon: { g: [...R, "54444332", ...T] } };
      return [[70, { ...r(6), star: none }], [70, { ...r(2), star: none }], [80, { ...r(0), star: none }], [70, { ...r(3), star: none }], [70, { ...r(7), star: none }], [80, { ...long, star: none }], [80, { ...r(8), star: { g: ["..5..", ".5.5."], y: 6 } }], [80, { star: { g: ["..66..", "666666", ".6666.", ".6..6."] } }], [70, { star: { shine: 2 } }]];
    })(),
  },
};
