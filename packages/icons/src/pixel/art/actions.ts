import { basics } from "./basics";
import { bits, block, box, CROSS, d, disc, geo, geoPart, geoPose, hoop, light, mirror, off, PAGE, pane, PLUS, q, ray, RIGHT, rot, rows, s, sprite, squash, swap, TICK, tl, upend, wipe, x, type Key, type Sprite } from "./kit";
import type { Material, Part } from "../types";

const folder = (m: Material) => Object.fromEntries(Object.entries(basics.folder.parts).map(([name, part]) => [name, name === "sheet" ? part : { ...part, m }]));
const badge = (m: Material, sign: string, x = 8, y = 8): Record<string, Part> => ({ badge: disc(m, x, y, 7), sign: d("paper", x + 1, y + 1, sign) });
const user = basics.user.parts;
const HEAD = "body head hair eyes";
const eye = { white: s("paper", 2, 4, "...######.../.##########./############/############/############/############/.##########./...######..."), iris: d("sapphire", 5, 5, ".####./######/######/######/######/.####."), pupil: d("coal", 7, 7, "11/11"), glint: d("paper", 6, 6, "5") };
const shut = "############/.##########.";
const speaker = s("sapphire", 2, 3, "....###/...####/..#####/#######/#######/#######/#######/..#####/...####/....###");
const bar = s("ruby", 2, 2, "##........../###........./.###......../..###......./...###....../....###...../.....###..../......###.../.......###../........###./.........###/..........##");
const cross = (deg: number, long = 5.6) => geo(deg, (u, v) => Math.max(Math.abs(u), Math.abs(v)) < long && Math.min(Math.abs(u), Math.abs(v)) < 2);
const two = { r: 4.9, thick: 2, head: 3 };
const corner = "#####/#####/##.../##.../##...";
const door = (x: number) => ({ frame: box("clay", x, 2, 6, 12, 0), hall: pane("gold", x + 1, 3, 4, 11, 4), leafy: s("sapphire", x + 1, 3, "####/####/####/####/####/####/####/####/####/####/####"), knob: d("gold", x + 3, 8, "5") });
const small = "...#.../...##../######./#######/######./...##../...#...";

export const actions: Record<string, Sprite> = {
  copy: sprite(
    { back: box("sapphire", 2, 2, 8, 9), front: box("paper", 5, 5, 9, 9), text: d("sapphire", 7, 7, "33333/...../33333/...../333"), flash: off("gem") },
    () => tl(70, { "front text": [[-1, -1], [-2, -2], [-3, -3], [-3, -3], [-4, -3], [-2, -1], [0, 1], [1, 1], [0, 0]], flash: [0, 0, 0, bits(5, 1, 1, 11, 1, 1, 12), bits(4, 0, 0, 12, 0, 0, 13), 0], back: [0, 0, 0, [1, 1], 0, [-1, -1], 0] }, { 3: 130 })
  ),
  save: sprite(
    { body: s("amethyst", 2, 2, "##########../###########./############/############/############/############/############/############/############/############/############/############"), shutter: d("steel", 4, 2, "555554/511443/511443/444433"), label: pane("paper", 4, 8, 8, 6, 5), text: d("amethyst", 5, 9, "333333/....../3333"), tick: off("leaf") },
    () => {
      const t = d("leaf", 5, 9, "....33/...33./33.33./.333../..3...").g;
      return tl(75, { all: [-1, 1, 0, 0, 0, 0, 0, -1, 1, 0], shutter: [0, [2, 0], [3, 0], [3, 0], [1, 0], 0], text: [null, null, q("33"), q("3333"), q("333333"), q("333333/....../3333"), null, null, null, null], tick: [0, 0, 0, 0, 0, 0, { x: 5, y: 8, g: t.map((r) => r.slice(0, 3)) }, { x: 5, y: 8, g: t }, { x: 5, y: 8, g: t }, { x: 5, y: 8, g: t }] }, { 9: 300 });
    }
  ),
  upload: sprite(
    { cloud: s("paper", 1, 3, ".....####...../...########.../..##########../.############./##############/##############/.############."), arrow: { ...s("sapphire", 5, 6, "..##../.####./######/..##../..##../..##../..##../..##.."), clip: true } },
    () => tl(65, { arrow: [1, 1, -1, -4, -8, -13, null, 9, 6, 3, 1, -1], cloud: [1, 1, 0, -1, -1, 0, 1, 0, 0, 0, 0, 1] })
  ),
  link: sprite(
    { a: s("sapphire", 2, 7, ".######./##....##/#......#/#......#/##....##/.######."), b: s("gem", 6, 3, ".######./##....##/#......#/#......#/##....##/.######."), over: s("sapphire", 8, 9, "#/#"), spark: off("gold") },
    () => tl(70, { "a over": [[-1, 1], [-2, 2], [-2, 2], [-1, 1], [1, -1], 0, [0, -1], 0], b: [[1, -1], [2, -2], [2, -2], [1, -1], [-1, 1], 0, [0, -1], 0], spark: [0, 0, 0, 0, bits(5, 4, 3, 11, 12, 3, 4), bits(5, 2, 2, 13, 13, 2, 4, 13, 11), bits(3, 1, 1, 14, 14)] }, { 2: 140 })
  ),
  paste: sprite(
    { board: box("copper", 2, 3, 12, 11), sheet: { ...box("paper", 4, 5, 8, 8, 0), bare: true }, text: d("sapphire", 5, 7, "333333/....../333333/....../333"), clip: s("steel", 5, 1, ".####./######/######") },
    (p) => tl(70, { "sheet text": [null, null, { ...rows(p.sheet, -2), y: -3 }, -6, -3, 1, 0, 0], text: [null, null, null, -6, -3, 1, 0], clip: [-1, -2, -2, -2, -1, 1, 0], board: [0, 0, 0, 0, 0, 1, 0], all: [0, 0, 0, 0, 0, 0, 1, 0] })
  ),
  cut: sprite(
    { blades: s("steel", 3, 1, "#........#/##......##/.##....##./..##..##../..##..##../...####.../....##..../....##...."), rings: s("ruby", 3, 9, ".##....##./#..#..#..#/#..#..#..#/#..#..#..#/.##....##."), snip: off("paper") },
    () => {
      const shutB = q("....##..../....##..../....##..../....##..../....##..../....##..../....##..../....##...."), mid = q("..#....#../..##..##../..##..##../...####.../...####.../....##..../....##..../....##...."), in1 = q("..##..##../.#..##..#./.#..##..#./.#..##..#./..##..##..");
      const up = (o: object, dy: number) => ({ ...o, dy });
      return tl(65, { blades: [mid, shutB, mid, up(q("#........#/##......##/.##....##./..##..##../..##..##../...####.../....##..../....##...."), -1), up(mid, -1), up(shutB, -1), up(mid, -1), [0, -1], mid, shutB, mid], rings: [0, in1, 0, -1, -1, up(in1, -1), -1, -1, 0, in1, 0], snip: [0, bits(5, 5, 1, 10, 0), bits(5, 4, 3, 11, 2), bits(4, 3, 6, 12, 5), bits(3, 3, 9, 12, 8), bits(5, 5, 0, 10, 1), bits(5, 4, 2, 12, 3), bits(4, 3, 5, 13, 6), bits(3, 2, 8, 13, 9), bits(5, 5, 1, 10, 0), bits(4, 4, 4, 11, 3)] });
    }
  ),
  archive: sprite(
    { doc: { ...off("paper"), x: 5, y: -2, bare: false }, body: box("copper", 3, 7, 10, 7), slot: d("clay", 6, 9, "1111/1111"), lid: box("copper", 2, 4, 12, 3) },
    (p) => tl(75, { lid: [1, -1, ...x(1, -3), ...rot(p.lid, [-12, -22, -22, -12], 3, 6, { dy: -2 }), 1, 0], doc: [null, null, null, ...[-1, 2, 5, 8].map((dy) => q(block(6, 6, 0), { dy }))], all: [0, 0, 0, 0, 0, 0, 0, 1, 0, 0] })
  ),
  attach: sprite(
    { page: box("paper", 4, 4, 9, 10), text: d("steel", 7, 8, "33333/...../33333/...../333"), clip: d("sapphire", 5, 1, ".444./4...3/4.4.3/4.4.3/4.4.3/4.4.3/..4.3/...33") },
    () => tl(70, { clip: [-2, -4, -5, -5, -2, 1, 0, 0], page: [0, 0, 0, 0, 0, 1, 1, { skew: 1 }, { skew: -1 }, { skew: 1 }], text: [0, 0, 0, 0, 0, 1, 1, 0] }, { 3: 130 })
  ),
  document: sprite(
    { page: s("paper", 3, 2, PAGE), a: d("sapphire", 5, 5, "333"), b: d("steel", 5, 7, "333333"), c: d("steel", 5, 9, "33333"), e: d("steel", 5, 11, "3333") },
    () => tl(60, { page: [1, -1, 0], a: [null, null, "3", "33", "333"], b: [null, null, null, null, null, "33", "3333", "333333"], c: [...x(8, null), "33", "3333", "33333"], e: [...x(11, null), "33", "3333"] })
  ),
  newfolder: sprite({ ...folder("gold"), ...badge("leaf", PLUS) }, (p) => {
    const open = { y: 8, g: ["655555555555", "554444444443", "544444444433", "444444444333", "443333333322"] };
    return tl(75, { front: [1, 0, open, open, open, 0, 1, 0], sheet: [0, 0, -2, -4, -2, 0], badge: [null, null, null, null, null, squash(p.badge, 0.5, 0.5), { ...p.badge, x: 7, y: 7, g: disc("leaf", 0, 0, 9).g }, 0, 0], sign: [null, null, null, null, null, null, q(PLUS), q(CROSS), q(PLUS)] });
  }),
  share: sprite(
    { wires: d("steel", 4, 4, "......33/....33../..33..../33....../33....../..33..../....33../......33"), a: disc("sapphire", 1, 6, 4), b: disc("gem", 11, 1, 4), c: disc("amethyst", 11, 11, 4), up: off("gold"), down: off("gold") },
    (p) => tl(70, { a: [squash(p.a, 1.5, 1.5), 0, squash(p.a, 1.5, 1.5), 0], up: [null, ...[[5, 6], [7, 5], [9, 4], [10, 3]].map(([a, b]) => q("66/66", { x: a, y: b })), null], down: [null, null, null, ...[[5, 8], [7, 9], [9, 10], [10, 11]].map(([a, b]) => q("66/66", { x: a, y: b })), null], b: [0, 0, 0, 0, 0, squash(p.b, 1.5, 1.5), 0, 0, 0], c: [...x(7, 0), squash(p.c, 1.5, 1.5), 0] })
  ),
  reply: sprite({ arrow: s("amethyst", 2, 3, "....#......./...##......./..###......./.########.../##########../.##########./..###...####/...##.....###/....#......##/...........##"), wind: off("sapphire") }, () =>
    tl(65, { arrow: [[1, 1], [2, 1], [3, 0], [0, 0], [-3, -1], [-2, 0], [1, 0], 0], wind: [0, 0, 0, q("4444", { x: 11, y: 5 }), q("4444../....../..4444", { x: 10, y: 5 }), q("33..../....../...33", { x: 11, y: 5 }), 0] }, { 2: 110 })
  ),
  inbox: sprite(
    { letter: box("paper", 4, 3, 8, 6, 0), seal: d("ruby", 7, 5, "43/32"), tray: s("sapphire", 2, 8, "###......###/####....####/############/############/############/############") },
    () => tl(70, { letter: [-3, -6, -10, -10, -7, -3, 1, 2, 0], seal: [-3, -6, null, null, -7, -3, 1, 2, 0], tray: [0, 0, 0, 0, 0, 0, 1, 1, 0], all: [0, 0, 0, 0, 0, 0, 0, 0, -1, 0] })
  ),
  contacts: sprite(
    { tabs: d("gold", 13, 4, "44/43/../../../../.."), tab2: d("leaf", 13, 7, "44/33"), tab3: d("ruby", 13, 10, "44/33"), book: box("amethyst", 3, 2, 10, 12), rings: d("steel", 2, 4, "655/.../.../655/.../.../655"), card: pane("paper", 6, 4, 6, 8, 5), head: d("copper", 8, 5, "44/43"), bust: d("sapphire", 7, 8, ".44./4444/4433") },
    () => {
      const who = (a: Material, b: Material, dx = 0): Record<string, Key> => ({ head: { m: a, dx }, bust: { m: b, dx } });
      const seq = [who("copper", "sapphire", 1), who("clay", "ruby", -1), who("clay", "ruby"), who("clay", "ruby"), who("bone", "leaf", 1), who("bone", "leaf"), who("bone", "leaf"), who("copper", "sapphire", -1)];
      return tl(90, { head: seq.map((k) => k.head), bust: seq.map((k) => k.bust), tabs: [0, 0, 0, 0, 0, 0, [1, 0], [1, 0]], tab2: [[1, 0], [1, 0], [1, 0]], tab3: [0, 0, 0, [1, 0], [1, 0], [1, 0]] });
    }
  ),
  invite: sprite({ ...user, ...badge("leaf", PLUS) }, (p) =>
    tl(75, { [HEAD]: [1, 0, -1, -1, 0, 0], badge: [null, null, null, squash(p.badge, 0.5, 0.5), { x: 7, y: 7, g: disc("leaf", 0, 0, 9).g }, 0, 0, 0], sign: [null, null, null, null, q(CROSS), q(PLUS), 0], eyes: [0, 0, 0, 0, null, null, 0] })
  ),
  signin: sprite({ frame: door(8).frame, hall: { ...door(8).hall }, arrow: s("leaf", 1, 5, small), jamb: pane("clay", 13, 2, 1, 12, 3) }, () => {
    const cut = (n: number) => q(small.split("/").map((r) => r.slice(0, n)).join("/"));
    return tl(70, { arrow: [[-1, 0], [-2, 0], [1, 0], [3, 0], { ...cut(6), dx: 7 }, { ...cut(3), dx: 10 }, null, null, [-9, 0], [-6, 0], [-3, 0], [1, 0]], hall: [0, 0, 0, 0, { m: "leaf" }, { m: "leaf" }, { m: "leaf" }, 0], jamb: [0, 0, 0, 0, 0, 0, [1, 0], 0] });
  }),
  signout: sprite({ frame: box("clay", 2, 2, 6, 12, 0), hall: pane("gold", 3, 3, 4, 11, 4), arrow: s("ruby", 6, 5, small) }, () =>
    tl(70, { arrow: [[-1, 0], [-2, 0], [2, 0], [6, 0], [11, 0], null, null, q("#/#", { x: 5, y: 7 }), q("..#/###/###/..#", { x: 5, y: 6 }), [-1, 0], [1, 0]], hall: [0, 0, 0, 0, 0, { m: "coal", g: Array(11).fill("1111") }, { m: "coal", g: Array(11).fill("1111") }, 0] }, { 6: 160 })
  ),
  show: sprite({ ...eye, lash: off("sapphire") }, () => {
    const half = q("...######.../############/############/.##########.", { y: 6 });
    return tl(75, { white: [half, q(shut, { y: 8 }), q(shut, { y: 8 }), half, 0, 0, 0, 0, 0], iris: [q("######/######", { y: 7 }), null, null, q("######/######", { y: 7 }), 0, { x: 4, y: 4, g: disc("sapphire", 0, 0, 8).g }, 0, 0], pupil: [0, null, null, 0, 0, { x: 6, y: 6, g: ["1111", "1111", "1111", "1111"] }, 0, 0], glint: [null, null, null, null, 0, q("65/54", { x: 5, y: 5 }), q("65/54"), 0], lash: [0, bits(4, 3, 11, 7, 12, 8, 12, 12, 11), bits(4, 3, 11, 7, 12, 8, 12, 12, 11), 0, bits(4, 3, 2, 7, 1, 8, 1, 12, 2), bits(5, 2, 1, 7, 0, 8, 0, 13, 1)] }, { 2: 160, 5: 140 });
  }),
  hide: sprite({ ...eye, bar }, (p) =>
    tl(70, { bar: [wipe(p.bar, 9), wipe(p.bar, 6), wipe(p.bar, 3), null, null, null, wipe(p.bar, 3), wipe(p.bar, 8), 0, [1, 1], 0], "iris pupil glint": [0, 0, 0, [-2, 0], [-2, 0], [2, 0], [1, 0], 0, 0], all: [0, 0, 0, 0, 0, 0, 0, 0, [1, 0], [-1, 0], 0] }, { 4: 130, 5: 130 })
  ),
  unlock: sprite({ shackle: { ...basics.lock.parts.shackle, y: 1, g: ["..6554..", ".655443.", "65....43", "65....43", "65......", "55......", "55......", "55......"] }, body: { ...basics.lock.parts.body, m: "gold" }, hole: basics.lock.parts.hole }, () => {
    const on = { y: 2, g: basics.lock.parts.shackle.g };
    return tl(70, { shackle: [on, { ...on, dx: 1 }, { ...on, dx: -1 }, on, { ...on, dy: 1 }, -1, 0, 0], "body hole": [0, [1, 0], [-1, 0], 0, 1, 0], hole: [0, 0, 0, q("65/54/43", { m: "gold" }), q("66/66/66", { m: "gold" }), q("66/66/66", { m: "gold" }), 0], body: [0, 0, 0, 0, 0, { shine: 4 }, { shine: 9 }, { shine: 14 }] }, { 0: 130 });
  }),
  add: sprite({ plus: geoPart("leaf", cross(0)), spark: off("gold") }, () =>
    tl(60, { plus: [geoPose(cross(0, 4)), geoPose(cross(0, 3)), geoPose(cross(25, 4)), geoPose(cross(55)), geoPose(cross(95, 6.5)), geoPose(cross(90, 6.5)), geoPose(cross(0, 4.5)), 0], spark: [0, 0, 0, 0, bits(5, 2, 2, 13, 2, 2, 13, 13, 13), bits(5, 1, 1, 14, 1, 1, 14, 14, 14), bits(3, 0, 0, 15, 0, 0, 15, 15, 15)] })
  ),
  remove: sprite({ post: { ...off("ruby"), bare: false }, bar: s("ruby", 2, 6, "############/############/############/############") }, (p) => {
    const post = "####/####/####/####/####/####/####/####/####/####/####/####";
    const fall = (y: number, x = 6) => q(post, { x, y });
    return tl(70, { post: [fall(2), fall(2), fall(1), fall(3), fall(6), fall(10), fall(14), null], bar: [0, 0, -1, 0, 0, 1, squash(p.bar, 1.17, 0.75), squash(p.bar, 0.85, 1.25), 0] }, { 1: 160 });
  }),
  done: sprite({ tick: s("leaf", 2, 3, ".........##./........####/.......#####/##.....####./###...####../####.####.../.########.../..######..../...####...../....##......"), spark: off("gold") }, (p) =>
    tl(55, { tick: [null, wipe(p.tick, 2), wipe(p.tick, 4), wipe(p.tick, 6), wipe(p.tick, 9), 0, [1, -1], -2, 0, { shine: 6 }, { shine: 11 }, { shine: 16 }], spark: [0, 0, 0, 0, 0, bits(5, 14, 2), bits(5, 14, 1, 1, 4, 12, 13), bits(4, 15, 0, 0, 3, 13, 14)] })
  ),
  more: sprite({ a: disc("sapphire", 1, 6, 4), b: disc("amethyst", 6, 6, 4), c: disc("pink", 11, 6, 4) }, (p) =>
    tl(65, { a: [[1, 0], [3, 0], [5, 0], [5, 0], [2, -3], [-1, -1], 0, -3, -1, 0], b: [0, 0, squash(p.b, 1.5, 1.5), squash(p.b, 1.5, 1.5), 1, 0, 0, 0, -3, -1, 0], c: [[-1, 0], [-3, 0], [-5, 0], [-5, 0], [-2, -3], [1, -1], 0, 0, 0, -3, -1] })
  ),
  filter: sprite({ in1: off("ruby"), in2: off("gem"), out: off("gold"), cone: s("amethyst", 2, 3, "############/############/.##########./..########../...######.../....####..../....####..../....####..../.....##....."), rim: d("amethyst", 3, 3, "2222222222") }, () => {
    const b = "56/43", at = (px: number, y: number) => q(b, { x: px, y });
    return tl(75, { in1: [at(4, -1), at(5, 1), at(5, 2), null], in2: [null, at(10, -1), at(9, 1), at(9, 2), null], cone: [0, 0, 0, [1, 0], [-1, 0], [1, 0], [-1, 0], 0, -1], rim: [0, 0, 0, [1, 0], [-1, 0], [1, 0], [-1, 0], 0, -1], out: [null, null, null, null, null, null, at(7, 11), at(7, 13), at(7, 15), null] });
  }),
  sort: sprite({ up: { ...s("sapphire", 2, 2, "..#../.###./#####/.###./.###./.###./.###./.###./.###./.###./.###."), clip: true }, down: { ...s("ruby", 9, 3, ".###./.###./.###./.###./.###./.###./.###./.###./#####/.###./..#.."), clip: true } }, () =>
    tl(60, { up: [1, 2, -3, -9, -15, 13, 8, 3, -1, 0], down: [-1, -2, 3, 9, 15, -13, -8, -3, 1, 0] })
  ),
  adjust: sprite({ rails: d("steel", 2, 4, "444444444444/222222222222/............/............/444444444444/222222222222/............/............/444444444444/222222222222"), a: box("ruby", 4, 3, 3, 4), b: box("leaf", 9, 7, 3, 4), c: box("sapphire", 6, 11, 3, 4) }, () =>
    tl(70, { a: [[1, 0], [3, 0], [5, 0], [6, 0], [6, 0], [5, 0], [3, 0], [1, 0], [-1, 0]], b: [0, [-1, 0], [-3, 0], [-5, 0], [-7, 0], [-7, 0], [-6, 0], [-3, 0], [1, 0], 0], c: [0, 0, [1, 0], [3, 0], [5, 0], [4, 0], [0, 0], [-3, 0], [-4, 0], [-2, 0], [1, 0]] })
  ),
  undo: sprite({ arrow: geoPart("sapphire", hoop(200, -60)) }, () => tl(55, { arrow: [15, 25, 25, -20, -80, -150, -220, -290, -345, -372, -355].map((a) => geoPose(hoop(200 + a, -60 + a))).concat({}) })),
  redo: sprite({ arrow: geoPart("amethyst", hoop(160, 420)) }, () => tl(55, { arrow: [-15, -25, -25, 20, 80, 150, 220, 290, 345, 372, 355].map((a) => geoPose(hoop(160 + a, 420 + a))).concat({}) })),
  pin: sprite({ needle: s("steel", 7, 10, "54/43/43/.3"), head: s("ruby", 4, 2, ".######./.######./..####../..####../..####../.######./########/########"), hit: off("steel") }, (p) =>
    tl(70, { "head needle": [-1, -3, -4, -4, 0, 1, 1, 0], needle: [-1, -3, -4, -4, rows(p.needle, 2), rows(p.needle, 1), rows(p.needle, 1), rows(p.needle, 2), rows(p.needle, 3)], head: [-1, -3, -4, -4, 1, 1, { skew: 1, dy: 1 }, { skew: -1 }, { skew: 1 }], hit: [0, 0, 0, 0, bits(4, 3, 12, 12, 12), bits(4, 1, 11, 14, 11, 2, 13, 13, 13), bits(3, 0, 10, 15, 10)] }, { 3: 140 })
  ),
  menu: sprite({ a: s("sapphire", 2, 3, "############/############"), b: s("sapphire", 2, 7, "############/############"), c: s("sapphire", 2, 11, "############/############") }, (p) => {
    const m = p.b, one = rot(m, [15, 30, 45, 45, 30, 15]), two = rot(m, [-15, -30, -45, -45, -30, -15]);
    return tl(65, { a: [2, 4, ...one, 4, 2, -1], b: [0, 0, ...x(6, null), 0, 0, 0], c: [-2, -4, ...two, -4, -2, 1] }, { 4: 180, 5: 120 });
  }),
  close: sprite({ a: s("ruby", 3, 3, "##......../###......./.###....../..###...../...###..../....###.../.....###../......###./.......###/........##"), b: s("ruby", 3, 3, "........##/.......###/......###./.....###../....###.../...###..../..###...../.###....../###......./##........") }, (p) =>
    tl(55, { a: [null, wipe(p.a, 4), wipe(p.a, 8), 0, 0, 0, ...rot(p.a, [20, 45, 70]), 0], b: [null, null, null, wipe(p.b, -4), wipe(p.b, -8), 0, ...rot(p.b, [20, 45, 70]), 0], all: [0, 0, 0, 0, 0, [1, 0], 0, 0, 0, 0] })
  ),
  back: sprite({ arrow: { ...s("sapphire", 2, 3, mirror(RIGHT)), clip: true } }, (p) => tl(55, { arrow: [[1, 0], [2, 0], [-2, 0], { ...squash(p.arrow, 1.3), dx: -7 }, { ...squash(p.arrow, 1.3), dx: -13 }, null, { ...squash(p.arrow, 1.3), dx: 12 }, [5, 0], [-2, 0], [1, 0], 0] })),
  forward: sprite({ arrow: { ...s("sapphire", 2, 3, RIGHT), clip: true } }, (p) => tl(55, { arrow: [[-1, 0], [-2, 0], [2, 0], { ...squash(p.arrow, 1.3), dx: 7 }, { ...squash(p.arrow, 1.3), dx: 13 }, null, { ...squash(p.arrow, 1.3), dx: -12 }, [-5, 0], [2, 0], [-1, 0], 0] })),
  refresh: sprite({ a: geoPart("leaf", hoop(10, 105, two)), b: geoPart("leaf", hoop(190, 285, two)) }, () => {
    const turn = [-12, -18, 10, 50, 100, 150, 195, 188];
    return tl(55, { a: turn.map((a): Key => geoPose(hoop(10 + a, 105 + a, two))).concat(0), b: turn.map((a): Key => geoPose(hoop(190 + a, 285 + a, two))).concat(0) });
  }),
  external: sprite({ frame: box("sapphire", 2, 4, 10, 10), inside: pane("paper", 3, 5, 8, 8, 5), arrow: s("ruby", 7, 2, "..#####/...####/..#####/.###.##/###...#/##.....") }, () =>
    tl(65, { arrow: [[-1, 1], [-3, 3], [-3, 3], [1, -1], [6, -6], [11, -11], null, [-5, 6], [-3, 3], [1, -1], 0], inside: [0, 0, 0, 0, 0, 0, { m: "gem" }, { m: "gem", g: Array(8).fill("44444444") }, 0] })
  ),
  expand: sprite({ a: s("sapphire", 2, 2, corner), b: s("sapphire", 9, 2, mirror(corner)), c: s("sapphire", 2, 9, upend(corner)), e: s("sapphire", 9, 9, mirror(upend(corner))), pic: off("gem") }, () => {
    const go = [1, 2, 2, 0, -1, -1, 0], m = (i: number, j: number): Key[] => go.map((n) => [n * i, n * j]);
    const pic = (n: number) => q(block(n, n, 0), { x: 8 - n / 2, y: 8 - n / 2 });
    return tl(75, { a: m(1, 1), b: m(-1, 1), c: m(1, -1), e: m(-1, -1), pic: [null, null, pic(2), pic(4), pic(6), pic(4), null] }, { 2: 110, 4: 150 });
  }),
  collapse: sprite({ a: s("amethyst", 2, 2, mirror(upend(corner))), b: s("amethyst", 9, 2, upend(corner)), c: s("amethyst", 2, 9, mirror(corner)), e: s("amethyst", 9, 9, corner), pop: off("gold") }, () => {
    const go = [-1, -2, -2, 0, 1, 1, 0], m = (i: number, j: number): Key[] => go.map((n) => [n * i, n * j]);
    return tl(75, { a: m(1, 1), b: m(-1, 1), c: m(1, -1), e: m(-1, -1), pop: [q("555555/544445/544445/544445/544445/555555", { x: 5, y: 5 }), q("5555/5445/5445/5555", { x: 6, y: 6 }), q("55/55", { x: 7, y: 7 }), null, bits(5, 7, 3, 8, 12, 3, 8, 12, 7), bits(3, 7, 1, 8, 14, 1, 8, 14, 7)] }, { 2: 110 });
  }),
  grid: sprite({ a: box("sapphire", 2, 2, 5, 5), b: box("ruby", 9, 2, 5, 5), c: box("leaf", 2, 9, 5, 5), e: box("gold", 9, 9, 5, 5) }, () =>
    tl(60, { a: [[1, 0], [3, 0], [5, 0], [7, 0], [7, 1], [7, 4], [7, 7], [7, 7], [4, 7], [0, 7], [0, 4], 0], b: [0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => ([[0, 1], [0, 3], [0, 5], [0, 7], [-1, 7], [-4, 7], [-7, 7], [-7, 7]] as Key[])[i]).concat([[-7, 4], [-7, 0], [-4, 0], 0]), c: [[0, -1], [0, -3], [0, -5], [0, -7], [1, -7], [4, -7], [7, -7], [7, -7], [7, -4], [7, 0], [4, 0], 0], e: [[-1, 0], [-3, 0], [-5, 0], [-7, 0], [-7, -1], [-7, -4], [-7, -7], [-7, -7], [-4, -7], [0, -7], [0, -4], 0] })
  ),
  list: sprite({ d1: box("ruby", 2, 2, 3, 3), d2: box("gold", 2, 7, 3, 3), d3: box("leaf", 2, 12, 3, 3), l1: s("steel", 7, 3, "#######/#######"), l2: s("steel", 7, 8, "#######/#######"), l3: s("steel", 7, 13, "#######/#######") }, (p) => {
    const grow = (part: Part): Key[] => [wipe(part, 1), wipe(part, 3), wipe(part, 6), 0];
    return tl(60, { d1: [[-1, 0], squash(p.d1, 1.7, 1.7), 0], d2: [null, null, null, squash(p.d2, 1.7, 1.7), 0], d3: [...x(6, null), squash(p.d3, 1.7, 1.7), 0], l1: [null, ...grow(p.l1)], l2: [...x(4, null), ...grow(p.l2)], l3: [...x(7, null), ...grow(p.l3)] });
  }),
  play: sprite({ tri: s("leaf", 4, 2, "##......../####....../######..../########../##########/##########/##########/########../######..../####....../##........"), bars: { ...off("leaf"), bare: false } }, (p) => {
    const bars = "###...###/###...###/###...###/###...###/###...###/###...###/###...###/###...###/###...###/###...###/###...###";
    const b = q(bars, { x: 4, y: 2 });
    return tl(60, { tri: [[-1, 0], [1, 0], squash(p.tri, 0.6), squash(p.tri, 0.2), ...x(7, null), squash(p.tri, 0.5), squash(p.tri, 1.1), 0], bars: [null, null, null, null, q("#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#", { x: 7, y: 2 }), b, { ...b, dy: -1 }, b, b, b, q("#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#/#.#", { x: 7, y: 2 })] });
  }),
  pause: sprite({ a: box("gold", 3, 2, 4, 12), b: box("gold", 9, 2, 4, 12) }, (p) => {
    const beat = (part: Part, sizes: number[]) => sizes.map((v) => squash(part, 1, v, 0.5, 1));
    return tl(75, { a: [...beat(p.a, [0.7, 0.4, 0.8, 0.5, 0.9, 0.3, 0.6]), 0, -1, 0], b: [...beat(p.b, [0.4, 0.8, 0.5, 0.9, 0.3, 0.7, 0.4]), 0, -1, 0] }, { 7: 110 });
  }),
  previous: sprite({ bar: box("sapphire", 2, 3, 3, 10, 0), tri: { ...s("sapphire", 7, 3, "......#/....###/..#####/.######/#######/#######/.######/..#####/....###/......#"), clip: true } }, (p) =>
    tl(60, { tri: [[2, 0], [2, 0], [-2, 0], { ...squash(p.tri, 0.6, 1, 0), dx: -2 }, null, [8, 0], [4, 0], [-1, 0], 0], bar: [0, 0, 0, [-1, 0], [-1, 0], [1, 0], 0, 0, 0] })
  ),
  next: sprite({ bar: box("sapphire", 11, 3, 3, 10, 0), tri: { ...s("sapphire", 2, 3, "#....../###..../#####../######./#######/#######/######./#####../###..../#......"), clip: true } }, (p) =>
    tl(60, { tri: [[-2, 0], [-2, 0], [2, 0], { ...squash(p.tri, 0.6, 1, 1), dx: 2 }, null, [-8, 0], [-4, 0], [1, 0], 0], bar: [0, 0, 0, [1, 0], [1, 0], [-1, 0], 0, 0, 0] })
  ),
  mute: sprite({ box: s("sapphire", 2, 3, "......####/.....#####/....######/##########/##########/##########/##########/....######/.....#####/......####"), wave: off("gem"), bar }, (p) =>
    tl(75, { bar: [wipe(p.bar, 7), null, null, null, null, null, wipe(p.bar, 4), wipe(p.bar, 9), 0, 0], "box": [0, [-2, 0], { ...squash(p.box, 1.15, 1.1), dx: -2 }, [-2, 0], { ...squash(p.box, 1.15, 1.1), dx: -2 }, [-1, 0], 0, 0, [1, 0], 0], wave: [0, 0, q("44/.44/.44/.44/44", { x: 11, y: 5 }), q("44/.44/.44/.44/44", { x: 13, y: 5 }), q("44/.44/.44/.44/44", { x: 11, y: 5 }), q("33/.33/.33/.33/33", { x: 13, y: 5 }), 0] })
  ),
  wifi: sprite({ far: s("sapphire", 2, 3, "...######.../.##......##./#..........#"), mid: s("sapphire", 4, 7, "..####../##....##"), dot: s("gem", 7, 11, "##/##") }, () =>
    tl(110, { far: [null, null, null, 0, 0, null, null, 0, { m: "gem" }], mid: [null, null, 0, 0, null, null, 0, 0, { m: "gem" }], dot: [-1, 0, 0, 0, null, -1, 0, 0, 0] })
  ),
  bluetooth: sprite({ body: box("sapphire", 3, 1, 9, 14, 3), rune: d("paper", 5, 3, "..5../..55./..5.5/5.5.5/.555./..5../.555./5.5.5/..5.5/..55./..5.."), ping: off("gem") }, () =>
    tl(85, { ping: [q("4............4/4............4", { x: 1, y: 7 }), q("4..............4/................/................/4..............4", { x: 0, y: 6 }), null, q("4............4/4............4", { x: 1, y: 7 }), q("4..............4/................/................/4..............4", { x: 0, y: 6 }), null, 0], rune: [0, { m: "gem" }, 0, 0, { m: "gem" }, 0, 0, 0], body: [0, 0, 0, 0, 0, { shine: 4 }, { shine: 9 }, { shine: 14 }, { shine: 19 }] })
  ),
  history: sprite({ arc: geoPart("sapphire", hoop(250, -50, { r: 5.4, thick: 1.8, head: 2.8 })), face: disc("paper", 4, 4, 8), long: { ...off("coal"), ...ray(0, 3, 1) }, short: { ...off("ruby"), ...ray(90, 2, 3) } }, () =>
    tl(65, { arc: [10, -15, -50, -95, -150, -205, -260, -310, -345].map((a): Key => geoPose(hoop(250 + a, -50 + a, { r: 5.4, thick: 1.8, head: 2.8 }))).concat(0), long: [30, -45, -120, -180, -250, -320, -390, -450, -510].map((a) => ray(a, 3, 1)), short: [90, 80, 60, 40, 15, -10, -30, -50, -70].map((a) => ray(a, 2, 3)) })
  ),
  info: sprite({ body: disc("sapphire", 2, 2, 12), stem: d("paper", 6, 7, "555./.55./.55./5555"), dot: d("paper", 7, 4, "55/55") }, (p) =>
    tl(70, { dot: [1, -2, -5, -6, -6, -3, 1, 0], stem: [squash(p.stem, 1, 0.75, 0.5, 1), 0, 0, 0, 0, 0, squash(p.stem, 1, 0.75, 0.5, 1), 0], body: [0, 0, 0, 0, 0, 0, 1, 0, { shine: 5 }, { shine: 11 }, { shine: 17 }] }, { 4: 110 })
  ),
  help: sprite({ body: disc("amethyst", 2, 2, 12), hook: d("paper", 5, 4, ".5555./55..55/....55/...55./..55.."), dot: d("paper", 7, 10, "55/55") }, () => {
    const bang = q("..55../..55../..55../..55../..55..", { m: "gold" });
    return tl(75, { hook: [[-1, 0], [1, 0], [-1, 0], [1, 0], -1, bang, { ...bang, dy: -1 }, bang, bang, 0, 0], dot: [0, 0, 0, 0, 0, { m: "gold", dy: -1 }, { m: "gold" }, { m: "gold", dy: -1 }, { m: "gold" }, 0], body: [0, 0, 0, 0, 1, -1, -1, 0, 0] }, { 8: 220 });
  }),
};
export { badge, bar, cross, corner, door, folder, HEAD, light, speaker, swap, user };
