import { at, block, box, d, disc, off, PAGE, pane, plot, PLUS, q, s, sprite, squash, tl, wipe, type Key, type Sprite } from "./kit";
import { basics } from "./basics";
import { bar, badge } from "./actions";
import type { Pose } from "../types";

const user = basics.user.parts;
const shield = ".....##...../..########../############/############/############/############/############/############/.##########./.##########./..########../...######.../.....##.....";

export const utilities: Record<string, Sprite> = {
  screenshare: sprite({ stand: s("steel", 5, 13, "######"), body: box("steel", 1, 2, 14, 10, 1), view: pane("sapphire", 2, 3, 12, 8, 3), arrow: d("paper", 5, 3, "..55../.5555./555555/..55../..55../..55../..55..") }, () =>
    tl(65, { arrow: [1, { ...at("..55../.5555./555555/..55../..55..", 5, 6) }, 0, at(".5555./555555/..55../..55../..55../..55../..55..", 5, 3), at("..55../..55../..55../..55..", 5, 3), at("..55../..55..", 5, 3), null, at("..55..", 5, 10), at("..55../.5555./555555", 5, 8), at("..55../.5555./555555/..55../..55..", 5, 6), 0], view: [0, 0, 0, 0, 0, { m: "gem" }, { m: "gem" }, 0, 0, 0, 0] })
  ),
  cameraoff: sprite({ top: s("sapphire", 5, 2, "######"), body: box("sapphire", 1, 4, 14, 10, 1), ring: disc("steel", 4, 5, 8), lens: disc("coal", 5, 6, 6), bar }, (p) =>
    tl(75, { bar: [wipe(p.bar, 6), null, null, null, null, wipe(p.bar, 4), wipe(p.bar, 9), 0, 0, 0], ring: [0, 0, squash(p.ring, 1.1, 1.1), squash(p.ring, 1.1, 1.1), 0, 0, 0, 0, 0, 0], lens: [0, { m: "gem" }, { m: "gem" }, { m: "gem" }, { m: "gem" }, 0, 0, 0, 0, 0], all: [0, 0, 0, 0, 0, 0, 0, [1, 0], [-1, 0], 0] })
  ),
  wifioff: sprite({ far: s("sapphire", 2, 3, "...######.../.##......##./#..........#"), mid: s("sapphire", 4, 7, "..####../##....##"), dot: s("gem", 7, 11, "##/##"), bar }, (p) =>
    tl(85, { bar: [wipe(p.bar, 6), null, null, null, null, wipe(p.bar, 4), wipe(p.bar, 9), 0, 0], far: [0, 0, null, null, null, null, null, 0, 0], mid: [0, 0, 0, null, null, null, 0, 0, 0], dot: [0, 0, 0, 0, { m: "ruby" }, { m: "ruby" }, 0, 0, 0] })
  ),
  qrscan: sprite({ corners: d("sapphire", 0, 0, plot(16, 16, (c, y) => ((c < 2 || c > 13 || y < 2 || y > 13) && (c < 5 || c > 10) && (y < 5 || y > 10) ? 4 : ".")).join("/")), a: d("coal", 4, 4, "333/3.3/333"), b: d("coal", 9, 4, "333/3.3/333"), c: d("coal", 4, 9, "333/3.3/333"), e: d("coal", 9, 9, "3.3/.3./3.3"), beam: off("ruby") }, () => {
    const y = [3, 5, 7, 9, 11, 13];
    return tl(65, { beam: [...y.map((n): Key => at("44444444444444", 1, n)), null, null, null], "a b": [0, 0, 0, 0, 0, 0, { m: "leaf" }, { m: "leaf" }, 0], "c e": [0, 0, 0, 0, 0, 0, { m: "leaf" }, { m: "leaf" }, 0], corners: [0, 0, 0, 0, 0, 0, { m: "leaf" }, { m: "leaf" }, 0] }, { 7: 200 });
  }),
  zip: sprite({ page: s("gold", 3, 1, "########../#########./##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/##########/##########"), teeth: d("clay", 7, 1, Array(14).fill(0).map((_, i) => (i % 2 ? "1." : ".1")).join("/")), pull: s("steel", 7, 9, "##/##/##/##") }, () => {
    const gap = (n: number): Key => ({ g: Array(14).fill(0).map((_, i) => (i < n ? "11" : i % 2 ? "1." : ".1")) });
    return tl(65, { pull: [-1, -4, -8, -8, -6, -3, 0, 1, 0], teeth: [gap(0), gap(0), gap(0), gap(0), gap(0), gap(0), 0, 0, 0], page: [0, squash(s("gold", 3, 1, block(10, 14, 1)), 1.3), squash(s("gold", 3, 1, block(10, 14, 1)), 1.3), squash(s("gold", 3, 1, block(10, 14, 1)), 1.3), squash(s("gold", 3, 1, block(10, 14, 1)), 1.15), 0, 0, 0, 0] });
  }),
  folderopen: sprite({ back: s("gold", 1, 2, "#####......./############/############/############/############/############/############/############/############"), sheet: box("paper", 3, 4, 9, 8, 0), text: d("steel", 5, 6, "33333"), front: s("gold", 1, 8, ".#############/.############./.############./############../############..") }, () =>
    tl(75, { front: [at(block(12, 7, 0), 1, 6), at(block(12, 7, 0), 1, 6), at(block(13, 6, 0), 1, 7), 0, 0, 0, 0, 0], "sheet text": [3, 3, 1, -1, -3, -2, 0, 0], text: [null, null, null, -1, -3, -2, 0, 0], all: [0, 1, 0, 0, 0, 0, 0, 0] }, { 1: 120 })
  ),
  fileplus: sprite({ page: s("paper", 2, 1, PAGE), a: d("steel", 4, 5, "333333"), b: d("steel", 4, 7, "3333"), ...badge("leaf", PLUS, 8, 8) }, (p) =>
    tl(70, { page: [-6, -3, 1, 0, 0, 0, 0, 0, 0], a: [null, null, null, null, 0, 0, 0, 0, 0], b: [null, null, null, null, null, 0, 0, 0, 0], badge: [null, null, null, null, null, squash(p.badge, 0.5, 0.5), { x: 7, y: 7, g: disc("leaf", 0, 0, 9).g }, 0, 0], sign: [null, null, null, null, null, null, 0, 0, 0] })
  ),
  gallery: sprite({ back: box("pink", 5, 1, 10, 9, 0), front: box("paper", 1, 4, 11, 10, 0), view: pane("gem", 2, 5, 9, 8, 4), sun: d("gold", 8, 6, "44/44"), hill: d("leaf", 2, 9, "..44...../.4444.44./444444444/444444444") }, () =>
    tl(70, { "front view sun hill": [[-1, 1], [-2, 2], [-1, 1], 0, 0, 0, 0, 0, 0], view: [0, { m: "amethyst", dx: -2, dy: 2 }, { m: "amethyst", dx: -1, dy: 1 }, { m: "amethyst" }, { m: "amethyst" }, { m: "amethyst" }, { m: "copper" }, 0, 0], sun: [[-1, 1], [-2, 2], { m: "paper", dx: -1, dy: 1 }, { m: "paper", dx: -2 }, { m: "paper", dx: -2 }, { m: "paper", dx: -3 }, 1, 0, 0], hill: [[-1, 1], { m: "sapphire", dx: -2, dy: 2 }, { m: "sapphire", dx: -1, dy: 1 }, { m: "sapphire" }, { m: "sapphire" }, { m: "sapphire" }, 0, 0, 0], back: [[1, -1], [2, -1], [1, -1], 0, 0, 0, 0, 0, 0] }, { 4: 150 })
  ),
  movie: sprite({ body: box("coal", 1, 2, 14, 12, 0), pic: pane("gem", 4, 4, 8, 8, 4), holes: d("paper", 2, 3, "5..........5/............/5..........5/............/5..........5/............/5..........5/............/5..........5/............"), who: d("ruby", 5, 8, "44/44/44/44") }, () => {
    const h = "5..........5/............/5..........5/............/5..........5/............/5..........5/............/5..........5/............";
    return tl(75, { holes: [1, 0, 1, 0, 1, 0, 1, 0].map((v): Key => (v ? { g: q(h).g, dy: 1 } : 0)), who: [[0, 0], [1, -1], [2, -2], [3, -1], [4, 0], [3, -1], [2, -2], [1, 0]], pic: [0, { m: "sapphire" }, 0, 0, { m: "sapphire" }, 0, 0, 0] });
  }),
  pdf: sprite({ page: s("paper", 3, 0, PAGE + "/##########/##########"), a: d("steel", 5, 3, "333"), b: d("steel", 5, 5, "333333"), tab: box("ruby", 1, 7, 14, 7, 0), text: d("paper", 2, 8, "55..55..555./5.5.5.5.5.../55..5.5.55../5...55..5...") }, (p) =>
    tl(70, { tab: [null, null, squash(p.tab, 0.3, 1, 0), squash(p.tab, 0.7, 1, 0), 0, 0, 0, 0, { shine: 4 }, { shine: 10 }, { shine: 16 }], text: [null, null, null, null, null, wipe(p.text, 4), wipe(p.text, 8), 0, 0, 0, 0], page: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] })
  ),
  password: sprite({ field: box("sapphire", 0, 4, 16, 8, 1), a: d("paper", 2, 7, "55/55"), b: d("paper", 5, 7, "55/55"), c: d("paper", 8, 7, "55/55"), caret: d("gold", 12, 6, "4/4/4/4") }, () => {
    const star = ".5./555/.5.", big = (px: number): Key => at(star, px, 6);
    return tl(75, { a: [null, big(2), 0, 0, 0, 0, 0, 0, 0], b: [null, null, null, big(5), 0, 0, 0, 0, 0], c: [null, null, null, null, null, big(8), 0, 0, 0], caret: [[-10, 0], [-7, 0], [-7, 0], [-4, 0], [-4, 0], 0, 0, null, 0], field: [0, 0, 0, 0, 0, 0, { m: "leaf" }, { m: "leaf" }, 0] }, { 7: 170 });
  }),
  twofactor: sprite({ phone: box("coal", 1, 1, 9, 14, 1), view: pane("sapphire", 2, 3, 7, 9, 3), code: d("paper", 3, 6, "5.5.5"), badge: disc("leaf", 8, 8, 7), tick: d("paper", 9, 9, "....5/...55/5.55./.55../.....") }, (p) =>
    tl(80, { code: [null, q("5"), q("5.5"), 0, 0, 0, 0, 0], badge: [null, null, null, null, squash(p.badge, 0.5, 0.5), { x: 7, y: 7, g: disc("leaf", 0, 0, 9).g }, 0, 0], tick: [null, null, null, null, null, wipe(p.tick, 3), 0, 0], phone: [[1, 0], [-1, 0], [1, 0], 0, 0, 0, 0, 0], view: [[1, 0], [-1, 0], [1, 0], 0, 0, 0, 0, 0] })
  ),
  shieldalert: sprite({ body: s("ruby", 2, 1, shield), bang: d("paper", 7, 4, "55/55/55/55/../55"), wave: off("gold") }, () =>
    tl(70, { body: [[-1, 0], [1, 0], [-1, 0], [1, 0], 0, { m: "copper" }, 0, { m: "copper" }, 0], bang: [[-1, 0], [1, 0], [-1, 0], [1, 0], 0, -1, 0, -1, 0], wave: [at("4..............4/4..............4", 0, 3), at("4................4/4................4", -1, 2), at("4..............4/4..............4", 0, 3), at("4................4/4................4", -1, 2), null] })
  ),
  accessibility: sprite({ back: disc("sapphire", 1, 1, 14), head: d("paper", 7, 3, "55/55"), body: d("paper", 4, 6, "55555555/...55.../...55.../..5..5../..5..5../.5....5.") }, () => {
    const up = at("5......5/.5....5./..5555../...55.../...55.../..5..5../..5..5../.5....5.", 4, 4), spread = at("55555555/...55.../...55.../..5..5../.5....5./5......5", 4, 6);
    return tl(85, { body: [0, up, up, spread, { ...spread, dy: -1 }, up, 0, 0], head: [1, -1, -1, 0, -1, -1, 0, 0], back: [0, 0, { shine: 6 }, { shine: 12 }, { shine: 18 }, 0, 0, 0] });
  }),
  flashlight: sprite({ beam: d("gold", 9, 1, "....444/.444444/4444444/4444444/4444444/4444444/4444444/.444444/....444"), head: s("coal", 6, 3, "###/###/###/###/###/###"), body: box("sapphire", 0, 4, 6, 4, 0), knob: d("ruby", 3, 4, "44") }, (p) => {
    const beam = (n: number, t: number): Key => ({ g: p.beam.g.map((r) => r.slice(0, n).replace(/4/g, String(t))) });
    return tl(75, { beam: [null, null, beam(3, 5), beam(7, 5), beam(7, 4), null, beam(7, 5), beam(7, 4), 0], knob: [{ dy: 1 }, { dx: 1 }, { dx: 1 }, 0, 0, 0, 0, 0, 0] }, { 0: 120 });
  }),
  streetmap: sprite({ a: s("leaf", 1, 3, "##../####/####/####/####/####/####/####/####/####/..##"), b: s("bone", 6, 3, "..##/####/####/####/####/####/####/####/####/####/##.."), c: s("gem", 11, 3, "##../####/####/####/####/####/####/####/####/####/..##"), road: d("ruby", 2, 10, "4.......4../.4.....4.../..444.4..."), pin: s("ruby", 6, 0, ".##./####/####/.##./.##."), }, () =>
    tl(70, { pin: [-9, -5, -1, 1, 0, 0, 0, 0], a: [1, 0, 0, 0, 1, 0, 0, 0], c: [1, 0, 0, 0, 1, 0, 0, 0], b: [-1, 0, 0, 0, -1, 0, 0, 0], road: [0] })
  ),
  calendarevent: sprite({ page: box("paper", 1, 2, 14, 13, 1), top: s("ruby", 1, 2, "##############/##############/##############"), rings: d("steel", 4, 1, "5......5/5......5"), days: d("steel", 3, 7, "33.33.33../........../33.33.33../........../33.33"), pick: box("sapphire", 9, 10, 4, 4, 0), star: d("gold", 10, 11, "44/44") }, (p) =>
    tl(75, { pick: [null, null, squash(p.pick, 0.5, 0.5), squash(p.pick, 1.6, 1.6), 0, 0, 0, 0], star: [null, null, null, null, null, 0, q("66/66"), 0], days: [0], top: [0, -1, 0, 0, 0, 0, 0, 0], rings: [0, -1, 0, 0, 0, 0, 0, 0] })
  ),
  deadline: sprite({ cap: s("clay", 3, 1, "##########"), foot: s("clay", 3, 14, "##########"), glass: s("steel", 4, 3, "########/########/.######./..####../...##.../...##.../..####../.######./########/########"), top: d("gold", 5, 3, "444444/444444/.4444./..44.."), low: d("gold", 5, 11, "..44../444444") }, () => {
    const t = ["444444/444444/.4444./..44..", "....../444444/.4444./..44..", "....../....../.4444./..44..", "....../....../....../..44..", ""], l = ["", "..44..", "..44../444444", ".4444./444444", ".4444./444444/444444"];
    const pile = (i: number): Key => (l[i] ? at(l[i], 5, 13 - l[i].split("/").length) : null);
    const seq = [0, 1, 2, 3, 4];
    return tl(100, { top: [...seq.map((i): Key => (t[i] ? q(t[i]) : null)), { m: "ruby", g: [] }, 0], low: [...seq.map(pile), { ...(pile(4) as Pose), m: "ruby" }, pile(1)], all: [0, 0, 0, 0, 0, [1, 0], [-1, 0], 0] }, { 5: 160 });
  }),
  theme: sprite({ sun: disc("gold", 2, 2, 12), night: d("sapphire", 8, 2, "443.../44433./444333/444333/444333/444333/444333/444333/444333/444333/44433./443..."), star: d("paper", 10, 5, "5../.../.5./.../5..") }, (p) => {
    const over = (n: number): Key => ({ x: 2, g: p.sun.g.map((r) => [...r].map((ch, c) => (ch !== "." && c >= n ? (c - n > 3 ? "3" : "4") : ".")).join("")) });
    return tl(70, { night: [over(4), over(2), over(0), over(0), over(3), over(7), over(10), over(12), over(9), 0], star: [0, 0, { g: ["5....", "...5.", ".5...", "....5", "5...."], x: 5 }, { g: ["5....", "...5.", ".5...", "....5", "5...."], x: 5 }, 0, null, null, null, null, 0] }, { 3: 180, 7: 150 });
  }),
  support: sprite({ ...user, band: d("coal", 3, 1, "..111111../.1......1./1........1/1........1/1........1"), cupL: s("ruby", 2, 5, "##/##/##"), cupR: s("ruby", 12, 5, "##/##/##"), mic: d("coal", 9, 8, "...1/..1./11.."), say: off("gem") }, () =>
    tl(85, { say: [null, at("44/44", 0, 1), at("444/444/.4.", -1, 0), at("5555/5555/.5..", -2, -1), at("5555/5555/.5..", -2, -1), at("5555/5555/.5..", -2, -1), null, null], "head hair eyes band cupL cupR mic": [1, 0, 0, -1, 0, -1, 0, 0], eyes: [1, 0, 0, -1, 0, { dy: -1, m: "bone", g: ["2..2"] }, 0, 0] }, { 4: 150 })
  ),
};
