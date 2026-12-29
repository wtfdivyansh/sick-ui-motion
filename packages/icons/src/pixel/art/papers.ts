import type { Part } from "../types";
import { plain } from "./states";
import { d, PAGE, s, sprite, tl, x, geo, box, disc, Key, squash, geoPart, geoPose, pane, wipe, off, CROSS, type Sprite } from "./kit";

const cog = (deg: number) => geo(deg, (u, v) => { const far = Math.hypot(u, v), a = ((Math.atan2(u, v) * 180) / Math.PI + 360) % 90; return far > 1.5 && (far < 3.4 || (far < 5 && (a < 17 || a > 73))); }, 8, 9);

/** Moved down, and cut off where the bottom of a folder is. */
const sunk = (part: Part, n: number): Key => (n ? { y: part.y + n, g: part.g.slice(0, Math.max(0, 14 - part.y - n)) } : 0);

export const papers: Record<string, Sprite> = {
  codefile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), left: d("amethyst", 4, 7, "..3/.3./3../.3./..3"), right: d("amethyst", 9, 7, "3../.3./..3/.3./3.."), slash: d("sapphire", 7, 6, ".3/.3/.3/3./3./3./3.") }, () =>
    tl(65, { left: [[2, 0], [2, 0], [1, 0], [-1, 0], 0, 0, 0, 0], right: [[-2, 0], [-2, 0], [-1, 0], [1, 0], 0, 0, 0, 0], slash: [...x(3, null), { y: 6, g: [".3", ".3"] }, { y: 6, g: [".3", ".3", ".3", "3.", "3."] }, 0, -1, 0] })
  ),
  downloadfile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), arrow: d("leaf", 5, 6, "..33../..33../..33../333333/.3333./..33..") }, () =>
    tl(65, { arrow: [-1, -9, -6, -2, 2, 0, -1, 0], page: [0, 0, 0, 0, 1, 0, 0, 0] })
  ),
  imagefile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), pic: d("gem", 4, 6, "44444444/44444444/44444444/44444444/44444444/44444444"), hill: d("leaf", 4, 9, "..3...../.333.3../33333333"), sun: d("gold", 9, 7, "44/44") }, () =>
    tl(65, { "pic hill sun": [[2, 1], [5, 3], [4, -1], [2, -3], [0, -1], [0, 1], 0, 0], page: [0, 0, 0, 0, 0, 1, 0, 0] })
  ),
  addimage: sprite({ card: box("gem", 0, 1, 14, 12), sun: d("gold", 9, 3, "44/44"), hill: d("leaf", 1, 7, "...33......./..3333...3../.333333.333./333333333333/333333333333"), badge: disc("amethyst", 8, 8, 8), sign: d("paper", 9, 9, "..55../..55../555555/555555/..55../..55..") }, (p) => {
    const hill = (n: number): Key => (n ? { y: 12 - n, g: p.hill.g.slice(0, n) } : null);
    return tl(65, { sign: [0], badge: [squash(p.badge, 0.8, 0.8), 0, 0, 0, 0, 0, 0, 0], hill: [hill(0), hill(0), hill(2), hill(4), 0, 0, 0, 0], sun: [null, null, null, null, null, 2, -1, 0] });
  }),
  findinfile: sprite({ page: s("paper", 2, 0, PAGE), text: d("steel", 4, 3, "3333/....../333333/....../3333"), found: { ...d("gold", 4, 7, "44444"), g: [] }, lens: disc("gem", 6, 6, 7), grip: d("coal", 12, 12, "22../222./.222/..22") }, () => {
    const mark: Key = { g: ["4444"] };
    return tl(70, { "lens grip": [[-3, -4], [-1, -5], [1, -4], [-2, -2], [1, -1], [1, 1], [1, 1], 0], found: [null, null, null, null, mark, mark, mark, mark] });
  }),
  configfile: sprite({ page: s("paper", 3, 0, PAGE + "/##########"), cog: geoPart("amethyst", cog(0)) }, () => tl(65, { cog: [10, 25, 45, 60, 75, 90, 95, 88].map((deg): Key => geoPose(cog(deg))) })),
  uploadfile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), arrow: d("sapphire", 5, 6, "..33../.3333./333333/..33../..33../..33..") }, () =>
    tl(65, { arrow: [1, -4, -8, null, { y: 12, g: ["..33..", ".3333."] }, 3, -1, 0], page: [0, 0, 1, 1, 0, 0, -1, 0] })
  ),
  clipboardcheck: sprite({ board: box("gold", 2, 2, 12, 13), sheet: pane("paper", 4, 4, 8, 9, 5), tick: d("leaf", 4, 6, "......33/.....333/33..333./333333../.3333.../..33...."), clip: box("steel", 5, 0, 6, 4, 0) }, (p) =>
    tl(65, { tick: [null, null, wipe(p.tick, 3), wipe(p.tick, 6), 0, 0, 0, 0], "board sheet tick": [0, 0, 0, 0, [-1, 0], [1, 0], [-1, 0], 0] })
  ),
  editfile: sprite({ page: s("paper", 1, 1, PAGE + "/##########"), text: d("steel", 3, 4, "3333"), more: d("steel", 3, 7, "333333"), ink: d("sapphire", 3, 10, "33333"), pen: s("gold", 7, 3, ".....##/....###/...###./..###../.###.../##...../#......"), tip: d("clay", 7, 9, "1") }, () => {
    const w = (n: number): Key => ({ g: n ? ["3".repeat(n)] : [] });
    return tl(65, { text: [null, w(2), 0, 0, 0, 0, 0, 0, 0, 0, 0], more: [null, null, null, null, w(2), w(4), 0, 0, 0, 0, 0], ink: [null, null, null, null, null, null, null, null, w(2), w(4), 0], "pen tip": [[-4, -6], [-2, -5], [0, -5], [-3, -4], [-2, -2], [0, -2], [2, -2], [-3, -1], [-2, 0], [0, 0], [1, 0]] });
  }),
  movetofolder: sprite({ back: s("gold", 1, 2, "#####......../######......./#############/#############/#############/#############"), sheet: off("paper"), front: box("gold", 1, 5, 14, 9, 0), arrow: d("sapphire", 4, 6, "....3../....33./333333./3333333/333333./....33./....3..") }, () => {
    const sheet = (x: number, y: number): Key => ({ x, y, g: Array(7).fill("55555") });
    return tl(60, { sheet: [sheet(-3, 0), sheet(-1, -3), sheet(3, -4), sheet(5, -2), sheet(5, 2), sheet(5, 6), null, null, null], arrow: [[-1, 0], [-1, 0], [1, 0], [2, 0], [1, 0], 0, 0, 0, 0], front: [0, 0, 0, 0, 0, 1, -1, 0, 0] });
  }),
  audiofile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), note: d("amethyst", 5, 5, "...3333/..33333/..33..3/..3...3/..3...3/.33..33/333.333/.3...3.") }, () =>
    tl(75, { note: [-1, -2, 0, [1, -1], [1, -2], 0, [-1, -1], 0], page: [0, 0, 1, 0, 0, 1, 0, 0] })
  ),
  videofile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), cam: d("amethyst", 4, 7, "33333..3/36333.33/33333333/33333333/33333.33/33333..3") }, () => {
    const mid: Key = { x: 6, y: 7, g: ["3333", "3633", "3333", "3333", "3333", "3333"] }, back: Key = { g: ["3..33333", "33.33363", "33333333", "33333333", "33.33333", "3..33333"] };
    return tl(75, { cam: [mid, back, back, back, mid, 0, -1, 0], page: [0, 0, 0, 0, 0, 0, 1, 0] }, { 2: 160 });
  }),
  brokenimage: sprite({ left: s("gem", 0, 2, "######../#####.../####..../#####.../######../#######./######../#####.../####..../#####..."), right: s("gem", 7, 3, "..#######/.########/#########/.########/..#######/...######/..#######/.########/#########/.########"), hill: d("leaf", 1, 8, "..3.../.333../33333./3333.."), hillb: d("leaf", 9, 9, "..3..../.333.3./3333333"), sun: d("gold", 12, 5, "44/44") }, () =>
    tl(70, { "left hill": [[-1, 0], 1, [1, 1], 0, [1, 0], [1, 1], [-1, -1], 0, 0], "right hillb sun": [[1, 0], 0, [-1, 0], [1, 1], [-1, 0], [-1, 0], [1, 2], [0, 1], 0] }, { 5: 130 })
  ),
  unarchive: sprite({ crate: box("gold", 2, 5, 12, 10, 0), arrow: d("copper", 5, 8, "..11../.1111./111111/..11../..11../..11.."), lid: box("ruby", 1, 2, 14, 4, 0) }, () =>
    tl(60, { arrow: [1, -2, 0, 1, -2, 0, 1, -3, -1, 0, 0], lid: [0, -1, 0, 0, -1, 0, 0, -4, -3, 0, 0], crate: [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0] })
  ),
  bookmarkadd: sprite({ mark: s("ruby", 3, 1, "##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/####..####/###....###/##......##"), sign: d("paper", 5, 4, "..55../..55../555555/555555/..55../..55.."), roll: off("ruby") }, (p) => {
    const cut = (n: number): Key => ({ g: p.mark.g.slice(0, n) }), roll = (y: number): Key => ({ x: 3, y, g: ["5555555555", "4444444444", "2222222222"] });
    return tl(60, { mark: [cut(1), cut(1), cut(4), cut(7), cut(10), 0, 0, 0, 0], roll: [roll(1), roll(1), roll(4), roll(7), roll(10), null, null, null, null], sign: [null, null, null, null, null, null, -1, 0, 0] });
  }),
  duplicate: sprite({ back: box("gem", 1, 1, 10, 10), front: box("sapphire", 5, 5, 10, 10), sign: d("paper", 7, 7, "..55../..55../555555/555555/..55../..55..") }, () =>
    tl(60, { front: [[-2, -2], [-4, -4], [-4, -4], [-2, -2], [0, 0], [1, 1], 0, 0], sign: [null, null, null, null, { x: 9, y: 9, g: ["55", "55"] }, [1, 1], 0, 0] })
  ),
  unknownfile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), hook: d("amethyst", 6, 4, ".333./3..33/...33/..33./..3.."), dot: d("amethyst", 8, 11, "3/3") }, () =>
    tl(60, { dot: [1, [2, -2], [3, -6], [2, -9], [0, -10], [0, -8], null, 0, 0, 0], hook: [0, -1, 0, 0, 0, 0, 1, 1, 0, 0], page: [0, 0, 0, 0, 0, 0, 0, 1, 0, 0] })
  ),
  approvedfile: sprite({ page: s("paper", 1, 1, PAGE + "/##########"), text: d("steel", 3, 5, "333333/....../333..."), seal: s("leaf", 7, 7, "..#.##.../.#######./#########/.########/########./#########/.#######./..##.#..."), tick: d("paper", 9, 9, "....5/5..55/55.5./.55../.5...") }, (p) =>
    tl(60, { seal: [squash(p.seal, 0.7, 0.7, 1, 1), squash(p.seal, 0.35, 0.35, 1, 1), null, squash(p.seal, 0.35, 0.35, 1, 1), squash(p.seal, 0.7, 0.7, 1, 1), [-1, 0], 0, 0, 0], tick: [null, null, null, null, null, wipe(p.tick, 2), 0, -1, 0] })
  ),
  filewarning: sprite({ page: s("paper", 1, 1, PAGE + "/##########"), text: d("steel", 3, 5, "333333/....../333..."), sign: s("gold", 7, 7, "...##.../...##.../..####../..####../.######./.######./########/########"), mark: d("coal", 10, 9, "11/11/11/../11") }, () =>
    tl(60, { "sign mark": [[-1, -1], [-1, -2], [-1, -1], 0, [1, -1], [1, -1], 0, [-1, 0], 0, 0] })
  ),
  worddocument: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), w: d("sapphire", 4, 5, "3......3/3..33..3/33.33.33/.33..33./.3....3."), text: d("steel", 5, 12, "333333") }, (p) =>
    tl(60, { w: [null, null, wipe(p.w, 2), wipe(p.w, 4), wipe(p.w, 6), 0, 0, 0, 0], text: [null, null, null, null, null, null, wipe(p.text, 3), 0, 0], page: [0, 0, 0, 0, 0, 0, 0, 0, 0] })
  ),
  searchfolder: sprite({ back: s("gold", 0, 1, "#####.........../######........../################/################/################/################/################/################"), grip: s("coal", 11, 9, "##./###/.##"), lens: disc("sapphire", 5, 3, 8), glass: d("gem", 7, 5, "5555/5555/5555/5555"), front: box("gold", 0, 10, 16, 5, 0) }, (p) =>
    tl(60, { lens: [2, 5, 7, 7, 7, 4, 0, -2, -1, 0].map((n) => sunk(p.lens, n)), glass: [2, 5, 7, 7, 7, 4, 0, -2, -1, 0].map((n) => sunk(p.glass, n)), grip: [null, null, null, null, null, null, 0, -2, -1, 0], front: [0, 0, 0, [-1, 0], [1, 0], 0, 0, 0, 0, 0] })
  ),
  deletefolder: sprite({ back: s("gold", 0, 2, "#####......../######......./#############/#############"), front: box("gold", 0, 5, 14, 10, 0), badge: plain(disc("ruby", 7, 7, 9)), sign: d("paper", 9, 9, CROSS) }, () =>
    tl(60, { "badge sign": [-2, -5, [-1, -6], [-2, -4], [-2, 1], [-1, -2], 0, 0, 0], front: [0, 0, 0, 0, { y: 7, g: box("gold", 0, 0, 14, 8, 0).g }, { y: 4, g: box("gold", 0, 0, 14, 11, 0).g }, 0, 0, 0], back: [0, 0, 0, 0, 2, -1, 0, 0, 0] })
  ),
  deletefile: sprite({ page: s("paper", 1, 1, PAGE + "/##########"), text: d("steel", 3, 5, "333333/....../3333.."), badge: plain(disc("ruby", 7, 7, 9)), sign: d("paper", 9, 9, CROSS) }, (p) => {
    const ball = (y: number, x = 2): Key => ({ x, y, g: [".5544.", "553344", "544533", "443544", "433443", ".4333."] });
    return tl(60, { page: [squash(p.page, 0.8, 0.8), ball(5), ball(2), ball(1, 1), ball(3, 1), ball(7), ball(5), ball(7), squash(p.page, 0.8, 0.8), 0, 0], text: [null, null, null, null, null, null, null, null, null, 0, 0], "badge sign": [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0] });
  }),
  folders: sprite({ back: s("sapphire", 3, 1, "#####......../######......./#############/#############/#############/#############/#############/#############/#############"), front: s("gold", 0, 5, "#####......../######......./#############/#############/#############/#############/#############/#############/#############/#############") }, () =>
    tl(60, { back: [0, [0, -2], [1, -3], [0, -2], 0, 0, 1, 0, 0, 0], front: [1, 1, 1, 0, -1, [-1, -3], [0, -2], 1, 0, 0] })
  ),
  slidesfile: sprite({ page: s("paper", 3, 1, PAGE + "/##########"), slide: d("gold", 4, 6, "44444444/44444444/44444444/44444444/44444444/33333333"), a: d("copper", 5, 9, "2/2"), b: d("copper", 7, 8, "2/2/2"), c: d("copper", 9, 7, "2/2/2/2") }, (p) =>
    tl(60, { slide: [wipe(p.slide, 5), wipe(p.slide, 2), null, { x: 10, g: Array(6).fill("44") }, { x: 7, g: Array(6).fill("44444") }, 0, 0, 0, 0, 0], a: [null, null, null, null, null, 0, 0, 0, 0, 0], b: [null, null, null, null, null, null, 0, 0, 0, 0], c: [null, null, null, null, null, null, null, -1, 0, 0] })
  ),
  folderupload: sprite({ back: s("gold", 1, 2, "#####......../######......./#############/#############/#############/#############"), front: box("gold", 1, 5, 14, 9, 0), arrow: d("copper", 5, 7, "..11../.1111./111111/..11../..11../..11..") }, () =>
    tl(60, { "back front": [0, 1, 0, -2, -3, -3, 0, 1, 0, 0], arrow: [1, 2, -1, -4, -4, -3, 0, 2, 0, 0] })
  ),
  removefromlist: sprite({ a: d("sapphire", 1, 2, "44444444444444/33333333333333"), b: d("sapphire", 1, 6, "44444444444444/33333333333333"), c: d("gem", 1, 10, "444444/333333"), sign: s("ruby", 8, 8, "##...##/###.###/.#####./..###../.#####./###.###/##...##") }, () => {
    const c = (from: number, n: number): Key => ({ x: from, y: 10, g: ["4".repeat(n), "3".repeat(n)] });
    return tl(55, { c: [c(3, 6), c(5, 4), c(7, 2), null, null, null, c(1, 1), c(1, 4), 0, 0], sign: [[-1, 0], 0, 0, [1, 0], [-1, 0], [1, 0], 0, 0, 0, 0] });
  }),
  deepresearch: sprite({ far: box("amethyst", 5, 0, 10, 12), near: box("gem", 3, 1, 10, 12), page: box("paper", 0, 2, 11, 13), text: d("steel", 2, 4, "2222222/......./......./......./2222.../......./22....."), find: d("gold", 2, 6, "5555555/4444444"), flip: off("paper"), grip: s("gold", 12, 12, "##../###./.###"), rim: geoPart("sapphire", geo(0, (u, v) => { const r = Math.hypot(u, v); return r > 2.7 && r < 4.7; }, 9.5, 9.5)) }, () => {
    const flip = (n: number): Key => ({ x: 0, y: 2, g: Array.from({ length: n }, (_, y) => (y === n - 1 ? "33333333333" : y % 2 ? "5.222222.55".replaceAll(".", "5") : "55555555555")) });
    return tl(60, { flip: [flip(10), flip(5), flip(10), flip(5), flip(10), flip(4), null, null, null, null, null, null], find: [null, null, null, null, null, null, null, 0, 0, 0, 0, 0], "grip rim": [0, 0, 0, 0, [-1, -1], [-3, -2], [-5, -3], [-5, -3], [-5, -3], [-2, -1], 0, 0] });
  }),
};
