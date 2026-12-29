import type { Shape } from "./drawing";
import { reach, boxOf, placed, scaleOf, still, within, type Box, type Matrix } from "./geometry";
import { blend, materials, read, type Hue } from "./skin";
import { lifted } from "./bare";
import { graphiteShade, isGraphite, paletteFor, type PaletteChoice } from "../pixel/palettes";

/** Extra premium: soft matte colour, a fine lit edge, and marks pressed in with a deep tone of the same colour. No shine. */
type Matte = { top: string; mid: string; low: string; ink: string };
const matte = (top: string, mid: string, low: string, ink: string): Matte => ({ top, mid, low, ink });

const gold = matte("#f3e2a2", "#eecb6b", "#ebad47", "#6f4e17");
const teal = matte("#b5e3e2", "#83c9cc", "#70b3ba", "#1d5660");
const lime = matte("#d4e7a9", "#b0d078", "#9abb61", "#475f1f");
const natural: Record<Hue, Matte> = {
  blue: matte("#a9c9f9", "#80a9ec", "#7499db", "#24447a"),
  violet: matte("#c6bcf6", "#a697ec", "#9485d5", "#443680"),
  rose: matte("#edbace", "#de8cac", "#c97795", "#742d4a"),
  red: matte("#f0b7ae", "#e28b82", "#cd776f", "#702925"),
  green: matte("#b9e2be", "#8bca96", "#74b382", "#255c39"),
  sky: teal,
  denim: teal,
  gold,
  sun: gold,
  lime,
  mint: matte("#e6f2d0", "#d2e6b0", "#bbd394", "#4f672a"),
  paper: matte("#f7f8fa", "#e6e8ed", "#d0d4dc", "#474b56"),
  slate: matte("#b3b7c0", "#8d919c", "#777b87", "#2f323a"),
};

/** Graphite: smoked glass, a middle grey, and ink whose marks are light. */
const smoke = { light: matte("#efeff1", "#dfdfe2", "#cbcbcf", "#2c2c2f"), mid: matte("#a9a9ae", "#8b8b90", "#6f6f74", "#1d1d1f"), dark: matte("#747478", "#4e4e52", "#303033", "#dcdcdf") };

export function matteFor(hue: Hue, palette: PaletteChoice): Matte {
  if (palette === "natural") return natural[hue];
  const ramp = paletteFor(palette).ramps[materials[hue]];
  if (isGraphite(palette)) return smoke[graphiteShade(ramp)];
  const ink = blend(ramp[1], ramp[0], 0.45);
  // what is nearly white keeps enough of its colour to stand on a white page
  if (hue === "paper") return matte(blend(ramp[5], ramp[3], 0.3), blend(ramp[4], ramp[3], 0.35), blend(ramp[3], ramp[2], 0.35), ink);
  return matte(blend(ramp[4], ramp[5], 0.7), ramp[4], ramp[3], ink);
}

/** The hues whose shine is only ever a reflection. */
const glints = new Set<Hue>(["lime", "mint", "sky"]);
const area = (box: Box | null) => (box ? (box[2] - box[0]) * (box[3] - box[1]) : 0);
const shared = (a: Box | null, b: Box) => (a ? Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])) : 0);

/** A shape with everything on it in one colour. */
const filledWith = (colour: string, shape: Shape): Shape => {
  const { fill, stroke } = shape.attrs;
  return { ...shape, attrs: { ...shape.attrs, ...(fill && fill !== "none" && { fill: colour, fillOpacity: 1 }), ...(stroke && { stroke: colour, strokeOpacity: 1 }) }, ...(shape.children && { children: shape.children.map((child) => filledWith(colour, child)) }) };
};
/** The material a part of the drawing is mostly made of, and the space it takes up. */
function bodyOf(part: Shape): { hue: Hue; box: Box } | null {
  let best: { hue: Hue; box: Box } | null = null;
  const look = (shape: Shape, m: Matrix) => {
    shape.children?.forEach((child) => look(child, within(m, shape.attrs.transform)));
    const fill = read(shape.attrs.fill), stroke = read(shape.attrs.stroke), box = placed(boxOf(shape), m);
    if (box && fill && (fill[1] !== "line" || !stroke) && area(box) > area(best?.box ?? null)) best = { hue: fill[0], box };
    else if (box && !fill && stroke && !best) best = { hue: stroke[0], box };
  };
  look(part, still);
  return best;
}

/** Only the small marks that lie on a part. */
const marksOn = (shape: Shape, m: Matrix, limit: number): Shape[] => {
  if (!shape.children) return area(placed(boxOf(shape), m)) < limit ? [shape] : [];
  const children = shape.children.flatMap((child) => marksOn(child, within(m, shape.attrs.transform), limit));
  return children.length ? [{ ...shape, children }] : [];
};

/** Smoked glass: whatever is dark shows through the pale parts in front of it, out of focus. The copies carry the same
    movement as the parts they are copies of, so it stays right while the icon plays. */
function frosted(drawing: Shape[], layers: Shape[][], dark: (hue: Hue) => boolean, id: string, defs: Map<string, Shape>): Shape[] {
  const bodies = drawing.map((part) => (part.role === "extra" ? null : bodyOf(part)));
  return layers.flatMap((layer, i) => {
    const glass = bodies[i];
    if (!glass || dark(glass.hue) || area(glass.box) < 150) return layer;
    const behind = layers.filter((_, j) => j < i && bodies[j] && dark(bodies[j]!.hue) && shared(bodies[j]!.box, glass.box) > 12).flat();
    if (!behind.length) return layer;
    defs.set("blur", { tag: "filter", attrs: { id: `${id}-blur`, filterUnits: "userSpaceOnUse", x: -16, y: -16, width: 96, height: 96 }, children: [{ tag: "feGaussianBlur", attrs: { stdDeviation: 3.4 } }] });
    defs.set(`pane${i}`, { tag: "mask", attrs: { id: `${id}-pane${i}`, maskUnits: "userSpaceOnUse", x: -32, y: -32, width: 128, height: 128 }, children: layer.map((shape) => filledWith("#ffffff", shape)) });
    return [...layer, { tag: "g", attrs: { mask: `url(#${id}-pane${i})` }, children: [{ tag: "g", attrs: { filter: `url(#${id}-blur)`, opacity: 0.5 }, children: behind.map((shape) => filledWith("#2a2a2c", shape)) }] }, ...layer.flatMap((shape) => marksOn(shape, still, 0.4 * area(glass.box)))];
  });
}

export function press(drawing: Shape[], palette: PaletteChoice, id: string): Shape[] {
  const colours = new Map<Hue, Matte>();
  const of = (hue: Hue) => colours.get(hue) ?? colours.set(hue, matteFor(hue, palette)).get(hue)!;
  const defs = new Map<string, Shape>();
  const url = (name: string) => `url(#${id}-${name})`;
  function slope(name: string, stops: [offset: number, colour: string, opacity?: number][], across: Shape["attrs"] = { x1: 0, y1: 0, x2: 0, y2: 1 }) {
    if (!defs.has(name))
      defs.set(name, {
        tag: "linearGradient",
        attrs: { id: `${id}-${name}`, ...across },
        children: stops.map(([offset, stopColor, stopOpacity]) => ({ tag: "stop", attrs: { offset, stopColor, ...(stopOpacity !== undefined && { stopOpacity }) } })),
      });
    return url(name);
  }
  const face = (hue: Hue) => slope(hue, [[0, of(hue).top], [0.55, of(hue).mid], [1, of(hue).low]]);
  // a straight line has no height to spread a gradient over, so lines share the height of the icon
  const cord = (hue: Hue) => slope(`${hue}-line`, [[0, of(hue).top], [0.55, of(hue).mid], [1, of(hue).low]], { gradientUnits: "userSpaceOnUse", x1: 0, y1: 4, x2: 0, y2: 60 });
  const rim = (hue: Hue) => slope(`${hue}-rim`, [hue === "paper" ? [0, blend(of(hue).low, of(hue).ink, 0.2), 0.6] : [0, "#ffffff", 0.75], [0.35, hue === "paper" ? blend(of(hue).low, of(hue).ink, 0.2) : of(hue).mid, 0.5], [1, blend(of(hue).low, of(hue).ink, 0.45), 0.9]]);

  // What has been laid down so far, so a mark can take its colour from what it is pressed into
  const beds: { box: Box; hue: Hue; dark: boolean }[] = [];
  const sizes = new Map<Hue, number>();
  const bedOf = (box: Box | null) => {
    if (!box) return undefined;
    const x = (box[0] + box[2]) / 2, y = (box[1] + box[3]) / 2;
    return beds.findLast(({ box: b }) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);
  };
  const lay = (box: Box | null, hue: Hue, dark = false) => {
    if (!box) return;
    beds.push({ box, hue, dark });
    if (!passing) sizes.set(hue, (sizes.get(hue) ?? 0) + area(box) * (hue === "paper" || hue === "slate" ? 0.3 : 1));
  };
  let tube = 0;
  /** Inside something that is only there while the icon plays. */
  let passing = false;

  /** A mark with the light catching its lower lip. */
  const sunk = (mark: Shape, m: Matrix, dark: boolean): Shape[] => {
    if (dark) return [mark];
    const { fill, stroke } = mark.attrs;
    const lip: Shape = { ...mark, attrs: { ...mark.attrs, ...(fill !== "none" && { fill: "#ffffff" }), ...(stroke && { stroke: "#ffffff" }), opacity: 0.55 } };
    return [{ tag: "g", attrs: { transform: `translate(0 ${+(0.9 / scaleOf(m)).toFixed(2)})` }, children: [lip] }, mark];
  };

  function leaf(shape: Shape, before: Shape | undefined, next: Shape | undefined, m: Matrix): Shape[] {
    if (shape.role === "body") return [];
    const { fill: rawFill, stroke: rawStroke, ...rest } = shape.attrs;
    const fill = read(rawFill), stroke = read(rawStroke), width = Number(shape.attrs.strokeWidth ?? 0);
    const box = placed(boxOf(shape), m), bed = bedOf(box);
    const paint = (attrs: Shape["attrs"]): Shape => ({ ...shape, attrs: { ...rest, ...attrs } });
    // in graphite a mark only has to stand out from what it is on
    const ink = (hue: Hue) => (isGraphite(palette) ? (!bed ? smoke.dark.mid : bed.dark ? smoke.light.top : of(bed.hue).ink) : bed?.dark ? of(hue).top : of(bed && hue === "paper" ? bed.hue : hue).ink);

    if (fill && stroke) {
      if (fill[1] === "line") return sunk(paint({ fill: ink(fill[0]) }), m, !!bed?.dark);
      const hue = fill[1] === "shine" ? "paper" : fill[0];
      // one that lies on another of its colour has nothing else to tell them apart by
      const met = beds.some((b) => b.hue === hue && !b.dark && shared(box, b.box) > 12 && shared(box, b.box) < 0.97 * area(b.box));
      const edge = met ? [paint({ fill: "none", stroke: of(hue).ink, strokeOpacity: 0.34, strokeWidth: +(3 / scaleOf(m)).toFixed(2) })] : [];
      lay(box, hue);
      return [...edge, paint({ fill: fill[1] === "light" && hue !== "paper" ? blend(of(hue).top, "#ffffff", 0.35) : face(hue), stroke: rim(hue), strokeWidth: +(1.1 / scaleOf(m)).toFixed(2) })];
    }
    if (fill) {
      const [hue, tone] = fill;
      // the spot of light on a pearl
      if (tone === "shine" && before?.role === "body") return [];
      if (tone === "shine" && glints.has(hue)) return [];
      if (tone === "line" || (tone === "shine" && bed && area(box) < 200)) {
        const colour = shape.bare && !isGraphite(palette) ? lifted(blend(of(hue).ink, of(hue).low, 0.7), of(hue).low, of(hue).mid, of(hue).top) : ink(tone === "shine" ? "paper" : hue);
        const dark = !bed?.dark && area(box) > 200;
        const mark = sunk(paint({ fill: colour }), m, !!bed?.dark);
        if (dark) lay(box, bed?.hue ?? hue, true);
        return mark;
      }
      if (tone === "shade" && bed?.hue === hue) return [paint({ fill: of(hue).ink, fillOpacity: 0.13 })];
      if (tone === "light" || tone === "shine") {
        if (area(box) > 60) lay(box, tone === "shine" ? "paper" : hue);
        return [paint({ fill: blend(of(hue).top, "#ffffff", 0.4) })];
      }
      if (area(box) > 60) lay(box, hue);
      return [paint({ fill: tone === "shade" ? blend(of(hue).low, of(hue).ink, 0.35) : face(hue) })];
    }
    if (stroke) {
      const [hue, tone] = stroke, bold = next && read(next.attrs.stroke);
      // a wide line with a narrower one on top of it is a tube with its outline
      if (tone === "line" && bold && bold[1] !== "line" && next.tag === shape.tag && next.attrs.d === shape.attrs.d && Number(next.attrs.strokeWidth) < width) {
        tube = width - 1.4;
        return [paint({ fill: "none", stroke: blend(of(hue).low, of(hue).ink, 0.45), strokeWidth: width - 0.2, strokeOpacity: 0.75 })];
      }
      if (tube) {
        const strokeWidth = tube;
        tube = 0;
        if (!passing) sizes.set(hue, (sizes.get(hue) ?? 0) + area(box) * 0.4);
        return [paint({ fill: "none", stroke: tone === "light" || tone === "shine" ? of(hue).top : cord(hue), strokeWidth })];
      }
      // light running along an edge
      const same = !bed || bed.hue === hue;
      if ((tone === "light" && width < 3.2 && same) || (tone === "shine" && ((width < 3 && same) || (width < 3.4 && area(box) < 45)))) return [];
      if (isGraphite(palette) && tone !== "line" && bed && !bed.dark && of(hue) === of(bed.hue)) return sunk(paint({ fill: "none", stroke: of(hue).ink }), m, false);
      if (tone === "light" && bed && !same) return [paint({ fill: "none", stroke: blend(of(hue).top, "#ffffff", 0.3) })];
      if (tone === "base") return [paint({ fill: "none", stroke: bed?.dark ? of(hue).top : cord(hue) })];
      if (tone === "shade" && !bed) return [paint({ fill: "none", stroke: blend(of(hue).low, of(hue).ink, hue === "paper" ? 0.2 : 0.1) })];
      // a line with nothing behind it has to show up on a dark page as well
      if (!bed || shape.bare) return [paint({ fill: "none", stroke: tone === "line" ? lifted(blend(of(hue).low, of(hue).ink, hue === "paper" ? 0.4 : 0.12), of(hue).low, of(hue).mid, of(hue).top) : of(hue).mid })];
      return sunk(paint({ fill: "none", stroke: ink(tone === "shine" ? "paper" : hue) }), m, bed.dark);
    }
    return [shape];
  }
  const one = (list: Shape[], i: number, m: Matrix): Shape[] => {
    const shape = list[i];
    if (!shape.children) return leaf(shape, list[i - 1], list[i + 1], m);
    const many = beds.length, extra = !passing && shape.role === "extra";
    if (extra) passing = true;
    const children = paintAll(shape.children, within(m, shape.attrs.transform));
    // what is only there while it plays leaves the rest as it was
    if (extra) [passing, beds.length] = [false, many];
    return [{ ...shape, children }];
  };
  const paintAll = (list: Shape[], m: Matrix): Shape[] => list.flatMap((_, i) => one(list, i, m));

  const layers = drawing.map((_, i) => one(drawing, i, still));
  const painted = isGraphite(palette) ? frosted(drawing, layers, (hue) => of(hue).ink === smoke.dark.ink, id, defs) : layers.flat();
  const main = [...sizes].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "slate";
  const soft = (dy: number, blur: number, colour: string, opacity: number): Shape => ({ tag: "feDropShadow", attrs: { dx: 0, dy, stdDeviation: blur, floodColor: colour, floodOpacity: opacity } });
  defs.set("shadow", {
    tag: "filter",
    attrs: { id: `${id}-shadow`, ...reach(drawing, 20), colorInterpolationFilters: "sRGB" },
    // a grey shadow would glow on a dark page
    children: isGraphite(palette) ? [soft(0.5, 0.4, "#1a1a1c", 0.16), soft(2.2, 2, "#1a1a1c", 0.16)] : [soft(0.5, 0.4, of(main).ink, 0.22), soft(2.2, 2, blend(of(main).low, of(main).ink, 0.15), 0.36)],
  });
  return [
    { tag: "defs", attrs: {}, children: [...defs.values()] },
    { tag: "g", attrs: { filter: url("shadow") }, children: painted },
  ];
}
