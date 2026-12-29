import type { Rule } from "../act";
import { box, d, disc, geo, geoPart, pane, ray, s } from "../art/kit";
import type { Material, Part } from "../types";

/** Shapes several of the acted icons are drawn with. */
export const bust = (m: Material, x: number, y: number) => s(m, x, y, ".##./.##./####/####/####");
export const chevron = (m: Material, x: number, y: number) => s(m, x, y, ".....##...../....####..../...######.../..###..###../.###....###./###......###");

export const page = (x = 2, y = 1, w = 10, h = 13, m: Material = "paper") => box(m, x, y, w, h);
/** A line of writing. */
export const line = (x: number, y: number, w: number, m: Material = "steel", tone = 2) => pane(m, x, y, w, 1, tone);
/** A round badge with a sign on it. */
export const badge = (m: Material, sign: string, x = 8, y = 8) => ({ badge: disc(m, x, y, 7), sign: d("paper", x + 1, y + 1, sign) });
/** A clock hand, 0 degrees is up. */
export const hand = (m: Material, deg: number, long: number, cx: number, cy: number, tone = 5): Part => ({ m, x: 0, y: 0, bare: true, g: ray(deg, long, tone, cx, cy).g! });
/** Sends a hand round from one step to another. */
export const sweep = (deg: number, long: number, cx: number, cy: number, from: number, to: number, by: number, tone = 5): Rule => (step) => {
  if (step <= from || step >= to) return 0;
  const u = (step - from) / (to - from), eased = u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2;
  return ray(deg + by * eased, long, tone, cx, cy);
};
export const UNDO = "5.55./55..5/555.5/....5/.555.";
/** A closed envelope, and the pieces for opening it. */
export const mail = (m: Material, y = 4) => ({ back: box(m, 1, y, 14, 10), flap: { ...d(m, 1, y, "1............1/.1..........1./..1........1../...11....11.../.....1111.....") } });
export const FLAP = "......##....../....######..../..##########../##############";
export const TICK = "....5/5..5./.55../.....";
/** A person from the chest up. */
export const user = (m: Material, x = 1, y = 1) => ({ head: disc(m, x + 3, y, 6), body: s(m, x, y + 8, "...######.../.##########./############/############/############") });
export const PLAY = "#../##./###/##./#..";
/** The stroke through things that are switched off. */
export const slash = (x = 2, y = 2, n = 12) => s("ruby", x, y, Array.from({ length: n }, (_, i) => ".".repeat(Math.max(0, i - 1)) + "##").join("/"));
/** A pencil with its point at the bottom left. */
export const pencil = (x: number, y: number) => ({ pen: s("gold", x + 1, y + 1, "...##/..###/.###./###../##..."), rub: d("ruby", x + 5, y, "44/34"), tip: d("coal", x, y + 6, "2") });
export const PENCIL = "pen rub tip";
export const BELL = "....####..../...######.../..########../..########../..########../..########../.##########./############";
export const HEAD = "body head hair eyes";
export const HEART = ".##.##./#######/#######/.#####./..###../...#...";
export const heart = (x: number, y: number, m: Material = "ruby") => s(m, x, y, HEART);
/** A speech bubble with its tail at the bottom left. */
export const say = (m: Material, x: number, y: number, w: number, h: number) => s(m, x, y, [...Array(h).fill("#".repeat(w)), ".##", ".#."].join("/"));
export const ring = (m: Material, cx: number, cy: number): Part => ({ ...geoPart(m, geo(0, (u, v) => Math.abs(Math.hypot(u, v) - 4) < 0.6, cx, cy)), bare: true });
export const globe = (m: Material, x = 1, y = 1, w = 14) => ({ ball: disc(m, x, y, w) });
export const cal = (m: Material) => ({ page: box("paper", 1, 2, 14, 13), top: s(m, 1, 2, "##############/##############/##############"), rings: d("coal", 4, 0, "2.....2/2.....2/2.....2") });
export const PLUS_ = "..5../..5../55555/..5../..5..";
export const QUESTION = ".555./5...5/...55/..5../...../..5..";
/** Draws a ring round from the top, a slice at a time, after taking it away at step 2. */
export const round = (from: number, to: number, cx = 8, cy = 8): Rule => (step, part) => {
  if (step < 2 || step >= to) return 0;
  const share = Math.max(0, (step - from) / (to - from)) * 360;
  return { g: part.g.map((row, y) => [...row].map((c, x) => {
    const deg = ((Math.atan2(part.x + x + 0.5 - cx, cy - (part.y + y + 0.5)) * 180) / Math.PI + 360) % 360;
    return deg < share ? c : ".";
  }).join("")) };
};
/** A cogwheel ten cells across, or eight for a badge, its middle given in cells. */
export const gear = (m: Material, cx: number, cy: number, r = 5): Part =>
  r < 5
    ? s(m, cx - 4, cy - 4, "...##.../.######./.######./###..###/###..###/.######./.######./...##...")
    : s(m, cx - 5, cy - 5, "....##..../.########./.########./.########./####..####/####..####/.########./.########./.########./....##....");
/** The same cogwheel half a tooth further round. Swapping the two turns it, with the light staying put. */
export const gearTurned = (m: Material, cx: number, cy: number, r = 5): Part =>
  r < 5
    ? s(m, cx - 4, cy - 4, ".##..##./########/.######./.##..##./.##..##./.######./########/.##..##.")
    : s(m, cx - 5, cy - 5, "..##..##../.########./##########/.########./.###..###./.###..###./.########./##########/.########./..##..##..");
