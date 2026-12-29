import { cog } from "./coding";
import { box, d, disc, geo, geoPart, geoPose, off, pane, s, sprite, squash, tl, type Key, type Sprite } from "./kit";
import type { Material, Part } from "../types";

/** A model: a cube, 9 wide and 10 tall. */
export const cube = (m: Material, x: number, y: number): Part => ({ m, x, y, g: ["....5....", "..55555..", "555555555", "455555553", "444555333", "444453333", "444443333", "444443333", "..44433..", "....4...."] });
const arc = (from: number, to: number) => geo(0, (u, v) => { const r = Math.hypot(u, v), a = ((Math.atan2(u, -v) * 180) / Math.PI + 360) % 360; return r > 5.5 && r < 7.9 && a >= from && a < to; }, 7.5, 7.5);

export const asking: Record<string, Sprite> = {
  localmodel: sprite({ lid: box("coal", 1, 1, 14, 12, 0), view: pane("gem", 2, 2, 12, 10, 4), base: s("coal", 0, 13, "################/.##############."), cube: cube("amethyst", 4, 2) }, (p) =>
    tl(60, { cube: [squash(p.cube, 0.5, 0.5), null, -6, -4, 0, 1, -1, 0, 0], "lid view": [0, 0, 0, 0, 0, 1, 0, 0, 0], view: [0, 0, 0, 0, 0, { m: "paper" }, { m: "paper" }, 0, 0], base: [0, 0, 0, 0, 0, 0, 0, 0, 0] })
  ),
  modelpicker: sprite({ cube: cube("amethyst", 0, 3), up: s("sapphire", 10, 2, "..##../.####./##..##"), down: s("sapphire", 10, 11, "##..##/.####./..##..") }, (p) => {
    const other: Key = { m: "leaf" };
    return tl(60, { cube: [{ dy: -2 }, squash(p.cube, 0.6, 0.6, 0.5, 0), { ...squash(p.cube, 0.6, 0.6, 0.5, 1), m: "leaf" }, { ...other, dy: 1 }, other, { ...other, dy: 2 }, { ...squash(p.cube, 0.6, 0.6, 0.5, 1), m: "leaf" }, squash(p.cube, 0.6, 0.6, 0.5, 0), -1, 0], up: [-1, -2, 0, 0, 0, 0, 0, 0, 0, 0], down: [0, 0, 0, 0, 0, 1, 2, 0, 0, 0] }, { 4: 160 });
  }),
  aichat: sprite({ bubble: s("sapphire", 1, 1, "..##########../.############./##############/##############/##############/##############/##############/##############/.############./..##########../..###........./..##........../..#..........."), star: s("gold", 5, 2, "...#.../..###../.#####./#######/.#####./..###../...#..."), a: off("paper"), b: off("paper"), c: off("paper") }, (p) => {
    const dot = (x: number, y: number): Key => ({ x, y, g: ["55", "55"] });
    return tl(65, { star: [squash(p.star, 0.4, 0.4), null, null, null, null, null, squash(p.star, 0.5, 0.5), squash(p.star, 1.2, 1.2), 0, 0], a: [null, dot(4, 5), dot(4, 3), dot(4, 5), dot(4, 5), dot(6, 5), null, null, null, null], b: [null, dot(7, 5), dot(7, 5), dot(7, 3), dot(7, 5), dot(7, 5), null, null, null, null], c: [null, dot(10, 5), dot(10, 5), dot(10, 5), dot(10, 3), dot(8, 5), null, null, null, null] });
  }),
  summarise: sprite({ page: box("paper", 2, 1, 12, 14), many: off("steel"), a: d("amethyst", 4, 4, "44444444/33333333"), b: d("amethyst", 4, 7, "44444444/33333333"), c: d("amethyst", 4, 10, "44444/33333") }, () => {
    const many = (y: number, step: number): Key => ({ x: 4, y, g: Array.from({ length: 6 * step - step + 1 }, (_, i) => (i % step ? "" : i === 5 * step ? "33333" : "33333333")) });
    const page = (g: number): Key => ({ y: 1 - g, g: box("paper", 0, 0, 12, 14 + 2 * g).g });
    return tl(65, { page: [page(1), page(1), page(1), page(0), 0, { y: 2, g: box("paper", 0, 0, 12, 12).g }, page(1), 0, 0], many: [many(2, 2), many(2, 2), many(2, 2), many(3, 2), many(5, 1), null, null, null, null], a: [null, null, null, null, null, 1, 0, 0, 0], b: [null, null, null, null, null, 0, 0, 0, 0], c: [null, null, null, null, null, -1, 0, 0, 0] });
  }),
  contextlimit: sprite({ track: geoPart("paper", arc(0, 360)), used: geoPart("sapphire", arc(0, 225), { bare: true }), hot: geoPart("ruby", arc(225, 305), { bare: true }), page: box("paper", 5, 4, 6, 8, 0), text: d("steel", 6, 6, "3333/..../33..") }, () => {
    const to = (n: number): Key => geoPose(arc(0, n)), hot = (n: number): Key => geoPose(arc(225, n));
    return tl(60, { used: [to(10), to(50), to(105), to(160), to(210), 0, 0, 0, 0, 0], hot: [null, null, null, null, null, hot(250), hot(280), 0, 0, 0], "page text": [0, 0, 0, 0, 0, [-1, 0], [1, 0], [-1, 0], [1, 0], 0] });
  }),
  websearch: sprite({ globe: disc("sapphire", 0, 0, 13), land: d("leaf", 2, 2, "..333..../.3333..../.333..33./..33.3333/..3..3333/......333/......33."), grip: s("gold", 12, 12, "##../###./.###"), rim: geoPart("amethyst", geo(0, (u, v) => { const r = Math.hypot(u, v); return r > 2.7 && r < 4.7; }, 9.5, 9.5)) }, (p) =>
    tl(60, { "grip rim": [[0, 1], [-3, 0], [-5, -3], [-5, -4], [-4, -4], [-1, -4], [0, -2], [0, 1], 0], land: [0, 0, { ...squash(p.land, 1.2, 1.2, 0, 0) }, { ...squash(p.land, 1.3, 1.3, 0, 0) }, { ...squash(p.land, 1.3, 1.3, 0.5, 0) }, { ...squash(p.land, 1.2, 1.2, 1, 0) }, 0, 0, 0] })
  ),
  systemprompt: sprite({ page: box("paper", 0, 0, 13, 15), mark: d("amethyst", 2, 2, "44.../.44../..44./.44../44..."), under: d("steel", 7, 6, "2222"), gear: geoPart("sapphire", cog(0, 6, 4.8, 11, 11)) }, () =>
    tl(60, { "page mark under": [-1, -2, -2, -2, -1, -1, 1, 0, 0], gear: [15, 30, 48, 66, 84, 102, 125, 120, 120].map((n): Key => geoPose(cog(n, 6, 4.8, 11, 11))) })
  ),
  suggestedprompts: sprite({ a: box("paper", 0, 0, 11, 4, 1), at: d("steel", 2, 1, "222222"), b: box("sapphire", 2, 6, 14, 4, 1), bt: d("paper", 4, 7, "55555555"), c: box("paper", 0, 12, 10, 4, 1), ct: d("steel", 2, 13, "22222") }, () => {
    const plainPaper: Key = { m: "paper" }, dark: Key = { m: "steel", g: ["22222222"] };
    return tl(60, { "a at": [null, 2, -1, 0, 0, 0, 0, 0, 0, 0], b: [null, null, { m: "paper", dy: 2 }, { m: "paper", dy: -1 }, plainPaper, plainPaper, { m: "paper", dy: 1 }, -1, 0, 0], bt: [null, null, { ...(dark as object), dy: 2 }, { ...(dark as object), dy: -1 }, dark, dark, { ...(dark as object), dy: 1 }, -1, 0, 0], "c ct": [null, null, null, 2, -1, 0, 0, 0, 0, 0] });
  }),
  promptlibrary: sprite({ back: box("amethyst", 2, 0, 12, 10), card: box("gold", 2, 3, 12, 9), note: d("trim", 4, 4, "11111"), front: box("paper", 2, 6, 12, 8), text: d("steel", 4, 7, "222222"), tray: s("sapphire", 0, 9, "#####......#####/######....######/################/################/################/################/.##############.") }, () =>
    tl(65, { "card note": [1, -2, -5, -4, -4, -4, -2, 1, 0], back: [0, 0, 0, 0, 0, 0, 0, 0, 0], "front text": [0, 1, 1, 1, 1, 1, 1, 0, 0], tray: [1, 0, 0, 0, 0, 0, 0, 1, 0] })
  ),
  reasoningeffort: sprite({ brain: s("pink", 2, 0, "..###..###../.#####.####./############/############/############/############/############/.##########./.####..####./..###..###.."), folds: d("ruby", 2, 0, "............/......3...../..33..3..33./...3..3..3../......3...../.33...3..33./..3...3...3./......3...../............"), base: d("steel", 0, 13, "2222..2222..2222/2222..2222..2222/2222..2222..2222"), a: d("sapphire", 0, 13, "5555/4444/3333"), b: d("amethyst", 6, 13, "5555/4444/3333"), c: d("gold", 12, 13, "5555/4444/3333") }, () =>
    tl(65, { a: [null, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0], b: [null, null, null, null, -1, 0, 0, 0, 0, 0, 0], c: [null, null, null, null, null, null, null, -1, 0, 0, 0], "brain folds": [0, 1, 0, 0, 1, 0, 0, 1, -1, 1, 0] })
  ),
  modelrouting: sprite({ wires: d("steel", 4, 1, "....333/...3.../...3.../..3..../..3..../.3...../3333333/3333333/.3...../..3..../..3..../...3.../...3.../....333"), a: box("amethyst", 11, 0, 5, 4, 0), b: box("sapphire", 11, 6, 5, 4, 0), c: box("leaf", 11, 12, 5, 4, 0), ball: disc("gold", 0, 6, 4) }, (p) =>
    tl(60, { ball: [[1, -2], [2, -3], [1, 2], [2, 3], [0, 0], [4, 0], [9, 0], null, null, null, squash(p.ball, 0.5, 0.5), 0], a: [0, [1, 0], 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], c: [0, 0, 0, [1, 0], 0, 0, 0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0, 0, { dx: 1, shine: 1 }, { dx: -1, shine: 3 }, 0, 0, 0] })
  ),
  improveprompt: sprite({ mess: d("amethyst", 0, 1, "..555...555../.5...5.5...5./5....55....5./5...5.5...5.5/.5.5..5..5..5/..5....55...5./.5.5...55..../5...555..5555"), neat: d("leaf", 0, 12, "5555555555555555/4444444444444444"), star: s("gold", 12, 1, ".#./###/.#.") }, () => {
    const row = (y: number, h: number): Key => ({ x: 0, y, g: [0, 1, 2, 3].slice(0, h).map((i) => (h === 2 ? "5".repeat(14 + i) : i % 2 ? ".555.555.555.5" : "555.555.555.55")) });
    return tl(60, { neat: [null, null, null, null, null, 1, 0, 0, 0, 0, 0], mess: [[1, 0], row(2, 4), row(4, 2), row(7, 2), row(10, 2), null, null, { g: ["..55", ".5..", "5...", "5...", ".5.5", "..5.", ".5.5", "5..."] }, { g: ["..555...", ".5...5.5", "5....55.", "5...5.5.", ".5.5..5.", "..5....5", ".5.5...5", "5...555."] }, 0, 0], star: [0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0] });
  }),
};
