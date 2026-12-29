import type { Shape } from "./drawing";
import { isTubeUnder } from "./beds";
import { boxOf, outlineOf, still, within, type Matrix } from "./geometry";
import { read } from "./skin";

/* Outline ink is made to go round a bright surface. A line that stands by itself has no such surface, so in that ink it is
   lost on a dark page. Here those lines are found, and `lifted` gives them a tone that shows on a dark page and a white one. */

type Point = [x: number, y: number];
const at = (m: Matrix, [x, y]: Point): Point => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

/** Points along the edge of a shape. */
function edgeOf(shape: Shape): Point[] {
  const { tag, attrs } = shape, n = (key: string) => Number(attrs[key] ?? 0);
  if (tag === "ellipse") return Array.from({ length: 24 }, (_, i) => [n("cx") + n("rx") * Math.cos((i * Math.PI) / 12), n("cy") + n("ry") * Math.sin((i * Math.PI) / 12)]);
  if (tag === "path" && !/a/i.test(String(attrs.d))) return outlineOf(String(attrs.d)) as Point[];
  const box = boxOf(shape, true);
  if (!box) return [];
  const [l, t, r, b] = box, steps = [0, 0.25, 0.5, 0.75];
  return [...steps.map((s): Point => [l + (r - l) * s, t]), ...steps.map((s): Point => [r, t + (b - t) * s]), ...steps.map((s): Point => [r - (r - l) * s, b]), ...steps.map((s): Point => [l, b - (b - t) * s])];
}

/** Whether a point is inside, or on the edge, of an outline. */
function inside([x, y]: Point, round: Point[]) {
  let within = false;
  for (let i = 0, j = round.length - 1; i < round.length; j = i++) {
    const [ax, ay] = round[i], [bx, by] = round[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) within = !within;
    if (Math.hypot(x - ax, y - ay) < 1.2) return true;
  }
  return within;
}

/** The drawing with its bare lines marked. */
export function bared(drawing: Shape[]): Shape[] {
  const beds: { round: Point[]; place: number }[] = [], lines: { shape: Shape; points: Point[]; place: number }[] = [];
  let place = 0;
  const look = (list: Shape[], m: Matrix, passing: boolean) =>
    list.forEach((shape, i) => {
      const extra = passing || shape.role === "extra";
      if (shape.children) return look(shape.children, within(m, shape.attrs.transform), extra);
      const fill = read(shape.attrs.fill), stroke = read(shape.attrs.stroke), mark = fill ? fill[1] === "line" : stroke?.[1] === "line";
      if (!fill && !stroke) return;
      place++;
      if (mark && isTubeUnder(shape, list[i + 1])) return;
      const points = edgeOf(shape).map((point) => at(m, point));
      if (mark) lines.push({ shape, points, place });
      // what is only there while it plays leaves the rest as it was
      else if (fill && !extra) beds.push({ round: points, place });
    });
  look(drawing, still, false);
  const bare = new Set<Shape>();
  for (const { shape, points, place: when } of lines) {
    // what a later part covers cannot be seen anyway
    const seen = points.filter((point) => !beds.some((bed) => bed.place > when && inside(point, bed.round)));
    const alone = seen.filter((point) => !beds.some((bed) => bed.place < when && inside(point, bed.round)));
    if (alone.length > 0.5 * seen.length) bare.add(shape);
  }
  if (!bare.size) return drawing;
  const mark = (shape: Shape): Shape => (shape.children ? { ...shape, children: shape.children.map(mark) } : bare.has(shape) ? { ...shape, bare: true } : shape);
  return drawing.map(mark);
}

const light = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const mixed = (a: string, b: string, t: number) => "#" + [1, 3, 5].map((i) => { const from = parseInt(a.slice(i, i + 2), 16); return Math.round(from + (parseInt(b.slice(i, i + 2), 16) - from) * t).toString(16).padStart(2, "0"); }).join("");
/** 3.6 to 1 against a page of #171717, which leaves 5 to 1 against a white one. */
const ENOUGH = 3.6 * (light("#171717") + 0.05) - 0.05;

/** The first tone on the way from the darkest to the palest that can be made out on a dark page. */
export function lifted(...tones: string[]): string {
  for (let i = 0; i < tones.length; i++) {
    if (light(tones[i]) >= ENOUGH) return tones[i];
    for (let t = 0.1; i + 1 < tones.length && t < 1; t += 0.1) {
      const tone = mixed(tones[i], tones[i + 1], t);
      if (light(tone) >= ENOUGH) return tone;
    }
  }
  return tones.at(-1)!;
}
