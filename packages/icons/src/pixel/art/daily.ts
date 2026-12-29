import { PAGE, at, ball, bits, block, box, cloud, d, disc, flat, geoPart, geoPose, geo, hoop, light, mirror, off, pane, plot, q, ray, s, sprite, squash, tl, upend, wipe, x, type Key, type Sprite } from "./kit";
import { bar } from "./actions";
import type { Material, Part, Pose } from "../types";

const hub = (m: Material, cx: number, cy: number): Part => disc(m, cx, cy, 4);

const puff = (px: number, y: number, n: number): Key => at([".4/44", ".44./4444/.33.", "3..3/..3."][n], px, y);
const hand = "....##.../...###.../...##..../..####.../#########/#########/#########/########./########./#######..";
const bubble = "..##########../.############./##############/##############/##############/##############/.############./..##########../...###......../...##.........";


export const daily: Record<string, Sprite> = {
  delivery: sprite({ smoke: off("steel"), box: { ...box("copper", 0, 3, 9, 8, 0), clip: true }, tape: { ...d("bone", 3, 3, "444/333"), clip: true }, cab: { ...s("sapphire", 10, 5, "###../####./#####/#####/#####/#####"), clip: true }, glass: { ...d("gem", 11, 6, "55./554"), clip: true }, w1: { ...hub("coal", 1, 10), clip: true }, w2: { ...hub("coal", 10, 10), clip: true } }, () => {
    const go = [-1, -2, 3, 9, 17, -17, -9, -3, 1, 0], k = go.map((dx, i) => [dx, i % 2 ? -1 : 0] as Key);
    return tl(65, { "box tape cab glass": k, "w1 w2": go.map((dx) => [dx, 0] as Key), smoke: [null, puff(-2, 9, 0), puff(-1, 8, 1), puff(1, 8, 1), puff(5, 9, 2), null] });
  }),
  compass: sprite({ body: disc("gold", 1, 1, 14), face: disc("paper", 3, 3, 10), marks: d("steel", 3, 3, "....22..../........../........../........../2........2/2........2/........../........../........../....22...."), south: geoPart("sapphire", needle(35, 1), { bare: true }), north: geoPart("ruby", needle(35, -1), { bare: true }) }, () => {
    const a = [70, 130, 80, -10, -40, 10, 65, 45, 20, 35];
    return tl(75, { north: a.map((n): Key => geoPose(needle(n, -1))), south: a.map((n): Key => geoPose(needle(n, 1))) });
  }),
  basket: sprite({ apple: s("ruby", 4, 3, ".##./####/####/.##."), leaf: d("leaf", 6, 2, "4"), milk: s("paper", 9, 1, ".##./####/####/####/####"), rim: s("copper", 1, 7, "##############/##############"), body: s("copper", 2, 9, "############/############/.##########./.##########."), weave: d("clay", 3, 10, "3.3.3.3.3.3/.3.3.3.3.3./3.3.3.3.3.3") }, () =>
    tl(70, { "apple leaf": [null, -9, -5, -2, 1, 0, 0, 0], milk: [null, null, null, -8, -3, 1, 0, -1, 0], rim: [0, 0, 0, 0, 1, 1, 0, 0], "body weave": [0, 0, 0, 0, 1, 1, 0, 0], all: [0, 0, 0, 0, 0, 0, -1, -1, 0] })
  ),
  like: sprite({ cuff: box("sapphire", 1, 7, 3, 7, 0), hand: s("bone", 5, 3, hand), folds: d("bone", 9, 9, "2222/..../2222"), spark: off("gold") }, (p) =>
    tl(65, { "hand cuff folds": [[0, 1], [0, 2], [0, -1], [0, -2], [0, -2], [0, 0], 1, 0], hand: [0, 0, { skew: 0 }, { ...p.hand, skew: -1, dy: -2, dx: 1 }, { ...p.hand, skew: -1, dy: -2, dx: 1 }, 0, 0, 0], spark: [0, 0, bits(5, 4, 1, 13, 1, 9, -1), bits(5, 3, 0, 14, 0, 9, -2, 15, 5), bits(3, 2, -1, 15, -1, 16, 4), 0] }, { 3: 110 })
  ),
  medical: sprite({ grip: s("steel", 5, 2, "######/#....#"), body: box("ruby", 1, 4, 14, 10, 1), plate: disc("paper", 4, 5, 8), cross: d("ruby", 6, 7, ".44./4444/4444/.44.") }, () => {
    const big = at("..44../..44../444444/444444/..44../..44..", 5, 6);
    return tl(85, { cross: [big, 0, big, 0, 0, 0, 0], body: [0, 0, 0, 0, { shine: 4 }, { shine: 9 }, { shine: 14 }, { shine: 19 }], grip: [0, -1, 0, -1, 0, 0] }, { 0: 100, 1: 80 });
  }),
  parcel: sprite({ body: box("copper", 2, 5, 12, 9, 0), tape: d("bone", 7, 5, "44/44/44/43/33/33/33/33/33"), lid: box("copper", 1, 2, 14, 3, 0), lidtape: d("bone", 7, 2, "55/44/33"), label: d("paper", 9, 10, "555/333") }, () =>
    tl(70, { "body tape label lid lidtape": [-8, -4, 0, 0, 0, 0, 0, 0], body: [-8, -4, 0, at(block(14, 8, 0), 1, 6), 0, 0, 0, 0], lid: [-10, -6, 0, 2, 0, { shine: 4 }, { shine: 8 }, { shine: 13 }], lidtape: [-10, -6, 0, 2, 0], label: [-8, -4, 0, 1, 0, 0], all: [0, 0, 0, 0, -1, 0, 0, 0] })
  ),
  returns: sprite({ body: box("copper", 6, 6, 9, 8, 0), tape: d("bone", 9, 6, "444/333/3.3"), arrow: s("leaf", 1, 1, "...#...../..##...../.########/#########/.########/..##...##/...#...##") }, () =>
    tl(70, { "body tape": [[1, 0], [1, 0], [-1, 0], [-3, -1], [-4, 0], [-4, 0], [-2, 0], 0], arrow: [[1, 0], [2, 0], [0, 0], [-2, 0], [-3, 0], [-1, 0], 0, 0] }, { 4: 110 })
  ),
  barcode: sprite({ card: box("paper", 1, 2, 14, 12, 1), bars: d("coal", 3, 4, "1.11.1.11.1/1.11.1.11.1/1.11.1.11.1/1.11.1.11.1/1.11.1.11.1/1.11.1.11.1"), nums: d("steel", 3, 11, "22.222.2.2"), beam: off("ruby") }, () => {
    const b = (y: number): Key => at("44444444444444", 1, y);
    return tl(65, { beam: [b(4), b(6), b(8), b(10), b(8), b(6), b(4), null, null], card: [0, 0, 0, 0, 0, 0, 0, { m: "leaf" }, { m: "leaf" }, 0] }, { 8: 130 });
  }),
  qr: sprite({ card: box("paper", 1, 1, 14, 14, 1), code: d("coal", 3, 3, "111.1.1111/1.1..11.1./111.1.111./....1..../1.11.1.11./.1..11..1./....1.1.1./111..11.1./1.1.1..11./111..1.1.."), a: d("sapphire", 3, 3, "333/3.3/333"), b: d("sapphire", 10, 3, "333/3.3/333"), c: d("sapphire", 3, 10, "333/3.3/333") }, (p) => {
    const mix = (n: number): Key => ({ g: p.code.g.map((r, y) => [...r].map((_, c) => ((c * 7 + y * 5 + n * 3 + c * y) % 5 < 2 ? 1 : ".")).join("")) });
    const big = (px: number, y: number): Key => at("33333/3...3/3.3.3/3...3/33333", px - 1, y - 1);
    return tl(75, { code: [mix(1), mix(2), mix(3), mix(4), mix(1), 0, 0, 0, 0], a: [0, 0, 0, 0, 0, 0, big(3, 3), 0, 0], b: [0, 0, 0, 0, 0, 0, 0, big(10, 3), 0], c: [0, 0, 0, 0, 0, 0, 0, 0, big(3, 10), 0] });
  }),
  coupon: sprite({ left: s("ruby", 1, 4, "#####/#####/.####/.####/.####/#####/#####/#####"), right: s("ruby", 7, 4, "########/########/#######./#######./#######./########/########/########"), pct: d("paper", 8, 6, "5..5/..5./.5../5..5"), cut: d("paper", 6, 4, "5/./5/./5/./5/.") }, () =>
    tl(70, { left: [0, [-1, 0], [-2, 1], [-3, 2], [-3, 2], [-1, 0], [1, 0], 0], right: [0, [1, 0], [1, -1], [2, -1], [2, -1], [0, 0], 0, 0], pct: [0, [1, 0], [1, -1], [2, -1], [2, -1], 0, 0, 0], cut: [q("6/6/6/6/6/6/6/6"), null, null, null, null, null, 0, 0] }, { 4: 180 })
  ),
  tag: sprite({ string: d("steel", 1, 0, "44..../..4.../...4.."), body: s("gold", 3, 2, "######...../#######..../########.../#########../##########./###########/.##########/..########./...######../....####.../.....##...."), hole: d("clay", 5, 4, "11/11"), text: d("clay", 7, 6, "22../222./.222/..22") }, () => {
    return tl(80, { "body hole text": [[-1, 1], [-2, 1], [-1, 0], [1, 0], [2, -1], [1, 0], [-1, 0], 0], string: [0, 0, 0, 0, 0, 0, 0, 0], body: [{ dx: -1, dy: 1 }, { dx: -2, dy: 1 }, { dx: -1 }, { dx: 1 }, { dx: 2, dy: -1, shine: 5 }, { dx: 1, shine: 10 }, { dx: -1, shine: 15 }, 0] });
  }),
  payment: sprite({ card: s("sapphire", 2, 0, "########/########/########/########/########/########/########/########"), stripe: d("coal", 2, 2, "11111111"), reader: box("steel", 1, 6, 14, 9, 1), slot: d("coal", 3, 7, "1111111111"), screen: d("gem", 3, 9, "33333/33333"), keys: d("coal", 10, 9, "3.3.3/...../3.3.3"), led: d("ruby", 3, 13, "44") }, () =>
    tl(75, { card: [-2, -4, -1, 2, 3, 3, 3, 1, 0], stripe: [-2, -4, -1, 2, 3, 3, 3, 1, 0], screen: [0, 0, 0, 0, { m: "gold" }, q("55555/55555", { m: "gold" }), { m: "leaf", g: light("55555/55555") }, { m: "leaf", g: light("55555/55555") }, { m: "leaf" }, 0], led: [0, 0, 0, 0, { m: "gold" }, 0, { m: "leaf" }, { m: "leaf" }, { m: "leaf" }, 0], reader: [0] }, { 6: 160 })
  ),
  coins: sprite({ ...Object.fromEntries([12, 9, 6, 3].map((y, i) => [`a${i}`, s("gold", 1, y, "#######/#######")])), ...Object.fromEntries([12, 9].map((y, i) => [`b${i}`, s("copper", 10, y, "#####/#####")])) }, () =>
    tl(65, { a3: [null, null, null, null, -8, -3, 0, 0, 0, 0], a2: [null, null, -8, -3, 0, 0, 0, 0], a1: [-8, -3, 0, 0, 0, 0, 0], b1: [null, null, null, null, null, null, -10, -4, 0, 0], a0: [0, 0, 1, 0, 0, 0, 0, 0, 0], b0: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0] }, { 9: 120 })
  ),
  bill: sprite({ slot: box("coal", 1, 1, 14, 3, 0), page: s("paper", 3, 3, "##########/##########/##########/##########/##########/##########/##########/##########/##########/#.##.##.##"), l1: d("steel", 5, 5, "333333"), l2: d("steel", 5, 7, "3333"), sum: d("leaf", 8, 9, "444/444"), lip: d("coal", 2, 3, "111111111111") }, (p) => {
    const out = (n: number): Pose => ({ g: p.page.g.slice(-n) });
    return tl(65, { page: [out(1), out(3), out(3), out(5), out(6), out(8), out(10), { dy: 1 }, 0], l1: [null, null, null, 0 as Key, 0, 0, 0, 1, 0].map((k, i) => (i < 5 ? null : k)), l2: [null, null, null, null, null, null, 0, 1, 0], sum: [null, null, null, null, null, null, null, { m: "gold", dy: 1 }, 0], slot: [[1, 0], 0, [1, 0], 0, [1, 0], 0, [1, 0], 0] });
  }),
  transfer: sprite({ up: s("leaf", 2, 2, ".......#../.......##./##########/##########/.......##./.......#.."), down: s("sapphire", 4, 9, "..#......./.##......./##########/##########/.##......./..#.......") }, () =>
    tl(60, { up: [[-1, 0], [-2, 0], [1, 0], [3, 0], [4, 0], [2, 0], [-1, 0], 0], down: [[1, 0], [2, 0], [-1, 0], [-3, 0], [-4, 0], [-2, 0], [1, 0], 0] })
  ),
  route: sprite({ road: d("steel", 3, 3, "..33333333./.........33/.........33/.33333333../33........./33........./.33333333../.........33/........33."), from: disc("sapphire", 1, 1, 4), to: s("ruby", 9, 8, ".###./#####/#####/.###./.###./..#.."), eye: d("paper", 11, 9, "5"), dot: off("gold") }, () => {
    const g = (px: number, y: number): Key => at("66/66", px, y);
    return tl(65, { dot: [g(5, 3), g(8, 3), g(11, 3), g(12, 5), g(9, 6), g(5, 6), g(3, 8), g(6, 9), g(9, 9), null], "to eye": [0, 0, 0, 0, 0, 0, 0, 0, 0, -3, -1, 0] });
  }),
  taxi: sprite({ sign: { ...s("paper", 6, 1, "####/####"), clip: true }, body: { ...s("gold", 1, 4, "...#######..../..#########.../..#########.../############../##############/##############/##############/##############"), clip: true }, glass: { ...d("gem", 4, 5, "555.555/554.544"), clip: true }, check: { ...d("coal", 2, 9, "1.1.1.1.1.1./.1.1.1.1.1.1"), clip: true }, w1: { ...hub("coal", 2, 10), clip: true }, w2: { ...hub("coal", 10, 10), clip: true } }, () => {
    const go = [1, 2, -3, -9, -17, 17, 9, 3, -1, 0];
    return tl(65, { "body glass check sign": go.map((dx, i) => [dx, i % 2 ? -1 : 0] as Key), "w1 w2": go.map((dx) => [dx, 0] as Key), sign: go.map((dx, i) => ({ dx, dy: i % 2 ? -1 : 0, m: i % 2 ? "leaf" : "paper" })) });
  }),
  bus: sprite({ body: { ...box("ruby", 1, 2, 14, 11, 1), clip: true }, glass: { ...d("gem", 3, 4, "555.555.55/554.554.54/544.544.44"), clip: true }, belt: { ...d("gold", 2, 9, "444444444444"), clip: true }, door: off("coal"), who: off("copper"), w1: { ...hub("coal", 2, 11), clip: true }, w2: { ...hub("coal", 10, 11), clip: true } }, () =>
    tl(75, { "body glass belt": [[-10, 0], [-4, -1], [-1, 0], 0, 0, 0, 0, 0, [1, 0], 0], "w1 w2": [[-10, 0], [-4, 0], [-1, 0], 0, 0, 0, 0, 0], door: [null, null, null, at("11/11/11/11/11/11/11", 7, 5), at("1111/1111/1111/1111/1111/1111/1111", 6, 5), at("1111/1111/1111/1111/1111/1111/1111", 6, 5), at("11/11/11/11/11/11/11", 7, 5), null], who: [null, null, null, null, at("44/44", 7, 6), at("44/44", 7, 7), null, null] }, { 5: 170 })
  ),
  bike: sprite({ w1: s("coal", 0, 7, ".####./#....#/#....#/#....#/#....#/.####."), w2: s("coal", 10, 7, ".####./#....#/#....#/#....#/#....#/.####."), s1: off("steel"), s2: off("steel"), frame: d("ruby", 2, 3, "........44.../.444....4..../..4.....4..../..444444...../..4...4.4..../.4.4.4...4.../4...4....4..."), pedal: d("gold", 7, 11, "4") }, () => {
    const t = (cx: number, i: number): Key => at(["5555", "5.../.5../..5./...5", "5/5/5/5", "...5/..5./.5../5..."][i % 4], cx + (i % 4 === 2 ? 2 : 1), 8 + (i % 4 === 0 ? 2 : 0));
    const n = [0, 1, 2, 3, 0, 1, 2, 3], hop = [0, 0, 0, -2, -3, -1, 1, 0];
    return tl(65, { s1: n.map((i): Key => t(0, i)), s2: n.map((i): Key => t(10, i)), pedal: n.map((i): Key => [[0, 0], [-1, 1], [0, 2], [1, 1]][i] as Key), all: hop });
  }),
  scooter: sprite({ pole: s("sapphire", 9, 1, "###./.##./.##./..##/..##/..##/..##/..##"), deck: s("sapphire", 2, 10, "##########"), w1: hub("coal", 0, 10), w2: hub("coal", 11, 10), wind: off("steel") }, () =>
    tl(65, { "pole": [[-1, 0], [1, 0], [2, 0], [2, -2], [1, -3], [0, -1], [0, 1], 0], "deck w1 w2": [[-1, 0], [1, 0], [2, 0], [2, -2], [1, -3], [0, -1], 0, 0], wind: [0, at("444/.../..44", 0, 5), at("4444/..../.444", -1, 5), at("333/.../..33", -2, 6), null], w1: [0, 0, 0, [2, -1], [1, -2], [0, -1], 0, 0] })
  ),
  parking: sprite({ sign: box("sapphire", 2, 1, 12, 14, 1), p: d("paper", 5, 4, "55555./555555/55..55/55..55/555555/55555./55..../55....") }, (p) =>
    tl(70, { sign: [squash(p.sign, 0.65), squash(p.sign, 0.2), squash(p.sign, 0.65), 0, squash(p.sign, 0.65), squash(p.sign, 0.2), squash(p.sign, 0.65), 0, { shine: 6 }, { shine: 12 }, { shine: 18 }], p: [squash(p.p, 0.6), null, null, null, null, null, squash(p.p, 0.6), 0, 0, 0, 0] })
  ),
  suitcase: sprite({ grip: s("steel", 5, 1, "######/#....#/#....#"), body: box("amethyst", 2, 4, 12, 9, 1), ribs: d("amethyst", 5, 5, "2..2..2/2..2..2/2..2..2/2..2..2/2..2..2/2..2..2/2..2..2"), w1: d("coal", 3, 14, "22"), w2: d("coal", 11, 14, "22"), sock: off("ruby") }, () =>
    tl(70, { grip: [2, 0, -1, 0, 0, 0, 0, 0], body: [0, 0, 0, at(block(14, 8, 1), 1, 5), at(block(12, 10, 1), 2, 3), at(block(14, 8, 1), 1, 5), 0, 0], sock: [0, 0, 0, at("444/444", 14, 9), at("44/44", 14, 10), at("444/444/.44", 14, 9), null], all: [0, 0, 0, 0, 0, 0, [-1, 0], [1, 0], 0] })
  ),
  passport: sprite({ book: box("sapphire", 2, 1, 11, 14, 1), spine: d("sapphire", 3, 2, Array(12).fill("2").join("/")), globe: d("gold", 5, 4, "..44../.4..4./444444/.4..4./..44.."), line: d("gold", 5, 11, "444444"), stamp: off("coal"), mark: off("ruby") }, () =>
    tl(70, { stamp: [at(".22./.22./2222/2222", 7, -3), at(".22./.22./2222/2222", 7, 1), at(".22./.22./2222/2222", 7, 5), at(".22./.22./2222/2222", 7, 6), at(".22./.22./2222/2222", 7, 1), at(".22./.22./2222/2222", 7, -4), null, null], mark: [null, null, null, at("4444/4..4/4..4/4444", 7, 8), at("4444/4554/4554/4444", 7, 8), at("4444/4554/4554/4444", 7, 8), at("4444/4554/4554/4444", 7, 8), null], book: [0, 0, 0, 1, 0], "globe line spine": [0, 0, 0, 1, 0] }, { 6: 260 })
  ),
  hotel: sprite({ body: box("bone", 3, 1, 10, 13, 0), roof: s("ruby", 2, 1, "############/############"), win: d("sapphire", 4, 4, "33.33.33/33.33.33/......../33.33.33/33.33.33"), door: d("clay", 7, 11, "11/11/11"), lit: off("gold") }, () => {
    const w = (list: number[]): Key => ({ x: 4, y: 4, g: light(plot(8, 5, (c, y) => (list.includes(Math.floor(c / 3) + (y > 2 ? 3 : 0)) && c % 3 < 2 && y !== 2 ? 5 : ".")).join("/")) });
    return tl(95, { lit: [w([1]), w([1, 3]), w([1, 3, 5]), w([0, 1, 3, 5]), w([0, 1, 2, 3, 4, 5]), w([0, 1, 2, 3, 4, 5]), w([0, 2, 3, 4]), w([2, 3]), w([3]), null], door: [0, 0, 0, { m: "gold", g: light("55/55/55") }, { m: "gold", g: light("55/55/55") }, 0] }, { 5: 200 });
  }),
  navigation: sprite({ ring: off("gem"), arrow: geoPart("sapphire", dart(35)) }, () =>
    tl(70, { arrow: [70, 100, 40, -20, -45, 0, 50, 30, 35].map((n): Key => geoPose(dart(n))), ring: [0] })
  ),
  team: sprite({ l: s("copper", 1, 4, ".##./####/####/.##."), lb: s("leaf", 0, 9, ".####./######/######/######"), r: s("clay", 11, 4, ".##./####/####/.##."), rb: s("gold", 10, 9, ".####./######/######/######"), head: s("bone", 5, 1, ".####./######/######/######/######/.####."), hair: d("clay", 5, 1, ".4444./444444/4....4"), body: s("sapphire", 3, 9, "..######../.########./##########/##########/##########") }, () =>
    tl(75, { "l lb": [0, -2, -3, -1, 0, 0, 0, 0, 0], "head hair body": [0, 0, 0, -2, -3, -1, 0, 0, 0], "r rb": [0, 0, 0, 0, 0, -2, -3, -1, 0] })
  ),
  dislike: sprite({ cuff: box("sapphire", 1, 2, 3, 7, 0), hand: s("bone", 5, 3, upend(hand)), sad: off("ruby") }, (p) =>
    tl(65, { "hand cuff": [-1, -2, 1, 2, 2, 0, -1, 0], hand: [-1, -2, 1, { ...p.hand, skew: 1, dy: 2 }, { ...p.hand, skew: 1, dy: 2 }, 0, -1, 0], sad: [0, 0, bits(4, 5, 14, 13, 14), bits(4, 4, 15, 14, 15, 9, 16), bits(3, 3, 16, 15, 16), 0] }, { 3: 110 })
  ),
  mention: sprite({ ring: geoPart("sapphire", atSign(0)), }, () =>
    tl(60, { ring: [-15, -25, 20, 90, 170, 250, 320, 375, 352].map((n): Key => geoPose(atSign(n))).concat(0) })
  ),
  hashtag: sprite({ a: s("amethyst", 4, 1, ".....##/.....##/....##./....##./...##../...##../..##.../..##.../.##..../.##..../##...../##....."), b: s("amethyst", 8, 1, ".....##/.....##/....##./....##./...##../...##../..##.../..##.../.##..../.##..../##...../##....."), c: s("pink", 2, 4, "############/############"), e: s("pink", 1, 9, "############/############") }, (p) =>
    tl(60, { a: [null, wipe(p.a, -2), wipe(p.a, -4), 0, 0, 0, 0, -1, 0], b: [null, null, wipe(p.b, -2), wipe(p.b, -4), 0, 0, 0, -1, 0], c: [null, null, null, null, wipe(p.c, 4), wipe(p.c, 9), 0, -1, 0], e: [null, null, null, null, null, wipe(p.e, 4), wipe(p.e, 9), 0, 0] })
  ),
  quote: sprite({ a: s("sapphire", 1, 3, "######/######/######/######/######/...###/..###./.###../.##..."), b: s("sapphire", 9, 3, "######/######/######/######/######/...###/..###./.###../.##...") }, (p) =>
    tl(65, { a: [-9, -4, 1, 0, 0, 0, 0, 0], b: [null, null, -9, -4, 1, 0, 0, 0], all: [0, 0, 0, 0, 0, 0, -1, 0] })
  ),
  flag: sprite({ pole: s("clay", 2, 1, "##/##/##/##/##/##/##/##/##/##/##/##/##/##"), cloth: s("ruby", 5, 2, "..##......#/####....###/###########/###########/###########/###########/####.######/##.....###.") }, () => {
    const f = (n: number): string => plot(11, 9, (c, y) => { const up = Math.round(Math.sin((c / 10) * 5 + n) * Math.min(1.3, c / 4)); return y - 1 - up >= 0 && y - 1 - up < 6 ? "#" : "."; }).join("/");
    return tl(80, { cloth: [0, 1, 2, 3, 4, 5, 6, 7].map((i): Key => q(f((-i * Math.PI) / 4))) });
  }),
  emoji: sprite({ face: disc("gold", 1, 1, 14), a: d("coal", 5, 5, "1/1/1"), b: d("coal", 10, 5, "1/1/1"), mouth: d("coal", 4, 9, "1......1/.1....1./..1111..") }, () => {
    const grin = at("11111111/15555551/.144441./..1111..", 4, 9), wink = at("111", 9, 6);
    return tl(85, { mouth: [0, grin, grin, grin, grin, grin, grin, 0], b: [0, 0, wink, wink, wink, 0, 0, 0], all: [1, -1, -1, 0, 0, -1, 0, 0], face: [0, 0, 0, { shine: 4 }, { shine: 9 }, { shine: 14 }, 0, 0] }, { 3: 150 });
  }),
  block: sprite({ face: disc("ruby", 1, 1, 14), hole: disc("paper", 4, 4, 8), bar: geoPart("ruby", stripe(45, 5), { bare: true }) }, () =>
    tl(60, { bar: [-45, -20, 10, 60, 40].map((n): Key => geoPose(stripe(n, 5))).concat([0, 0, 0]), all: [0, 0, 0, 0, 0, [1, 0], [-1, 0], 0] })
  ),
  mutechat: sprite({ bubble: s("sapphire", 1, 2, bubble), dots: d("paper", 4, 5, "55.55.55/55.55.55"), bar }, (p) =>
    tl(75, { bar: [null, null, null, null, null, wipe(p.bar, 4), wipe(p.bar, 9), 0, 0, 0], dots: [0, at("55......", 4, 4), at("...55.../...55...", 4, 4), at("......55/......55", 4, 4), 0, 0, 0, q("44.44.44"), 0, 0], all: [0, 0, 0, 0, 0, 0, 0, [1, 0], [-1, 0], 0] })
  ),
  poll: sprite({ a: box("sapphire", 1, 2, 9, 3, 0), b: box("leaf", 1, 7, 13, 3, 0), c: box("pink", 1, 12, 6, 3, 0) }, (p) => {
    const w = (part: Part, n: number): Key => at(block(n, 3, 0), part.x, part.y);
    return tl(70, { a: [w(p.a, 2), w(p.a, 5), w(p.a, 7), w(p.a, 8), 0, 0, 0], b: [w(p.b, 2), w(p.b, 3), w(p.b, 6), w(p.b, 9), w(p.b, 12), w(p.b, 14), 0], c: [w(p.c, 4), w(p.c, 7), w(p.c, 9), w(p.c, 7), w(p.c, 5), 0, 0] });
  }),
  pill: sprite({ a: geoPart("ruby", capsule(-1, 0)), b: geoPart("paper", capsule(1, 0)), bead: off("gold") }, () => {
    const k = (n: number): [Key, Key] => [geoPose(capsule(-1, n)), geoPose(capsule(1, n))];
    const g = [0.7, 1.5, 2.6, 2.6, 2.6, 1.2, -0.4, 0].map(k);
    return tl(70, { a: g.map((v) => v[0]), b: g.map((v) => v[1]), bead: [null, null, bits(4, 7, 8, 9, 7), bits(4, 6, 10, 9, 10, 8, 8), bits(4, 5, 12, 9, 12, 8, 10, 10, 9), bits(3, 5, 14, 9, 14, 10, 12), null] });
  }),
  bandage: sprite({ strip: geoPart("bone", strap(0)), pad: geoPart("copper", patch(0), { bare: true }), holes: d("clay", 6, 7, "2.2/.../2.2") }, () =>
    tl(70, { strip: [geoPose(strap(0, 2)), geoPose(strap(0, 4)), geoPose(strap(0, 4)), geoPose(strap(0, 2)), geoPose(strap(0, 0)), geoPose(strap(0, -0.8)), 0, 0], "pad holes": [-1, -3, -3, -1, 0, 0, 0, 0], all: [0, 0, 0, 0, 1, 0, 0, 0] }, { 2: 130 })
  ),
  pulse: sprite({ heart: s("ruby", 1, 2, "..####..####../.#####..#####./##############/##############/##############/##############/.############./..##########../...########.../....######..../.....####...../......##......"), line: d("paper", 2, 5, "......5...../.....55...../55555.5.5555/......55..../......5....."), }, (p) => {
    const w = (n: number): Key => ({ g: p.line.g.map((r) => r.slice(0, n)) });
    return tl(65, { line: [null, w(2), w(4), w(6), w(8), w(10), 0, 0, 0], heart: [0, 0, 0, squash(p.heart, 1.15, 1.1), 0, squash(p.heart, 1.15, 1.1), 0, 0, 0] });
  }),
  fitness: sprite({ rod: s("steel", 1, 7, "##############/##############"), l1: s("coal", 0, 5, "##/##/##/##/##/##"), l2: s("ruby", 3, 3, "##/##/##/##/##/##/##/##/##/##"), r1: s("coal", 14, 5, "##/##/##/##/##/##"), r2: s("ruby", 11, 3, "##/##/##/##/##/##/##/##/##/##"), sweat: off("gem") }, () =>
    tl(85, { "rod l1 l2 r1 r2": [2, 2, 1, -1, -3, -4, -4, -2, 1, 0], "l1 r1": [3, 3, 2, 0, -3, -4, -4, -3, 0, 0], sweat: [0, 0, 0, 0, bits(5, 6, 8, 10, 8), bits(5, 5, 7, 11, 7, 8, 9), bits(4, 5, 10, 11, 10), 0] }, { 5: 160 })
  ),
  water: sprite({ drop: s("sapphire", 3, 1, "....##..../....##..../...####.../..######../..######../.########./##########/##########/##########/##########/.########./..######.."), glint: d("sapphire", 5, 8, "6/6/.6"), ring: off("sapphire") }, () =>
    tl(60, { "drop glint": [-1, { dy: -8 }, { dy: -4 }, 0, null, null, null, 0 as Key, 0, 0].map((k, i) => (i === 7 ? at("..######../.########./##########/##########/##########/.########.", 3, 8) : k)), glint: [-1, null, null, 0, null, null, null, null, 0, 0], ring: [0, 0, 0, 0, at("..########../############/.##########.", 2, 11), at("4..........4/.4........4./..44444444..", 2, 11), at("3..............3/...3........3.../.....333333.....", 0, 11), null] })
  ),
  glasses: sprite({ arms: d("ruby", 0, 4, "22............22/2..............2"), l: s("ruby", 0, 6, ".####./######/######/######/######/.####."), r: s("ruby", 10, 6, ".####./######/######/######/######/.####."), bridge: d("ruby", 6, 7, "4444"), gl: d("gem", 1, 7, "4444/4444/4444/4444"), gr: d("gem", 11, 7, "4444/4444/4444/4444") }, () => {
    const g = (n: number): Key => ({ g: plot(4, 4, (c, y) => (c + y === n || c + y === n + 1 ? 6 : 4)) });
    return tl(70, { gl: [g(0), g(2), g(4), g(6), 0, 0, 0, 0], gr: [0, 0, g(0), g(2), g(4), g(6), 0, 0], all: [0, 0, 0, 0, 0, -2, -1, 0] });
  }),
  medicine: sprite({ cap: box("ruby", 4, 1, 8, 3, 0), body: box("copper", 3, 5, 10, 9, 1), label: pane("paper", 3, 7, 10, 5, 5), cross: d("ruby", 7, 8, ".3./333/.3."), tab: off("paper") }, () => {
    const t = (px: number, y: number): Key => ({ ...at("##/##", px, y), bare: false });
    return tl(75, { cap: [-1, -3, [2, -4], [4, -4], [4, -4], [2, -4], -2, 1, 0], tab: [null, null, null, t(7, 2), t(8, -1), t(7, 2), null], "body label cross": [0, 0, 1, 0, 0, 1, 0, 1, 0] });
  }),
  lamp: sprite({ glow: off("gold"), foot: s("clay", 4, 13, "########"), pole: s("clay", 7, 8, "##/##/##/##/##"), shade: s("gold", 3, 2, "..######../..######../.########./.########./##########/##########"), cord: d("steel", 11, 8, "3/3/4") }, () => {
    const lit = at("4444444444/4444444444/.44444444./..444444..", 3, 8), dark: Pose = { m: "coal" };
    return tl(85, { cord: [1, 2, 0, 0, 0, 1, 2, 0], shade: [0, dark, dark, dark, dark, 0, { shine: 5 }, { shine: 9 }, 0], glow: [lit, null, null, null, null, null, lit, lit, lit, null] }, { 3: 170, 8: 200 });
  }),
  couch: sprite({ back: box("leaf", 3, 3, 10, 6, 1), seat: s("leaf", 3, 9, "##########/##########"), l: box("leaf", 1, 7, 3, 6, 0), r: box("leaf", 12, 7, 3, 6, 0), feet: d("clay", 2, 14, "33........33"), cat: off("copper") }, () => {
    const cat = "#..#/1##1/####", c = (px: number, y: number): Key => ({ ...at(cat, px, y), bare: false });
    return tl(75, { cat: [null, c(6, -4), c(6, 1), c(6, 6), c(6, 4), c(6, 6), c(6, 6), c(6, 6), null], seat: [0, 0, 0, 1, 0, 1, 0, 0, 0], back: [0, 0, 0, 0, 0, 0, 0, 0] }, { 6: 240 });
  }),
  power: sprite({ ring: geoPart("leaf", hoop(38, 322, { r: 5.3, thick: 2.2, head: 0 })), stem: s("leaf", 7, 1, "##/##/##/##/##/##") }, () => {
    const arc = (n: number, m: Material): Key => geoPose(hoop(38, 38 + n, { r: 5.3, thick: 2.2, head: 0 }), { m });
    const dead: Pose = { m: "coal" };
    return tl(65, { stem: [2, { ...dead, dy: 2 }, dead, dead, dead, 0, 0, 0, 0], ring: [0, dead, dead, dead, arc(60, "leaf"), arc(140, "leaf"), arc(220, "leaf"), 0, { shine: 14 }, { shine: 20 }] }, { 2: 130 });
  }),
  sun: sprite({ rays: geoPart("copper", beams(0)), core: disc("gold", 4, 4, 8) }, (p) =>
    tl(70, { rays: [8, 16, 24, 32, 40, 45].map((n, i): Key => geoPose(beams(n, i === 2 || i === 3 ? 7.6 : 6.8))), core: [0, 0, { x: 3, y: 3, g: disc("gold", 0, 0, 10).g }, { x: 3, y: 3, g: disc("gold", 0, 0, 10).g }, 0, 0] })
  ),
  wind: sprite({ a: d("gem", 1, 2, ".....333../....33.33./........33/33333333./3333333.."), b: d("sapphire", 1, 8, "444444444444../4444444444444./...........44/........44.44/.........444."), c: d("gem", 3, 11, "3333/3333"), leaf: off("leaf") }, (p) => {
    const l = (px: number, y: number, i: number): Key => at(["44/4.", ".4/44", "44/.4"][i % 3], px, y);
    return tl(65, { a: [wipe(p.a, 3), wipe(p.a, 6), wipe(p.a, 8), 0, 0, 0, 0, 0, 0], b: [null, wipe(p.b, 3), wipe(p.b, 6), wipe(p.b, 9), wipe(p.b, 12), 0, 0, 0, 0], c: [null, null, null, wipe(p.c, 2), 0, 0, 0, 0, 0], leaf: [l(-1, 13, 0), l(2, 14, 1), l(6, 13, 2), l(9, 6, 0), l(11, 5, 1), l(13, 3, 2), l(16, 1, 0), l(18, -2, 1), null] });
  }),
  umbrella: sprite({ stick: s("clay", 7, 7, "##../##../##../##../##.#/####"), top: s("ruby", 1, 1, "......##....../...########.../..##########../.############./##############/##############/#..###..###..#"), rib: d("ruby", 5, 3, "2....2/2....2/2....2"), rain: off("gem") }, () => {
    const r = (n: number): Key => bits(4, ...[[2, -2], [6, -4], [10, -1], [14, -3]].flatMap(([a, y]) => { const v = y + n; return v < 3 ? [a, v] : []; }));
    return tl(70, { rain: [r(0), r(1), r(2), r(3), bits(4, 1, 0, 14, 0, 7, -1, 0, 3, 15, 3), bits(4, 0, 1, 15, 1, -1, 5, 16, 5), r(1), r(3), null], "top rib stick": [0, 0, 0, 1, 1, 0, 0, 1, 0] });
  }),
  forecast: sprite({ rays: d("copper", 0, 0, ".....4..../.4......../........../4........."), sun: disc("gold", 2, 2, 7), cloud: { ...s("paper", 3, 6, "....###...../..#######.../.##########./############/############/.##########.") }, rain: off("sapphire") }, () => {
    const r = (n: number): Key => at([["4..4..4", ".4..4..", "......."], [".......", "4..4..4", ".4..4.."], [".4..4..", ".......", "4..4..4"]][n % 3].join("/"), 5, 13);
    return tl(85, { sun: [[1, 1], [3, 2], [4, 3], [4, 3], [4, 3], [4, 3], [2, 1], [-1, -1], 0], rays: [null, null, null, null, null, null, null, [-1, -1], 0], cloud: [[-1, 0], [-2, 0], { dx: -2, m: "steel" }, { dx: -2, m: "steel" }, { dx: -2, m: "steel" }, { dx: -2, m: "steel" }, [-1, 0], 0, 0], rain: [null, null, r(0), r(1), r(2), r(0), null] });
  }),
  focus: sprite({ a: disc("ruby", 1, 1, 14), b: disc("paper", 3, 3, 10), c: disc("ruby", 5, 5, 6), dot: d("paper", 7, 7, "55/55"), dart: off("sapphire"), fin: off("gold") }, () => {
    const dart = (n: number): Key => at("....3/...3./..3../.3.../3....", 8 + n, 3 - n), fin = (n: number): Key => at("4../44./.44", 12 + n, 1 - n);
    return tl(60, { dart: [dart(8), dart(5), dart(2), dart(0), dart(0), dart(0), dart(0), dart(0), null], fin: [fin(8), fin(5), fin(2), fin(0), fin(1), fin(0), fin(0), fin(0), null], all: [0, 0, 0, [-1, 1], [1, 0], [-1, 0], 0, 0, 0] }, { 7: 260 });
  }),
};

function needle(deg: number, side: 1 | -1) {
  return geo(deg, (u, v) => v * side >= 0 && Math.abs(u) <= 1.6 * (1 - Math.abs(v) / 5) && Math.abs(v) < 4.8);
}
function dart(deg: number) {
  return geo(deg, (u, v) => v > -6.6 && v < 5.6 && Math.abs(u) < (v + 6.8) * 0.42 && !(v > 2.4 && Math.abs(u) < (v - 2.4) * 1.3));
}
function atSign(deg: number) {
  return geo(deg, (u, v) => {
    const far = Math.hypot(u, v), a = (Math.atan2(v, u) * 180) / Math.PI;
    if (far < 2.9) return far > 1.1;
    if (u > 1.5 && u < 3.2 && v > -2.8 && v < 3) return true;
    return far > 5 && far < 6.7 && !(a > 12 && a < 50);
  });
}
function stripe(deg: number, long: number) {
  return geo(deg, (u, v) => Math.abs(u) < long && Math.abs(v) < 1.5);
}
function capsule(side: 1 | -1, open: number) {
  return geo(-40, (u, v) => {
    const w = u - side * open;
    return w * side >= 0.4 && Math.hypot(Math.max(0, w * side - 3.4), v) < 2.9;
  });
}
function strap(_: number, lift = 0) {
  return geo(-40, (u, v) => { const bend = lift * (Math.abs(u) / 6.6) ** 2; return Math.abs(v - bend) < 2.7 && Math.abs(u) < 6.8 && Math.abs(u) + Math.abs(v - bend) < 8.2; });
}
function patch(_: number) {
  return geo(-40, (u, v) => Math.abs(u) < 2.3 && Math.abs(v) < 2.3);
}
function beams(deg: number, long = 6.8) {
  return geo(deg, (u, v) => {
    const far = Math.hypot(u, v), a = ((((Math.atan2(v, u) * 180) / Math.PI) % 45) + 45) % 45;
    return far < long && far > 2 && Math.min(a, 45 - a) * far * 0.01745 < 1;
  });
}
