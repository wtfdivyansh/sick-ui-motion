import { ball, fill, none, plot, turn } from "./cells";
import type { IconSet, Part, Pose, Poses, Step } from "../types";

export const lifeMore: IconSet = {
  tv: (() => {
    const on = (t: number, m: Part["m"], pic: string[], bend = 0): Step => [t, { screen: { m }, pic: { g: pic }, ears: { dx: bend } }];
    return {
      label: "Watch",
      parts: {
        ears: { m: "steel", x: 4, y: 0, g: ["1......1", ".1....1.", "..1..1..", "...11..."], bare: true },
        box: { m: "copper", x: 2, y: 4, g: ["565555555444", ...fill(1, 7, "555444444433"), "433333333332"] },
        feet: { m: "clay", x: 3, y: 14, g: ["33......33"], bare: true },
        rim: { m: "coal", x: 3, y: 5, g: fill(7, 7, 1), bare: true },
        screen: { m: "sapphire", x: 3, y: 6, g: ["4444443", "4444333", "4443333", "4433332", "4333322"], bare: true },
        pic: { m: "paper", x: 5, y: 6, g: ["5..", "55.", "555", "55.", "5.."], bare: true },
        knobs: { m: "gold", x: 11, y: 6, g: ["54", "43", "..", "54", "43"], bare: true },
      },
      play: [
        [70, { knobs: { dy: 1 }, screen: { m: "coal", g: fill(7, 5, 3) }, pic: none }], on(60, "steel", [".5.", "5.5", ".5."], 1), on(60, "steel", ["5.5", ".5.", "5.5", ".5."], -1), on(60, "steel", [".5.", "5.5", "", "5.5"], 1),
        on(130, "leaf", ["", ".5.", "555", ".5."]), on(130, "pink", ["", "5.5", "555", ".5."]), on(130, "gold", ["", ".55", ".55"]), on(60, "steel", ["5.5", ".5.", "5.5"], -1), on(100, "sapphire", ["5..", "55.", "555", "55.", "5.."]),
      ],
    };
  })(),
  sleep: (() => {
    const Z = ["444", ".4.", "444"], big = ["4444", "..4.", ".4..", "4444"];
    const s = (t: number, up: number, zs: Poses): Step => [t, { cover: { y: 8 - up, g: up ? ["55555544", "55554444", "54444433", "44443333"] : ["55555544", "54444433", "44443333"] }, z1: none, z2: none, ...zs }];
    return {
      label: "Sleep",
      parts: {
        z1: { m: "sapphire", x: 6, y: 1, g: Z, bare: true }, z2: { m: "sapphire", x: 10, y: 0, g: big, bare: true },
        frame: { m: "clay", x: 2, y: 5, g: ["54..........", "54..........", "54..........", "54..........", "54..........", "54........54", "555444444443", "43........32", "43........32"] },
        pillow: { m: "paper", x: 4, y: 8, g: ["554", "555", "444"] },
        hair: { m: "copper", x: 5, y: 5, g: ["5544", "54.."] },
        face: { m: "bone", x: 6, y: 6, g: ["444", "444"], bare: true },
        cover: { m: "sapphire", x: 6, y: 8, g: ["55555544", "54444433", "44443333"] },
      },
      play: [s(150, 1, { z1: { x: 6, y: 3, g: ["5"] } }), s(150, 1, { z1: { x: 6, y: 2 } }), s(150, 0, { z1: { x: 6, y: 2 } }), s(150, 0, { z1: { x: 6, y: 2 }, z2: { x: 10, y: 1, g: Z } }), s(150, 1, { z1: { x: 6, y: 1 }, z2: { x: 10, y: 0 } }), s(150, 1, { z2: { x: 11, y: -1 } }), s(150, 0, { z2: { x: 11, y: -2 } }), s(150, 0, {})],
    };
  })(),
  train: (() => {
    const s = (t: number, dx: number, dy: number, lit = false, rail = 0): Step => {
      const p = { dx, dy };
      return [t, { body: p, glass: p, stripe: p, lamps: lit ? { ...p, g: ["66....66", "66....66"] } : p, plow: p, rails: { g: rail ? [".3..........3.", "4............4"] : ["..3........3..", "..4........4.."] } }];
    };
    return {
      label: "Train",
      parts: {
        rails: { m: "clay", x: 1, y: 13, g: ["..3........3..", ".4..........4."], bare: true },
        body: { m: "ruby", x: 3, y: 2, g: ["..555544..", ".56555444.", "5655554443", "5555544443", "5555444443", "5554444433", "5544444433", "5444444333", "4444443333", "4333333332"] },
        plow: { m: "steel", x: 5, y: 12, g: ["554433"] },
        glass: { m: "gem", x: 4, y: 4, g: ["655.4443", "554.4433", "544.4333"], bare: true },
        stripe: { m: "paper", x: 3, y: 8, g: ["5555544444"], bare: true },
        lamps: { m: "gold", x: 4, y: 9, g: ["55....44", "54....43"], bare: true },
      },
      play: [s(80, 0, 1), s(70, 0, 0, true, 1), s(70, 0, -1, true), s(70, 1, 0, true, 1), s(70, 0, 0, true), s(70, 0, -1, true, 1), s(70, -1, 0, true), s(70, 0, 0, true, 1), s(70, 0, -1, true), s(70, 0, 0, true, 1), s(90, 0, 1)],
    };
  })(),
  fuel: (() => {
    const read = (t: number, n: number, dx = 0): Step => [t, { digits: { g: [["333.33", "", "33"], ["33.333", "", "3333"], ["3.33.3", "", "33333"]][n % 3] }, body: { dx }, drop: none }];
    return {
      label: "Fuel",
      parts: {
        hose: { m: "coal", x: 10, y: 4, g: ["33.", "..3", "..3", "..3", "..3", "..3", "3.3", "3.3", ".3."], bare: true },
        body: { m: "leaf", x: 2, y: 2, g: ["56555444", "55554443", "55544443", "55444443", "55444443", "55444433", "55444433", "54444433", "54444333", "54444333", "44443333"] },
        foot: { m: "steel", x: 1, y: 13, g: ["5555544443"] },
        nozzle: { m: "steel", x: 11, y: 3, g: ["55", "43"] },
        panel: { m: "paper", x: 3, y: 4, g: fill(6, 4, 5), bare: true }, digits: { m: "coal", x: 3, y: 5, g: ["333.33", "", "33"], bare: true },
        drop: { m: "gold", x: 4, y: 9, g: [".54.", "5443", "4433"], bare: true },
      },
      play: [[80, { nozzle: { dy: 1 } }], read(70, 1), read(70, 2, 1), read(70, 0), read(70, 1, 1), read(70, 2), read(70, 0, 1), read(70, 1), [80, { drop: { y: 7, g: ["5", "4"], x: 5 } }], [90, { drop: { y: 8 } }], [90, { drop: { y: 10, g: ["5544", "4433"] } }]],
    };
  })(),
  dessert: (() => {
    const lean = (t: number, d: number): Step => [t, { cherry: { dx: d }, scoop: { skew: -d }, sprinkles: { dx: Math.round(d / 2) }}];
    return {
      label: "Dessert",
      parts: {
        cone: { m: "copper", x: 4, y: 9, g: ["55554443", "55554443", ".555443.", "..5443..", "...43..."] },
        waffle: { m: "clay", x: 5, y: 10, g: ["3..3.3", ".33.3.", "..33.."], bare: true },
        scoop: { m: "pink", x: 3, y: 4, g: ["..565544..", ".56555443.", "5655544443", "5554444433", "4544444333", "4..44..33."] },
        drip: { m: "pink", x: 12, y: 9, g: [], bare: true },
        cherry: { m: "ruby", x: 7, y: 2, g: ["54", "43"] },
        sprinkles: { m: "gem", x: 5, y: 6, g: ["..4...", "4...4.", "..4..4"], bare: true },
      },
      play: [lean(80, 0), lean(80, 1), lean(90, 2), lean(80, 1), lean(80, -1), lean(90, -2), lean(80, -1), lean(80, 1), lean(80, 0), [80, { drip: { g: ["4"] } }], [80, { drip: { g: ["4", "4"], dy: 1 } }], [80, { drip: { g: ["4"], dy: 4 } }]],
    };
  })(),
  drink: (() => {
    const cup = ["5555555444", "5555554443", ".55555443.", ".55554443.", ".55554443.", ".55544443.", "..555443..", "..554443..", "..444333.."];
    const level = (t: number, n: number, bend = 0): Step => [t, { soda: { y: 6 + n, g: ["45444443", ".444443.", ".444433.", ".444433.", ".444433.", "..4433.."].slice(n) }, straw: { dx: bend } }];
    return {
      label: "Drink",
      parts: {
        straw: { m: "ruby", x: 8, y: 1, g: ["..555", "..4..", ".5...", ".4..."] },
        cup: { m: "steel", x: 3, y: 5, g: cup },
        soda: { m: "gold", x: 4, y: 6, g: ["45444443", ".444443.", ".444433.", ".444433.", ".444433.", "..4433.."], bare: true },
        ice: { m: "paper", x: 5, y: 7, g: ["55....", "54..5.", "....54"], bare: true },
        lemon: { m: "leaf", x: 2, y: 2, g: [".554.", "56544", "55443", ".443."] },
      },
      play: [level(90, 0, 1), level(110, 1), level(110, 2, 1), level(110, 3), level(110, 4, 1), level(130, 5), level(90, 3), level(90, 1), level(90, 0)].map(([t, p], i): Step => [t, { ...p, ice: { dy: [0, 1, 2, 3, 4, 4, 3, 1, 0][i] } }]),
    };
  })(),
  sport: (() => {
    const skin: Part = { m: "paper", x: 2, y: 2, g: ball(12) };
    const patch: Part = { m: "coal", x: 2, y: 2, g: ["....2222....", ".....22.....", ".2........2.", "11........11", "11...11...11", "....1111....", "....1111....", ".....11.....", "............", "..11....11..", "..11....11..", "............"], bare: true };
    const hop = (t: number, dy: number, deg: number): Step => [t, { skin: { dy }, patch: { ...turn(patch, deg, 7.5, 7.5), dy } }];
    return { label: "Sport", parts: { skin, patch }, play: [hop(80, 1, 0), hop(60, -1, 30), hop(70, -3, 60), hop(90, -4, 85), hop(70, -3, 115), hop(60, -1, 145), hop(80, 1, 180), hop(60, -1, 210), hop(90, -2, 240), hop(60, -1, 270), hop(80, 1, 300), hop(80, 0, 330)] };
  })(),
  listen: (() => {
    const note = (x: number, y: number): Pose => ({ x, y, g: [".44", ".4.", "44."] });
    const bob = (t: number, dy: number, more: Poses = {}): Step => [t, { band: { dy }, left: { dy }, right: { dy }, ...more }];
    return {
      label: "Listen",
      parts: {
        band: { m: "steel", x: 2, y: 2, g: ["...555444...", ".5554444433.", "554......433", "54........43", "54........33", "54........33"] },
        left: { m: "ruby", x: 2, y: 8, g: [".55", "655", "554", "554", "544", ".43"] }, right: { m: "ruby", x: 11, y: 8, g: ["54.", "544", "443", "443", "433", "32."] },
        note: { m: "sapphire", x: 6, y: 8, g: [], bare: true }, note2: { m: "gold", x: 6, y: 8, g: [], bare: true },
      },
      play: [bob(80, 1), bob(90, 0, { note: note(6, 11) }), bob(90, -1, { note: note(6, 9) }), bob(90, 1, { note: note(7, 7) }), bob(90, 0, { note: note(6, 5), note2: note(7, 11) }), bob(90, -1, { note2: note(6, 9) }), bob(90, 1, { note2: note(7, 7) }), bob(90, 0, { note2: note(6, 5) }), bob(90, -1), bob(90, 1)],
    };
  })(),
  phone: (() => {
    const buzz = (t: number, dx: number, pop?: Pose): Step => [t, { body: { dx }, screen: { dx }, apps: { dx }, apps2: { dx }, apps3: { dx }, home: { dx }, toast: pop ?? none, wave: dx ? { g: fill(1, 3, "4............4") } : none }];
    const toast: Pose = { g: ["55555", "53335", "44444"] };
    return {
      label: "Phone",
      parts: {
        wave: { m: "sapphire", x: 1, y: 5, g: [], bare: true },
        body: { m: "steel", x: 4, y: 1, g: ["65555443", ...fill(1, 11, "54444433"), "43333332"] },
        screen: { m: "sapphire", x: 5, y: 2, g: ["444433", "443333", "433333", "433333", "333333", "333332", "333332", "333322", "332222"], bare: true },
        apps: { m: "trim", x: 6, y: 3, g: ["55", "44"], bare: true }, apps2: { m: "paper", x: 6, y: 6, g: ["55", "44"], bare: true }, apps3: { m: "pink", x: 9, y: 3, g: ["5", "5", ".", "5", "5"], bare: true },
        home: { m: "coal", x: 7, y: 12, g: ["11"], bare: true },
        toast: { m: "paper", x: 5, y: 3, g: [], bare: true },
      },
      play: [buzz(60, 1), buzz(60, -1), buzz(60, 1), buzz(60, -1), buzz(80, 0, { g: ["55555"], y: 2 }), buzz(80, 0, { ...toast, y: 2 }), buzz(260, 0, toast), buzz(80, 0, { ...toast, y: 2 }), buzz(80, 0, { g: ["55555"], y: 2 })],
    };
  })(),
  work: (() => {
    const lift = (t: number, n: number, sheet: number): Step => [t, { grip: { dy: -n }, lid: { dy: -n }, clasp: n ? none : {}, sheet: sheet ? { dy: -sheet, g: ["55555554", "51111154", "55555554"] } : none }];
    return {
      label: "Work",
      parts: {
        grip: { m: "clay", x: 5, y: 2, g: ["555443", "5....3"] },
        lid: { m: "copper", x: 2, y: 4, g: ["565555554443", "555555444443", "554444444433", "444444433333"] },
        sheet: { m: "paper", x: 4, y: 7, g: [], bare: true },
        box: { m: "copper", x: 2, y: 8, g: ["555554444433", "544444444433", "544444444333", "544444443333", "433333333332"] },
        clasp: { m: "trim", x: 7, y: 7, g: ["54", "43"] },
      },
      play: [[80, { all: { dy: 1 } }], [80, { clasp: { dy: 1 } }], lift(70, 1, 0), lift(80, 2, 1), lift(80, 2, 2), lift(200, 2, 2), lift(80, 2, 1), lift(70, 1, 0), [80, { all: { dy: 1 } }], [70, { clasp: { g: ["66", "65"] } }]],
    };
  })(),
  laundry: (() => {
    const wet = (turnBy: number) => plot(6, 6, (x, y) => {
      const dx = x - 2.5, dy = y - 2.5; if (Math.hypot(dx, dy) > 3.1) return ".";
      const a = (Math.atan2(dy, dx) * 180) / Math.PI + 360 + turnBy; return a % 180 < 70 ? 3 : ".";
    });
    const s = (t: number, deg: number, dx: number): Step => [t, { all: { dx }, cloth: { g: wet(deg) }, light: { g: ["66"] } }];
    return {
      label: "Laundry",
      parts: {
        body: { m: "paper", x: 2, y: 2, g: ["555555555554", "555555555554", "444444444443", ...fill(1, 8, "555555555554"), "444444444443"] },
        dial: { m: "ruby", x: 11, y: 2, g: ["54", "43"], bare: true }, light: { m: "leaf", x: 3, y: 3, g: ["33"], bare: true },
        ring: { m: "steel", x: 4, y: 5, g: ball(8).map((row) => row.replace(/[2-6]/g, "0")), bare: true },
        glass: { m: "gem", x: 5, y: 6, g: ball(6), bare: true },
        cloth: { m: "pink", x: 5, y: 6, g: wet(0), bare: true },
      },
      play: [[80, { dial: { dy: 1 } }], ...[-30, -60, -100, -145, -195, -245, -295, -345, -390, -430].map((deg, i) => s(70, deg, [0, 0, 1, -1, 1, -1, 1, -1, 0, 0][i])), [140, { light: { g: ["66"] } }]],
    };
  })(),
  art: (() => {
    const dab = (t: number, dx: number, dy: number, more: Poses = {}): Step => [t, { stick: { dx, dy }, tip: { dx, dy }, ...more }];
    return {
      label: "Art",
      parts: {
        board: { m: "copper", x: 2, y: 4, g: ["...555544...", ".5555554444.", "555555554443", "555555554443", "555555544443", "55555544443.", "5555544433..", ".55544443...", "...444433..."] },
        hole: { m: "clay", x: 8, y: 9, g: ["11", "11"], bare: true },
        p1: { m: "ruby", x: 3, y: 7, g: ["54", "43"], bare: true }, p2: { m: "gold", x: 5, y: 5, g: ["54", "43"], bare: true }, p3: { m: "leaf", x: 8, y: 5, g: ["54", "43"], bare: true }, p4: { m: "sapphire", x: 5, y: 10, g: ["54", "43"], bare: true },
        stick: { m: "amethyst", x: 9, y: 2, g: ["....5", "...54", "..54.", ".54.."] },
        tip: { m: "ruby", x: 7, y: 6, g: [".54", "543", "43."], bare: true },
      },
      play: [dab(70, 1, -1), dab(80, -1, -2), dab(80, -3, 0), dab(90, -4, 1, { p1: { x: 3, y: 7, g: ["55", "55"] } }), dab(80, -3, 0), dab(80, -1, -2, { tip: { dx: -1, dy: -2, m: "gold" } }), dab(90, -2, -1, { tip: { dx: -2, dy: -1, m: "gold" } }), dab(80, 0, -2, { tip: { dx: 0, dy: -2, m: "leaf" } }), dab(90, 1, -1, { tip: { dx: 1, dy: -1, m: "leaf" } }), dab(80, 0, -1)],
    };
  })(),
  study: (() => {
    const toss = (t: number, dy: number, tail: number): Step => [t, { cap: { dy }, top: { dy }, cord: { dy, g: [["4", "4", "4", "5", "5"], ["4", ".4", ".4", "..5"], ["444", "...5"]][tail] }, knob: { dy } }];
    return {
      label: "Study",
      parts: {
        cap: { m: "sapphire", x: 4, y: 8, g: ["54444433", "54444433", "54444333", ".443332."] },
        top: { m: "sapphire", x: 1, y: 3, g: ["......55......", "....556544....", "..5566554444..", "56555555444443", "..5554444433..", "....444433....", "......33......"] },
        knob: { m: "trim", x: 7, y: 6, g: ["54"], bare: true },
        cord: { m: "trim", x: 13, y: 7, g: ["4", "4", "4", "5", "5"], bare: true },
      },
      play: [toss(80, 1, 0), toss(70, -1, 0), toss(70, -3, 0), toss(80, -4, 0), toss(110, -4, 1), toss(80, -3, 2), toss(70, -1, 2), toss(80, 1, 1), toss(80, 0, 0), [70, { top: { shine: 5 } }], [70, { top: { shine: 9 } }], [70, { top: { shine: 13 } }]],
    };
  })(),
  camp: (() => {
    const door = (n: number, m: Pose["m"] = "coal"): Poses => ({ gap: n ? { m, g: plot(6, 7, (x, y) => (Math.abs(x - 2.5) <= Math.min(n, 0.5 + y / 2.4) ? (m === "coal" ? 1 : 4) : ".")) } : none });
    return {
      label: "Camp",
      parts: {
        pole: { m: "clay", x: 7, y: 1, g: ["3", "3"], bare: true }, flag: { m: "ruby", x: 8, y: 1, g: ["54", "4."], bare: true },
        tent: { m: "leaf", x: 1, y: 3, g: plot(14, 10, (x, y) => { const d = Math.abs(x - 6.5); return d > 0.6 + y * 0.66 ? "." : y === 9 ? 3 : x < 7 ? (d > y * 0.66 - 1.2 ? 5 : 4) : d > y * 0.66 - 1.2 ? 2 : 3; }) },
        gap: { m: "coal", x: 5, y: 6, g: plot(6, 7, (x, y) => (Math.abs(x - 2.5) <= 0.5 + y / 2.4 ? 1 : ".")), bare: true },
      },
      play: [[80, door(2)], [80, door(1)], [160, door(0)], [80, door(1, "gold")], [80, door(2, "gold")], [100, { ...door(3, "gold"), flag: { g: ["5.", "44"] } }], [100, { ...door(3, "gold"), flag: { g: ["54", "4."] } }], [100, { ...door(3, "copper"), flag: { g: ["5.", "44"] } }], [100, { ...door(3, "gold") }], [80, door(2)]],
    };
  })(),
  party: (() => {
    const cord = [["3", ".3", ".3", "3"], [".3", "3", "3", ".3"], [".3", ".3", "3", "3"]];
    const f = (t: number, dx: number, dy: number, c: number): Step => { const p = { dx, dy }; return [t, { back: { dx: -dx, dy: Math.round(dy / 2) }, backCord: { dx: -dx, dy: Math.round(dy / 2) }, skin: p, knot: p, cord: { ...p, g: cord[c] } }]; };
    return {
      label: "Party",
      parts: {
        backCord: { m: "clay", x: 11, y: 10, g: [".3", "3", "3", "3"], bare: true },
        back: { m: "gem", x: 8, y: 4, g: [".5544.", "565444", "554443", "544433", "444333", ".4433."] },
        cord: { m: "clay", x: 5, y: 11, g: cord[0], bare: true },
        skin: { m: "ruby", x: 2, y: 2, g: ["..5554..", ".566544.", "56655444", "55554443", "55544443", ".544443.", ".444433.", "..4433.."] },
        knot: { m: "ruby", x: 5, y: 10, g: ["43"] },
      },
      play: [f(90, 0, 1, 1), f(90, 0, 0, 2), f(100, 1, -1, 0), f(110, 1, -2, 1), f(120, 0, -3, 2), f(110, -1, -2, 0), f(110, -1, -1, 1), f(100, 0, 0, 2), [70, { skin: { shine: 4 } }], [70, { skin: { shine: 8 } }]],
    };
  })(),
  savings: (() => {
    const coin = (y: number): Poses => ({ coin: { y, g: ["564", "543", "432"] } });
    const push = { body: { dy: 1 }, snout: { dy: 1 }, eye: { dy: 1 }, holes: { dy: 1 }, slot: { dy: 1 }, ear: { dy: 1 } };
    return {
      label: "Savings",
      parts: {
        coin: { m: "gold", x: 6, y: -1, g: ["564", "543", "432"], clip: true },
        legs: { m: "pink", x: 3, y: 12, g: ["43...43", "32...32"] },
        body: { m: "pink", x: 1, y: 4, g: ["...55555444..", "..5665554444.", ".566555544444", ".555555444443", "3555554444443", ".554444444433", ".54444444433.", "..444444333.."] },
        snout: { m: "pink", x: 12, y: 8, g: ["54", "43", "43"] },
        ear: { m: "pink", x: 9, y: 3, g: ["54", "43"] },
        eye: { m: "coal", x: 10, y: 6, g: ["1", "1"], bare: true }, holes: { m: "clay", x: 13, y: 9, g: ["2"], bare: true }, slot: { m: "coal", x: 5, y: 4, g: ["1111"], bare: true },
      },
      play: [[80, coin(-3)], [70, coin(-1)], [70, coin(1)], [60, { coin: { y: 2, g: ["564"] } }], [80, { coin: none, ...push }], [80, { coin: none, all: { dy: -1 } }], [80, { coin: none, eye: { g: [".", "1"] } }], [80, { coin: none, all: { dx: 1 } }], [80, { coin: none, all: { dx: -1 } }], [90, { coin: none }], [80, coin(-4)]],
    };
  })(),
  news: (() => {
    const flip = (t: number, w: number, lines: number): Step => [t, { turn: w ? { g: fill(w, 11, 5) } : none, head: w > 6 ? none : { g: ["11111111", "11111111"].map((row) => row.slice(w)), dx: w }, text: { g: [["222", "...", "22.", "...", "222", "..."], ["22.", "...", "222", "...", "22.", "..."]][lines % 2] } }];
    return {
      label: "News",
      parts: {
        roll: { m: "steel", x: 11, y: 5, g: ["554", "443", "443", "443", "443", "443", "443", "443", "332"] },
        sheet: { m: "paper", x: 2, y: 2, g: [...fill(1, 11, "5555555554"), "4444444443"] },
        head: { m: "coal", x: 3, y: 3, g: ["11111111", "11111111"], bare: true },
        photo: { m: "gem", x: 3, y: 6, g: ["4443", "4433", "3332"], bare: true }, sun: { m: "ruby", x: 4, y: 7, g: ["54"], bare: true },
        text: { m: "steel", x: 8, y: 6, g: ["222", "...", "22.", "...", "222", "..."], bare: true }, foot: { m: "steel", x: 3, y: 10, g: ["2222", "", "222222"], bare: true },
        turn: { m: "bone", x: 2, y: 2, g: [], bare: true },
      },
      play: [[80, { all: { dy: 1 } }], [70, { all: { dy: -1 } }], flip(70, 2, 0), flip(70, 5, 0), flip(70, 8, 0), flip(80, 10, 1), flip(70, 6, 1), flip(70, 3, 1), flip(120, 0, 1), [90, { photo: { m: "gold" } }], [90, { photo: { m: "leaf" } }]],
    };
  })(),
  print: (() => {
    const full = ["55555554", "51111154", "55555554", "51111554", "44444443"];
    const out = (t: number, n: number, dx = 0): Step => [t, { page: n ? { y: 9, g: full.slice(5 - n) } : none, feed: { y: 1 + n, g: ["55555554", "55555554", "55555554", "55555554", "55555554"].slice(n) }, body: { dx }, light: { m: "gold", dx, g: [n % 2 ? "6" : "4"] }, slot: { dx } }];
    return {
      label: "Print",
      parts: {
        feed: { m: "paper", x: 4, y: 2, g: ["55555554", "55555554", "55555554", "55555554"] },
        body: { m: "steel", x: 2, y: 5, g: ["565555555444", "555555544443", "554444444433", "544444444433", "433333333332"] },
        slot: { m: "coal", x: 3, y: 8, g: ["1111111111"], bare: true }, light: { m: "leaf", x: 11, y: 6, g: ["5"], bare: true },
        page: { m: "paper", x: 4, y: 9, g: full },
      },
      play: [out(80, 0), out(80, 1, 1), out(80, 2, -1), out(80, 3, 1), out(80, 4, -1), out(100, 5), [80, { page: { dy: 1 } }], [120, {}]],
    };
  })(),
  alarm: (() => {
    const ring = (t: number, i: number): Step => [t, { all: { dx: i % 2 ? 1 : -1, dy: i % 3 === 0 ? -1 : 0 }, hammer: { dx: i % 2 ? 1 : -1 }, waves: { g: i % 2 ? ["4................4", "", "4................4"] : [".4..............4.", "", ".4..............4."] } }];
    return {
      label: "Alarm",
      parts: {
        waves: { m: "gold", x: -1, y: 1, g: [], bare: true },
        feet: { m: "clay", x: 3, y: 12, g: ["54......43", "43......32"] },
        bellL: { m: "gold", x: 2, y: 2, g: ["655.", "554.", "54.."] }, bellR: { m: "gold", x: 10, y: 2, g: [".554", ".443", "..32"] },
        hammer: { m: "steel", x: 7, y: 1, g: ["54", "43"], bare: true },
        rim: { m: "sapphire", x: 3, y: 4, g: ball(10) }, face: { m: "paper", x: 4, y: 5, g: ["..5555..", ".555555.", "55555555", "55555555", "55555555", "55555554", ".555554.", "..5544.."], bare: true },
        hands: { m: "coal", x: 7, y: 6, g: ["1..", "1..", "1..", "111"], bare: true },
      },
      play: [ring(60, 0), ring(60, 1), ring(60, 2), ring(60, 3), ring(60, 4), ring(60, 5), [220, {}], ring(60, 0), ring(60, 1), ring(60, 2), ring(60, 3), ring(60, 4), ring(60, 5)],
    };
  })(),
  premium: (() => {
    const hop = (t: number, dy: number, more: Pose = {}): Step => [t, { crown: { dy, ...more }, tips: { dy }, band: { dy }, gems: { dy }, gem: { dy } }];
    return {
      label: "Premium",
      parts: {
        crown: { m: "gold", x: 2, y: 4, g: ["5....54....4", "55...54...44", "555.5544.444", "565555444443", "565554444433", "555444444333", "544444443333"] },
        band: { m: "gold", x: 3, y: 12, g: ["5555544443"] },
        tips: { m: "ruby", x: 2, y: 2, g: ["54...54...54", "43...43...43"], bare: true },
        gem: { m: "gem", x: 7, y: 8, g: ["54", "43"], bare: true }, gems: { m: "ruby", x: 4, y: 9, g: ["4......4"], bare: true },
      },
      play: [hop(80, 1), hop(70, -1), hop(90, -2), hop(70, -1), hop(80, 1), ...[3, 6, 9, 12, 15].map((shine) => hop(65, 0, { shine })), [80, { gem: { g: ["66", "66"] } }], [90, { gem: { x: 6, y: 7, g: [".66.", "6666", "6666", ".66."] } }], [80, { gem: { g: ["66", "65"] } }]],
    };
  })(),
};
