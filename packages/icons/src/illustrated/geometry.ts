import type { Shape } from "./drawing";

export type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];
export const still: Matrix = [1, 0, 0, 1, 0, 0];
const times = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
];

/** Where a group's own transform puts what is in it. */
export function within(outer: Matrix, transform: number | string | undefined): Matrix {
  let m = outer;
  for (const [, kind, list] of String(transform ?? "").matchAll(/(translate|scale|rotate)\(([^)]*)\)/g)) {
    const [p = 0, q, r = 0] = list.split(/[\s,]+/).filter(Boolean).map(parseFloat);
    if (kind === "translate") m = times(m, [1, 0, 0, 1, p, q ?? 0]);
    else if (kind === "scale") m = times(m, [p, 0, 0, q ?? p, 0, 0]);
    else {
      const cos = Math.cos((p * Math.PI) / 180), sin = Math.sin((p * Math.PI) / 180), cx = q ?? 0;
      m = times(times(times(m, [1, 0, 0, 1, cx, r]), [cos, sin, -sin, cos, 0, 0]), [1, 0, 0, 1, -cx, -r]);
    }
  }
  return m;
}
export const scaleOf = (m: Matrix) => Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));
export const placed = (box: Box | null, m: Matrix): Box | null => {
  if (!box) return null;
  const at = [[box[0], box[1]], [box[2], box[1]], [box[0], box[3]], [box[2], box[3]]].map(([x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]);
  const xs = at.map((p) => p[0]), ys = at.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

export type Box = [left: number, top: number, right: number, bottom: number];

/** Points along an arc of a path. A turned ellipse is taken as if it stood straight. */
function alongArc(x0: number, y0: number, [rx, ry, , large, sweep]: number[], x1: number, y1: number): [number, number][] {
  // on a page squeezed until the ellipse is a circle
  const k = rx / ry || 1, ax = x0, ay = y0 * k, bx = x1, by = y1 * k, dx = bx - ax, dy = by - ay, chord = Math.hypot(dx, dy);
  if (!chord) return [];
  const r = Math.max(rx, chord / 2), side = (large ? 1 : 0) === (sweep ? 1 : 0) ? -1 : 1, off = (side * Math.sqrt(r * r - (chord * chord) / 4)) / chord;
  const cx = (ax + bx) / 2 - dy * off, cy = (ay + by) / 2 + dx * off;
  const from = Math.atan2(ay - cy, ax - cx), full = 2 * Math.PI;
  const turn = sweep ? (Math.atan2(by - cy, bx - cx) - from + full) % full : -((from - Math.atan2(by - cy, bx - cx) + full) % full);
  return Array.from({ length: 23 }, (_, i) => {
    const angle = from + (turn * (i + 1)) / 24;
    return [cx + r * Math.cos(angle), (cy + r * Math.sin(angle)) / k];
  });
}

/** The box round a shape's own points. Close enough to tell a mark on a surface from one beside it. */
export function boxOf({ tag, attrs }: Shape, arcs = false): Box | null {
  const n = (key: string) => Number(attrs[key] ?? 0);
  if (tag === "rect") return [n("x"), n("y"), n("x") + n("width"), n("y") + n("height")];
  if (tag === "ellipse") return [n("cx") - n("rx"), n("cy") - n("ry"), n("cx") + n("rx"), n("cy") + n("ry")];
  if (tag !== "path") return null;
  const box: Box = [Infinity, Infinity, -Infinity, -Infinity];
  const start = [0, 0];
  let x = 0, y = 0;
  const see = (a: number, b: number) => {
    box[0] = Math.min(box[0], a); box[1] = Math.min(box[1], b); box[2] = Math.max(box[2], a); box[3] = Math.max(box[3], b);
  };
  for (const [, letter, rest] of String(attrs.d).matchAll(/([a-z])([^a-z]*)/gi)) {
    const numbers = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number), kind = letter.toUpperCase(), rel = letter !== kind;
    if (kind === "Z") [x, y] = start;
    const step = { M: 2, L: 2, T: 2, H: 1, V: 1, Q: 4, S: 4, C: 6, A: 7 }[kind] ?? 2;
    for (let i = 0; i + step <= numbers.length; i += step) {
      const at = numbers.slice(i, i + step), from = [x, y], add = rel ? from : [0, 0];
      if (kind === "H") x = at[0] + (rel ? x : 0);
      else if (kind === "V") y = at[0] + (rel ? y : 0);
      else [x, y] = [at[step - 2] + (rel ? x : 0), at[step - 1] + (rel ? y : 0)];
      if (kind === "M" && i === 0) [start[0], start[1]] = [x, y];
      // a curve reaches furthest somewhere near its middle
      if (kind === "Q") see((from[0] + 2 * (at[0] + add[0]) + x) / 4, (from[1] + 2 * (at[1] + add[1]) + y) / 4);
      if (kind === "C") see((from[0] + 3 * (at[0] + at[2] + 2 * add[0]) + x) / 8, (from[1] + 3 * (at[1] + at[3] + 2 * add[1]) + y) / 8);
      if (kind === "A" && arcs) for (const [a, b] of alongArc(from[0], from[1], at, x, y)) see(a, b);
      see(x, y);
    }
  }
  return box;
}

/** The box round everything in a list of shapes. */
export function boxOfAll(shapes: Shape[], m = still): Box {
  return shapes.reduce<Box>((box, shape) => {
    const own = shape.children ? boxOfAll(shape.children, within(m, shape.attrs.transform)) : placed(boxOf(shape), m);
    return own ? [Math.min(box[0], own[0]), Math.min(box[1], own[1]), Math.max(box[2], own[2]), Math.max(box[3], own[3])] : box;
  }, [Infinity, Infinity, -Infinity, -Infinity]);
}

/** How far a filter reaches past a drawing. It is given in shares of a box that leaves out the width of lines, so a small or thin drawing needs a bigger share. */
export function reach(drawing: Shape[], least: number) {
  // what is only there while it plays can be gone again, and then the share is of a smaller box
  const [left, top, right, low] = boxOfAll(drawing.filter((shape) => shape.role !== "extra"));
  const share = (size: number) => Math.min(120, Math.max(least, Math.ceil(1100 / Math.max(size, 1))));
  const across = share(right - left), down = share(low - top);
  return { x: `-${across}%`, y: `-${down}%`, width: `${100 + 2 * across}%`, height: `${110 + 2 * down}%` };
}

/** Every point passed on the way along a path, finely spaced. A new subpath carries straight on from the last. */
function trackOf(d: string, starts?: number[]): [number, number][] {
  const track: [number, number][] = [];
  const steps: Record<string, number> = { M: 2, L: 2, T: 2, H: 1, V: 1, Q: 4, S: 4, C: 6, A: 7 };
  let x = 0, y = 0, start = [0, 0], hint: [number, number, string] = [0, 0, ""];
  for (const [, letter, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const kind = letter.toUpperCase(), rel = letter !== kind, step = steps[kind];
    if (kind === "Z") {
      track.push([start[0], start[1]]);
      [x, y] = start;
      continue;
    }
    if (!step) throw new Error(`Can't walk along ${letter} in ${d}`);
    const n = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    for (let i = 0; i + step <= n.length; i += step) {
      const [ox, oy] = rel ? [x, y] : [0, 0], fx = x, fy = y;
      if (kind === "A") {
        const arc = n.slice(i, i + step);
        [x, y] = [arc[5] + ox, arc[6] + oy];
        track.push(...alongArc(fx, fy, arc, x, y), [x, y]);
        hint = [0, 0, kind];
        continue;
      }
      const at = n.slice(i, i + step).map((v, j) => v + (kind === "V" ? oy : kind === "H" ? ox : j % 2 ? oy : ox));
      const mirror = (after: string): [number, number] => (after.includes(hint[2]) && hint[2] ? [2 * x - hint[0], 2 * y - hint[1]] : [x, y]);
      let curve: number[] = [];
      if (kind === "Q") curve = at;
      else if (kind === "T") curve = [...mirror("QT"), ...at];
      else if (kind === "C") curve = at;
      else if (kind === "S") curve = [...mirror("CS"), ...at];
      if (kind === "M" && i === 0) {
        start = at;
        starts?.push(track.length);
        track.push([at[0], at[1]]);
        [x, y] = at;
        hint = [0, 0, ""];
        continue;
      }
      [x, y] = kind === "H" ? [at[0], y] : kind === "V" ? [x, at[0]] : at.slice(-2);
      for (let s = 1; s <= 24; s++) {
        const t = s / 24, u = 1 - t;
        if (curve.length === 4) track.push([u * u * fx + 2 * u * t * curve[0] + t * t * x, u * u * fy + 2 * u * t * curve[1] + t * t * y]);
        else if (curve.length === 6)
          track.push([
            u ** 3 * fx + 3 * u * u * t * curve[0] + 3 * u * t * t * curve[2] + t ** 3 * x,
            u ** 3 * fy + 3 * u * u * t * curve[1] + 3 * u * t * t * curve[3] + t ** 3 * y,
          ]);
        else track.push([fx + (x - fx) * t, fy + (y - fy) * t]);
      }
      // the last bend before the end, which a smooth curve goes on from
      hint = [curve.at(-4) ?? 0, curve.at(-3) ?? 0, kind];
    }
  }
  return track;
}

/** The points along each piece of a shape, placed where its groups put it. */
export function piecesOf({ tag, attrs }: Shape, m: Matrix): [number, number][][] {
  const n = (key: string) => Number(attrs[key] ?? 0);
  let pieces: [number, number][][] = [];
  if (tag === "path") {
    const starts: number[] = [], track = trackOf(String(attrs.d), starts);
    pieces = starts.map((from, i) => track.slice(from, starts[i + 1]).filter((_, k, all) => k % 4 === 0 || k === all.length - 1));
  } else if (tag === "ellipse") {
    pieces = [Array.from({ length: 33 }, (_, i) => [n("cx") + n("rx") * Math.cos((i * Math.PI) / 16), n("cy") + n("ry") * Math.sin((i * Math.PI) / 16)])];
  } else if (tag === "rect") {
    const [x, y, w, h] = [n("x"), n("y"), n("width"), n("height")], r = Math.min(n("rx"), w / 2, h / 2);
    const corner = (cx: number, cy: number, from: number) => Array.from({ length: 5 }, (_, i): [number, number] => { const a = ((from + i / 4) * Math.PI) / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
    const round = [...corner(x + w - r, y + h - r, 0), ...corner(x + r, y + h - r, 1), ...corner(x + r, y + r, 2), ...corner(x + w - r, y + r, 3)];
    pieces = [[...round, round[0]]];
  }
  return pieces.map((piece) => piece.map(([x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]));
}

/** Points round an outline, the same number for the same path however it is bent. `each` has to go into 24, or the corners are cut off. */
export const outlineOf = (d: string, each = 6) => trackOf(d).filter((_, i, all) => i % Math.round(24 / each) === 0 || i === all.length - 1);

/** As few points round an outline as still show its curves and all its corners, and never far apart, so it can be bent. */
export function outlineToBend(d: string): [number, number][] {
  const all = trackOf(d), keep = new Set([0, all.length - 1]);
  const look = (from: number, to: number) => {
    if (to - from < 2) return;
    const [ax, ay] = all[from], [bx, by] = all[to], long = Math.hypot(bx - ax, by - ay);
    let worst = 0.09, at = -1;
    for (let i = from + 1; i < to; i++) {
      const [x, y] = all[i], share = long ? Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / long ** 2)) : 0;
      const off = Math.hypot(x - ax - (bx - ax) * share, y - ay - (by - ay) * share);
      if (off > worst) [worst, at] = [off, i];
    }
    if (at < 0 && long > 9) at = (from + to) >> 1;
    if (at < 0) return;
    keep.add(at);
    look(from, at);
    look(at, to);
  };
  look(0, all.length - 1);
  return all.filter((_, i) => keep.has(i));
}

export function lengthOf(d: string): number {
  const track = trackOf(d);
  return track.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - track[i][0], y - track[i][1]), 0);
}

/** The place at a share of the way along a path, 0 to 1. */
export function tracer(d: string): (share: number) => [x: number, y: number] {
  const track = trackOf(d), far = [0];
  for (let i = 1; i < track.length; i++) far.push(far[i - 1] + Math.hypot(track[i][0] - track[i - 1][0], track[i][1] - track[i - 1][1]));
  return (share) => {
    const want = far.at(-1)! * Math.min(1, Math.max(0, share)), i = Math.max(1, far.findIndex((f) => f >= want - 1e-6)), t = (want - far[i - 1]) / (far[i] - far[i - 1] || 1);
    return [track[i - 1][0] + (track[i][0] - track[i - 1][0]) * t, track[i - 1][1] + (track[i][1] - track[i - 1][1]) * t];
  };
}

/** Points spaced evenly along a path. */
export function walk(d: string, count: number): [x: number, y: number][] {
  const at = tracer(d);
  return Array.from({ length: count }, (_, k) => at(k / (count - 1)));
}
