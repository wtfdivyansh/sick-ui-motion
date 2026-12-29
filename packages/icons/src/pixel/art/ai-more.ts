import { ball, fill, none, plot, turn } from "./cells";
import type { IconSet, Material, Part, Poses, Step } from "../types";

export const aiMore: IconSet = {
  dataset: (() => {
    const drum = [".5566555544.", "555555554444", "544444444433", ".4433333322."];
    const at = (top: number, mid: number, on: number): Poses => ({
      top: { dy: top }, mid: { dy: mid }, l1: { dy: top, g: [on === 1 ? "66" : "33"] }, l2: { dy: mid, g: [on === 2 ? "66" : "33"] }, l3: { g: [on === 3 ? "66" : "33"] },
    });
    return {
      label: "Dataset",
      parts: {
        low: { m: "sapphire", x: 2, y: 10, g: drum }, mid: { m: "sapphire", x: 2, y: 6, g: drum }, top: { m: "sapphire", x: 2, y: 2, g: drum },
        l1: { m: "gem", x: 4, y: 4, g: ["33"], bare: true }, l2: { m: "gem", x: 4, y: 8, g: ["33"], bare: true }, l3: { m: "gem", x: 4, y: 12, g: ["33"], bare: true },
        bit: { m: "gold", x: 7, y: 0, g: [] },
      },
      play: [[80, { ...at(0, 0, 0), bit: { y: -2, g: ["54", "43"] } }], [70, { ...at(0, 0, 0), bit: { y: 0, g: ["54", "43"] } }], [80, at(1, 0, 1)], [90, at(-1, 0, 1)], [90, at(0, 1, 2)], [90, at(0, -1, 2)], [110, at(0, 0, 3)], [70, at(0, 0, 0)], [120, { l1: { g: ["66"] }, l2: { g: ["66"] }, l3: { g: ["66"] } }]],
    };
  })(),
  training: {
    label: "Training",
    parts: {
      bar: { m: "steel", x: 5, y: 7, g: ["555544", "433333"] },
      l2: { m: "ruby", x: 2, y: 5, g: ["5", "5", "4", "4", "3", "3"] }, r2: { m: "ruby", x: 13, y: 5, g: ["5", "4", "4", "3", "3", "2"] },
      l1: { m: "ruby", x: 4, y: 3, g: ["6", "5", "5", "5", "4", "4", "4", "4", "3", "3"] }, r1: { m: "ruby", x: 11, y: 3, g: ["5", "5", "4", "4", "4", "3", "3", "3", "3", "2"] },
      sweat: { m: "gem", x: 0, y: 0, g: [], bare: true },
    },
    play: (() => {
      const s = (t: number, dy: number, drops?: string[], bend = 0): Step => {
        const end = { dy: dy + bend };
        return [t, { bar: { dy }, l1: { dy }, r1: { dy }, l2: end, r2: end, sweat: drops ? { g: drops } : none }];
      };
      return [s(90, 1), s(90, 1, undefined, 1), s(80, 0, undefined, 1), s(80, -2), s(140, -3, ["...4........4..."], -1), s(80, -2), s(80, 0, ["", "..4..........4.."]), s(90, 1, undefined, 1), s(90, 0, undefined, 1), s(80, -2), s(160, -3, ["..4..........4.."], -1), s(80, -1), s(90, 1)];
    })(),
  },
  experiment: (() => {
    const mix = (t: number, m: Material, bubbles: string[]): Step => [t, { liquid: { m }, bubbles: { g: bubbles } }];
    return {
      label: "Experiment",
      parts: {
        bubbles: { m: "gem", x: 5, y: -1, g: [], bare: true },
        glass: { m: "steel", x: 2, y: 2, g: ["...655543...", "....6543....", "....6543....", "....6543....", "...665443...", "...655443...", "..66555443..", "..65555443..", ".6655554443.", ".6555554443.", "665555444433", "555554444333"] },
        liquid: { m: "leaf", x: 3, y: 8, g: ["..565554..", "..544443..", ".56444433.", ".54454333.", "5444433332"], bare: true },
        fizz: { m: "paper", x: 5, y: 8, g: [], bare: true },
      },
      play: [
        mix(90, "leaf", ["", "", "..4"]), [90, { all: { dx: -1 }, liquid: { m: "gem" }, bubbles: { g: ["", "...4"] } }], [90, { all: { dx: 1 }, liquid: { m: "sapphire" }, bubbles: { g: ["..4"] }, fizz: { g: ["", "", "5...5", "..5"] } }],
        [90, { all: { dx: -1 }, liquid: { m: "amethyst" }, fizz: { g: ["5..5", "", "..5"] } }], [90, { liquid: { m: "pink" }, bubbles: { g: ["4..4", "..4", ".4"] }, fizz: { g: [".5", "...5", "", "5"] } }],
        [90, { liquid: { m: "pink" }, bubbles: { y: -2, g: [".55.", "4..4", ".4.."] } }], mix(160, "pink", ["", "4"]), mix(90, "gold", ["4..4"]), mix(90, "leaf", []),
      ],
    };
  })(),
  accuracy: (() => {
    const ring = (w: number, near: number, far: number) => ball(w).map((row, y) => [...row].map((ch, x) => (ch === "." ? ch : x + y < w - 1 ? near : far)).join(""));
    const at = (t: number, d: number, shake = 0): Step => [t, { shaft: { dx: d, dy: -d }, flight: { dx: d, dy: -d }, r1: { dx: shake }, r2: { dx: shake }, r3: { dx: shake }, r4: { dx: shake } }];
    return {
      label: "Accuracy",
      parts: {
        r1: { m: "ruby", x: 2, y: 2, g: ring(12, 4, 3) }, r2: { m: "paper", x: 4, y: 4, g: ring(8, 5, 4), bare: true }, r3: { m: "ruby", x: 6, y: 6, g: ring(4, 4, 3), bare: true }, r4: { m: "paper", x: 7, y: 7, g: [], bare: true },
        shaft: { m: "coal", x: 8, y: 4, g: ["...1", "..1.", ".1..", "1..."], bare: true },
        flight: { m: "sapphire", x: 11, y: 1, g: ["54.", "544", ".43"] },
      },
      play: [[90, { shaft: none, flight: none }], [110, { shaft: none, flight: none }], at(50, 7), at(50, 4), at(50, 2), at(60, 0, -1), at(60, 0, 1), at(60, 0, -1), at(80, 0), [90, { r4: { x: 6, y: 6, g: [".66.", "6666", "6666", ".66."] } }]],
    };
  })(),
  compute: (() => {
    const unit = ["655555554443", "544444444433", "433333333332"];
    const l = (t: number, a: string, b: string, c: string, dy = 0): Step => [t, { a1: { g: [a] }, b1: { g: [b] }, c1: { g: [c] }, all: { dy } }];
    const slot = ["1.1.1", "1.1.1"];
    return {
      label: "Compute",
      parts: {
        c: { m: "steel", x: 2, y: 11, g: unit }, b: { m: "steel", x: 2, y: 7, g: unit }, a: { m: "steel", x: 2, y: 3, g: unit },
        s1: { m: "coal", x: 8, y: 3, g: slot, bare: true }, s2: { m: "coal", x: 8, y: 7, g: slot, bare: true }, s3: { m: "coal", x: 8, y: 11, g: slot, bare: true },
        a1: { m: "land", x: 3, y: 4, g: ["44.4"], bare: true }, b1: { m: "land", x: 3, y: 8, g: ["44.4"], bare: true }, c1: { m: "land", x: 3, y: 12, g: ["44.4"], bare: true },
      },
      play: [l(80, "3...", "...3", "3..."), l(80, "33..", "3...", "..."), l(80, "33.3", "33..", "...3"), l(80, "...3", "33.3", "3...", -1), l(80, "3...", "...3", "33..", 0), l(80, "33..", "3..3", "33.3", -1), l(80, "...3", "33..", "...3"), l(80, "3..3", "...3", "33..", -1), l(80, "33..", "3..3", "3..3"), l(120, "33.3", "33.3", "33.3")],
    };
  })(),
  embedding: (() => {
    const cube = (e: number, left = 4, right = 3) => plot(12, 12, (x, y) => {
      const d = Math.abs(x - 5.5), up = Math.floor(d / 2), low = 11 - Math.floor(d / 2);
      if (y < up || y > low) return ".";
      if (y <= 5 - Math.floor(d / 2)) return x + y < 7 ? 6 : 5;
      return x === e ? Math.min(6, left + 1) : x < e ? left : y > 8 ? right - 1 : right;
    });
    return {
      label: "Embedding",
      parts: { cube: { m: "amethyst", x: 2, y: 2, g: cube(5) }, dots: { m: "gem", x: 0, y: 0, g: [], bare: true } },
      play: [[80, { cube: { g: cube(4) } }], [80, { cube: { g: cube(2) }, dots: { g: ["", "4"] } }], [80, { cube: { g: cube(0, 3, 3) } }], [80, { cube: { g: cube(9, 3, 3), dy: -1 }, dots: { g: ["..............4"] } }], [80, { cube: { g: cube(8), dy: -1 } }], [80, { cube: { g: cube(6), dy: -1 } }], [80, { cube: { g: cube(4), dy: -1 } }], [80, { cube: { g: cube(2) } }], [80, { cube: { g: cube(0, 3, 3) } }], [90, { cube: { g: cube(9, 3, 3) } }], [100, { cube: { g: cube(8) } }], [120, { cube: { g: cube(6) } }]],
    };
  })(),
  speech: (() => {
    const bar = (h: number) => ({ y: 8 - h / 2, g: plot(2, h, (x, y) => (y === 0 ? (x ? 5 : 6) : y >= h - 1 ? (x ? 2 : 3) : x ? 3 + (y < h / 2 ? 1 : 0) : y < h / 2 ? 5 : 4)) });
    const s = (t: number, a: number, b: number, c: number): Step => [t, { a: bar(a), b: bar(b), c: bar(c) }];
    return {
      label: "Speech",
      parts: { a: { m: "gem", x: 3, ...bar(6) }, b: { m: "sapphire", x: 7, ...bar(12) }, c: { m: "amethyst", x: 11, ...bar(8) } },
      play: [s(80, 8, 8, 10), s(80, 10, 6, 12), s(80, 8, 4, 8), s(80, 4, 8, 6), s(80, 6, 12, 4), s(80, 10, 10, 6), s(80, 12, 6, 10), s(80, 8, 4, 12), s(80, 4, 8, 8), s(80, 6, 12, 4), s(80, 4, 10, 6), s(90, 2, 2, 2), s(90, 4, 8, 6)],
    };
  })(),
  sandbox: (() => {
    const rows = ["6.54....5.43", "5554....5443", "5444....4433", "544555544433", "544444444333", "544444443333", "544444433332", "433333333222"];
    const built = (t: number, n: number): Step => [t, { castle: { y: 14 - n, g: rows.slice(0, n) }, door: n < 5 ? none : {}, pole: none, flag: none }];
    return {
      label: "Sandbox",
      parts: {
        pole: { m: "clay", x: 7, y: 2, g: fill(1, 6, 3), bare: true }, flag: { m: "ruby", x: 8, y: 2, g: ["5544", "..43"] },
        castle: { m: "gold", x: 2, y: 6, g: rows },
        door: { m: "clay", x: 7, y: 11, g: ["22", "11", "11"], bare: true },
      },
      play: [built(80, 2), built(80, 3), built(80, 5), built(80, 7), [90, { all: { dy: -1 }, pole: none, flag: none }], [80, { flag: none, pole: { y: 5, g: ["3", "3"] } }], [80, { flag: { y: 3 } }], [90, { flag: { g: ["5544", "..43"] } }], [90, { flag: { g: ["55.", "4443"] } }], [90, { flag: { g: ["5544", "..43"] } }], [90, { flag: { g: ["55.", "4443"] } }]],
    };
  })(),
  debug: (() => {
    const a = ["3..............3", "................", "................", "4..............4", "................", "................", "3..............3"], b = ["................", "3..............3", "4..............4", "................", "................", "3..............3", "................"];
    const go = (t: number, dx: number, dy: number, i: number): Step => [t, { all: { dx, dy }, legs: { g: i ? a : b } }];
    return {
      label: "Debug",
      parts: {
        legs: { m: "coal", x: 0, y: 5, g: a, bare: true }, feelers: { m: "coal", x: 4, y: 0, g: ["3......3", ".3....3."], bare: true },
        head: { m: "coal", x: 5, y: 2, g: [".5443.", "544433", "444333"] },
        shell: { m: "ruby", x: 2, y: 5, g: ["...555444...", ".5665554443.", "566555544443", "565555444433", "555554444433", "555544444333", "554444443333", ".5444443332.", "...443332..."] },
        split: { m: "coal", x: 7, y: 5, g: ["11", "11", ...fill(1, 7, 1)], bare: true },
        spots: { m: "coal", x: 3, y: 7, g: [".11....11.", ".11....11.", "..........", "..11..11..", "..11..11.."], bare: true },
      },
      play: [go(80, 0, 0, 0), go(80, 0, -1, 1), go(80, 1, -1, 0), go(80, 1, -2, 1), go(80, 0, -2, 0), go(80, -1, -2, 1), [160, { all: { dx: -1, dy: -2 }, feelers: { x: 4, y: 0, g: ["........", "33....33"] } }], [90, { all: { dx: -1, dy: -2 } }], go(80, -1, -1, 0), go(80, 0, -1, 1), go(80, 0, 0, 0)],
    };
  })(),
  compare: (() => {
    const tip = (n: number): Poses => ({
      beam: { g: plot(12, 7, (x, y) => (y === 3 + Math.round((n * (5.5 - x)) / 5.5) ? (x < 6 ? 5 : 4) : ".")) },
      ls: { dy: n }, lp: { dy: n }, li: { dy: n }, rs: { dy: -n }, rp: { dy: -n }, ri: { dy: -n },
    });
    const cords = [".33.", "3..3", "3..3", "3..3", "3..3"], pan = ["5544", "4333"];
    return {
      label: "Compare",
      parts: {
        pole: { m: "steel", x: 7, y: 2, g: ["54", ...fill(1, 9, "43")] }, foot: { m: "clay", x: 6, y: 12, g: ["5543", "4332"] },
        ls: { m: "steel", x: 1, y: 5, g: cords, bare: true }, rs: { m: "steel", x: 11, y: 5, g: cords, bare: true },
        li: { m: "ruby", x: 2, y: 8, g: ["54", "43"], bare: true }, ri: { m: "sapphire", x: 12, y: 8, g: ["54", "43"], bare: true },
        lp: { m: "gold", x: 1, y: 10, g: pan }, rp: { m: "gold", x: 11, y: 10, g: pan },
        beam: { m: "gold", x: 2, y: 0, g: plot(12, 7, (x, y) => (y === 3 ? (x < 6 ? 5 : 4) : ".")) },
        knob: { m: "ruby", x: 7, y: 2, g: ["54", "43"], bare: true },
      },
      play: [[90, tip(1)], [100, tip(2)], [90, tip(1)], [80, tip(0)], [90, tip(-1)], [130, tip(-2)], [90, tip(-1)], [80, tip(0)], [90, tip(1)], [110, tip(1)], [90, tip(0)], [100, tip(-1)]],
    };
  })(),
  approve: (() => {
    const tick = ["......5", ".....55", "5...55.", "55.55..", ".555...", "..5...."];
    const upTo = (n: number): Poses => ({ tick: { g: tick.map((row) => row.slice(0, n)) } });
    return {
      label: "Approve",
      parts: {
        tails: { m: "ruby", x: 4, y: 10, g: ["55444433", "554..433", "544..433", "54....33"] },
        badge: { m: "sapphire", x: 2, y: 1, g: ["...55..54...", ".5654444433.", "544444444433", "544444444333", ".4444444333.", ".4444443333.", "444444333333", "444433333332", ".4433333332.", "...43..32..."] },
        tick: { m: "paper", x: 4, y: 3, g: tick, bare: true },
      },
      play: [[80, { ...upTo(0), all: { dy: 1 } }], [70, { ...upTo(0), all: { dy: -1 } }], [60, upTo(1)], [60, upTo(2)], [60, upTo(4)], [60, upTo(6)], [80, { badge: { dy: -1 }, tick: { dy: -1 } }], ...[3, 6, 9, 12, 15].map((shine): Step => [60, { badge: { shine } }])],
    };
  })(),
  cite: (() => {
    const mark = [".5554", "56544", "55444", "54443", ".4443", "..443", ".443.", "443.."];
    const s = (t: number, a: number, b: number): Step => [t, { a: { dy: a }, b: { dy: b } }];
    return {
      label: "Cite",
      parts: { a: { m: "amethyst", x: 2, y: 4, g: mark }, b: { m: "amethyst", x: 9, y: 4, g: mark } },
      play: [s(80, 1, 0), s(70, -1, 1), s(80, -3, -1), s(80, -2, -3), s(70, 0, -2), s(80, 1, 0), s(80, 0, 1), [70, { a: { shine: 2 } }], [70, { a: { shine: 6 } }], [70, { b: { shine: 2 } }], [70, { b: { shine: 6 } }]],
    };
  })(),
  translate: (() => {
    const A = [".5.", "5.5", "555", "5.5", "5.5"], wen = ["..5..", "55555", "..5..", ".5.5.", "5...5"];
    const back = { dy: -1 };
    return {
      label: "Translate",
      parts: {
        back: { m: "sapphire", x: 2, y: 2, g: ["55544443.", "544444443", "544444433", "444444433", "444444333", "444443333", "444433333", ".43......", "43......."] },
        a: { m: "paper", x: 3, y: 3, g: A, bare: true },
        front: { m: "ruby", x: 7, y: 6, g: ["5554444", "5544443", "5444433", "4444433", "4444333", "4443333", "4433332", ".....32", "......2"] },
        b: { m: "paper", x: 8, y: 7, g: wen, bare: true },
      },
      play: [[80, { back, a: back }], [90, { back, a: { dy: -1, g: ["", "5.5", "555"] } }], [80, { a: { g: ["", "", "555"] } }], [80, { a: { g: ["", "", "..5"] }, front: { dy: 1 }, b: { dy: 1, g: ["", "..5"] } }], [80, { a: none, front: { dy: -1 }, b: { dy: -1, g: ["", "55555"] } }], [140, { a: none, front: { dy: -1 }, b: { dy: -1 } }], [90, { a: none }], [80, { a: { g: ["", "", "555"] } }], [80, { a: { g: ["", "5.5", "555", "5.5"] } }]],
    };
  })(),
  browse: (() => {
    const at = (t: number, dx: number, dy: number, more: Poses = {}): Step => [t, { arrow: { dx, dy }, ...more }];
    const pressed: Poses = { link: { m: "leaf", g: ["5555", "4444"] } };
    return {
      label: "Browse",
      parts: {
        page: { m: "paper", x: 2, y: 2, g: ["555555555554", ...fill(12, 9, 5), "444444444443"] },
        bar: { m: "sapphire", x: 2, y: 2, g: ["565555554444", "554444444433"], bare: true },
        dots: { m: "gold", x: 3, y: 2, g: ["4.4"], bare: true },
        text: { m: "sapphire", x: 3, y: 5, g: ["444444.444", "", "44444.44"], bare: true },
        link: { m: "sapphire", x: 3, y: 10, g: ["5444", "4333"], bare: true },
        arrow: { m: "gold", x: 9, y: 8, g: ["5....", "55...", "554..", "5544.", "5444.", "4.43."] },
      },
      play: [at(70, -1, -1), at(70, -3, -2), at(70, -5, -1), at(70, -5, 1), at(90, -4, 2), at(80, -4, 3, { link: { dy: 1 } }), at(120, -4, 2, pressed), at(90, -4, 2, { ...pressed, text: { g: ["3.........", "", "3"] } }), at(80, -3, 2, { ...pressed, text: { g: ["33333.....", "", "333"] } }), at(80, -2, 1, pressed), at(80, 0, 0, pressed)],
    };
  })(),
  retrieval: (() => {
    const pull = (t: number, dy: number, shake: number, sparks?: string[]): Step => [t, { doc: { dy }, ink: { dy }, body: { dx: shake }, tips: { dx: shake }, sparks: sparks ? { g: sparks } : none }];
    return {
      label: "Retrieval",
      parts: {
        doc: { m: "paper", x: 6, y: 11, g: ["5554", "5554", "4443"] }, ink: { m: "sapphire", x: 7, y: 12, g: ["33"], bare: true },
        body: { m: "ruby", x: 2, y: 2, g: ["...555444...", ".5665554443.", "566555444443", "5655....4443", "555......443", "554......433"] },
        tips: { m: "steel", x: 2, y: 8, g: ["666......554", "554......443"] },
        sparks: { m: "gold", x: 0, y: 11, g: [], bare: true },
      },
      play: [pull(80, 0, 0, ["..4.........4..."]), pull(80, 0, 1, ["", "..4..........4.."]), pull(80, 0, -1, ["..4..........4.."]), pull(70, -1, 1), pull(60, -3, 0), pull(60, -5, 0), pull(90, -4, 0), pull(180, -5, 0), pull(80, -3, 0), pull(70, -1, 0), pull(80, 1, 0)],
    };
  })(),
  speed: (() => {
    const needle = (deg: number) => plot(12, 8, (x, y) => {
      const a = (deg * Math.PI) / 180, dx = x - 5.5, dy = 6 - y, along = dx * Math.cos(a) + dy * Math.sin(a), off = Math.abs(dx * Math.sin(a) - dy * Math.cos(a));
      return along >= 0 && along < 4.4 && off < 0.72 ? 1 : ".";
    });
    const face = (part: "face" | "leaf" | "gold" | "ruby") => plot(12, 8, (x, y) => {
      const dx = x - 5.5, dy = 6 - y, r = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (part === "face") return r > 6.2 ? "." : y === 7 ? 4 : 5;
      if (r > 6.2 || r < 4.3 || y > 6) return ".";
      return (a > 120 ? "leaf" : a > 60 ? "gold" : "ruby") === part ? (r > 5.3 ? 4 : 3) : ".";
    });
    return {
      label: "Speed",
      parts: {
        face: { m: "paper", x: 2, y: 4, g: face("face") }, lo: { m: "leaf", x: 2, y: 4, g: face("leaf"), bare: true }, mid: { m: "gold", x: 2, y: 4, g: face("gold"), bare: true }, hi: { m: "ruby", x: 2, y: 4, g: face("ruby"), bare: true },
        needle: { m: "coal", x: 2, y: 4, g: needle(125), bare: true }, hub: { m: "coal", x: 7, y: 10, g: ["32", "21"], bare: true },
      },
      play: [[80, { needle: { g: needle(170) } }], [80, { needle: { g: needle(140) } }], [70, { needle: { g: needle(105) } }], [70, { needle: { g: needle(70) } }], [70, { needle: { g: needle(40) } }], ...[18, 28, 15, 25, 12].map((deg, i): Step => [70, { needle: { g: needle(deg) }, all: { dx: i % 2 ? 1 : -1 } }]), [80, { needle: { g: needle(50) } }], [80, { needle: { g: needle(90) } }], [80, { needle: { g: needle(130) } }]],
    };
  })(),
  layers: (() => {
    const sheet = plot(12, 6, (x, y) => (Math.abs(x - 5.5) / 6 + Math.abs(y - 2.5) / 3 <= 1.02 ? (x + y * 2 < 7 ? 5 : x + y * 2 < 13 ? 4 : 3) : "."));
    const s = (t: number, a: number, b: number, c: number): Step => [t, { a: { dy: a }, b: { dy: b }, c: { dy: c } }];
    return {
      label: "Layers",
      parts: { c: { m: "amethyst", x: 2, y: 8, g: sheet }, b: { m: "pink", x: 2, y: 5, g: sheet }, a: { m: "gold", x: 2, y: 2, g: sheet } },
      play: [s(80, 1, 0, 0), s(70, 0, 0, 0), s(80, -2, 0, 1), s(130, -3, 0, 2), s(80, -2, 0, 1), s(70, 0, 0, 0), s(80, 1, 0, -1), s(80, 0, 0, 0), [70, { a: { shine: 4 } }], [70, { a: { shine: 7 } }], [70, { a: { shine: 10 } }]],
    };
  })(),
  warning: {
    label: "Warning",
    parts: {
      sign: { m: "gold", x: 2, y: 2, g: plot(12, 12, (x, y) => { const d = Math.abs(x - 5.5); if (d > 0.6 + (y + (y === 11 ? -1 : 0)) / 2) return "."; return y === 11 ? 3 : x + y < 9 ? 5 : x - y > 0 || x > 8 ? 3 : 4; }) },
      mark: { m: "coal", x: 7, y: 6, g: ["11", "11", "11", "..", "11"], bare: true },
    },
    play: [[70, { all: { dy: 1 } }], [80, { all: { dy: -2 }, mark: { m: "ruby", g: ["33", "33", "33", "..", "33"] } }], [70, { all: { dy: 1 } }], ...[-1, 1, -1, 1].map((dx): Step => [60, { all: { dx } }]), [130, { mark: { m: "ruby", g: ["33", "33", "33", "..", "33"] } }], [110, {}], [130, { mark: { m: "ruby", g: ["33", "33", "33", "..", "33"] } }]],
  },
  plugin: (() => {
    const s = (t: number, d: number, sparks?: string[]): Step => [t, { a: { dx: -d }, b: { dx: d }, spark: sparks ? { g: sparks } : none }];
    return {
      label: "Plugin",
      parts: {
        b: { m: "amethyst", x: 8, y: 3, g: ["565544", "555444", "554444", "544444", "544443", "444443", "444433", "444333", "433332"] },
        a: { m: "leaf", x: 2, y: 3, g: ["56554...", "55544...", "55544...", "55544.54", "55444444", "54444.43", "54443...", "54433...", "44333..."] },
        spark: { m: "gold", x: 6, y: 0, g: [], bare: true },
      },
      play: [s(80, 1), s(80, 2), s(140, 3), s(70, 2), s(50, 0), s(80, -1, ["5..5", "", "", "", "", "", "", "", "", "", "", "", "", "5..5"]), s(80, 0, ["4....4", "", "", "", "", "", "", "", "", "", "", "", "", "", "4....4"]), [70, { a: { shine: 3 } }], [70, { a: { shine: 7 } }], [70, { b: { shine: 3 } }], [70, { b: { shine: 7 } }]],
    };
  })(),
  random: (() => {
    const box = { x: 3, y: 3, g: [".55555555.", "5665555554", ...fill(1, 6, "5555555554"), "5555555444", ".44444444."] };
    const pips = (n: number) => ({ x: 4, y: 4, g: plot(8, 8, (x, y) => {
      const at = (a: number, b: number) => x >= a && x < a + 2 && y >= b && y < b + 2;
      const mid = at(3, 3), one = at(0, 0) || at(6, 6), two = at(6, 0) || at(0, 6), side = at(0, 3) || at(6, 3);
      return (n % 2 && mid) || (n > 1 && one) || (n > 3 && two) || (n === 6 && side) ? 3 : ".";
    }) });
    const roll = (t: number, deg: number, n: number, dy: number): Step => [t, { box: { ...turn(box, deg, 7.5, 7.5), dy }, pips: { ...turn(pips(n), deg, 7.5, 7.5), dy } }];
    const parts: Record<string, Part> = { box: { m: "paper", ...box }, pips: { m: "ruby", ...pips(5), bare: true } };
    return { label: "Random", parts, play: [[80, { all: { dy: 1 } }], roll(70, 20, 5, -2), roll(70, 45, 3, -3), roll(70, 70, 3, -3), roll(70, 90, 6, -2), roll(70, 110, 6, 0), roll(70, 135, 2, -1), roll(70, 160, 2, -1), roll(80, 180, 4, 1), [70, { pips: pips(4), all: { dx: -1 } }], [110, { pips: pips(4) }]] };
  })(),
};
