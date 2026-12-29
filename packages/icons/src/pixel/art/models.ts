import { box, d, disc, geo, geoPose, geoPart, pane, s, sprite, tl, wipe, off, type Key, type Sprite } from "./kit";

/** The blades of a fan. */
const blades = (deg: number, cx: number) => geo(deg, (u, v) => { const r = Math.hypot(u, v), a = ((Math.atan2(v, u) * 180) / Math.PI + 360 + r * 9) % 90; return r < 2.9 && (r < 0.6 || a < 42) ? 5 : false; }, cx, 6.5);
const frame = (w: number, h: number) => Array.from({ length: h }, (_, y) => (y === 0 || y === h - 1 ? "4".repeat(w) : `4${".".repeat(w - 2)}4`)).join("/");

/** The mark on a dial. */
const knob = (deg: number) => geo(deg, (u, v) => (Math.abs(u) < 0.8 && v < 0.6 && v > -3.4 ? 1 : false), 11, 11);

export const models: Record<string, Sprite> = {
  gpu: sprite({ pins: d("gold", 4, 12, "4.4.4.4/3.3.3.3"), card: box("amethyst", 1, 2, 15, 10), plate: d("steel", 0, 1, Array(14).fill("3").join("/")), ha: pane("coal", 2, 3, 7, 7, 0, 2), hb: pane("coal", 9, 3, 7, 7, 0, 2), a: geoPart("gem", blades(0, 5), { bare: true }), b: geoPart("gem", blades(0, 12), { bare: true }) }, () =>
    tl(50, { a: [20, 60, 100, 40, 80, 30, 70, 20, 60, 30, 0].map((n) => geoPose(blades(n, 5))), b: [-20, -60, -100, -40, -80, -30, -70, -20, -60, -30, 0].map((n) => geoPose(blades(n, 12))) })
  ),
  evaluation: sprite({ sheet: box("paper", 1, 0, 14, 16), text: d("steel", 8, 3, "22222/...../...../...../...../22222/...../...../...../...../222.."), a: d("leaf", 3, 2, "...3/3.33/333./.3.."), b: d("leaf", 3, 7, "...3/3.33/333./.3.."), c: d("ruby", 3, 11, "3..3/.33./.33./3..3") }, (p) => {
    const half = (part: "a" | "b" | "c"): Key => wipe(p[part], 2);
    return tl(60, { a: [null, null, half("a"), 0, 0, 0, 0, 0, 0, 0], b: [null, null, null, null, half("b"), 0, 0, 0, 0, 0], c: [null, null, null, null, null, null, half("c"), 0, 0, 0], sheet: [0, 0, 0, 1, 0, 1, 0, 1, 0, 0] });
  }),
  detection: sprite({ photo: box("gem", 0, 1, 16, 14), ground: d("leaf", 1, 11, "33333333333333/33333333333333/33333333333333"), tree: s("leaf", 3, 4, "..#../..#../.###./.###./#####/#####"), ball: disc("ruby", 10, 8, 4), fa: d("gold", 2, 3, frame(7, 8)), fb: d("amethyst", 9, 7, frame(6, 6)) }, () => {
    const big = (x: number, y: number, w: number, h: number): Key => ({ x, y, g: frame(w, h).split("/") });
    return tl(60, { fa: [null, big(0, 1, 12, 13), big(1, 2, 9, 10), big(3, 4, 5, 6), 0, 0, 0, 0, 0], fb: [null, null, null, big(4, 1, 12, 13), big(7, 5, 9, 9), big(10, 8, 4, 4), 0, 0, 0], tree: [0, 0, 0, 0, -1, 0, 0, 0, 0], ball: [0, 0, 0, 0, 0, 0, -1, 0, 0] });
  }),
  readtext: sprite({ nw: s("amethyst", 0, 0, "####/##../#.../#..."), ne: s("amethyst", 12, 0, "####/..##/...#/...#"), se: s("amethyst", 12, 12, "...#/...#/..##/####"), sw: s("amethyst", 0, 12, "#.../#.../##../####"), pale: off("steel"), a: d("sapphire", 3, 4, "5555555555"), b: d("sapphire", 3, 7, "55555555"), c: d("sapphire", 3, 10, "555555"), bar: off("ruby") }, (p) => {
    const pale: Key = { x: 3, y: 4, g: ["2222222222", "", "", "22222222", "", "", "222222"] }, at = [0, 2, 4, 6, 8, 10];
    const read = (part: "a" | "b" | "c"): Key[] => [...at.map((n) => wipe(p[part], n)), 0, 0, 0];
    return tl(65, { pale: [pale, pale, pale, pale, pale, pale, null, null, null], a: read("a"), b: read("b"), c: read("c"), bar: [...at.map((n): Key => ({ x: 3 + n, y: 2, g: Array(12).fill("5") })), null, null, null], "nw sw": [0, 0, 0, 0, 0, 0, [-1, 0], 0, 0], "ne se": [0, 0, 0, 0, 0, 0, [1, 0], 0, 0] });
  }),
  multimodal: sprite({ a: box("sapphire", 0, 0, 8, 8), at: d("paper", 2, 2, "5555/..../5555/..../55.."), b: box("gem", 8, 0, 8, 8), hill: d("leaf", 9, 4, "...3../..333./333333"), sun: d("gold", 10, 2, "55/55"), c: box("amethyst", 4, 8, 8, 8), bars: d("paper", 6, 10, "..5./..5./5.55/5.5./..5.") }, () =>
    tl(60, { "a at": [[-1, 0], [-1, -1], [-1, -1], 0, 0, [-1, 0], 0, 0], "b hill sun": [[1, 0], [1, -1], [1, -1], [1, -1], 0, [1, 0], 0, 0], "c bars": [1, 2, 2, 2, 2, -1, 0, 0] })
  ),
  finetuning: sprite({ cube: { m: "amethyst", x: 0, y: 0, g: [".....55.....", "...555555...", ".5555555555.", "555555555555", "445555555533", "444455553333", "444444333333", "444444333333", "444444333333", "444444333333", ".4444433333.", "...444333...", ".....43....."] }, dial: disc("steel", 7, 7, 9), hand: { ...geoPart("coal", knob(0)), bare: true } }, () => {
    const turn = (n: number): Key => geoPose(knob(n));
    return tl(70, { hand: [turn(30), turn(60), turn(60), turn(90), turn(120), turn(120), turn(90), turn(60), turn(60), turn(30), 0], cube: [0, { m: "sapphire", dy: -1 }, { m: "sapphire" }, { m: "sapphire" }, { m: "leaf", dy: -1 }, { m: "leaf" }, { m: "leaf" }, { m: "sapphire", dy: -1 }, { m: "sapphire" }, 0, -1] });
  }),
};
