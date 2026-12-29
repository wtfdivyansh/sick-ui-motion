import { plain } from "./states";
import { s, sprite, tl, d, box, off, Key, wipe, geoPart, geo, disc, squash, TICK, rows, type Sprite } from "./kit";

const sign = "....##..../..######../.########/###.##.###/###.##..../########../.########./..########/....##.###/###.##.###/########./.######../....##....";

const label = "#####...../######..../#######.../########../#########./##########/.########./..######../...####.../....##....";

export const business: Record<string, Sprite> = {
  dollar: sprite({ a: s("leaf", 3, 1, sign) }, (p) => {
    const w = (n: number) => ({ x: 8 - Math.ceil(n / 2), g: p.a.g.map((row) => { const full = row.padEnd(10, "."); return Array.from({ length: n }, (_, i) => full[Math.floor(((i + 0.5) * 10) / n)]).join(""); }) });
    return tl(60, { a: [1, -2, { ...w(6), dy: -3 }, { ...w(2), dy: -3 }, { ...w(6), dy: -2 }, 0, 1, 0, 0] });
  }),
  tags: sprite({ back: s("amethyst", 5, 1, label), front: s("gold", 1, 4, label), hole: d("clay", 3, 6, "11/11") }, () =>
    tl(65, { front: [[-1, 0], [-1, 1], [-2, 2], [-1, 1], [1, -1], [0, 1], 0, 0], hole: [[-1, 0], [-1, 1], [-2, 2], [-1, 1], [1, -1], [0, 1], 0, 0], back: [0, [1, -1], [1, -1], [1, 0], [0, 1], 0, 0, 0] })
  ),
  scale: sprite({ post: d("steel", 7, 2, "33/33/33/33/33/33/33/33/33/33/33/33"), foot: box("steel", 4, 13, 8, 2, 0), beam: d("gold", 1, 3, "44444444444444"), left: s("sapphire", 0, 8, "#####/.###."), right: s("sapphire", 11, 8, "#####/.###."), ropes: off("coal"), a: off("gold"), b: off("gold") }, () => {
    const beam = (n: number): Key => ({ x: 1, y: 3 - Math.abs(n), g: Array.from({ length: 2 * Math.abs(n) + 1 }, (_, y) => Array.from({ length: 14 }, (_, x) => (y === Math.round(((n >= 0 ? 13 - x : x) / 13) * 2 * Math.abs(n)) ? "4" : ".")).join("")) });
    const coin = (px: number, py: number): Key => ({ x: px, y: py, g: ["444", "333"] });
    const tip = [0, 0, 1, 2, 2, 0, -1, 0, 0];
    return tl(75, { beam: tip.map((n): Key => (n ? beam(n) : 0)), left: tip.map((n) => 2 * n), right: tip.map((n) => -2 * n), a: [coin(1, 1), coin(1, 6), coin(1, 8), coin(1, 10), coin(1, 10), coin(1, 6), coin(1, 4), coin(1, 6), null], b: [null, null, null, coin(12, -2), coin(12, 2), coin(12, 6), coin(12, 8), coin(12, 6), null] }, { 3: 150, 7: 170 });
  }),
  percent: sprite({ bar: s("amethyst", 3, 1, "........##/.......###/......###./......##../.....###../....###.../....##..../...###..../..###...../..##....../.###....../###......./##........"), a: s("sapphire", 1, 2, ".###./#####/##1##/#####/.###."), b: s("sapphire", 10, 9, ".###./#####/##1##/#####/.###.") }, () =>
    tl(55, { a: [[-1, -1], [3, -2], [8, -1], [10, 3], [9, 7], [9, 7], [6, 9], [1, 8], [-1, 4], [0, -1], 0], b: [[1, 1], [-3, 2], [-8, 1], [-10, -3], [-9, -7], [-9, -7], [-6, -9], [-1, -8], [1, -4], [0, 1], 0] })
  ),
  calendarcheck: sprite({ back: box("paper", 1, 3, 14, 12), page: d("paper", 2, 5, "444444444444/555555555555/555555555555/555555555555/555555555555/555555555555/555555555555/555555555555/444444444444"), tick: d("leaf", 5, 7, "......3/.....33/3...33./33.33../.333.../..3...."), top: box("sapphire", 1, 2, 14, 4, 0), rings: d("coal", 4, 1, "1......1/1......1/1......1") }, (p) => {
    const page = (n: number): Key => ({ g: [...p.page.g.slice(0, n), "222222222222"] });
    return tl(60, { page: [page(6), page(3), page(1), page(0), page(2), page(6), 0, 0, 0, 0, 0], tick: [wipe(p.tick, 0), null, null, null, null, null, null, wipe(p.tick, 3), wipe(p.tick, 5), -1, 0] });
  }),
  award: sprite({ l: s("sapphire", 2, 9, "..###/.####/.####/####./####./#.##./....."), r: s("sapphire", 9, 9, "###../####./####./.####/.####/.##.#/....."), disc: geoPart("gold", geo(0, (u, v) => Math.hypot(u, v) < 5 + 0.7 * Math.cos(10 * Math.atan2(v, u)), 7.5, 5.5)), star: d("ruby", 5, 3, "..44../444444/.4444./.4444./44..44") }, () =>
    tl(60, { star: [1, -2, -4, -4, -2, 1, 0, 0, 0], disc: [1, 0, 0, 0, 0, 1, 0, -1, 0], l: [0, 0, 0, 0, 0, [-1, 0], [-2, -1], [-1, 0], 0], r: [0, 0, 0, 0, 0, [1, 0], [2, -1], [1, 0], 0] })
  ),
  daterange: sprite({ back: box("paper", 1, 3, 14, 12), top: box("amethyst", 1, 2, 14, 4, 0), rings: d("coal", 4, 1, "1......1/1......1/1......1"), bar: d("amethyst", 5, 10, "555555"), a: d("amethyst", 3, 9, ".3./333/.3."), b: d("amethyst", 10, 9, ".3./333/.3.") }, (p) => {
    const bar = (n: number): Key => (n ? wipe(p.bar, n) : null);
    return tl(60, { b: [[-3, 0], [-7, 0], [-7, 0], [-5, 0], [-2, 0], [1, 0], 0, 0], bar: [bar(3), bar(0), bar(0), bar(1), bar(4), { g: ["5555555"] }, 0, 0], a: [0, 0, [-1, 0], 0, 0, 0, 0, 0] });
  }),
  certificate: sprite({ sheet: box("paper", 0, 2, 16, 11), text: d("steel", 2, 4, "333333"), ink: d("sapphire", 2, 8, ".3..3./3.33.3/......"), tails: s("ruby", 9, 10, "####/####/####/#..#"), seal: disc("gold", 8, 5, 6) }, (p) =>
    tl(60, { ink: [null, null, wipe(p.ink, 2), wipe(p.ink, 4), 0, 0, 0, 0, 0, 0], seal: [-2, null, null, null, null, squash(p.seal, 1.6, 1.6), squash(p.seal, 1.3, 1.3), squash(p.seal, 1.15, 0.85), 0, 0], tails: [-1, null, null, null, null, null, null, 0, 1, 0], sheet: [0, 0, 0, 0, 0, 0, 0, 1, 0, 0] })
  ),
  openpackage: sprite({ toy: off("ruby"), body: s("gold", 2, 7, "############/############/############/############/############/############/############/############"), seam: d("copper", 7, 7, "33/33/33"), l: s("trim", 0, 4, "..#####/.#####./#####.."), r: s("trim", 9, 4, "#####../.#####./..#####") }, () => {
    const toy = (y: number): Key => ({ x: 5, y, g: disc("ruby", 0, 0, 6).g.slice(0, Math.max(0, 7 - y)) });
    const flat: Key = { x: 2, y: 5, g: ["555555", "444444"] }, other: Key = { x: 8, y: 5, g: ["555555", "444444"] };
    return tl(60, { l: [flat, flat, flat, [0, -1], [0, -1], 0, 0, 0, 0, 0], r: [other, other, other, [0, -1], [0, -1], 0, 0, 0, 0, 0], toy: [null, null, null, toy(2), toy(-1), toy(-2), toy(0), toy(4), null, null], "body seam": [0, 1, 1, -1, 0, 0, 0, 0, 1, 0] });
  }),
  packagecheck: sprite({ body: box("gold", 0, 2, 14, 12, 0), line: d("copper", 0, 5, "33333333333333"), tape: d("ruby", 6, 2, "55/44/44/44/44/44"), badge: plain(disc("leaf", 7, 7, 9)), tick: d("paper", 9, 9, TICK) }, (p) =>
    tl(60, { tape: [rows(p.tape, 0), rows(p.tape, 1), rows(p.tape, 3), rows(p.tape, 5), 0, 0, 0, 0, 0], "badge tick": [null, null, null, null, null, -2, 1, 0, 0], body: [0, 0, 0, 0, 1, 0, 1, 0, 0], line: [0, 0, 0, 0, 1, 0, 1, 0, 0] })
  ),
};
