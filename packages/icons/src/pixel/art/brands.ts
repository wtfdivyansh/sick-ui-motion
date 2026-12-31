import { plain } from "./states";
import { bits, box, d, flat, off, s, sprite, squash, tl, geo, disc, rot, geoPart, wipe, type Key, type Sprite } from "./kit";

const play = "#.../##../###./####/####/###./##../#...";

const tune = "....55.../....55.../....5555./....55555/....55.55/.55.55.../55..55.../5...55.../5...55.../55.555.../.5555....";
/** A triangle with three equal sides, turned about its middle. */
const delta = (deg: number) => geo(deg, (u, v) => v < 2.9 && Math.abs(u) * 1.732 < v + 5.8 && v > -5.6, 7.5, 8.6);
/** One of the three blades round the middle of a browser. */
const blade = (which: number) => Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => {
  const u = x - 7.5, v = y - 7.5, r = Math.hypot(u, v), sides = [0, 120, 240].map((deg) => { const a = (-deg * Math.PI) / 180; return [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)]; });
  if (r > 8 || r < 3.4) return ".";
  // each blade starts on a tangent to the middle, and runs until the next one starts
  const at = sides.findIndex(([a, b], i) => { const [c, e] = sides[(i + 1) % 3]; return b < -3.6 && a > -7.9 && !(e < -3.6 && c < 0) ; });
  const mine = at >= 0 ? at : [0, 1, 2].reduce((best, i) => (sides[i][1] < sides[best][1] ? i : best), 0);
  return mine === which ? (v < -4 ? "5" : "4") : ".";
}).join("")).join("/");

/** Every pixel fetched from somewhere else in the same part. */
const warp = (part: { x: number; y: number; g: string[] }, from: (x: number, y: number) => [number, number]) => ({ x: 0, y: 0, g: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => { const [u, v] = from(x, y); return part.g[Math.round(v) - part.y]?.[Math.round(u) - part.x] ?? "."; }).join("")) });

/** A part worked out pixel by pixel. */
const cells = (tone: (x: number, y: number) => string) => ({ x: 0, y: 0, g: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => tone(x, y)).join("")) });

/** Company marks on a grid of sixteen, in the nearest of our materials. */
export const brands: Record<string, Sprite> = {
  githublogo: (() => {
    const mark = "....5555..../..55555555../.55.5555.55./555......555/55........55/55........55/55........55/555......555/5555....5555/5.55....555./.5......555./..55....55..".split("/");
    /** The white disc without the cat, the cat being `low` down behind it. */
    const cat = (low: number, lean = 0, tail = 0) => ({ x: 2, y: 2, g: mark.map((row, y) => [...row].map((c, x) => {
      const from = row.indexOf("5"), to = row.lastIndexOf("5"), v = y - low, u = x - (v < 8 ? lean : 0), old = mark[Math.min(11, v)];
      if (x < Math.min(from, 11 - to) || x > Math.max(to, 11 - from)) return ".";
      if (v < 2 || u < 0 || u > 11) return "5";
      if (v > 8 && u < 4) return tail && v + tail > 8 && v + tail < 11 ? (old && mark[v + tail][u] === "." && u > 0 ? "." : "5") : tail ? "5" : old[u] === "." ? "." : "5";
      return old[u] === "." && u > old.indexOf("5") && u < old.lastIndexOf("5") ? "." : "5";
    }).join("")) });
    return sprite({ tile: box("coal", 0, 0, 16, 16, 2), cat: { m: "paper", ...cat(0), bare: true } }, () =>
      tl(65, { cat: [cat(3), cat(7), cat(11), cat(11), cat(4), cat(-1), cat(0), cat(0, 1, 1), cat(0, 1), cat(0, -1, 1), cat(0, -1), cat(0, 0, 1), 0, 0] }));
  })(),
  discordlogo: sprite({ face: s("sapphire", 0, 2, "...###....###.../..############../.##############./.##############./.##############./################/################/################/################/################/.###..####..###./..##........##.."), eyes: d("paper", 4, 7, "55....55/55....55/55....55") }, (p) =>
    tl(60, { face: [squash(p.face, 1, 0.85, 0.5, 1), { dy: -2, skew: 1 }, { dy: -3, skew: 1 }, { dy: -1 }, squash(p.face, 1, 0.85, 0.5, 1), { dy: -2, skew: -1 }, { dy: -3, skew: -1 }, { dy: -1 }, squash(p.face, 1, 0.85, 0.5, 1), 0, 0], eyes: [1, -2, -3, -1, 1, -2, -3, -1, 1, 0, 0] })
  ),
  xlogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), a: d("paper", 3, 3, "555......./5..5....../.5..5...../..5..5..../...5..5.../....5..5../.....5..5./......5..5/.......555"), b: d("paper", 9, 3, "...5/..5./.5../5..."), c: d("paper", 3, 8, "...5/..5./.5../5...") }, () => {
    const low: Key = { x: 5, y: 4, g: ["55...5", "5.5..5", ".55.5.", ".5.55.", "..55..", "..555.", ".5.55.", ".5..55", "5..555"] }, high: Key = { x: 3, y: 3, g: ["5555....55", ".5..5..5..", "..5..55...", "...55.5...", "..5..5.5..", "55....5555"] };
    const jump = [low, low, high, high, low, low, high, high, low], thin: Key[] = [...jump.map(() => null), 0, 0, 0];
    return tl(60, { a: [...jump, 0, 0, 0], b: thin, c: thin });
  }),
  linkedinlogo: sprite({ tile: box("sapphire", 0, 0, 16, 16, 1), stem: d("paper", 3, 6, "55/55/55/55/55/55/55"), n: d("paper", 6, 6, "55.555./5555555/555..55/55...55/55...55/55...55/55...55"), dot: d("paper", 3, 3, "55/55") }, (p) =>
    tl(60, { dot: [1, [2, -2], [5, -2], [8, 0], [8, 1], [8, 0], [5, -2], [2, -2], [0, 1], 0, 0], n: [0, 0, 0, 0, squash(p.n, 1, 0.85, 0.5, 1), 0, 0, 0, 0, 0, 0], stem: [squash(p.stem, 1, 0.85, 0.5, 1), 0, 0, 0, 0, 0, 0, 0, squash(p.stem, 1, 0.85, 0.5, 1), 0, 0] })
  ),
  googlelogo: (() => {
    // Which of the four colours a point belongs to, once each has run some way round
    const part = (from: number, to: number, deg: number, bar = false) => ({ x: 0, y: 0, g: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => { const a = (-deg * Math.PI) / 180, X = x - 7.5, Y = y - 7.5, u = X * Math.cos(a) - Y * Math.sin(a), v = X * Math.sin(a) + Y * Math.cos(a), r = Math.hypot(u, v), at = ((Math.atan2(u, -v) * 180) / Math.PI + 360) % 360; const on = (r > 4.7 && r < 8 && at >= from && at < to) || (bar && u > 0 && u < 7.4 && v > -1.2 && v < 1.6); return on ? (v < -2 ? "5" : v > 4 ? "3" : "4") : "."; }).join("")) });
    const names = { blue: [81, 137, true], red: [300, 408, false], gold: [240, 300, false], green: [137, 240, false] } as const;
    const pose = (k: keyof typeof names, deg: number) => { const [a, b, bar] = names[k]; if (b <= 360) return part(a, b, deg, bar); const one = part(a, 360, deg), two = part(0, b - 360, deg); return { ...one, g: one.g.map((row, y) => [...row].map((c, x) => (c === "." ? two.g[y][x] : c)).join("")) }; };
    const run = (k: keyof typeof names, late: number): Key[] => Array.from({ length: 13 }, (_, i) => { const t = Math.min(1, Math.max(0, (i + 1 - late) / 9)); return pose(k, 360 * t * t * (3 - 2 * t)); });
    return sprite({ gold: { m: "gold", ...pose("gold", 0) }, red: { m: "ruby", ...pose("red", 0) }, green: { m: "leaf", ...pose("green", 0) }, blue: { m: "sapphire", ...pose("blue", 0) } }, () => tl(50, { blue: run("blue", 0), red: run("red", 1), gold: run("gold", 2), green: run("green", 3) }));
  })(),
  youtubelogo: sprite({ tile: box("ruby", 0, 2, 16, 12, 2), play: d("paper", 6, 4, play.replaceAll("#", "5")), bar: off("paper") }, (p) => {
    const bar = (n: number): Key => ({ x: 2, y: 12, g: ["5".repeat(n)] });
    return tl(65, { play: [squash(p.play, 0.7, 0.7), squash(p.play, 0.7, 0.7), squash(p.play, 1.2, 1.2), 0, [1, 0], 0, [1, 0], 0, 0, 0, 0], bar: [null, null, bar(1), bar(3), bar(5), bar(7), bar(9), bar(11), bar(12), null, null] });
  }),
  facebooklogo: sprite({ disc: s("sapphire", 0, 0, ".....######...../...##########.../..############../.##############./.##############./################/################/################/################/################/################/.##############./.##############./..############../...##########.../.....######....."), f: d("paper", 5, 3, "...555/..5555/..55../..55../555555/555555/..55../..55../..55../..55../..55../..55.."), news: off("ruby") }, (p) => {
    const rise = (n: number): Key => ({ x: 5, y: 15 - n, g: p.f.g.slice(0, n) }), dot = (n: number): Key => ({ x: 15 - n, y: 0, bare: false, g: flat(n, n, 4).split("/") });
    return tl(60, { f: [rise(7), rise(2), null, rise(4), rise(9), -1, 0, 0, 0, 0, 0, 0, 0], news: [null, null, null, null, null, null, null, dot(3), dot(5), dot(4), dot(4), dot(4), null] }, { 10: 220 });
  }),
  slacklogo: sprite({ blue: d("gem", 0, 0, "....##../....###./....###./......../.######./#######./#######./.#####.."), green: d("leaf", 9, 0, ".##..../###..../###..../###..../###.##./###.###/###.###/##..##."), gold: d("gold", 8, 9, "..#####/#######/#######/......./.##..../.###.../.##...."), red: d("ruby", 0, 9, ".##..##/###.###/###.###/.##.###/....###/....###/.....#.") }, () =>
    tl(60, { blue: [[-1, 0], [-2, 0], [-2, 0], [-2, 0], [-2, 0], [1, 0], 0, 0, 0], green: [0, -1, -2, -2, -2, 1, 0, 0, 0], gold: [0, 0, [1, 0], [2, 0], [2, 0], [-1, 0], 0, 0, 0], red: [0, 0, 0, 1, 2, -1, 0, 0, 0] })
  ),
  dockerlogo: sprite({ whale: d("sapphire", 0, 7, ".............4.4/.............44./44444444444444../44444444444444../4444444444444.../4444444444444.../.44444444444..../..333333333...../....33333......"), mouth: d("paper", 0, 13, ".555"), eye: d("paper", 4, 10, "55/55"), pupil: d("coal", 4, 11, "3"), a: d("sapphire", 1, 6, "44/44"), b: d("sapphire", 4, 6, "44/44"), c: d("sapphire", 7, 6, "44/44"), e: d("sapphire", 10, 6, "44/44"), f: d("sapphire", 4, 3, "44/44"), g: d("sapphire", 7, 3, "44/44"), h: d("sapphire", 7, 0, "44/44") }, () => tl(65, { whale: [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0] })),
  instagramlogo: sprite({ card: box("paper", 0, 0, 16, 16, 3), frame: d("pink", 0, 0, "...##########.../..############../.####......####./###..........###/###..........###/##............##/##............##/##............##/##............##/##............##/##............##/###..........###/###..........###/.####......####./..############../...##########...".replaceAll("#", "3")), ring: d("pink", 4, 4, "..####../.##..##./##....##/#......#/#......#/##....##/.##..##./..####..".replaceAll("#", "3")), dot: d("pink", 11, 3, "55/44"), flash: off("pink") }, (p) => {
    const small: Key = { x: 5, y: 5, g: [".5555.", "55..55", "5....4", "5....4", "44..33", ".3333."] }, tiny: Key = { x: 6, y: 6, g: [".55.", "5..4", "5..4", ".44."] };
    return tl(60, { ring: [small, small, 0, 0, small, tiny, small, 0, 0, 0, 0], flash: [null, null, null, null, null, bits(5, 10, 2, 13, 2, 10, 5, 13, 5), bits(5, 9, 1, 14, 1, 9, 6, 14, 6), null, null, null, null], dot: [0, 0, 0, 0, 0, squash(p.dot, 1.5, 1.5), 0, 0, 0, 0, 0] });
  }),
  telegramlogo: sprite({ disc: plain(disc("sapphire", 0, 0, 16)), plane: d("paper", 3, 5, ".......555/....55555/..555.555/5555.555./..5.5555./....555../.....55..") }, (p) =>
    tl(60, { plane: [[-1, 1], [2, -1], { ...rot(p.plane, [-60], 7, 5)[0] }, { ...rot(p.plane, [-140], 7, 6)[0] }, { ...rot(p.plane, [-220], 7, 6)[0] }, { ...rot(p.plane, [-300], 7, 6)[0] }, [1, 0], [1, -1], 0, 0] })
  ),
  applelogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), fruit: d("paper", 3, 5, ".555..555./5555555555/555555555./55555555../55555555../555555555./5555555555/.55555555./..55..55.."), leaf: d("paper", 8, 2, ".55/55./5.."), bite: off("paper"), crumbs: off("paper") }, () => {
    const whole: Key = { x: 11, y: 7, g: ["55", "55", "55", "55"] };
    return tl(65, { bite: [null, { x: 11, y: 8, g: ["5", "5"] }, whole, whole, whole, null, null, null, null, null, null], fruit: [0, 0, 0, 0, 0, [-1, 0], [1, 0], 0, 0, 0, 0], leaf: [0, 0, 0, 0, 0, [-1, 0], [1, 0], [0, -1], 0, 0, 0], crumbs: [null, null, null, null, null, bits(5, 12, 8, 13, 9), bits(5, 13, 10, 12, 11), bits(5, 13, 12), null, null, null] });
  }),
  microsoftlogo: sprite({ a: box("ruby", 0, 0, 8, 8, 0), b: box("leaf", 8, 0, 8, 8, 0), c: box("sapphire", 0, 8, 8, 8, 0), d: box("gold", 8, 8, 8, 8, 0) }, (p) => {
    const flip = (k: "a" | "b" | "c" | "d", late: number): Key[] => [...Array(late).fill(0), squash(p[k], 0.6), squash(p[k], 0.15), squash(p[k], 0.6), 0, 0, 0, 0].slice(0, 11);
    return tl(55, { a: flip("a", 0), b: flip("b", 1), d: flip("d", 2), c: flip("c", 3) });
  }),
  redditlogo: sprite({ bubble: s("copper", 0, 0, "....########..../...##########.../..############../.##############./################/################/################/################/################/################/################/################/.##############./..############../.############.../.###########...."), head: d("paper", 1, 2, "..........55../.......5.555../.......5..55../......5......./.555555555555./55555555555555/55555555555555/.555555555555./.555555555555./..5555555555../...55555555..."), eyes: d("ruby", 4, 7, "33....33/33....33"), mouth: d("ruby", 6, 10, "3333/.33.") }, () => {
    const shut: Key = { y: 8, g: ["33....33"] }, laugh: Key = { y: 10, g: ["3333", "3333", ".33."] };
    return tl(65, { "head": [-1, 0, -1, 0, -1, 0, 0, 0, 0, 0], eyes: [shut, shut, shut, shut, shut, shut, 0, 0, 0, 0], mouth: [laugh, laugh, laugh, laugh, laugh, laugh, 0, 0, 0, 0] });
  }),
  vercellogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), mark: { ...geoPart("paper", delta(0)), bare: true } }, () => {
    const four = (out: number, deg: number): Key => ({ x: 0, y: 0, g: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => {
      const small = (cx: number, cy: number, turn: number) => { const a = (-turn * Math.PI) / 180, X = x - 7.5 - cx, Y = y - 8.6 - cy, u = X * Math.cos(a) - Y * Math.sin(a), v = X * Math.sin(a) + Y * Math.cos(a); return v < 1.5 && Math.abs(u) * 1.732 < v + 2.9; };
      const k = 2.9 + out;
      return small(0, -k, 0) || small(-0.866 * k, k / 2, 0) || small(0.866 * k, k / 2, 0) || small(0, 0, 180 + deg) ? "5" : ".";
    }).join("")) });
    return tl(60, { mark: [four(1, 0), four(2, 30), four(2.4, 60), four(2.4, 90), four(2.4, 120), four(2.4, 160), four(2.4, 200), four(1.2, 240), 0, four(0.8, 240), 0, 0] });
  }),
  androidlogo: sprite({ head: s("leaf", 0, 2, "..#..........#../..##........##../...##.####.##.../...##########.../..############../.##############./.##############./################/################/################/################"), eyes: d("coal", 4, 8, "11....11/11....11") }, () =>
    tl(65, { head: [1, -1, { skew: 1 }, { skew: 1 }, 0, { skew: -1 }, { skew: -1 }, 0, -1, 0, 0], eyes: [1, -1, [-1, 0], [-1, 0], 0, [1, 0], [1, 0], 0, -1, 0, 0] })
  ),
  chromelogo: sprite({ red: d("ruby", 0, 0, blade(0)), gold: d("gold", 0, 0, blade(1)), green: d("leaf", 0, 0, blade(2)), rim: { ...disc("paper", 4, 4, 8), bare: true }, eye: { ...disc("sapphire", 5, 5, 6), bare: true } }, (p) =>
    tl(60, { red: [-1, -2, -2, -2, 0, 1, 0, 0, 0], gold: [[1, 1], [2, 1], [2, 1], [2, 1], 0, [-1, 0], 0, 0, 0], green: [[-1, 1], [-2, 1], [-2, 1], [-2, 1], 0, [1, 0], 0, 0, 0], rim: [0, 0, 0, 0, squash(p.rim, 0.75, 0.75), 0, 0, 0, 0], eye: [0, squash(p.eye, 1.3, 1.3), squash(p.eye, 1.3, 1.3), squash(p.eye, 1.3, 1.3), squash(p.eye, 0.7, 0.7), 0, 0, 0, 0] })
  ),
  npmlogo: sprite({ box: box("ruby", 0, 1, 16, 15, 1), n: d("paper", 4, 5, "55555555/55555555/5555..55/5555..55/5555..55/5555..55/5555..55/5555..55"), falling: off("gold") }, () => {
    const at = (x: number, y: number): Key => ({ x, y, g: ["55", "44"] });
    return tl(60, { falling: [at(3, -3), at(3, -1), at(10, -3), at(10, -1), at(6, -3), at(6, -1), null, null, null, null], "box n": [0, 0, 1, 0, 1, 0, 1, -1, 0, 0] });
  }),
  wechatlogo: sprite({ big: s("leaf", 0, 0, "...#####..../.#########../###########./############/############/############/###########./###########./.#########../..#######.../..##......../.#.........."), be: d("paper", 3, 3, "55..55/55..55"), small: s("leaf", 6, 7, "..#####.../.########./##########/##########/##########/.########./..#####.../......##../.......#.."), se: d("paper", 8, 9, "55..55") }, (p) =>
    tl(60, { "big be": [-1, -2, 0, 0, 0, 0, 0, 0, 0, 0], big: [0, 0, squash(p.big, 1, 0.9, 0.5, 1), 0, 0, 0, 0, 0, 0, 0], "small se": [0, 0, 0, 0, -1, -2, 0, 0, 0, 0], small: [0, 0, 0, 0, 0, 0, squash(p.small, 1, 0.9, 0.5, 1), 0, 0, 0] })
  ),
  gitlablogo: sprite({ fox: s("ruby", 0, 0, "..#..........#../..##........##../.###........###./.###........###./#####......#####/################/################/################/################/################/################/.##############./...##########.../....########..../.....######...../.......##......."), left: d("copper", 0, 6, "4......./444...../4444..../55444.../5544444./.4444444/...4444./....33.."), right: d("copper", 8, 6, ".......4/.....444/....4444/...44444/.4444433/4444433./.44433../..33...."), chin: d("gold", 5, 12, "..55../.4444./.4444./..33..") }, (p) =>
    tl(60, { left: [null, null, squash(p.left, 0.4, 1, 1), squash(p.left, 0.8, 1, 1), 0, 0, 0, 0, 0, 0], right: [null, null, null, squash(p.right, 0.4, 1, 0), squash(p.right, 0.8, 1, 0), 0, 0, 0, 0, 0], chin: [null, null, null, null, null, squash(p.chin, 1, 0.5, 0.5, 0), 0, 0, 0, 0], "fox left right chin": [0, 1, 0, 0, 0, 0, -1, 0, 0, 0] })
  ),
  cloudflarelogo: sprite({ flare: s("gold", 11, 7, "..#../.###./#####/#####/#####"), cloud: s("copper", 0, 3, ".......###..../......#####.../.....#######../..##########../.###########../#############./#############./#############./############..") }, (p) => {
    const swell = (k: "flare" | "cloud", on: number) => warp(p[k], (x, y) => { const up = Math.round(3 * Math.exp(-(((x - on) / 3) ** 2))); return [x, 11 - (11 - y) * (1 - up / 11)]; });
    const run = [1, 4, 7, 10, 13, 16];
    return tl(65, { flare: [...run.map((n) => swell("flare", n)), 0, 0, 0, 0], cloud: [...run.map((n) => swell("cloud", n)), 0, 0, 0, 0] });
  }
  ),
  metalogo: sprite({ loop: s("sapphire", 0, 2, "...###....###.../..#####..#####../.##..##.##...##./.##...###....##./##....###.....##/##....###.....##/##...##.##....##/##...#...#....##/.##.##...##..##./.#####...######./..###.....####..") }, (p) => {
    const bulge = (cx: number, cy: number): Key => ({ x: 0, y: 0, g: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => (Math.hypot(x - cx, y - cy) < 2.4 ? "5" : p.loop.g[y - 2]?.[x] ?? ".")).join("")) });
    const way = [[9, 5], [11, 3.5], [13.5, 6], [14, 9.5], [12, 11.5], [9.5, 9], [7, 5.5], [4.5, 3.5], [2, 6], [1.5, 9.5], [3.5, 11.5], [6, 9]];
    return tl(65, { loop: [...way.map(([x, y]) => bulge(x, y)), 0, 0] });
  }
  ),
  nvidialogo: sprite({ block: d("leaf", 6, 1, "3333333333/3333333333/....333333/.....33333/......3333/......3333/.....33333/...33...33/..33....33/......3333/3333333333/3333333333"), lid: d("leaf", 0, 3, "...333/.33.../33..../3...../33..../.3..../..3.../...333"), eye: d("leaf", 3, 4, "...33./.33..3/3..3.3/3..33./.333..") }, (p) =>
    tl(65, { eye: [squash(p.eye, 1, 0.4), squash(p.eye, 1, 0.2), squash(p.eye, 1, 0.6), 0, [-1, 0], [-1, 0], [1, 0], [1, 0], 0, 0], lid: [squash(p.lid, 1, 0.5), squash(p.lid, 1, 0.25), squash(p.lid, 1, 0.7), 0, 0, 0, 0, 0, 0, 0] })
  ),
  paypallogo: sprite({ tile: box("paper", 0, 0, 16, 16, 2), back: d("sapphire", 3, 2, "2222222./22222222/222..222/222...22/222..222/2222222./222...../222....."), front: d("gem", 6, 6, "333333./3333333/33..333/333333./33333../33...../33.....") }, () =>
    tl(65, { back: [[-1, -1], [-1, -1], [-1, -1], 0, [1, 1], 0, 0, 0], front: [[1, 1], [2, 1], [2, 1], [1, 0], [-1, -1], 0, 0, 0] })
  ),
  awslogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), a: d("paper", 2, 3, "55./..5/.55/5.5/.55"), w: d("paper", 6, 3, "5...5/5...5/5.5.5/5.5.5/.5.5."), s: d("paper", 12, 3, ".55/5../.5./..5/55."), smile: d("gold", 2, 10, "3........../.33.....33./...33333..."), tip: d("gold", 12, 10, "333/..3/.3.") }, (p) =>
    tl(60, { smile: [wipe(p.smile, 1), wipe(p.smile, 3), wipe(p.smile, 5), wipe(p.smile, 7), wipe(p.smile, 9), 0, 0, 0, 0, 0], tip: [null, null, null, null, null, [1, -1], 0, 0, 0, 0], a: [0, -1, 0, 0, 0, 0, 0, 0, 0, 0], w: [0, 0, 0, -1, 0, 0, 0, 0, 0, 0], s: [0, 0, 0, 0, 0, -1, 0, 0, 0, 0] })
  ),
  whatsapplogo: sprite({ bubble: s("leaf", 0, 0, ".....#######..../...##########.../..############../.##############./.##############./################/################/################/################/################/.##############./.##############./.#############../#############.../###..######....."), phone: d("paper", 4, 3, "55....../555...../55....../.55...../..55..5./...55555/.....55.") }, (p) => {
    const size = [0.8, 0.45, 0.2, 0.6, 0.95], small = (n: number) => warp(p.phone, (x, y) => [x / n, 15 - (15 - y) / n]);
    return tl(55, { bubble: [...size.map((n) => squash(p.bubble, n, n, 0, 1)), 0, -1, 0, 0, 0, 0], phone: [small(0.8), null, null, null, rot(p.phone, [-35], 7.5, 6.5)[0], rot(p.phone, [25], 7.5, 6.5)[0], rot(p.phone, [-18], 7.5, 6.5, { dy: -1 })[0], rot(p.phone, [10], 7.5, 6.5)[0], 0, 0, 0] });
  }
  ),
  azurelogo: sprite({ left: d("sapphire", 0, 1, ".....2222...../....2222....../....2222....../...22222....../...2222......./...2222......./..2222......../..2222......../.2222........./.2222........./.2222........./2222........../2222........../2222.........."), floor: d("sapphire", 4, 10, "4444444../.4444444./..444444./....44444/.....4444"), right: d("gem", 8, 1, "3333..../3333..../.3333.../.3333.../.3333.../..3333../..3333../..3333../...3333./...3333./...3333./....3333/....3333/....3333") }, (p) => {
    const fold = (c: number, up = 0): Key[] => (["left", "floor", "right"] as const).map((k) => warp(p[k], (x, y) => [7.5 + (x - 7.5) / (1 - (c * (y + up)) / 15), y + up]));
    const steps = [fold(0.2), fold(0.45, 1), fold(0.62, 2), fold(0.62, 1), fold(0.3), fold(-0.06), fold(0.1)];
    const part = (i: number): Key[] => [...steps.map((step) => step[i]), 0, 0, 0, 0];
    return tl(60, { left: part(0), floor: part(1), right: part(2) });
  }
  ),
  figmalogo: sprite({ a: d("ruby", 3, 0, ".3333/33333/33333/33333/.3333"), b: d("pink", 8, 0, "3333./33333/33333/33333/3333."), c: d("amethyst", 3, 5, ".3333/33333/33333/33333/.3333"), e: d("leaf", 3, 10, ".3333/33333/33333/33333/.333."), o: d("gem", 8, 5, ".333./33333/33333/33333/.333."), hand: off("paper") }, () => {
    const hand = (x: number, y: number): Key => ({ x, y, bare: false, g: ["5...", "55..", "555.", "5555", "55.."] });
    return tl(60, { hand: [hand(12, 11), hand(11, 8), hand(11, 8), hand(13, 10), hand(14, 12), hand(13, 11), hand(11, 8), hand(11, 8), hand(13, 11), null], o: [0, 0, 0, [2, 2], [3, 4], [2, 3], 0, 0, 0, 0] });
  }),
  tiktoklogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), cyan: d("gem", 3, 2, tune), rose: d("ruby", 5, 3, tune), note: d("paper", 4, 2, tune) }, () =>
    tl(55, { cyan: [[-1, 0], 0, [-2, 0], [-1, 0], 0, [-2, 0], [-1, 0], 0, 0, 0], rose: [[1, 0], 0, [2, 0], [1, 0], 0, [2, 0], [1, 0], 0, 0, 0], note: [-1, 0, 0, -1, 0, 0, -1, 0, 0, 0] })
  ),
  notionlogo: sprite({ cube: s("paper", 1, 1, "##########..../###########.../############../#############./##############/##############/##############/##############/##############/##############/##############/.#############/..############/...###########"), edge: d("coal", 1, 1, "............../.111111111..../..11111111.../....1111111111/...1........../...1........../...1........../...1........../...1........../...1........../...1........../...1........../...1........../...1.........."), n: d("coal", 6, 6, "11..111/111..1./1111.1./1.1111./1..111./111..1.") }, () =>
    tl(60, { n: [1, -3, -5, -6, -5, -2, 1, 0, 0], "cube edge": [1, 0, 0, 0, 0, 0, 1, 0, 0] })
  ),
  pinterestlogo: sprite({ disc: plain(disc("ruby", 0, 0, 16)), p: d("paper", 3, 3, "..555555../.555..555./55......55/55.55...55/5..55...55/5..55...55/55.55...55/.5.55...55/..5555555./..55.55.../..55....../..5.......") }, () =>
    tl(55, { "disc p": [[1, -1], [1, -2], [2, -3], [2, -3], [1, -1], { dx: -1, dy: 1 }, [1, 0], [-1, 0], [1, 0], 0, 0, 0] })
  ),
  stripelogo: sprite({ tile: box("amethyst", 0, 0, 16, 16, 2), s: d("paper", 5, 3, ".55555/555555/55..../5555../.55555/...555/5..555/555555/55555.") }, (p) => {
    const at = (dx: number, lean = 0): Key => ({ x: 1, y: 3, g: p.s.g.map((row, y) => Array.from({ length: 14 }, (_, x) => row[x - 4 - dx - (y < 4 ? lean : 0)] ?? ".").join("")) });
    return tl(50, { s: [at(-1), at(-1), at(1, 1), at(5, 2), at(9, 2), null, at(-8, 2), at(-4, 2), at(1, 1), at(1), 0, 0, 0] });
  }),
  gmaillogo: sprite({ letter: off("paper"), blue: d("sapphire", 0, 6, "4../444/444/444/444/444/444/.44"), green: d("leaf", 13, 6, "..4/444/444/444/444/444/444/44."), gold: d("gold", 13, 2, "44./444/444/444/44."), dark: d("ruby", 0, 2, ".22/222/222/222/.22"), v: d("ruby", 3, 3, "4........4/44......44/444....444/4444..4444/4444444444/.44444444./..444444../....44....") }, () => {
    const letter = (y: number, h = 7): Key => ({ x: 4, y, bare: false, g: ["55555555", "53333355", "55555555", "53335555", "55555555", "55555555", "55555555"].slice(0, h) });
    return tl(60, { letter: [letter(-5), letter(-3), letter(0), letter(1), letter(1), letter(3, 5), letter(6, 3), null, null, null, null], v: [0, 0, 0, 1, 0, -1, -1, 1, 0, 0, 0], "blue dark": [0, 0, 0, 0, 0, 0, 0, [-1, 0], 0, 0, 0], "green gold": [0, 0, 0, 0, 0, 0, 0, [1, 0], 0, 0, 0] });
  }),
  spotifylogo: sprite({ disc: plain(disc("leaf", 0, 0, 16)), top: d("coal", 2, 4, "..222222..../22222222222./..........22"), middle: d("coal", 3, 8, "2222222.../2.....2222/.........2"), low: d("coal", 3, 11, "22222222./.......22") }, (p) => {
    const swing = (k: "top" | "middle" | "low", late: number): Key[] => Array.from({ length: 14 }, (_, i): Key => {
      if (i > 10) return 0;
      const { x, y, g } = p[k], rows = Array.from({ length: g.length + 2 }, () => Array(g[0].length).fill("."));
      g.forEach((row, r) => [...row].forEach((c, n) => { if (c !== ".") rows[r + 1 + Math.round(0.9 * Math.sin(n / 2.4 - i * 1.05 + late))][n] = c; }));
      return { x, y: y - 1, g: rows.map((row) => row.join("")) };
    });
    return tl(60, { top: swing("top", 0), middle: swing("middle", 1.2), low: swing("low", 2.4) });
  }),
  twitchlogo: sprite({ bubble: d("amethyst", 1, 0, "..444444444444/.4444444444444/44444444444444/44444444444444/44444444444444/44444444444444/44444444444444/44444444444444/44444444444444/4444444444444./444444444444../44444444444.../4444444444..../...444......../...44........./...4.........."), screen: d("paper", 4, 1, "5555555555/5555555555/5555555555/5555555555/5555555555/5555555555/5555555555/555555555./.5555555../..5......."), eyes: d("amethyst", 7, 3, "4...4/4...4/4...4") }, () => {
    const big: Key = { x: 7, y: 2, g: ["44..44", "44..44", "44..44", "44..44", "44..44"] }, shut: Key = { y: 5, g: ["4...4"] };
    return tl(55, { "bubble screen": [1, 1, 0, [1, 0], [-1, 0], [1, 0], [-1, 0], [1, 0], 1, 0, 0, 0, 0], eyes: [1, 1, big, big, { ...big, x: 6 }, big, { ...big, x: 6 }, big, 1, shut, shut, 0, 0] });
  }),
  dropboxlogo: sprite({ c: d("sapphire", 0, 6, "...44.../.444444./44444444/.444444./...44..."), e: d("sapphire", 8, 6, "...44.../.444444./44444444/.444444./...44..."), f: d("sapphire", 4, 10, "...44.../.444444./44444444/.444444./...44..."), a: d("sapphire", 0, 1, "...44.../.444444./44444444/.444444./...44..."), b: d("sapphire", 8, 1, "...44.../.444444./44444444/.444444./...44...") }, () => {
    const up = (x: number): Key => ({ x, y: 0, g: ["..44..", ".4444.", ".4444.", ".4444.", ".4444.", "..44.."] }), shut = (x: number): Key => ({ x, y: 3, g: ["...55...", ".555555.", "55555555", ".555555.", "...55..."] });
    return tl(60, { a: [up(2), shut(4), shut(4), shut(4), shut(4), shut(4), up(2), [-1, 0], 0, 0, 0], b: [0, up(8), shut(4), shut(4), shut(4), shut(4), up(8), [1, 0], 0, 0, 0], "c e f": [0, 1, 1, 0, 0, 1, -1, 0, 0, 0, 0] });
  }),
  atlassianlogo: sprite({ low: d("sapphire", 0, 7, "....4../...444./...444./..4444./..44444/.444444/.444444/444444./444444."), high: d("sapphire", 6, 0, ".33......./.33......./3333....../3333....../33333...../33333...../333333..../333333..../3333333.../.333333.../.3333333../..333333../..3333333./...333333./...3333333/....333333") }, (p) =>
    tl(55, { low: [0, squash(p.low, 1, 0.5, 0.5, 1), squash(p.low, 1, 0.2, 0.5, 1), squash(p.low, 1, 0.2, 0.5, 1), squash(p.low, 1, 0.5, 0.5, 1), squash(p.low, 1, 0.9, 0.5, 1), squash(p.low, 1, 1.15, 0.5, 1), 0, 0, 0, 0, 0], high: [squash(p.high, 1, 0.6, 0.5, 1), squash(p.high, 1, 0.2, 0.5, 1), squash(p.high, 1, 0.13, 0.5, 1), squash(p.high, 1, 0.13, 0.5, 1), squash(p.high, 1, 0.13, 0.5, 1), squash(p.high, 1, 0.13, 0.5, 1), squash(p.high, 1, 0.45, 0.5, 1), squash(p.high, 1, 0.85, 0.5, 1), -1, 0, 0, 0] })
  ),
  supabaselogo: sprite({ left: d("leaf", 0, 0, "......44/......44/.....444/....4444/...44444/..444444/..444444/.4444444/44444444/.4444444"), right: d("leaf", 8, 6, "4444444./44444444/4444444./444444../444444../44444.../4444..../444...../44....../44......") }, () =>
    tl(55, { left: [1, 2, 3, 3, 1, -1, 1, 0, 0, 0], right: [-1, -2, -3, -3, -1, 1, -1, 0, 0, 0] })
  ),
  hubspotlogo: sprite({ long: d("copper", 0, 0, "44...../444..../.444.../...44../....44./.....44"), up: d("copper", 9, 0, "444/444/.4./.4./.4."), down: d("copper", 2, 12, "...4/..4./44../44.."), ring: d("copper", 6, 4, "..444444../.44444444./444....444/44......44/44......44/44......44/444....444/.44444444./..444444..") }, () =>
    tl(55, { long: [[1, 1], [3, 3], [4, 4], [4, 4], [1, 1], [-1, -1], 0, 0, 0, 0, 0, 0], up: [1, 2, 3, 3, 3, 3, 1, -1, 0, 0, 0, 0], down: [[1, -1], [2, -2], [3, -3], [3, -3], [3, -3], [3, -3], [3, -3], [3, -3], [1, -1], [-1, 1], 0, 0] })
  ),
  mediumlogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), a: d("paper", 2, 5, ".5555./555555/555555/555555/555555/.5555."), b: d("paper", 9, 5, ".5./555/555/555/555/.5."), c: d("paper", 13, 5, "5/5/5/5/5/5") }, (p) => {
    const turn = (k: "a" | "b", late: number): Key[] => [...Array(late).fill(0), squash(p[k], 0.7), squash(p[k], 0.34), squash(p[k], 0.7), 0, squash(p[k], 0.34), squash(p[k], 0.7), ...Array(6 - late).fill(0)];
    return tl(55, { a: turn("a", 0), b: turn("b", 2), c: [0, 0, 0, 0, 0, -1, -1, 0, 1, 0, 0, 0] });
  }),
  amazonlogo: sprite({ tile: box("paper", 0, 0, 16, 16, 2), a: d("coal", 4, 2, "..2222../.22..22./.....22./..22222./.22..22./.22..22./.22.222./..222.22"), smile: d("gold", 2, 11, "3........../.33.....33./...33333..."), tip: d("gold", 12, 10, "333/..3/.3.") }, () => {
    const deep: Key = { g: ["3.........3", ".3.......3.", "..3333333.."] };
    return tl(60, { a: [1, 1, -1, -2, -2, -1, 1, 0, -1, 1, 0, 0, 0], smile: [deep, deep, 0, 0, 0, 0, deep, 0, 0, deep, 0, 0, 0], tip: [0, -1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0] });
  }),
  shopifylogo: sprite({ side: d("leaf", 11, 2, "2.../222./222./222./222./222./2222/2222/2222/2222/2222/2222/222./2..."), bag: d("leaf", 1, 0, "....444.../...4.4.4../..44444444/.444444444/.444444444/.444444444/.444444444/.444444444/4444444444/4444444444/4444444444/4444444444/4444444444/4444444444/...4444444/......4444"), s: d("paper", 4, 5, "..55/.55./55../55../.55./..55/..55/555.") }, (p) => {
    // it hangs from its handle, so the bottom swings furthest
    const swing = [0, 0.1, 0.2, 0.1, 0, -0.1, -0.18, -0.1, 0, 0.1], part = (k: "side" | "bag" | "s"): Key[] => [1, ...swing.map((n) => warp(p[k], (x, y) => [x - Math.round(n * y), y])), 1, 0, 0];
    return tl(55, { side: part("side"), bag: part("bag"), s: part("s") });
  }),
  linearlogo: (() => {
    const bar = (top: number, wide: number, to: number) => (n: number) => cells((x, y) => { const i = y - top, middle = to / 2; return i >= 0 && i <= to && x <= i + wide && x >= i && Math.abs(i - middle) <= (n * to) / 2 ? "4" : "."; });
    const one = bar(5, 1, 9), two = bar(8, 0, 7), three = bar(11, 0, 4);
    return sprite({ disc: d("amethyst", 2, 0, "..44444444..../.4444444444.../444444444444../.444444444444./..444444444444/...44444444444/....4444444444/.....444444444/......44444444/.......4444444/........444444/.........44444/..........444./...........4.."), one: { m: "amethyst", ...one(1), bare: true }, two: { m: "amethyst", ...two(1), bare: true }, three: { m: "amethyst", ...three(1), bare: true } }, () =>
      tl(55, { one: [one(0.5), null, null, one(0.2), one(0.6), 0, 0, 0, 0, 0, 0, 0], two: [two(0.5), null, null, null, null, two(0.3), two(0.7), 0, 0, 0, 0, 0], three: [three(0.5), null, null, null, null, null, null, three(0.4), 0, 0, 0, 0], disc: [[-1, 1], 0, 0, 0, [1, -1], 0, 0, 0, 0, 0, 0, 0] }));
  })(),
  zoomlogo: sprite({ tile: box("sapphire", 0, 0, 16, 16, 2), cam: d("paper", 2, 5, "5555555./55555555/55555555/55555555/55555555/5555555."), eye: d("paper", 11, 5, "..5/.55/555/555/.55/..5") }, (p) => {
    const size = (k: "cam" | "eye", n: number): Key => warp(p[k], (x, y) => [7.5 + (x - 7.5) / n, 7.5 + (y - 7.5) / n]), run = [0.8, 0.7, 0.9, 1.15, 1.3, 1.3, 1.15];
    return tl(60, { cam: [...run.map((n) => size("cam", n)), 0, 0, 0, 0], eye: [...run.map((n) => size("eye", n)), 0, 0, 0, 0] });
  }),
  mastercardlogo: (() => {
    const at = (e: number) => { const on = (cx: number, x: number, y: number) => Math.hypot(x - cx, y - 7.5) < 5.2, a = 5 + e, b = 10 - e; return [cells((x, y) => (on(a, x, y) && !on(b, x, y) ? "3" : ".")), cells((x, y) => (on(b, x, y) && !on(a, x, y) ? "4" : ".")), cells((x, y) => (on(a, x, y) && on(b, x, y) ? "4" : "."))]; };
    const rest = at(0), steps = [-0.5, 0.5, 1.5, 2.5, 2.5, 2.5, 1, -1, 0.5].map(at), part = (i: number): Key[] => [...steps.map((step) => step[i]), 0, 0, 0];
    return sprite({ left: { m: "ruby", ...rest[0], bare: true }, right: { m: "gold", ...rest[1], bare: true }, both: { m: "copper", ...rest[2], bare: true } }, () => tl(60, { left: part(0), right: part(1), both: part(2) }));
  })(),
  canvalogo: sprite({ disc: plain(disc("gem", 0, 0, 16)), c: d("paper", 4, 3, "...5555./..55..55/.55...55/.55...../55....../55....../55....5./55...55./.55555..") }, (p) => {
    // the pen starts at the top right and goes round
    const way = (n: number): Key => ({ g: p.c.g.map((row, y) => [...row].map((c, x) => (c !== "." && ((Math.atan2(y - 4, x - 4) * 180) / Math.PI + 360 + 0) % 360 >= 360 - n ? c : ".")).join("")) });
    return tl(60, { c: [null, way(40), way(80), way(120), way(160), way(200), way(240), way(280), way(330), 0, 0, 0] });
  }),
  visalogo: sprite({ tile: box("sapphire", 0, 0, 16, 16, 2), v: d("paper", 1, 5, "5.5/5.5/5.5/5.5/.5."), i: d("paper", 5, 5, "5/5/5/5/5"), s: d("paper", 7, 5, ".55/5../.5./..5/55."), a: d("paper", 11, 5, ".5./5.5/555/5.5/5.5") }, () =>
    tl(60, { v: [{ skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, -1, 0, 0, 0, 0, 0], i: [0, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, -1, 0, 0, 0, 0], s: [0, 0, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, -1, 0, 0, 0], a: [0, 0, 0, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, { skew: 1 }, 0, -1, 0, 0] })
  ),
  salesforcelogo: sprite({ cloud: s("gem", 0, 2, "...####........./..######.###..../..###########.../..#############./.##############./.###############/################/.###############/.##############./..############../....######......"), word: d("paper", 3, 7, "55.5.55.55") }, () =>
    tl(65, { cloud: [[-1, 0], { dx: -1, skew: -1 }, [-1, 0], [0, -1], { dx: 1, dy: -1, skew: 1 }, [1, 0], [1, 0], 0, 0, 0], word: [0, [-1, 0], [-1, 0], [-1, 0], [0, -1], [1, -1], [1, 0], [1, 0], 0, 0] })
  ),
  adobelogo: sprite({ right: d("ruby", 10, 1, "444444/.44444/.44444/..4444/..4444/...444/...444/...444/....44/....44/.....4/.....4"), left: d("ruby", 0, 1, "444444/44444./44444./4444../4444../444.../444.../444.../44..../44..../4...../4....."), a: d("ruby", 6, 7, ".44./.44./.44./4444/4444/..44/..44") }, (p) =>
    tl(60, { left: [[1, 0], [2, 0], [2, 0], [2, 0], [2, 0], [1, 0], [-1, 0], 0, 0, 0, 0], right: [[-1, 0], [-2, 0], [-2, 0], [-2, 0], [-2, 0], [-1, 0], [1, 0], 0, 0, 0, 0], a: [squash(p.a, 1, 0.5, 0.5, 1), null, null, null, null, squash(p.a, 1, 0.5, 0.5, 1), squash(p.a, 1, 1.25, 0.5, 1), 0, 0, 0, 0] })
  ),
  netflixlogo: (() => {
    const bar = (x: number) => x < 6 || x > 9, slant = (x: number, y: number) => { const from = 3 + Math.round((7 * y) / 15); return x >= from && x < from + 3; };
    const hue = "rvpavrpavp";
    /** Each column by itself: red N, the same in light, a full stripe, and back again. */
    const part = (step: number, mine: string) => cells((x, y) => {
      if (x < 3 || x > 12) return ".";
      const k = step - Math.floor((x - 3) / 2), lit = k > 0 && k < 10, stripe = k > 1 && k < 8, own = bar(x) || slant(x, y);
      const on = stripe ? y >= [0, 3, 1, 4, 2][(k + x * 2) % 5] && y <= 15 - [1, 0, 2][(k + x) % 3] : own;
      if (!on) return ".";
      if (lit) return hue[x - 3] === mine ? "4" : ".";
      return slant(x, y) ? (mine === "down" ? "4" : ".") : mine === "sides" ? "2" : ".";
    });
    const play = (mine: string): Key[] => Array.from({ length: 16 }, (_, i) => part(i + 1, mine));
    const names = { sides: "sides", down: "down", red: "r", pink: "p", violet: "a", blue: "v" } as const;
    return sprite({ sides: { m: "ruby", ...part(0, "sides"), bare: true }, down: { m: "ruby", ...part(0, "down"), bare: true }, red: off("ruby"), pink: off("pink"), violet: off("amethyst"), blue: off("sapphire") }, () => tl(55, Object.fromEntries(Object.entries(names).map(([name, mine]) => [name, play(mine)]))));
  })(),
  openailogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), knot: d("paper", 2, 2, "...5555...../..5...5555../..5.55....5./555.5.555.5./5.5.555.55../5.5.5..55.5./.5.55..5.5.5/..55.555.5.5/.5.555.5.555/.5....55.5../..5555...5../.....5555...") }, (p) => {
    const wind = (k: number): Key => warp(p.knot, (x, y) => { const dx = x - 7.5, dy = y - 7.5, a = -k * (1 - Math.min(1, Math.hypot(dx, dy) / 7)); return [7.5 + dx * Math.cos(a) - dy * Math.sin(a), 7.5 + dx * Math.sin(a) + dy * Math.cos(a)]; });
    return tl(60, { knot: [wind(0.3), wind(0.7), wind(1.1), wind(1.3), wind(0.6), wind(-0.4), wind(-0.2), wind(0.15), 0, 0, 0] });
  }),
  claudelogo: sprite({ burst: d("copper", 0, 0, "....44...4....../....44...4....../....44..44..44../.44..44.44.444../..44..4.4.444.../...444444444..../....4444444...44/44....444444444./..4444444444..../.....44444444444/...444444444..../..44..4.44444.../..4..4..4.44.4../....44.44..4..../...44..4...44.../.......4........") }, (p) => {
    const to = (n: number): Key => warp(p.burst, (x, y) => [7.5 + (x - 7.5) / n, 7.5 + (y - 7.5) / n]);
    // every other ray comes a step later
    const mix = (a: number, b: number): Key => warp(p.burst, (x, y) => { const n = Math.round(((Math.atan2(y - 7.5, x - 7.5) / Math.PI + 1) * 6)) % 2 ? a : b; return [7.5 + (x - 7.5) / n, 7.5 + (y - 7.5) / n]; });
    return tl(60, { burst: [to(0.8), to(0.6), to(0.45), mix(0.8, 0.45), mix(1.1, 0.7), mix(1, 1.1), 0, 0, 0, 0] });
  }),
  geminilogo: sprite({ star: d("sapphire", 0, 0, ".......55......./.......55......./......5555....../......5555....../.....555555...../....55555555..../..555555555555../5555555555555555/4444444444444444/..444444444444../....44444444..../.....444444...../......4444....../......4444....../.......44......./.......44.......") }, () => {
    const mix = (t: number): Key => cells((x, y) => { const u = Math.abs(x - 7.5), v = Math.abs(y - 7.5), star = Math.sqrt(u / 8) + Math.sqrt(v / 8), ball = Math.hypot(u, v) / 4.4; return star * (1 - t) + ball * t < 1.06 ? (y < 8 ? "5" : "4") : "."; });
    return tl(60, { star: [mix(0.4), mix(0.8), mix(1), mix(1), mix(0.5), 0, [0, -1], 0, 0, 0, 0] });
  }),
  deepseeklogo: sprite({ whale: d("sapphire", 0, 1, "..........4..../..4444.4...44..4/.4444444...4444./444444444..444../4..44444444444../4....4444.4444../4.....444..44.../4......444444.../44......4444..../.44..44..444...../..444444.4444..../...444444.......") }, (p) => {
    const swim = (t: number): Key => warp(p.whale, (x, y) => [x, y + Math.round(2.4 * Math.max(0, (x - 6) / 9) ** 1.4 * Math.sin(t - x / 6) + 0.6 * Math.sin(t))]);
    return tl(65, { whale: [swim(1), swim(2.2), swim(3.4), swim(4.6), swim(5.8), swim(7), swim(8.2), swim(9.4), 0, 0, 0] });
  }),
  groklogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), a: d("paper", 6, 2, "........5/.......5./......55./.....55../....5.5../...5..5../..5...5../.....55../...555.../.555...."), b: d("paper", 3, 4, "...5555/..55.../.55..../.5...../.5...../.5...../.55..../..5..../.5...../5......") }, (p) => {
    const order = (k: "a" | "b", x: number, y: number) => { const a = (Math.atan2(y - 7.5, x - 7.5) * 180) / Math.PI; return k === "b" ? (Math.hypot(x - 7.5, y - 7.5) > 6.6 ? 0 : (a - 130 + 360) % 360) : Math.hypot(x - 7.5, y - 7.5) > 6.6 && x > y ? 200 : (140 - a + 360) % 360; };
    const part = (k: "a" | "b", from: number, to: number): Key => warp(p[k], (x, y) => { const n = order(k, x, y); return n >= from && n <= to ? [x, y] : [-9, -9]; });
    return tl(55, { b: [part("b", 60, 400), part("b", 130, 400), null, null, part("b", 0, 20), part("b", 0, 80), part("b", 0, 140), 0, 0, 0, 0, 0, 0], a: [0, part("a", 50, 400), part("a", 110, 400), part("a", 180, 400), null, null, null, part("a", 0, 50), part("a", 0, 110), part("a", 0, 180), [1, -1], 0, 0] });
  }),
  perplexitylogo: sprite({ book: d("gem", 1, 0, "..3...33...3../..33..33..33../..3.3.33.3.3../..3..3333..3../33333333333333/3....3333....3/3...3.33.3...3/3..3..33..3..3/3.3...33...3.3/3.3...33...3.3/3333..33..3333/..3...33...3../..3..3333..3../..3.3.33.3.3../..33..33..33../..3...33...3..") }, (p) => {
    const has = (x: number, y: number) => (p.book.g[y]?.[Math.round(x) - 1] ?? ".") !== ".";
    /** The left side always, the right one `under` wide, and a page that is `leaf` of the way out, below 0 on the left. */
    const show = (under: number, leaf: number): Key => cells((x, y) => { const u = x - 8; return (u <= 0 && has(x, y)) || (u > 0 && under > 0 && has(8 + u / under, y) && u / under < 8) || (u * leaf > 0 && has(8 + Math.abs(u / leaf), y) && Math.abs(u / leaf) < 8) ? "3" : "."; });
    return tl(55, { book: [show(0, 0.8), show(0, 0.45), show(0.3, -0.2), show(0.7, -0.6), 0, show(0, 0.8), show(0, 0.45), show(0.3, -0.2), show(0.7, -0.6), 0, 0, 0] });
  }),
  mistrallogo: sprite({ a: d("gold", 1, 3, "..55......55../..55......55.."), b: d("gold", 1, 5, "..3333..3333../..3333..3333.."), c: d("copper", 1, 7, "..4444444444../..4444444444.."), e: d("copper", 1, 9, "..22..22..22../..22..22..22.."), f: d("ruby", 1, 11, "333333..333333/333333..333333") }, () => {
    const gust = (late: number): Key[] => [...Array(late).fill(0), [1, 0], [2, 0], [1, 0], [-1, 0], 0, 0, 0, 0, 0].slice(0, 11) as Key[];
    return tl(55, { a: gust(0), b: gust(1), c: gust(2), e: gust(3), f: gust(4) });
  }),
  huggingfacelogo: sprite({ face: s("gold", 1, 0, "....######..../..##########../.############./.############./##############/##############/##############/##############/##############/.############./.############./..##########../....######...."), eyes: d("coal", 4, 4, "22....22/2......2"), mouth: d("coal", 5, 7, "222222/222222/.2222."), left: s("copper", 0, 9, "..#.../#.##.#/######/######/######/.####."), right: s("copper", 10, 9, "...#../#.##.#/######/######/######/.####.") }, () => {
    const shut: Key = { y: 5, g: ["22....22"] };
    return tl(65, { left: [[-1, 0], [-1, -1], [1, 0], [2, 0], [2, 0], [2, 0], [2, 0], 0, 0, 0, 0], right: [[1, 0], [1, -1], [-1, 0], [-2, 0], [-2, 0], [-2, 0], [-2, 0], 0, 0, 0, 0], eyes: [0, 0, 0, shut, shut, shut, shut, 0, 0, 0, 0], face: [0, 0, 0, -1, -1, -1, -1, 1, 0, 0, 0], mouth: [0, 0, 0, -1, -1, -1, -1, 1, 0, 0, 0] });
  }),
  midjourneylogo: sprite({ tile: box("paper", 0, 0, 16, 16, 2), main: d("coal", 3, 2, "2...../22..../.22.../.222../.2222./.22222/.22222/222222"), jib: d("coal", 8, 3, "2..../.2.../.22../..22./..22./...22/...22"), hull: d("coal", 2, 11, "222222222222/.2222222222."), sea: d("coal", 2, 13, "2.22.22.22.2") }, (p) => {
    const puff = (k: "main" | "jib"): Key => { const { x, y, g } = p[k]; return { x, y, g: g.map((row, i) => (i > 1 && i < g.length - 1 ? `.${row}` : `${row}.`)) }; };
    return tl(70, { "hull": [-1, -1, 0, 0, -1, -1, 0, 0, 0, 0], main: [-1, puff("main"), puff("main"), 0, -1, puff("main"), 0, 0, 0, 0], jib: [-1, puff("jib"), puff("jib"), 0, -1, puff("jib"), 0, 0, 0, 0], sea: [[1, 0], 0, [-1, 0], 0, [1, 0], 0, [-1, 0], 0, 0, 0] });
  }),
  elevenlabslogo: sprite({ tile: box("coal", 0, 0, 16, 16, 2), a: d("paper", 5, 4, "55/55/55/55/55/55/55/55"), b: d("paper", 9, 4, "55/55/55/55/55/55/55/55") }, () => {
    const bar = (n: number): Key => ({ y: 8 - n, g: Array(2 * n).fill("55") });
    return tl(55, { a: [2, 5, 3, 1, 4, 5, 2, 3, 5, 4, 4, 4].map(bar), b: [4, 2, 5, 3, 1, 3, 5, 2, 3, 5, 4, 4].map(bar) });
  }),
};
