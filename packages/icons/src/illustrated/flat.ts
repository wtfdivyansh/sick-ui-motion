import type { Shape } from "./drawing";
import { boxOf, piecesOf, placed, scaleOf, still, within, type Box, type Matrix } from "./geometry";
import { materials, read, type Hue } from "./skin";
import { mix, presetFor, twoTones, type PaletteChoice } from "../pixel/palettes";

/* Two tone: flat shapes in a pale and a full tint of one colour. No light, no edge and no shadow. Whatever lies on a
   surface takes the other tint, and so does a part that crosses another. Nothing is cut out between them, as that reads
   as a black line on a dark page: where three parts meet and two have to share a tint, one goes a shade towards the other. */

const GAP = 2.7;
/** Between two that stand side by side, like books. Both give a little, so neither is bitten into. */
const SEAM = 2;
type Tint = 0 | 1;
type Leaf = { shape: Shape; m: Matrix; /** Set off from a neighbour that has the same tint. */ step?: boolean; box: Box | null; size: number; hue: Hue; extra: boolean; tint: Tint; gap: boolean; on?: Leaf; width?: number; /** How much its own edge gives way to a neighbour. */ trim?: number; /** The part an extra takes the place of. */ twin?: Leaf; /** The gap of what lies on it leaves it whole. */ held?: boolean };

const area = (b: Box | null) => (b ? Math.max(0, b[2] - b[0]) * Math.max(0, b[3] - b[1]) : 0);
const grown = (b: Box | null, by: number): Box | null => b && [b[0] - by, b[1] - by, b[2] + by, b[3] + by];
const shared = (a: Box | null, b: Box | null) => (a && b ? area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]) : 0);
/** The hues whose shine is only ever a reflection. */
const glints = new Set<Hue>(["lime", "mint", "sky"]);
const other = (tint: Tint): Tint => (tint ? 0 : 1);

/** Every shape that is really drawn, in order. Edges, glints and shadows of the lit styles are left out. */
function gather(list: Shape[], m: Matrix, extra: boolean, leaves: Map<Shape, Leaf>) {
  let inner = 0;
  list.forEach((shape, i) => {
    const passing = extra || shape.role === "extra";
    if (shape.children) return gather(shape.children, within(m, shape.attrs.transform), passing, leaves);
    if (shape.role === "body" || shape.flat?.none) return;
    const { attrs } = shape, fill = read(attrs.fill), stroke = read(attrs.stroke);
    if (!fill && !stroke) return;
    const [hue, tone] = (fill ?? stroke)!;
    const size = scaleOf(m);
    let width = Number(attrs.strokeWidth ?? 0);
    const box = grown(placed(boxOf(shape, true), m), (width * size) / 2);
    const under = [...leaves.values()].findLast((leaf) => (passing || !leaf.extra) && leaf.shape.attrs.fill !== "none" && shared(box, leaf.box) > 0.8 * area(box));
    const same = under?.hue === hue;
    if (fill) {
      if (tone === "shine" && list[i - 1]?.role === "body") return;
      const face = read(under?.shape.attrs.fill)?.[1];
      // the shaded side of a surface, or its lit face
      if (!stroke && !shape.flat && same && (tone === "shade" || (tone === "base" && face !== "light" && face !== "shine"))) return;
      // the dry strokes and glints a felt tip leaves on a surface
      if (!stroke && under && tone === "shine" && glints.has(hue)) return;
      if (!stroke && same && ((tone === "light" && (attrs.d || area(box) < 30)) || (tone === "shine" && String(attrs.d ?? "").split(/M/i).length > 2))) return;
    } else {
      // a wide line with a narrower one on top of it is one tube
      const next = list[i + 1], over = next?.tag === shape.tag && next.attrs.d === attrs.d && read(next.attrs.stroke);
      if (tone === "line" && over && over[1] !== "line" && Number(next.attrs.strokeWidth) < width) {
        inner = width;
        return;
      }
      if (inner) [width, inner] = [inner, 0];
      else if ((tone === "light" || tone === "shine") && width < 2.8 && Number(list[i - 1]?.attrs.strokeWidth ?? 0) > 2 * width && list[i - 1].attrs.fill === "none") return;
      else if ((tone === "light" && width < 3.2 && same) || ((tone === "shine" || width < 1.6) && width < 2.8 && same)) return;
    }
    leaves.set(shape, { shape, m, box, size, hue, extra: passing, tint: 0, gap: false, ...(under && { on: under }), ...(stroke && { width }) });
  });
}

/** How far apart two surfaces are when only their edges touch. */
function seam(a: Leaf, b: Leaf) {
  if (!a.box || !b.box || a.shape.attrs.fill === "none" || b.shape.attrs.fill === "none") return null;
  const [p, q] = [a, b].map((leaf) => grown(leaf.box, (-(leaf.width ?? 0) * leaf.size) / 2)!);
  const apart = Math.max(p[0] - q[2], q[0] - p[2], p[1] - q[3], q[1] - p[3]);
  return apart >= -0.1 && apart < SEAM + 0.5 ? Math.max(0, apart) : null;
}

const startOf = ({ shape: { attrs } }: Leaf) => (attrs.fill === "none" && /^M[\d.]+ [\d.]+/.exec(String(attrs.d ?? ""))?.[0]) || null;

/** Lines that lead to a part, and small things that stick out from under one, still have to touch it. */
function hold(leaves: Leaf[]) {
  leaves.forEach((leaf, i) => {
    const { shape, box, on, extra, size } = leaf;
    if (shape.flat?.join !== undefined) {
      leaf.held = shape.flat.join;
      return;
    }
    if (extra || on || !box) return;
    const over = leaves.slice(i + 1).filter((top) => top.gap && !top.extra && top.shape.attrs.fill !== "none" && shared(top.box, box) > 1);
    if (shape.attrs.fill === "none") {
      if ((leaf.width ?? 0) * size > 8.5) return;
      leaf.held = over.some((top) => shared(top.box, box) < 0.9 * area(box));
    } else leaf.held = over.some((top) => area(box) < 0.35 * area(top.box));
  });
}

/** Large surfaces are pale and what they carry is full. One that is mostly covered swaps, so the big area stays pale. */
function tint(leaves: Leaf[]) {
  const standing = leaves.filter((leaf) => !leaf.extra && !leaf.on);
  const main = standing.reduce<Leaf | undefined>((most, leaf) => (most && area(most.box) >= area(leaf.box) ? most : leaf), undefined);
  if (!main) return;
  const covered = (leaf: Leaf) => leaf.shape.attrs.fill !== "none" && leaves.some((top) => top.on === leaf && !top.extra && top.shape.attrs.fill !== "none" && area(top.box) > 0.45 * area(leaf.box));
  const seen: Leaf[] = [], twins: [Leaf, Leaf][] = [];
  for (const leaf of leaves) {
    const crossed = leaf.on || leaf.extra ? undefined : seen.findLast((before) => !before.on && shared(leaf.box, before.box) > 4);
    // one that takes the place of a part while it plays looks like that part
    const twin = leaf.extra && standing.find((part) => shared(part.box, leaf.box) > 0.85 * Math.max(area(part.box), area(leaf.box)));
    if (twin) twins.push([leaf, (leaf.twin = twin)]);
    if (leaf.on) {
      leaf.tint = other(leaf.on.tint);
      // what lies between it and its surface may have the same tint: a flap on a pocket swaps, a lens over lines of text is set off
      const met = !leaf.extra && leaf.shape.attrs.fill !== "none" && area(leaf.box) > 40 ? seen.slice(seen.indexOf(leaf.on) + 1).filter((before) => before.tint === leaf.tint && shared(leaf.box, before.box) > 6) : [];
      const under = met.findLast((before) => before.shape.attrs.fill !== "none" && shared(leaf.box, before.box) > 0.5 * area(leaf.box));
      if (under) leaf.tint = other(leaf.tint);
      else if (met.length) leaf.gap = true;
    }
    else if (leaf.extra) leaf.tint = 1;
    else if (crossed) leaf.tint = other(crossed.tint);
    else leaf.tint = covered(leaf) || (leaf !== main && leaf.hue !== main.hue && !(area(leaf.box) > 0.8 * area(main.box))) ? 1 : 0;
    if (crossed && !leaf.on) {
      const touching = seen.filter((before) => !before.on && shared(leaf.box, before.box) > 4);
      const seams = touching.map((before) => seam(leaf, before));
      touching.forEach((before, i) => {
        const apart = seams[i];
        if (apart === null) return;
        for (const one of [leaf, before]) one.trim = Math.max(one.trim ?? 0, SEAM - apart, 0);
      });
      if (seams.every((apart) => apart !== null)) {
        seen.push(leaf);
        continue;
      }
    }
    // two strokes that start in the same spot are one thing, like the hands of a clock
    const start = startOf(leaf);
    if (start && seen.some((before) => startOf(before) === start)) {
      seen.push(leaf);
      continue;
    }
    // a pen line over a loose stroke is only a detail of it
    leaf.gap ||= !!crossed && !(crossed.shape.attrs.fill === "none" && read(leaf.shape.attrs.stroke)?.[1] === "line" && leaf.shape.attrs.fill === "none");
    if (!leaf.extra) seen.push(leaf);
  }
  for (const [leaf, twin] of twins) leaf.tint = twin.tint;
  for (const leaf of leaves) {
    const { tint, gap } = leaf.shape.flat ?? {};
    if (tint !== undefined) leaf.tint = tint;
    if (gap !== undefined) [leaf.gap, leaf.trim] = [gap, undefined];
  }
  hold(leaves);
  if (leaves.some((leaf) => leaf.tint && !leaf.extra)) return;
  // nothing stood out: the last part does, or all of it when there is only one
  standing.at(-1)!.tint = 1;
}

function plan(drawing: Shape[]) {
  const leaves = new Map<Shape, Leaf>();
  gather(drawing, still, false, leaves);
  const all = [...leaves.values()];
  tint(all);
  return { leaves, all };
}

type Point = [number, number];
type Form = { leaf: Leaf; pieces: Point[][]; rim: Point[]; long: number; solid: boolean; half: number };

function formOf(leaf: Leaf): Form {
  const pieces = piecesOf(leaf.shape, leaf.m), solid = leaf.shape.attrs.fill !== "none", rim: Point[] = [];
  let long = 0;
  for (const piece of pieces)
    for (let i = 1, spare = 0; i < piece.length; i++) {
      const [ax, ay] = piece[i - 1], [bx, by] = piece[i], step = Math.hypot(bx - ax, by - ay);
      for (let at = spare; at < step; at += 1) rim.push([ax + ((bx - ax) * at) / step, ay + ((by - ay) * at) / step]);
      spare = Math.ceil(step - spare) + spare - step;
      long += step;
    }
  return { leaf, pieces, rim, long, solid, half: ((leaf.width ?? 0) * leaf.size) / 2 };
}

/** If a form covers a point, or comes within `near` of it. */
function covers({ leaf: { box }, pieces, solid, half }: Form, [x, y]: Point, near: number) {
  if (!box || x < box[0] - near || x > box[2] + near || y < box[1] - near || y > box[3] + near) return false;
  let inside = false;
  const far = (half + near) ** 2;
  for (const piece of pieces)
    for (let i = 1; i < piece.length; i++) {
      const [ax, ay] = piece[i - 1], [bx, by] = piece[i], dx = bx - ax, dy = by - ay;
      if (solid && ay > y !== by > y && x < ax + ((y - ay) * dx) / dy) inside = !inside;
      const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
      if ((x - ax - dx * t) ** 2 + (y - ay - dy * t) ** 2 <= far) return true;
    }
  return inside;
}

/** How much of the edge of each part can be seen against each other part. */
function edges(leaves: Leaf[]) {
  const forms = leaves.filter((leaf) => !leaf.extra).map(formOf), met: { a: Leaf; b: Leaf; long: number }[] = [];
  forms.forEach((form, i) => {
    const { leaf, rim, long } = form, on = new Map<Leaf, number>();
    for (const point of rim) {
      // under something that came later it can't be seen
      if (forms.some((over, k) => k > i && covers(over, point, 0))) continue;
      const below = forms.slice(0, i).findLast((under) => covers(under, point, 0.6));
      if (below) on.set(below.leaf, (on.get(below.leaf) ?? 0) + 1);
    }
    // where only the end of a line or a corner touches, the two belong together
    for (const [under, seen] of on) if (seen > 5 && seen > 0.08 * Math.min(long, 90)) met.push({ a: leaf, b: under, long: seen });
  });
  return met;
}

/** Gives parts that meet a different tint. Where that can't be done, the smaller of the two goes a shade over. */
function settle(leaves: Leaf[]) {
  const met = edges(leaves), was = new Map(leaves.map((leaf) => [leaf, leaf.tint]));
  const clash = () => met.reduce((sum, { a, b, long }) => sum + (a.tint === b.tint ? long : 0), 0);
  const alike = (a: Leaf, b: Leaf) => {
    if (a.hue !== b.hue || a.tint !== b.tint || a.on !== b.on || !a.box || !b.box || (a.shape.attrs.fill === "none") !== (b.shape.attrs.fill === "none")) return false;
    const [aw, ah, bw, bh] = [a.box[2] - a.box[0], a.box[3] - a.box[1], b.box[2] - b.box[0], b.box[3] - b.box[1]];
    return (Math.abs(aw - bw) < 1.5 && Math.abs(ah - bh) < 1.5) || (Math.abs(aw - bh) < 1.5 && Math.abs(ah - bw) < 1.5);
  };
  const free = leaves.filter((leaf) => !leaf.extra && leaf.shape.flat?.tint === undefined && leaf.shape.flat?.gap !== false);
  let now = clash();
  // twins turn together, and so do the marks that lie on what is turned
  for (let round = 0; now > 0 && round < 8; round++) {
    let best: Leaf[] | null = null, least = now - 4;
    for (const leaf of free) {
      if (!met.some(({ a, b }) => a.tint === b.tint && (a === leaf || b === leaf))) continue;
      const twins = free.filter((one) => one === leaf || alike(one, leaf));
      const carried = leaves.filter((one) => { for (let at = one.on; at; at = at.on) if (twins.includes(at)) return !twins.includes(one) && one.shape.flat?.tint === undefined; return false; });
      for (const turned of carried.length ? [twins, [...twins, ...carried]] : [twins]) {
        for (const one of turned) one.tint = other(one.tint);
        const left = clash();
        for (const one of turned) one.tint = other(one.tint);
        if (left < least) [best, least] = [turned, left];
      }
    }
    if (!best) break;
    for (const one of best) one.tint = other(one.tint);
    now = least;
  }
  for (const { a, b } of [...met].sort((p, q) => q.long - p.long)) {
    if (a.tint !== b.tint || a.step || b.step || a.shape.flat?.gap === false || b.shape.flat?.join) continue;
    const small = area(a.box) <= area(b.box) * 1.2 ? a : b;
    for (const one of leaves) if (!one.extra && (one === small || (alike(one, small) && met.some((pair) => pair.a.tint === pair.b.tint && (pair.a === one || pair.b === one))))) one.step = true;
  }
  // what only shows while it plays keeps to the part it copies, or to the surface it lies on
  for (const leaf of leaves) {
    if (!leaf.extra || leaf.shape.flat?.tint !== undefined) continue;
    if (leaf.twin) [leaf.tint, leaf.step] = [leaf.twin.tint, leaf.twin.step];
    else if (leaf.on && leaf.on.tint !== was.get(leaf.on)) leaf.tint = other(leaf.tint);
  }
}

/** How a shape is filled in its tint, and how wide its own edge is. A wide edge in a second colour is a ring round a face, like the frame of a lens. */
function lookOf({ shape: { attrs }, size, on, width = 0, tint, trim }: Leaf, tones: readonly [string, string], by = 1) {
  const solid = attrs.fill !== "none", edge = read(attrs.stroke);
  const ring = solid && edge && width >= 4 && (edge[1] !== "line" || /light|shine/.test(read(attrs.fill)?.[1] ?? ""));
  const thick = trim !== undefined ? 0 : solid ? width : Math.max(width, Math.min(3.6, on ? 3.6 : width) * Math.min(by, 1) / size);
  const look = (paint: string, rim: string): Shape["attrs"] => ({ fill: solid ? paint : "none", ...(thick && { stroke: rim, strokeWidth: +thick.toFixed(2) }) });
  return {
    painted: ring ? look(tones[0], tones[1]) : look(tones[tint], tones[tint]),
    white: look("#fff", "#fff"),
    clear: { fill: solid ? "#000" : "none", stroke: "#000", strokeWidth: +(thick + (2 * GAP) / size).toFixed(2) } as Shape["attrs"],
    trimmed: trim ? ({ fill: "none", stroke: "#000", strokeWidth: +(trim / size).toFixed(2) } as Shape["attrs"]) : null,
  };
}

/* Mono glass: the pale tint is a clear pane and the full one is smoked. Light catches the top edge of each and runs faintly
   along the bottom, so both can be made out on a white page and on a black one. */
const PANES = { clear: { from: "#d8d8df", to: "#a4a4ae", see: 0.9, top: 0.95, low: 0.5 }, smoked: { from: "#5a5a62", to: "#2f2f34", see: 0.96, top: 0.5, low: 0.3 } } as const;
type Pane = keyof typeof PANES;

function glazier(id: string) {
  const defs = new Map<string, Shape>();
  const define = (name: string, make: () => Shape) => {
    if (!defs.has(name)) {
      const { attrs, ...rest } = make();
      defs.set(name, { ...rest, attrs: { id: `${id}-${name}`, ...attrs } });
    }
    return `url(#${id}-${name})`;
  };
  // a line has no height to spread a gradient over, so lines share the height of the icon
  const paint = (pane: Pane, line: boolean) =>
    define(`${pane}${line ? "-line" : ""}`, (): Shape => {
      const { from, to } = PANES[pane];
      const stop = (offset: number, stopColor: string): Shape => ({ tag: "stop", attrs: { offset, stopColor } });
      return { tag: "linearGradient", attrs: line ? { gradientUnits: "userSpaceOnUse", x1: 0, y1: 4, x2: 0, y2: 60 } : { x1: 0, y1: 0, x2: 0, y2: 1 }, children: [stop(0, from), stop(1, to)] };
    });
  /** The strip between a shape and the same shape moved a little further, so the very edge keeps its own tint and shows on white. */
  const lit = (name: string, dy: number, floodOpacity: number, onto: string): Shape[] => [
    { tag: "feOffset", attrs: { in: "SourceAlpha", dy: +(dy * 2.6).toFixed(2), result: `${name}-off` } },
    { tag: "feOffset", attrs: { in: "SourceAlpha", dy, result: `${name}-in` } },
    { tag: "feComposite", attrs: { in: `${name}-in`, in2: `${name}-off`, operator: "out" } },
    { tag: "feGaussianBlur", attrs: { stdDeviation: 0.3, result: `${name}-strip` } },
    { tag: "feFlood", attrs: { floodColor: "#ffffff", floodOpacity } },
    { tag: "feComposite", attrs: { in2: `${name}-strip`, operator: "in", result: `${name}-light` } },
    { tag: "feComposite", attrs: { in: `${name}-light`, in2: onto, operator: "atop", result: name } },
  ];
  const edge = (pane: Pane, line: boolean) =>
    define(`${pane}-edge${line ? "-line" : ""}`, (): Shape => ({
      tag: "filter",
      attrs: { ...(line ? { filterUnits: "userSpaceOnUse", x: -64, y: -64, width: 192, height: 192 } : { x: "-15%", y: "-15%", width: "130%", height: "130%" }), colorInterpolationFilters: "sRGB" },
      children: [...lit("top", 0.9, PANES[pane].top, "SourceGraphic"), ...lit("low", -0.8, PANES[pane].low, "top")],
    }));
  /** What is too small to have an edge of its own is only tinted. */
  const glaze = ({ box, size, width = 0 }: Leaf, look: Shape["attrs"], tints: readonly [string, string]): Shape["attrs"] => {
    const solid = look.fill !== "none", pane = (paint: unknown): Pane => (paint === tints[0] ? "clear" : "smoked");
    const main = pane(solid ? look.fill : look.stroke), least = solid && box ? Math.min(box[2] - box[0], box[3] - box[1]) : width * size;
    return { ...look, opacity: PANES[main].see, ...(solid && { fill: paint(main, false) }), ...(look.stroke && { stroke: paint(pane(look.stroke), !solid) }), ...(least > (solid ? 9 : 5.5) && { filter: edge(main, !solid) }) };
  };
  return { glaze, defs: () => [...defs.values()] };
}

const bare = ({ fill: _f, stroke: _s, strokeWidth: _w, fillOpacity: _fo, strokeOpacity: _so, ...rest }: Shape["attrs"]) => rest;

/** The same two tints as light and dark in one mask, for an icon that takes the colour of the text around it. A sign made of one stroke across another is `solid`. */
export function flatMask(drawing: Shape[], solid = false, pale = solid ? "#ffffff" : "#5c5c5c"): Shape[] {
  const { leaves } = plan(drawing);
  const lay = (list: Shape[]): Shape[] =>
    list.flatMap((shape): Shape[] => {
      if (shape.children) {
        const children = lay(shape.children);
        return children.length ? [{ ...shape, children }] : [];
      }
      const leaf = leaves.get(shape);
      if (!leaf) return [];
      const { painted, clear, trimmed } = lookOf(leaf, [pale, "#ffffff"]);
      const as = (look: Shape["attrs"]): Shape => ({ tag: shape.tag, attrs: { ...bare(shape.attrs), ...look } });
      return [...(leaf.gap && !solid ? [as(clear)] : []), as(painted), ...(trimmed && !solid ? [as(trimmed)] : [])];
    });
  return lay(drawing);
}

/** `passing` has the tints of what is only there while the icon plays, see `passing.ts`. */
function tinted(drawing: Shape[], passing?: string) {
  const { leaves, all } = plan(drawing), extras = all.filter((leaf) => leaf.extra);
  settle(all);
  if (passing?.length === extras.length) extras.forEach((leaf, i) => ([leaf.tint, leaf.step] = [(+passing[i] % 2) as Tint, +passing[i] > 1]));
  return { leaves, all };
}
/** Every part as Two tone paints it, for the script that works out `passing.ts`. */
export const tintsOf = (drawing: Shape[]) => tinted(drawing).all.map(({ extra, tint, step, twin, shape, hue }) => ({ extra, tint: tint + (step ? 2 : 0), held: !!twin || shape.flat?.tint !== undefined, kind: `${shape.tag} ${hue} ${shape.attrs.fill === "none"}` }));

export function flat(drawing: Shape[], palette: PaletteChoice, id: string, by = 1, passing?: string): Shape[] {
  const { leaves, all } = tinted(drawing, passing);
  const weight = new Map<Hue, number>();
  for (const { hue, box, extra } of all) if (!extra) weight.set(hue, (weight.get(hue) ?? 0) + area(box) * (hue === "paper" || hue === "slate" ? 0.2 : 1));
  const lead = [...weight].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "blue";
  const tones = twoTones(palette, materials[lead]);
  // Keep the largest face pale on both backgrounds, even for a single
  // silhouette or overlapping panels like the front and back of a folder.
  if (presetFor(palette)) {
    const face = all.reduce<Leaf | undefined>((largest, leaf) =>
      leaf.extra || (largest && area(largest.box) >= area(leaf.box)) ? largest : leaf, undefined);
    if (face?.tint === 1) tones.reverse();
  }
  const glass = palette === "glass" ? glazier(id) : null;
  const between = [mix(tones[0], tones[1], 0.3), mix(tones[1], tones[0], 0.3)] as const;

  const lay = (list: Shape[]): Shape[] =>
    list.flatMap((shape): Shape[] => {
      if (shape.children) {
        const children = lay(shape.children);
        return children.length ? [{ ...shape, children }] : [];
      }
      const leaf = leaves.get(shape);
      // a company's own colours are left as they are
      if (!leaf) return !read(shape.attrs.fill) && !read(shape.attrs.stroke) && shape.role !== "body" ? [shape] : [];
      const own = leaf.step && !glass ? ([between[0], between[1]] as const) : tones, { painted } = lookOf(leaf, own, by);
      return [{ ...shape, attrs: { ...bare(shape.attrs), ...(glass ? glass.glaze(leaf, painted, tones) : painted) } }];
    });
  const art = lay(drawing), panes = glass?.defs() ?? [];
  return panes.length ? [{ tag: "defs", attrs: {}, children: panes }, ...art] : art;
}
