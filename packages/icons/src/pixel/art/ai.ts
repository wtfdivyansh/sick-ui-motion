import { ball, dot, fill, none, plot, turn } from "./cells";
import type { IconSet, Material, Part, Pose, Poses, Step } from "../types";

export const ai: IconSet = {
  generate: {
    label: "Generate",
    parts: {
      s1: { m: "gem", x: 3, y: 3, g: [".5.", "565", ".5."], bare: true },
      s2: { m: "pink", x: 12, y: 11, g: [".4.", "464", ".4."], bare: true },
      stick: { m: "amethyst", x: 2, y: 7, g: plot(7, 7, (x, y) => (Math.abs(x + y - 6) < 2 ? [5, 4, 2][x + y - 5] : ".")) },
      cap: { m: "trim", x: 2, y: 11, g: [".5.", "543", ".3."], bare: true },
      star: { m: "gold", x: 6, y: 2, g: ["...54...", "...54...", "55555443", ".566443.", "..5543..", ".554433.", ".55..33."] },
    },
    play: (() => {
      const w = (dx: number, dy: number) => ({ star: { dx, dy }, stick: { dx, dy }, cap: { dx, dy } }), big = ["..5..", "..5..", "55655", "..5..", "..5.."], tiny = ["4"];
      return [
        [90, { ...w(1, -1), s1: none, s2: none }], [80, { ...w(0, 0), s1: none, s2: none }], [70, { ...w(-1, 1), s1: none, s2: none }],
        [80, { ...w(0, 1), s1: dot(4, 4, tiny), s2: none, star: { dy: 1, shine: 5 } }], [80, { s1: dot(3, 3, [".5.", "565", ".5."]), s2: dot(13, 12, tiny), star: { shine: 8 } }],
        [90, { s1: dot(2, 2, big), star: { shine: 11 } }], [90, { s2: dot(11, 10, ["..4..", "..4..", "44644", "..4..", "..4.."]) }], [80, { s1: dot(3, 3, ["5.5", "...", "5.5"]) }], [80, {}],
      ];
    })(),
  },
  thinking: {
    label: "Thinking",
    parts: {
      brain: { m: "pink", x: 2, y: 3, g: ["..55541443..", ".5662414243.", "565244144233", "555524142333", "522544144322", ".54442124332", "545244144233", "454424142332", ".4442414333.", "..444.1332.."] },
      spark: { m: "gold", x: 0, y: 0, g: [], bare: true },
    },
    play: (() => {
      const path = [[3, 9], [4, 7], [3, 5], [5, 4], [6, 7], [9, 8], [10, 5], [11, 7], [11, 10], [9, 11]];
      return path.map(([x, y], i) => [75, { brain: { dy: i % 4 === 1 ? -1 : 0 }, spark: { ...dot(x, y - (i % 4 === 1 ? 1 : 0)) } }]);
    })(),
  },
  model: {
    label: "Model",
    parts: {
      pins: { m: "gold", x: 1, y: 1, g: ["...5.5..4.4...", "...4.4..3.3...", "..............", "55..........43", "..............", "55..........43", "..............", "..............", "54..........33", "..............", "54..........33", "..............", "...4.4..3.3...", "...3.3..2.2..."], bare: true },
      board: { m: "leaf", x: 4, y: 4, g: ["55555444", "56444443", "54444443", "54444443", "44444433", "44444433", "44444332", "43333322"] },
      die: { m: "coal", x: 5, y: 5, g: ["555443", "511113", "411112", "411112", "411112", "322222"], bare: true },
      core: { m: "gem", x: 7, y: 7, g: ["54", "43"], bare: true },
      pulse: { m: "gem", x: 0, y: 0, g: [], bare: true },
    },
    play: (() => {
      const ring = (d: number, g = "3") => ({ pulse: { x: 0, y: 0, g: plot(16, 16, (x, y) => ((x === d || x === 15 - d) && [4, 6, 9, 11].includes(y)) || ((y === d || y === 15 - d) && [4, 6, 9, 11].includes(x)) ? g : ".") } });
      const glow = { core: { x: 6, y: 6, g: ["4554", "5665", "5665", "4554"] } };
      return [[80, ring(1)], [80, ring(2)], [80, { core: { g: ["66", "66"] } }], [100, glow], [120, { core: { x: 6, y: 6, g: ["5665", "6666", "6666", "5665"] } }], [90, glow], [80, ring(2)], [80, ring(1)], [80, { core: { g: ["66", "65"] } }]];
    })(),
  },
  memory: {
    label: "Memory",
    parts: {
      body: { m: "sapphire", x: 2, y: 2, g: ["55555555554.", "564444444443", ...fill(10, 7, 4).map((r) => `5${r}3`), "544444444433", "444444444332", "433333333322"] },
      slot: { m: "coal", x: 5, y: 2, g: ["1111111", "1222221", "1222221", "1111111"], bare: true },
      shutter: { m: "steel", x: 5, y: 2, g: ["6554443", "5544113", "5444113", "4443333"], bare: true },
      label: { m: "paper", x: 4, y: 8, g: ["55555555", "52222225", "55555555", "52222555", "55555555", "44444444"], bare: true },
      ink: { m: "ruby", x: 5, y: 9, g: [], bare: true },
    },
    play: (() => {
      const o = (n: number) => ({ shutter: { x: 5 - n, dx: 0 } }), wipe = { g: ["55555555", "55555555", "55555555", "55555555", "55555555", "44444444"] };
      const ink = (a: number, b: number): Poses => ({ label: wipe, ink: { m: "sapphire", g: [a ? "3".repeat(a) : ".", ".", b ? "3".repeat(b) : "."] } });
      return [[80, o(1)], [80, { ...o(2), ...ink(0, 0) }], [80, { ...o(2), ...ink(2, 0) }], [70, { ...o(2), ...ink(4, 0) }], [70, { ...o(2), ...ink(6, 0) }], [70, { ...o(2), ...ink(6, 2) }], [80, { ...o(2), ...ink(6, 4) }], [70, { ...o(1), ...ink(6, 4) }], [80, { all: { dy: 1 }, ...ink(6, 4) }], [80, { shutter: { shine: 4 } }], [70, { shutter: { shine: 7 } }]];
    })(),
  },
  prompt: {
    label: "Prompt",
    parts: {
      foot: { m: "bone", x: 4, y: 12, g: ["55544443", "44333332"] },
      set: { m: "bone", x: 2, y: 2, g: ["555555555544", ...fill(11, 7, 4).map((r) => `5${r.slice(1)}3`).map((r) => r.padEnd(12, "3")), "444444444333"] },
      screen: { m: "coal", x: 3, y: 3, g: [".11111111.", "1111111111", "1111111111", "1111111111", "1111111111", ".11111111."], bare: true },
      caret: { m: "leaf", x: 4, y: 4, g: ["5..", ".5.", "5.."], bare: true },
      typed: { m: "leaf", x: 7, y: 6, g: ["55"], bare: true },
      lamp: { m: "leaf", x: 11, y: 10, g: ["5"], bare: true },
    },
    play: (() => {
      const t = (g: string[], y = 4) => ({ typed: { y, g } });
      return [[120, { typed: none }], [120, {}], [120, { typed: none }], [70, t(["4", ".", "5"])], [70, t(["44", "..", ".5"])], [70, t(["444", "...", "..5"])], [70, t(["4444", "....", "...5"])], [160, t(["44444"])],
        [80, { caret: { g: [] }, typed: { x: 4, y: 4, g: ["33333333", "........", "33333", "........"] }, lamp: { m: "gold" } }], [260, { caret: { g: [] }, typed: { x: 4, y: 4, g: ["33333333", "........", "33333...", "........", ".."] }, lamp: { m: "gold" } }], [90, { typed: none }]];
    })(),
  },
  tools: (() => {
    const shaft = { x: 7, y: 6, g: ["54", "54", "54", "54", "53", "43", "43", "32"] }, head = { x: 3, y: 2, g: [".655555443", "56554444433".slice(0, 10), "5444444333", ".43..33332".replace("..", "44")] };
    const at = (d: number) => ({ shaft: turn(shaft, d, 9, 10), head: turn(head, d, 9, 10) });
    const hit = (g: string[], x: number, y: number) => ({ hit: { g, x, y } });
    return {
      label: "Tools",
      parts: { shaft: { m: "clay", ...shaft }, head: { m: "steel", ...head }, hit: { m: "gold", x: 0, y: 0, g: [], bare: true } },
      play: [[80, at(12)], [120, at(24)], [50, at(-20)], [50, at(-55)], [90, { ...at(-90), ...hit(["5..5", "....", "5..."], 0, 13) }], [80, { ...at(-84), ...hit(["4....4", "......", "......", "4....."], -1, 12) }], [70, at(-55)], [60, at(-20)], [50, at(-60)], [90, { ...at(-90), ...hit(["5..5", "....", "5..."], 0, 13) }], [80, at(-60)], [80, at(-25)], [80, at(6)]],
    };
  })(),
  knowledge: {
    label: "Knowledge",
    parts: {
      cover: { m: "ruby", x: 2, y: 5, g: ["555555444433", ...fill(12, 7, 3), "433333333222"].slice(0, 8) },
      pages: { m: "paper", x: 3, y: 3, g: ["5555425554", "5555425554", "5222425224", "5555425554", "5222425224", "5555425554", "5225425544", "5555425544", "4444324443"] },
      leaf: { m: "paper", x: 8, y: 3, g: [] },
    },
    play: (() => {
      const f = [
        { x: 8, y: 2, g: ["5555", "5554", "5224", "5554", "5224", "5554", "5554", "5544", "4443"] }, { x: 8, y: 1, g: ["554", "554", "554", "544", "544", "544", "544", "443", "443"] },
        { x: 7, y: 1, g: ["54", "54", "54", "54", "54", "54", "54", "43", "43"] }, { x: 5, y: 1, g: ["555", "555", "555", "554", "554", "554", "554", "544", "444"] }, { x: 4, y: 2, g: ["5555", "5555", "5225", "5555", "5225", "5555", "5555", "5555", "4444"] },
      ].map((leaf): Step => [70, { leaf }]);
      return [...f, [60, {}], ...f, [60, {}], ...f, [80, { all: { dy: 1 } }]];
    })(),
  },
  context: (() => {
    const text = ["5555555554", "5222222254", "5555555554", "5222225554", "5555555554", "5222222554", "5555555544", "5222255544"];
    const at = (n: number) => ({ sheet: { g: text.slice(0, n) }, low: { y: 3 + n } });
    return {
      label: "Context",
      parts: {
        sheet: { m: "bone", x: 3, y: 4, g: text },
        top: { m: "bone", x: 2, y: 2, g: ["565555554443", "443333333332"] },
        low: { m: "bone", x: 2, y: 11, g: ["565555554443", "443333333332"] },
        seal: { m: "ruby", x: 7, y: 11, g: ["54", "32"], bare: true },
      },
      play: [6, 4, 2, 1].map((n): Step => [70, { ...at(n), seal: { y: 3 + n } }]).concat([[130, { ...at(1), seal: { y: 4 }, all: { dy: 1 } }]], [2, 3, 4, 5, 6, 7, 8].map((n) => [75, { ...at(n), seal: { y: 3 + n } }]), [[80, { ...at(8), low: { y: 12 }, seal: { y: 12 } }]]),
    };
  })(),
  tokens: {
    label: "Tokens",
    parts: {
      c: { m: "gold", x: 3, y: 12, g: ["5655544443", "4443333222"] },
      b: { m: "gold", x: 4, y: 9, g: ["5655544443", "4443333222"] },
      a: { m: "gold", x: 3, y: 6, g: ["5655544443", "4443333222"] },
      top: { m: "gold", x: 3, y: 2, g: [".55555444.", "5643333443", "3444443332"] },
    },
    play: (() => {
      const full = { x: 4, g: ["..5554..", ".564443.", "56522443", "55244243", "55244243", "54422433", ".444333.", "..3332.."] }, edge = { x: 3, g: ["5655544443", "3333222222"] };
      const t = (ms: number, dy: number, g: Pose = {}, o: Poses = {}): Step => [ms, { top: { dy, ...g }, ...o }];
      return [
        t(80, 1, {}, { a: { dy: 1 }, b: { dy: 0 } }), t(60, -2), t(60, -4, edge), t(70, -7, full), t(70, -8, edge), t(80, -9, full), t(70, -7, edge), t(60, -5, full), t(60, -2, edge),
        t(80, 1, {}, { a: { dy: 1 } }), t(70, 0, { shine: 3 }, { a: { shine: 3 } }), t(70, 0, { shine: 7 }, { a: { shine: 6 }, b: { shine: 4 } }), t(70, 0, { shine: 10 }, { b: { shine: 7 }, c: { shine: 5 } }), t(70, 0, {}, { c: { shine: 9 } }),
      ];
    })(),
  },
  safety: (() => {
    const tick = [".......5", "......55", "5....55.", "55..55..", ".5555...", "..55...."];
    const upTo = (n: number) => ({ tick: { g: tick.map((r) => r.slice(0, n)) } });
    return {
      label: "Safety",
      parts: {
        shield: { m: "leaf", x: 2, y: 2, g: [".....54.....", "555555444443", "566544444433", "565444444433", "554444444333", "554444444333", "544444443333", ".5444443333.", ".5444443332.", "..44443332..", "...443332...", ".....32....."] },
        tick: { m: "paper", x: 4, y: 5, g: tick, bare: true },
      },
      play: [[80, { all: { dy: 1 }, ...upTo(0) }], [80, { all: { dy: -1 }, ...upTo(0) }], [90, { all: { dy: -1 }, ...upTo(0) }], [60, upTo(1)], [60, upTo(2)], [60, upTo(4)], [60, upTo(6)], [70, upTo(8)], [60, { shield: { shine: 4 } }], [60, { shield: { shine: 8 } }], [60, { shield: { shine: 12 } }], [60, { shield: { shine: 16 } }]],
    };
  })(),
  stop: (() => {
    // running, pressed, stopped: the triangle is squeezed into the square
    const run = { x: 6, g: ["55...", "5555.", "55555", "55554", "5554.", "44..."], y: 5 }, squeeze = { x: 6, y: 6, g: ["554.", "5555", "5554", "444."] }, small = { x: 3, y: 3, g: ball(10) };
    return {
      label: "Stop",
      parts: { disc: { m: "ruby", x: 2, y: 2, g: ball(12) }, mark: { m: "paper", x: 5, y: 5, g: ["555555", "555555", "555555", "555554", "555544", "444444"], bare: true } },
      play: [[260, { mark: run }], [80, { disc: small, mark: run }], [80, { disc: small, mark: squeeze }], [110, { disc: small, mark: { x: 6, y: 6, g: ["5555", "5555", "5554", "4444"] } }], [90, {}], [60, { disc: { shine: 5 } }], [60, { disc: { shine: 9 } }], [60, { disc: { shine: 13 } }], [60, { disc: { shine: 17 } }]],
    };
  })(),
  temperature: (() => {
    const col = (n: number, m: Material = "ruby") => ({ m, y: 10 - n, g: fill(1, n, "54") });
    return {
      label: "Temperature",
      parts: {
        marks: { m: "steel", x: 11, y: 3, g: ["33", ".", "3", ".", "33", "."], bare: true },
        tube: { m: "steel", x: 6, y: 2, g: [".54.", ...fill(1, 7, "5223")] },
        bulb: { m: "ruby", x: 5, y: 9, g: [".5543.", "566443", "554433", "544332", ".4332."] },
        rise: { x: 7, ...col(4), bare: true },
      },
      play: [[80, { rise: col(5) }], [80, { rise: col(6) }], [90, { rise: col(7), bulb: { shine: 3 } }], [70, { rise: col(7), all: { dx: 1 }, bulb: { shine: 5 } }], [70, { rise: col(7), all: { dx: -1 } }], [70, { rise: col(7), all: { dx: 1 } }],
        [80, { rise: col(6) }], [70, { rise: col(4) }], [70, { rise: col(3, "gem"), bulb: { m: "gem" } }], [200, { rise: col(2, "gem"), bulb: { m: "gem" } }], [80, { rise: col(3) }]],
    };
  })(),
  deploy: {
    label: "Deploy",
    parts: {
      flame: { m: "gold", x: 6, y: 11, g: ["5554", ".54.", ".4.."], bare: true, clip: true },
      fins: { m: "ruby", x: 3, y: 7, g: ["....55....", "5...55...3", "55..55..33", "55..55..33", "5........2"], clip: true },
      hull: { m: "paper", x: 5, y: 2, g: ["..54..", ".5543.", "555443", "555443", "555443", "555443", "555443", "554433", ".4433."], clip: true },
      nose: { m: "ruby", x: 5, y: 2, g: ["..54..", ".5543."], bare: true, clip: true },
      port: { m: "gem", x: 7, y: 5, g: ["54", "43"], bare: true, clip: true },
      puff: { m: "steel", x: 2, y: 13, g: [], bare: true },
    },
    play: (() => {
      const F = [["5665", "5665", ".55.", ".4.."], ["5665", "5665", ".565", ".55.", "..4."]];
      const f = (t: number, dy: number, k = 0, dx = 0, puff?: Pose): Step => { const p = { dx, dy }; return [t, { hull: p, fins: p, nose: p, port: p, flame: { ...p, g: F[k] }, puff: puff || none }]; };
      const p1 = { g: ["............", ".4........3.", "44........33"], x: 2, y: 12 }, p2 = { g: ["4............3", ".............", "44..........33"], x: 1, y: 12 };
      return [f(70, 1, 0, 0), f(70, 0, 1, 1, p1), f(70, 0, 0, -1, p1), f(70, 0, 1, 1, p2), f(70, -1, 0, 0, p2), f(60, -4, 1, 0, p2), f(60, -9, 0), f(60, -15, 1), [160, { hull: none, fins: none, nose: none, port: none, flame: none }], f(70, 13, 1), f(70, 7, 0), f(70, 3, 1), f(80, -1, 0)];
    })(),
  },
  plan: (() => {
    const done = (n: number) => ({ ticks: { x: 4, y: 5, g: plot(3, 8, (x, y) => { const i = Math.floor(y / 3), r = y % 3; return r < 2 && x < 2 && i < n ? (r ? "43"[x] : "54"[x]) : "."; }) } });
    return {
      label: "Plan",
      parts: {
        board: { m: "clay", x: 2, y: 2, g: ["555555555544", ...fill(1, 10, "544444444433"), "433333333332"] },
        page: { m: "paper", x: 3, y: 4, g: Array.from({ length: 9 }, (_, i) => (i % 3 === 0 ? "5555555555" : i % 3 === 1 ? "5225222225" : "5225222555")), bare: true },
        ticks: { m: "leaf", bare: true, ...done(3).ticks },
        clip: { m: "steel", x: 6, y: 1, g: ["6543", "5433"] },
      },
      play: [[90, done(0)], [130, { ...done(0), clip: { dy: -1 } }], [110, done(1)], [90, { ...done(1), all: { dy: 1 } }], [110, done(2)], [90, { ...done(2), all: { dy: 1 } }], [110, done(3)], [80, { all: { dy: -1 } }], [80, { clip: { shine: 2 } }]],
    };
  })(),
  workflow: (() => {
    const pipe = plot(16, 16, (x, y) => (x >= 5 && x <= 7 && (y === 7 || y === 8)) || ((x === 7 || x === 8) && y >= 3 && y <= 12) || (x >= 8 && x <= 10 && (y === 3 || y === 4 || y === 11 || y === 12)) ? (y === 4 || y === 8 || y === 12 || (x === 8 && y !== 3 && y !== 11) ? 1 : 3) : ".");
    const p = (...at: number[][]) => ({ pulse: { g: plot(16, 16, (x, y) => (at.some(([a, b]) => x >= a && x < a + 2 && y >= b && y < b + 2) ? (x + y) % 2 ? 4 : 5 : ".")) } });
    const hot = { g: ball(4, 1) };
    return {
      label: "Workflow",
      parts: {
        pipe: { m: "steel", x: 0, y: 0, g: pipe, bare: true }, pulse: { m: "gold", x: 0, y: 0, g: [], bare: true },
        a: { m: "sapphire", x: 2, y: 6, g: ball(4) }, b: { m: "leaf", x: 10, y: 2, g: ball(4) }, c: { m: "amethyst", x: 10, y: 10, g: ball(4) },
      },
      play: [[80, { a: { dx: -1 } }], [80, { a: hot, ...p([5, 7]) }], [70, p([6, 7])], [70, p([7, 7])], [70, p([7, 5], [7, 9])], [70, p([7, 3], [7, 11])], [70, p([8, 3], [8, 11])], [80, { b: { ...hot, dx: 1 }, c: { ...hot, dx: 1 } }], [90, { b: hot, c: hot }]],
    };
  })(),
  vision: (() => {
    const look = (dx: number, dy = 0) => ({ iris: { dx, dy }, pupil: { dx, dy }, glint: { dx, dy } });
    const shut = { white: { y: 6, g: ["5..........4", "555......444", ".5555554444.", "...444433..."] }, iris: none, pupil: none, glint: none };
    const half = { white: { y: 5, g: [".5555555554.", "555555555544", "555555555544", ".5555555444.", "..44444444.."] }, iris: { y: 5, g: ["544443", "544433", "444333", ".4332."] }, pupil: { y: 6 }, glint: none };
    return {
      label: "Vision",
      parts: {
        white: { m: "paper", x: 2, y: 4, g: ["....5555....", "..55555544..", ".5555555554.", "555555555544", "555555555544", ".5555555544.", "..55555444..", "....4444...."] },
        iris: { m: "sapphire", x: 5, y: 5, g: [".5544.", "554443", "544443", "544433", "444333", ".4332."], bare: true },
        pupil: { m: "coal", x: 7, y: 7, g: ["11", "11"], bare: true },
        glint: { m: "paper", x: 6, y: 6, g: ["5"], bare: true },
      },
      play: [[70, half], [90, shut], [70, half], [90, look(-1)], [200, look(-2)], [70, look(0)], [90, look(1)], [200, look(2)], [80, look(1)], [70, half], [80, shut], [70, half]],
    };
  })(),
  connect: (() => {
    const up = (d: number, shine?: number) => ({ plug: { dy: d, shine }, prongs: { dy: d }, cord: { dy: d } });
    const port = (y: number) => ({ port: { y, g: ["565555444443", "544444444433", "544444444433", "433333333332"] } });
    const s = (g: string[], x: number, y: number) => ({ spark: { g, x, y } });
    return {
      label: "Connect",
      parts: {
        cord: { m: "coal", x: 7, y: 12, g: ["43", "43", "32"] },
        prongs: { m: "steel", x: 5, y: 2, g: ["65..65", "54..54", "54..54", "43..43", "43..43"] },
        plug: { m: "amethyst", x: 3, y: 7, g: ["5655544443", "5644444433", "5444444333", ".54444333.", "..443332.."] },
        port: { m: "leaf", x: 2, y: -6, g: [], clip: true },
        spark: { m: "gold", x: 0, y: 0, g: [], bare: true },
      },
      play: [[70, { ...up(1), ...port(-3) }], [70, { ...up(1), ...port(-1) }], [80, { ...up(1), ...port(0) }], [60, { ...up(0), ...port(1) }], [80, { ...up(0), ...port(2), ...s(["5..............5", "..............", "5..............5"], 0, 5) }],
        [80, { ...up(0, 4), ...port(2), ...s(["4................4", "....", "....", "....", "4................4"], -1, 4) }], [80, { ...up(0, 8), ...port(2) }], [80, { ...up(0, 12), ...port(2) }], [180, port(2)], [70, { ...up(1), ...port(0) }], [70, { ...up(1), ...port(-2) }], [70, port(-4)]],
    };
  })(),
  idea: (() => {
    const off: Poses = { glass: { m: "steel" }, wire: { m: "coal" } };
    const rays = (r: number, t: number): Poses => ({ rays: { x: -2, y: -2, g: plot(20, 16, (x, y) => { const X = x - 9.5, Y = y - 7.5, d = Math.max(Math.abs(X), Math.abs(Y)); return Math.abs(d - r) < 0.6 && (Math.abs(X) < 1 || Math.abs(Math.abs(X) - Math.abs(Y)) < 0.6) && Y < 7 ? t : "."; }) } });
    return {
      label: "Idea",
      parts: {
        rays: { m: "gold", x: 0, y: 0, g: [], bare: true },
        screw: { m: "steel", x: 6, y: 11, g: ["5443", "3222", "4332"] },
        glass: { m: "gold", x: 3, y: 2, g: ["...5554...", ".55555444.", ".56655444.", "5665554443", "5655544443", "5555444433", "5554444433", ".55444433.", "..544433..", "...4433..."] },
        wire: { m: "copper", x: 6, y: 6, g: [".33.", "3..3", "3..3", "3..3"], bare: true },
      },
      play: [[100, off], [260, off], [60, {}], [70, off], [60, {}], [60, off], [80, { glass: { shine: 5 }, ...rays(6.5, 5) }], [90, { glass: { shine: 8 }, ...rays(7.5, 5) }], [90, { glass: { shine: 11 }, ...rays(8.5, 4) }], [80, { all: { dy: 0 } }]],
    };
  })(),
  waiting: (() => {
    const w = [6, 6, 4, 2, 2, 4, 6, 6];
    const sand = (k: number): Part => ({ m: "gold", x: 5, y: 4, bare: true, g: plot(6, 8, (x, y) => {
      const L = (6 - w[y]) / 2; if (x < L || x >= 6 - L) return ".";
      if (y < 4 ? y >= k : y >= 8 - k) return x < L + 1 ? 5 : x > 4 - L ? 3 : 4;
      return y >= 4 && k > 0 && k < 4 && x === 2 ? 5 : ".";
    }) });
    const P: Record<string, Part> = {
      bars: { m: "clay", x: 3, y: 2, g: ["5655544443", "...", "...", "...", "...", "...", "...", "...", "...", "...", "...", "4443333322"] },
      glass: { m: "steel", x: 4, y: 3, g: [".666554.", ".666554.", ".666554.", "..6654..", "...64...", "...64...", "..6654..", ".666554.", ".666554.", ".666554."] },
      sand: sand(0),
    };
    const spin = (d: number) => ({ bars: turn(P.bars, d, 7.5, 7.5), glass: turn(P.glass, d, 7.5, 7.5), sand: turn(sand(4), d, 7.5, 7.5) });
    return { label: "Waiting", parts: P, play: [...[1, 1, 2, 2, 3, 3].map((k): Step => [100, { sand: sand(k) }]), [260, { sand: sand(4) }], [70, spin(30)], [60, spin(60)], [60, spin(90)], [60, spin(120)], [70, spin(150)], [80, { all: { dy: 1 } }]] };
  })(),
  feedback: {
    label: "Feedback",
    parts: {
      cuff: { m: "sapphire", x: 2, y: 6, g: ["554", "544", "544", "544", "443", "443", "433"] },
      hand: { m: "bone", x: 5, y: 2, g: ["...54....", "...554...", "..5554...", "..5543...", "555544444", "555442222", "554444444", "554442222", "554444443", "544432222", ".4444433."] },
      pop: { m: "gold", x: 0, y: 0, g: [], bare: true },
    },
    play: (() => {
      const H = { x: 5, y: 2, g: ["...54....", "...554...", "..5554...", "..5543...", "555544444", "555442222", "554444444", "554442222", "554444443", "544432222", ".4444433."] }, C = { x: 2, y: 6, g: ["554", "544", "544", "544", "443", "443", "433"] };
      const r = (d: number, dy: number) => ({ hand: { ...turn(H, d, 6, 11), dy }, cuff: { ...turn(C, d, 6, 11), dy } });
      return [[80, r(12, 1)], [80, r(20, 2)], [60, r(0, 0)], [70, r(-14, -1)], [90, { ...r(-18, -2), pop: dot(1, 0, ["5....", ".....", "....."]) }], [80, { ...r(-10, -1), pop: dot(-1, -1, ["5...........5", ".............", "......5......"]) }], [80, { hand: { dy: -1 }, cuff: { dy: -1 }, pop: dot(-1, -2, ["4...........4", ".............", "............."]) }], [80, { hand: { dy: 1 }, cuff: { dy: 1 } }]];
    })(),
  },
};
