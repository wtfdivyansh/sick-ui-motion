import type { Extra } from "../acting";
import type { Score } from "../score";
import type { Shape } from "../drawing";
import type { Inks, Paint } from "../ink";
import { box, burst, group, heart, line, path, pearl } from "../parts";

export type Story = string | { play: string; cast: (p: Inks) => Extra[] } | Score;
export type Stories = Record<string, Story>;

/** A story with extras, called a, b, c in the order they are listed. */
export const from = (play: string, cast: (p: Inks) => Extra[]): Story => ({ play, cast });
export const behind = (part: number, shape: Shape): Extra => ({ ...shape, under: part });

export const sheet = (p: Inks, x: number, y: number, w: number, h: number) =>
  group("translate(0)", box(p.paper, x, y, w, h, 4), line(`M${x + 6} ${y + 8}h${w - 12}`, p.paper.line, 2.4));
export const hearts = (p: Paint): Shape[] => [[14, 20, 0.24], [49, 15, 0.3], [32, 10, 0.2]].map(([x, y, s]) => group(`translate(${x} ${y}) scale(${s}) translate(-32 -34)`, heart(p)));
export const note = (p: Paint, x: number, y: number) =>
  group(`translate(${x} ${y})`, line("M3 5V-7Q8 -7 9 -2", p.line, 2.6), pearl(0, 5, 3.4, p));
/** Lines of light round a point. */
export const rays = (p: Paint, x: number, y: number, near: number, far: number, count = 8, turn = 0) =>
  group(
    "translate(0)",
    ...Array.from({ length: count }, (_, i) => {
      const a = ((i / count) * 360 + turn) * (Math.PI / 180);
      const at = (r: number) => `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`;
      return line(`M${at(near)}L${at(far)}`, p.line, 3);
    })
  );
/** Two short arcs, one on each side. */
export const sound = (p: Paint, y: number, left = 5, right = 59) => [
  line(`M${left + 3} ${y - 8}Q${left - 3} ${y} ${left + 3} ${y + 8}`, p.line, 3),
  line(`M${right - 3} ${y - 8}Q${right + 3} ${y} ${right - 3} ${y + 8}`, p.line, 3),
];
export const drop = (p: Paint, x: number, y: number, s = 1) => group(`translate(${x} ${y}) scale(${s})`, path("M0 -7C3 -2 5 0 5 3A5 5 0 0 1 -5 3C-5 0 -3 -2 0 -7Z", p.base, p.line, 2));
export const puff = (p: Paint, x: number, y: number, r: number) => pearl(x, y, r, p);
export const sparks = (p: Paint, ...at: [x: number, y: number, r: number][]) => at.map(([x, y, r]) => burst(x, y, r, p));
export const ring = (p: Paint, x: number, y: number, rx: number, ry = rx, width = 2.6): Shape => ({ tag: "ellipse", attrs: { cx: x, cy: y, rx, ry, fill: "none", stroke: p.shade, strokeWidth: width } });
