import { at, bits, box, d, disc, geoPart, geoPose, geo, off, pane, q, s, sprite, squash, tl, wipe, x, type Key, type Sprite } from "./kit";
import { basics } from "./basics";
import { bar, HEAD } from "./actions";

const user = basics.user.parts;
const envelope = { back: s("bone", 2, 5, "############/############/############/############/############/############/############/############/############") };
const flap = d("bone", 2, 5, "2..........2/.2........2./..2......2../...2....2.../....2222....");
const phone = "####......../####......../#####......./.###......../.###......../..###......./..####..#.../...########./....########/.....#######/.......####.";
const plane = "...........##/........#####/.....#######./..#########../##########.../..#######..../....#####..../.....####..../......##.....";
const ringing = (names: string): Record<string, Key[]> => ({ [names]: [[-1, 0], [1, 0], [-1, 0], [1, 0], [-1, 0], [1, 0], 0, 0] });
const arrowIn = "#...../##..../.##..#/..##.#/...###/..####", arrowOut = "..####/...###/..##.#/.##..#/##..../#.....";

export const social: Record<string, Sprite> = {
  repost: sprite({ a: s("leaf", 1, 2, "..#........../.##........../###########../###########../.##......##../..#......##../.........##.."), b: s("leaf", 2, 7, "..##........./..##......#../..##......##./..###########/..###########/..........##./..........#..") }, (p) =>
    tl(65, { a: [[1, 0], [2, 0], [-1, 0], [-2, 0], [-1, 0], 0, 0, 0, 0], b: [[-1, 0], [-2, 0], [1, 0], [2, 0], [1, 0], 0, 0, 0, 0], all: [0, 0, 0, 0, 0, -1, 0, 0, 0] }).map((step, i) => (i > 5 ? [step[0], { ...step[1], a: { shine: (i - 5) * 5 }, b: { shine: (i - 5) * 5 } }] : step))
  ),
  unfollow: sprite({ ...user, badge: disc("ruby", 8, 8, 7), sign: d("paper", 9, 11, "55555") }, (p) =>
    tl(80, { [HEAD]: [0, 0, [-1, 0], [-2, 1], [-2, 1], [-2, 1], [-1, 0], 0], badge: [{ x: 7, y: 7, g: disc("ruby", 0, 0, 9).g }, 0, 0, squash(p.badge, 0.85, 0.85), 0, 0, 0, 0], sign: [q("5555555", { x: 8, y: 11 }), 0, 0, 0, 0, 0, 0, 0], eyes: [0, 0, 0, 0, { g: ["....", "1..1"] }, { g: ["....", "1..1"] }, 0, 0] }, { 4: 180 })
  ),
  verified: sprite({ seal: geoPart("sapphire", rosette(0)), tick: d("paper", 5, 5, "......5/.....55/5...55./55.55../.555.../..5....") }, (p) =>
    tl(65, { seal: [6, 12, 18, 24, 30, 36, 42].map((n): Key => geoPose(rosette(n))).concat([0, { shine: 12 }, { shine: 18 }]), tick: [null, null, null, wipe(p.tick, 2), wipe(p.tick, 4), 0, 0, 0, 0, 0] })
  ),
  unread: sprite({ ...envelope, flap, dot: disc("ruby", 10, 1, 6) }, (p) =>
    tl(75, { dot: [null, squash(p.dot, 0.5, 0.5), squash(p.dot, 1.35, 1.35), 0, squash(p.dot, 1.2, 1.2), 0, 0], "back flap": [0, 0, 1, 0, 0, 0, 0] })
  ),
  read: sprite({ ...envelope, sheet: { ...box("paper", 4, 2, 8, 8, 0) }, tick: d("leaf", 5, 3, "....44/4..44./4444../.44..."), front: s("bone", 2, 7, "#..........#/##........##/###......###/############/############/############/############") }, (p) =>
    tl(75, { sheet: [4, 3, 0, -2, -2, 0, 0, 0, 0], tick: [null, null, null, { ...wipe(p.tick, 2), dy: -2 }, { ...wipe(p.tick, 4), dy: -2 }, 0, 0, 0, 0], all: [0, 0, 0, 0, 0, 1, 0, 0, 0] })
  ),
  sendlater: sprite({ plane: { ...s("sapphire", 1, 1, plane), clip: true }, dial: disc("gold", 7, 7, 8), face: disc("paper", 8, 8, 6), hand: d("coal", 10, 9, "1./1./11") }, () => {
    return tl(75, { hand: [at("11/11", 10, 10), at("11/.1/.1", 10, 10), at(".1/.1/11", 9, 10), at("11/11", 9, 10), at("11/11", 9, 9), 0, 0, 0, 0, 0], plane: [0, 0, 0, 0, 0, [-1, 1], [5, -4], [13, -10], [-10, 5], 0], "dial face": [0, 0, 0, 0, 0, -1, 0, 0, 0, 0], });
  }),
  drafts: sprite({ under: box("steel", 4, 1, 10, 11, 0), page: box("paper", 2, 3, 10, 12, 0), a: d("steel", 4, 5, "333333"), b: d("steel", 4, 7, "333333"), c: d("steel", 4, 9, "333"), pen: s("gold", 8, 4, "....##./...####/..####./.####../.###.../.#....."), tip: d("coal", 8, 9, "11/1.") }, () =>
    tl(65, { "pen tip": [[-3, 0], [-1, -1], [1, 0], [3, 0], [-3, 2], [-1, 1], [1, 2], [2, -1], 0], c: [null, q("3"), q("333"), q("33333"), q("33333/....../3"), q("33333/....../333"), q("33333/....../3333"), q("33333/....../3333"), 0] })
  ),
  spam: sprite({ sign: geoPart("ruby", octagon()), bang: d("paper", 7, 4, "55/55/55/55/../55"), fly: off("bone") }, () => {
    const m = (px: number, y: number): Key => ({ ...at("######/#1##1#/##11##/######", px, y), bare: false });
    return tl(70, { fly: [m(-7, 6), m(-5, 6), m(-3, 6), m(-6, 3), m(-9, 0), m(-12, -1), null, null], sign: [0, 0, [1, 0], [-1, 0], 0, 0, 0, 0], bang: [0, 0, [1, -1], [-1, 0], -1, 0, 0, 0] });
  }),
  belloff: sprite({ clapper: { ...basics.bell.parts.clapper }, bell: { ...basics.bell.parts.bell, m: "amethyst" }, bar: { ...bar }, z: off("gem") }, (p) => {
    const z = (px: number, y: number): Key => at("4444/..4./.4../4444", px, y);
    return tl(80, { bar: [wipe(p.bar, 5), null, null, null, wipe(p.bar, 4), wipe(p.bar, 9), 0, 0, 0, 0], bell: [0, { skew: -2 }, { skew: 2 }, { skew: -2 }, 0, 0, 0, 0, 0, 0], clapper: [0, [1, 0], [-1, 0], [1, 0], 0, 0, 0, 0, 0, 0], z: [null, null, null, null, null, null, z(12, 2), z(13, 0), z(14, -2), null] });
  }),
  micoff: sprite({ stand: d("steel", 3, 7, "3........3/3........3/.3......3./..333333../....33..../....33..../..333333.."), mic: s("sapphire", 6, 1, ".##./####/####/####/####/####/####/####/.##."), bar }, (p) => {
    return tl(75, { bar: [wipe(p.bar, 6), null, null, null, null, wipe(p.bar, 4), wipe(p.bar, 9), 0, 0, 0], mic: [0, { shine: 3 }, { shine: 6 }, { shine: 3 }, { shine: 6 }, 0, { m: "coal" }, { m: "coal" }, 0, 0], all: [0, 0, 0, 0, 0, 0, 0, [1, 0], [-1, 0], 0] });
  }),
  videocall: sprite({ body: box("sapphire", 1, 3, 10, 10, 1), lens: s("sapphire", 12, 5, "..#/.##/###/###/.##/..#"), face: d("bone", 4, 5, ".44./4444/4444/.44."), bust: d("gold", 3, 10, ".4444./444444"), rec: d("ruby", 9, 4, "4") }, () =>
    tl(85, { face: [-1, 0, -1, 0, 0, 0, -1, 0], bust: [0], rec: [{ g: ["6"] }, 0, { g: ["6"] }, 0, { g: ["6"] }, 0, { g: ["6"] }, 0], lens: [[1, 0], 0, 0, 0, [1, 0], 0, 0, 0] })
  ),
  hangup: sprite({ phone: s("ruby", 1, 5, "...########.../.############./##############/####......####/###........###/.##........##."), sound: off("steel") }, () =>
    tl(70, { phone: [-1, -3, -5, -5, -2, 1, 0, 0, 0], sound: [0, 0, 0, 0, 0, bits(3, 1, 13, 14, 13), bits(3, 0, 12, 15, 12, 3, 14, 12, 14), bits(3, -1, 11, 16, 11), 0], all: [0, 0, 0, 0, 0, 0, [1, 0], [-1, 0], 0] })
  ),
  incoming: sprite({ phone: s("leaf", 1, 4, phone), go: s("sapphire", 9, 1, arrowIn) }, () =>
    tl(65, { ...ringing("phone"), go: [[4, -4], [2, -2], [0, 0], [-1, 1], 0, [1, -1], 0, 0] })
  ),
  outgoing: sprite({ phone: s("leaf", 1, 4, phone), go: s("gold", 9, 1, arrowOut) }, () =>
    tl(65, { go: [[-1, 1], [-2, 2], [0, 0], [3, -3], [7, -7], null, [-2, 2], 0, 0], phone: [0, [0, 1], 0, -1, 0, 0, 0, 0, 0] })
  ),
  groupchat: sprite({ a: s("pink", 1, 1, ".#######./#########/#########/#########/.#######./.##......"), b: s("sapphire", 6, 7, ".#######./#########/#########/#########/.#######./......##."), d1: d("paper", 3, 3, "55555"), d2: d("paper", 8, 9, "5.5.5") }, (p) =>
    tl(75, { a: [squash(p.a, 0.4, 0.4, 0, 1), squash(p.a, 1.1, 1.15, 0, 1), 0, 0, 0, 0, 0, 0, 0], d1: [null, null, q("55"), 0, 0, 0, 0, 0, 0], b: [null, null, null, squash(p.b, 0.4, 0.4, 1, 1), squash(p.b, 1.1, 1.15, 1, 1), 0, 0, 0, 0], d2: [null, null, null, null, null, q("5"), q("5.5"), 0, 0] })
  ),
  contactcard: sprite({ card: box("paper", 0, 3, 16, 10, 1), pic: pane("gem", 2, 5, 5, 6, 4), head: d("copper", 3, 6, ".4./444/.4."), bust: d("sapphire", 2, 9, ".444./44444"), l1: d("coal", 9, 5, "33333"), l2: d("steel", 9, 7, "3333"), l3: d("leaf", 9, 10, "444") }, (p) =>
    tl(65, { "pic head bust l1 l2 l3": [null, null, null, null, 0, 0, 0, 0, 0, 0], card: [squash(p.card, 0.6), squash(p.card, 0.15), { ...squash(p.card, 0.15), m: "sapphire" }, { ...squash(p.card, 0.6), m: "sapphire" }, 0, 0, 0, { shine: 6 }, { shine: 12 }, { shine: 18 }], l1: [null, null, null, null, null, q("333"), 0, 0, 0, 0], l2: [null, null, null, null, null, null, q("33"), 0, 0, 0], l3: [null, null, null, null, null, null, null, q("4"), 0, 0] })
  ),
  online: sprite({ ...user, dot: disc("leaf", 9, 9, 6) }, (p) => {
    return tl(85, { dot: [squash(p.dot, 1.3, 1.3), 0, squash(p.dot, 1.3, 1.3), 0, 0, 0, 0], [HEAD]: [0, 0, 0, 0, -1, 0, 0], eyes: [0, 0, 0, 0, { dy: -1, m: "bone", g: ["2..2"] }, 0, 0] });
  }),
  offline: sprite({ ...user, dot: disc("gold", 9, 9, 6), z: off("sapphire") }, () => {
    const z = (px: number, y: number): Key => at("4444/..4./.4../4444", px, y);
    return tl(110, { "head hair": [0, 1, 1, 1, 1, 1, 0, 0], eyes: [{ m: "bone", g: ["2..2"] }, ...x(5, { m: "bone", g: ["2..2"], dy: 1 } as Key), 0, 0], z: [null, at("44/44", 12, 4), z(12, 1), z(13, -1), at("44/44", 12, 4), z(12, 1), null, null], dot: [0, 0, 0, 0, 0, 0, 0, 0] });
  }),
  reactions: sprite({ heart: s("ruby", 1, 1, ".##.##./#######/#######/#######/.#####./..###../...#..."), smile: disc("gold", 7, 7, 8), eyes: d("coal", 9, 9, "1..1"), mouth: d("coal", 9, 11, "1..1/.11.") }, (p) =>
    tl(65, { heart: [null, squash(p.heart, 0.5, 0.5), squash(p.heart, 1.35, 1.35), 0, 0, 0, 0, 0, 0], smile: [null, null, null, squash(p.smile, 0.5, 0.5), squash(p.smile, 1.25, 1.25), 0, 0, -1, 0], eyes: [null, null, null, null, 0, 0, 0, -1, 0], mouth: [null, null, null, null, 0, q("1111/.11."), q("1111/.11."), { g: ["1111", ".11."], dy: -1 }, 0] })
  ),
  language: sprite({ a: box("sapphire", 1, 1, 9, 9, 1), la: d("paper", 2, 2, "..5../.5.5./5...5/55555/5...5"), b: box("gold", 7, 7, 8, 8, 1), lb: d("clay", 9, 8, ".1../1111/.11./1..1") }, (p) =>
    tl(70, { a: [squash(p.a, 0.6), squash(p.a, 0.2), squash(p.a, 0.6), 0, 0, 0, 0, 0, 0, 0], la: [null, null, null, at("5555/..5./.5../5555", 3, 3), at("5555/..5./.5../5555", 3, 3), at("5555/..5./.5../5555", 3, 3), at("5555/..5./.5../5555", 3, 3), at("5555/..5./.5../5555", 3, 3), 0, 0], b: [0, 0, 0, 0, squash(p.b, 0.6), squash(p.b, 0.2), squash(p.b, 0.6), 0, 0, 0], lb: [0, 0, 0, 0, null, null, null, at("111./1..1/111./1..1/111.", 9, 8), 0, 0] }, { 7: 220 })
  ),
};

function rosette(deg: number) {
  return geo(deg, (u, v) => { const a = Math.atan2(v, u); return Math.hypot(u, v) < 5.9 + 0.9 * Math.cos(a * 8); });
}
function octagon() {
  return geo(0, (u, v) => Math.max(Math.abs(u), Math.abs(v)) < 6.6 && Math.abs(u) + Math.abs(v) < 9.4);
}
