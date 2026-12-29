import { cog } from "./coding";
import { d, disc, sprite, tl, s, box, Key, wipe, geoPart, geoPose, off, squash, rows, type Sprite } from "./kit";
import { plain } from "./states";

export const people: Record<string, Sprite> = {
  usercircle: sprite({ back: plain(disc("sapphire", 1, 1, 14)), body: d("paper", 4, 9, "..5555../.555555./.555555./..5555.."), head: d("paper", 6, 4, ".55./5555/5555/.55.") }, () =>
    tl(65, { head: [2, null, null, { x: 6, y: 7, g: [".55.", "5555"] }, -2, -1, 0, 1, 0], body: [2, null, { x: 5, y: 11, g: ["555555", ".5555."] }, -1, 0, 0, 0, 1, 0] })
  ),
  pointinghand: sprite({ hand: s("gold", 4, 3, "...##......./..###......./.###......../###########./############/###########./######....../#######...../#######...../######....../#######...../#####......."), lines: d("clay", 7, 9, "111/.../.../111"), cuff: box("sapphire", 0, 5, 4, 10, 0) }, () =>
    tl(60, { "hand lines cuff": [[-1, 0], [-2, 0], [2, 0], [1, 0], [-2, 0], [2, 0], [1, 0], 0] })
  ),
  hand: sprite({ a: s("gold", 4, 3, "##/##/##/##/##/##"), b: s("gold", 6, 1, "##/##/##/##/##/##/##/##"), c: s("gold", 8, 2, "##/##/##/##/##/##/##"), e: s("gold", 10, 4, "##/##/##/##/##"), palm: s("gold", 1, 8, "#..########/##.########/###########/.##########/..#########/...#######./....#####..") }, (p) => {
    const down = (part: keyof typeof p, n: number): Key => ({ y: p[part].y + n, g: p[part].g.slice(0, p[part].g.length - n) });
    return tl(60, { e: [down("e", 2), down("e", 4), down("e", 4), down("e", 4), down("e", 4), 0, -1, 0], c: [0, down("c", 3), down("c", 6), down("c", 6), down("c", 6), 0, -1, 0], b: [0, 0, down("b", 4), down("b", 7), down("b", 7), 0, -1, 0], a: [0, 0, 0, down("a", 3), down("a", 5), 0, -1, 0] });
  }),
  usercheck: sprite({ body: s("sapphire", 0, 9, "..#####../.#######./#########/#########/#########/.#######."), head: disc("sapphire", 2, 2, 7), tick: d("leaf", 9, 5, ".....44/....444/44.444./44444../.444.../..4....") }, (p) =>
    tl(65, { head: [1, 2, 0, 1, 2, 0, 0, 0, 0], tick: [null, null, null, null, null, wipe(p.tick, 3), wipe(p.tick, 5), -1, 0], body: [0, 0, 0, 0, 0, 0, 0, 1, 0] })
  ),
  usersettings: sprite({ body: s("sapphire", 0, 9, "..#####../.#######./#########/#########/#########/.#######."), head: disc("sapphire", 2, 2, 7), cog: geoPart("amethyst", cog(0, 8, 4.7, 10.6, 10.6)) }, () =>
    tl(60, { cog: [15, 30, 45, 45, 60, 75, 90, 90, 60, 30, 0].map((n) => geoPose(cog(n, 8, 4.7, 10.6, 10.6))), head: [0, 0, -1, -1, -1, -1, -2, -2, 0, 1, 0], body: [0, 0, 0, 0, 0, 0, -1, -1, 0, 0, 0] })
  ),
  handshake: sprite({ right: s("paper", 7, 5, "########/########/########/########/########/######.."), cuffb: box("amethyst", 13, 4, 3, 8, 0), left: s("gold", 2, 5, "########./#########/#########/#########/########./######..."), cuff: box("sapphire", 0, 4, 3, 8, 0), fingers: d("paper", 6, 6, "55555/33333/55555/33333/55555") }, () =>
    tl(60, { "right cuffb fingers": [[1, 0], [2, 0], [0, 0], -2, -1, 2, 1, -2, 0, 1, 0], "left cuff": [[-1, 0], [-2, 0], [0, 0], -2, -1, 2, 1, -2, 0, 1, 0] })
  ),
  sadface: sprite({ face: plain(disc("gold", 1, 1, 14)), eyes: d("coal", 5, 5, "1....1/1....1/1....1"), mouth: d("coal", 5, 10, ".1111./1....1"), tear: off("sapphire") }, () => {
    const tear = (y: number, big = true): Key => ({ x: 10, y, g: big ? ["5", "4"] : ["5"] });
    return tl(75, { eyes: [1, 1, { x: 5, y: 7, g: ["1....1"] }, { x: 5, y: 7, g: ["1....1"] }, 1, 0, 0, 0, 0], mouth: [1, 1, 1, { x: 5, y: 11, g: [".1111.", "1....1"] }, 1, { x: 5, y: 11, g: [".1111.", "1....1"] }, 1, 0, 0], tear: [null, null, tear(8, false), tear(9), tear(10), tear(12), tear(14), null, null], face: [0, 0, 0, 0, 0, 0, 0, 0, 0] });
  }),
  admin: sprite({ body: s("sapphire", 2, 10, "..########../.##########./############/############/.##########."), head: disc("sapphire", 4, 3, 8), crown: s("gold", 4, 0, "#..##..#/#.####.#/########/########") }, (p) =>
    tl(60, { crown: [-1, -3, -3, -2, 1, 0, 0, 0, 0], head: [0, 0, 0, 0, squash(p.head, 1.1, 0.85, 0.5, 1), 0, 0, 0, 0], body: [0, 0, 0, 0, 1, 0, 0, 0, 0] })
  ),
  editprofile: sprite({ body: s("sapphire", 0, 9, "..#####../.#######./#########/#########/#########/.#######."), head: disc("sapphire", 1, 1, 7), pen: s("gold", 8, 4, ".....##/....###/...###./..###../.###.../##...../#......"), tip: d("clay", 8, 10, "1") }, (p) =>
    tl(60, { body: [rows(p.body, -4), rows(p.body, -1), null, rows(p.body, -2), rows(p.body, -4), rows(p.body, -5), 0, 0, 0, 0], head: [0, 0, 0, 0, 0, 0, 1, -1, 0, 0], "pen tip": [[-2, 2], [-6, 4], [-6, 4], [0, 3], [-6, 2], [0, 1], [-5, 0], [1, -1], 0, 0] })
  ),
  addgroup: sprite({ l: s("gem", 0, 1, ".####./.####./.####./.####./....../.####./######/######"), r: s("gem", 9, 1, ".####./.####./.####./.####./....../.####./######/######"), body: s("sapphire", 2, 10, ".########./##########/##########/##########/.########."), head: disc("sapphire", 4, 3, 6), badge: plain(disc("leaf", 9, 8, 8)), sign: d("paper", 11, 10, ".55./5555/5555/.55.") }, () =>
    tl(60, { l: [3, null, 4, 0, -1, 0, 0, 0, 0], r: [3, null, null, null, 4, 0, -1, 0, 0], head: [0, 3, 0, 0, 0, 2, 4, -1, 0], body: [0, 0, 0, 0, 0, 1, 1, 0, 0], "badge sign": [0, 0, 0, 0, 0, 0, 0, -1, 0] })
  ),
};
