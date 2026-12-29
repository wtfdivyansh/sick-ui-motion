import { allLines, type Shape } from "./drawing";
import { outlineOf, reach, boxOf, placed, scaleOf, still, within, type Box, type Matrix } from "./geometry";
import { lifted } from "./bare";
import type { Inks } from "./ink";
import { paletteFor, type PaletteChoice } from "../pixel/palettes";
import type { Material } from "../pixel/types";

export type Skin = "extra" | "premium" | "sticker" | "twotone" | "jelly" | "toy" | "scribble";
/** The two that are lit: they have gradients and a shadow. */
type Lit = "premium" | "sticker";
export type Hue = keyof Inks;
type Tone = "line" | "shade" | "base" | "light" | "shine";

const hues: Hue[] = ["blue", "sky", "violet", "red", "rose", "green", "gold", "paper", "slate", "lime", "mint", "sun", "denim"];
const tones: Tone[] = ["line", "shade", "base", "light", "shine"];

/** Names in place of colours, so a drawing can be painted again in another material. */
export const tokens = Object.fromEntries(
  hues.map((hue) => [hue, Object.fromEntries(tones.map((tone) => [tone, `${hue}.${tone}`]))])
) as Inks;

/** Four stops down a surface, its edge, and the colour for marks made in it. */
type Surface = { top: string; mid: string; low: string; glow: string; rim: string; mark: string };
const surface = (top: string, mid: string, low: string, glow: string, rim: string, mark = rim): Surface => ({ top, mid, low, glow, rim, mark });

const cool = surface("#90ecf7", "#33c7de", "#14a9c8", "#74e8f4", "#0c86a1");
const warm = surface("#ffe585", "#ffc233", "#ffa41b", "#ffd666", "#d98200", "#b96500");
const premium: Record<Hue, Surface> = {
  blue: surface("#74c4ff", "#338fff", "#1a70f2", "#5dbcff", "#1558c8"),
  sky: cool,
  violet: surface("#c8adff", "#9363fb", "#7541e8", "#b592ff", "#5b2dc6"),
  red: surface("#ff9a90", "#ff4b3f", "#e32a23", "#ff806f", "#b71a14"),
  rose: surface("#ffa6c2", "#ff548a", "#e63270", "#ff8dae", "#ba1e52"),
  green: surface("#94eea3", "#38ca5d", "#20ab47", "#7fe894", "#138236"),
  gold: warm,
  paper: surface("#ffffff", "#f7f8fa", "#dde1e9", "#f4f5f8", "#b4bac7", "#949cab"),
  slate: surface("#85868f", "#5a5b64", "#404149", "#666771", "#292a30"),
  lime: surface("#bff08a", "#7ccf45", "#57ae2c", "#a9e872", "#418a1c"),
  mint: surface("#e6fbdc", "#bfeaad", "#98d184", "#dcf8d0", "#67a354"),
  sun: warm,
  denim: cool,
};
const sticker: Record<Hue, Surface> = {
  blue: surface("#74b4fb", "#5390ef", "#3f74e0", "#5390ef", "#2f59ad"),
  sky: surface("#93e6d8", "#66c3e0", "#4a9fe6", "#66c3e0", "#2d6fae"),
  violet: surface("#b7a5fc", "#9380f3", "#7862e4", "#9380f3", "#5541b2"),
  red: surface("#f9ac79", "#f0755f", "#e5484d", "#f0755f", "#b3353c"),
  rose: surface("#fcc0c4", "#f6a0aa", "#ee7f92", "#f6a0aa", "#c5536c"),
  green: surface("#98e09c", "#75ca89", "#56b576", "#75ca89", "#36895a"),
  gold: surface("#ffdb73", "#fdbf55", "#f9a03f", "#fdbf55", "#c2701e"),
  paper: surface("#eef5fd", "#dfeaf8", "#cbdcf2", "#dfeaf8", "#93abcd", "#8ba4c9"),
  slate: surface("#63739f", "#4b5987", "#394570", "#4b5987", "#262f52"),
  lime: surface("#c4ea8c", "#9fd36c", "#79b850", "#9fd36c", "#538a34"),
  mint: surface("#e4f5d8", "#cbe9bd", "#aed79f", "#cbe9bd", "#79aa69"),
  sun: surface("#ffdb73", "#fdbf55", "#f9a03f", "#fdbf55", "#c2701e"),
  denim: surface("#93e6d8", "#66c3e0", "#4a9fe6", "#66c3e0", "#2d6fae"),
};

export const materials: Record<Hue, Material> = {
  blue: "sapphire", sky: "gem", violet: "amethyst", red: "ruby", rose: "pink", green: "leaf", gold: "gold",
  paper: "paper", slate: "coal", lime: "leaf", mint: "bone", sun: "trim", denim: "gem",
};

export function surfaces(skin: Lit, palette: PaletteChoice): Record<Hue, Surface> {
  if (palette === "natural") return skin === "premium" ? premium : sticker;
  const { ramps } = paletteFor(palette);
  return Object.fromEntries(
    hues.map((hue) => {
      const r = ramps[materials[hue]];
      return [hue, hue === "paper" && skin === "sticker" ? surface(r[4], r[3], r[2], r[3], r[1], r[1]) : surface(r[5], r[4], r[3], r[5], r[1] === r[4] ? r[0] : r[1], r[0])];
    })
  ) as Record<Hue, Surface>;
}

export function blend(a: string, b: string, t: number) {
  const at = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(at(a, i) + (at(b, i) - at(a, i)) * t).toString(16).padStart(2, "0")).join("");
}

export const read = (value: number | string | undefined): [Hue, Tone] | null => {
  const [hue, tone] = typeof value === "string" ? value.split(".") : [];
  return tone && hues.includes(hue as Hue) ? [hue as Hue, tone as Tone] : null;
};

/** How far the white paper of a sticker reaches past the drawing, unless someone asks for more or less. */
export const EDGE = 2.5;
/** The wider the edge, the smaller the drawing on it, so both fit in the same icon. */
export const sheetScale = (edge: number) => 0.99 - 0.03 * edge;

/** The white edge of a sticker is the drawing itself, grown on every side. It moves with the parts. */
export const cutOut = (list: Shape[], m: Matrix, edge: number): Shape[] =>
  list.flatMap((shape): Shape[] => {
    // passing lines, like sound, are drawn on the air and not cut out of the sheet
    if (shape.role === "extra" && allLines(shape)) return [];
    if (shape.children) return [{ ...shape, children: cutOut(shape.children, within(m, shape.attrs.transform), edge) }];
    const { fill, stroke } = shape.attrs;
    const drawn = read(fill), lined = read(stroke);
    if (shape.role || (!lined && drawn && drawn[1] !== "base" && drawn[1] !== "line") || (!drawn && lined && lined[1] !== "line" && lined[1] !== "base" && lined[1] !== "shade")) return [];
    const width = Number(shape.attrs.strokeWidth ?? 0);
    return [{ ...shape, attrs: { ...shape.attrs, ...(shape.whole && { fillRule: "nonzero" }), fill: fill === "none" && !shape.whole ? "none" : "#ffffff", stroke: "#ffffff", strokeWidth: +(width + (2 * edge) / scaleOf(m)).toFixed(2) } }];
  });

/** The white sheet as a die would cut it: pinholes and slivers between parts are closed, at every moment they move. Then its
    shadow. A small gap is nearly white once it is blurred, the outer edge is only half white, so a limit between them tells
    the two apart. */
export const sheet: Shape[] = [
  { tag: "feGaussianBlur", attrs: { in: "SourceAlpha", stdDeviation: 3.8 } },
  { tag: "feColorMatrix", attrs: { values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 16 -9.6", result: "closed" } },
  { tag: "feComposite", attrs: { in: "SourceGraphic", in2: "closed", operator: "over" } },
  { tag: "feDropShadow", attrs: { dx: 0, dy: 0.9, stdDeviation: 0.9, floodColor: "#2c2416", floodOpacity: 0.26 } },
];

/** The points a shape reaches out to, and how far its rounded corners go past them. Unlike a box they can be turned. */
function tips({ tag, attrs }: Shape): [points: number[][], round: number] {
  const n = (key: string) => Number(attrs[key] ?? 0);
  if (tag === "ellipse") return [Array.from({ length: 24 }, (_, i) => [n("cx") + n("rx") * Math.cos((i * Math.PI) / 12), n("cy") + n("ry") * Math.sin((i * Math.PI) / 12)]), 0];
  if (tag === "path" && !/a/i.test(String(attrs.d))) return [outlineOf(String(attrs.d), 12), 0];
  const box = boxOf({ tag, attrs }, true);
  if (!box) return [[], 0];
  const r = tag === "rect" ? Math.min(n("rx"), n("width") / 2, n("height") / 2) : 0, [a, b, c, d] = box;
  return [[[a + r, b + r], [c - r, b + r], [a + r, d - r], [c - r, d - r]], r];
}

/** Everything the sheet covers at rest, its white edge included. With a pen it is what the outline look covers. */
function spread(list: Shape[], m: Matrix, pen = 0): Box {
  return list.reduce<Box>((box, shape) => {
    if (shape.role === "extra" || (pen && shape.role === "body")) return box;
    if (shape.children) {
      const own = spread(shape.children, within(m, shape.attrs.transform), pen);
      return [Math.min(box[0], own[0]), Math.min(box[1], own[1]), Math.max(box[2], own[2]), Math.max(box[3], own[3])];
    }
    const [points, round] = tips(shape), width = Number(shape.attrs.strokeWidth ?? 0) * scaleOf(m);
    // a surface gets the whole pen round it, a line keeps to its own width
    const edge = Math.max(width, shape.attrs.fill === "none" ? 0 : pen) / 2 + round * scaleOf(m);
    for (const [px, py] of points) {
      const x = m[0] * px + m[2] * py + m[4], y = m[1] * px + m[3] * py + m[5];
      box = [Math.min(box[0], x - edge), Math.min(box[1], y - edge), Math.max(box[2], x + edge), Math.max(box[3], y + edge)];
    }
    return box;
  }, [Infinity, Infinity, -Infinity, -Infinity]);
}

/** Where the weight of a drawing is, as [weight, x, y] summed over its parts. */
function mass(list: Shape[], m: Matrix): [number, number, number] {
  return list.reduce<[number, number, number]>(([all, sx, sy], shape) => {
    if (shape.role) return [all, sx, sy];
    if (shape.children) {
      const own = mass(shape.children, within(m, shape.attrs.transform));
      return [all + own[0], sx + own[1], sy + own[2]];
    }
    const box = placed(boxOf(shape, true), m);
    if (!box) return [all, sx, sy];
    const w = box[2] - box[0], h = box[3] - box[1];
    const weight = shape.attrs.fill === "none" ? Math.hypot(w, h) * Number(shape.attrs.strokeWidth ?? 0) * scaleOf(m) : w * h;
    return [all + weight, sx + (weight * (box[0] + box[2])) / 2, sy + (weight * (box[1] + box[3])) / 2];
  }, [0, 0, 0]);
}

/** The least room between a drawing and the edge of its icon. */
const MARGIN = 1;
/** An icon this little off centre is left as it was drawn. */
const LEAN = 0.75;
/** And however its weight lies, its outline is never further off than this. */
const FAR = 2.5;

/** Where to put a drawing so it looks centred and none of it runs off the edge of the icon, at the size given or smaller.
    Null when it can stay as it is. */
export function settled(drawing: Shape[], size = 1, pen = 0, margin = MARGIN): string | null {
  const [left, top, right, low] = spread(drawing, still, pen), [all, sx, sy] = mass(drawing, still);
  const scale = +Math.max(0.78, Math.min(size, (64 - 2 * margin) / Math.max(right - left, low - top))).toFixed(3);
  // It is only off centre when its outline and its weight both say so. A play triangle has its weight in the middle, and
  // a bell with a badge has its outline there: both are where they belong.
  const lean = (middle: number, weight: number) => {
    const off = middle - 32, heavy = weight - 32;
    const by = Math.max(off * heavy > 0 ? Math.min(Math.abs(off), Math.abs(heavy)) : 0, Math.abs(off) - FAR);
    return by > LEAN ? (Math.round(4 * by) / 4) * Math.sign(off) : 0;
  };
  // where 32 32 of the drawing goes
  const place = (from: number, to: number, weight: number) => {
    const least = margin + (32 - from) * scale, most = 64 - margin - (to - 32) * scale;
    return Number.isFinite(least + most) ? +Math.min(Math.max(32 - lean((from + to) / 2, weight) * scale, least), Math.max(most, least)).toFixed(2) : 32;
  };
  const x = place(left, right, all ? sx / all : 32), y = place(top, low, all ? sy / all : 32);
  return scale === 1 && x === 32 && y === 32 ? null : `translate(${x} ${y}) scale(${scale}) translate(-32 -32)`;
}

/** How large a `settled` drawing is, next to the 1 it was drawn at. */
export const sizeOf = (place: string | null) => Number(/scale\(([\d.]+)\)/.exec(place ?? "")?.[1] ?? 1);
/** How large a drawing is on its white sheet. */
export const sheetSize = (drawing: Shape[], edge: number, more = 0) => sizeOf(settled(cutOut(drawing, still, edge + more), sheetScale(edge)));

/** A drawing on its white sheet, which is a little smaller the wider its edge is. `more` is what heavier lines take from the edge. */
export function onSheet(drawing: Shape[], shadow: string, art: Shape[], edge: number, more = 0): Shape {
  const white = cutOut(drawing, still, edge + more);
  return { tag: "g", attrs: { transform: settled(white, sheetScale(edge)) ?? "translate(0)" }, children: [{ tag: "g", attrs: { filter: shadow }, children: white }, ...art] };
}

/** Paints a drawing made with tokens. Gradients and the shadow come first, with the given id in front of theirs. */
export function dress(skin: Lit, drawing: Shape[], palette: PaletteChoice, id: string, edge = EDGE): Shape[] {
  const set = surfaces(skin, palette);
  const defs = new Map<string, Shape>();
  const url = (name: string) => `url(#${id}-${name})`;

  function gradient(name: string, stops: [offset: number, colour: string, opacity?: number][], across = false) {
    if (!defs.has(name))
      defs.set(name, {
        tag: "linearGradient",
        attrs: { id: `${id}-${name}`, x1: 0, y1: 0, x2: across ? 1 : 0, y2: 1 },
        children: stops.map(([offset, stopColor, stopOpacity]) => ({ tag: "stop", attrs: { offset, stopColor, ...(stopOpacity !== undefined && { stopOpacity }) } })),
      });
    return url(name);
  }

  function cover(hue: Hue, tone: Tone) {
    const s = set[hue];
    if (tone === "line") return skin === "premium" && hue === "slate" ? gradient("slate-line", [[0, s.low], [1, s.rim]]) : s.rim;
    if (skin === "sticker") {
      if (tone === "shine") return "#ffffff";
      if (tone === "light") return gradient(`${hue}-light`, [[0, "#ffffff", 0.95], [1, s.top]], true);
      return tone === "shade" ? gradient(`${hue}-shade`, [[0, s.mid], [1, s.low]], true) : gradient(hue, [[0, s.top], [0.5, s.mid], [1, s.low]], true);
    }
    if (tone === "shine") return gradient("shine", [[0, "#ffffff"], [1, "#eceef3"]]);
    if (tone === "light") return gradient(`${hue}-light`, [[0, "#ffffff"], [0.5, s.top], [1, s.glow]]);
    if (tone === "shade") return gradient(`${hue}-shade`, [[0, s.mid], [1, s.low]]);
    return gradient(hue, [[0, s.top], [0.42, s.mid], [0.8, s.low], [1, s.glow]]);
  }

  // The surface a mark sits on decides whether it is white or drawn in its own colour.
  let under: Hue | null = null;
  let bed: Box | null = null;
  // Everything of that colour laid down in a row: only one that overlaps another needs a white seam.
  let row: Box[] = [];
  const laid: { hue: Hue; box: Box }[] = [];
  // Every surface so far. A line with none behind it has to show up on a dark page as well.
  const floor: Box[] = [];
  const bare = (shape: Shape, m: Matrix) => {
    const spot = placed(boxOf(shape), m);
    if (!spot) return false;
    const x = (spot[0] + spot[2]) / 2, y = (spot[1] + spot[3]) / 2;
    return !floor.some((b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);
  };
  let tube = 0;
  const mark = (hue: Hue, shape: Shape, m: Matrix) => {
    const spot = placed(boxOf(shape), m), on = bed;
    const beside = spot && on && ((spot[0] + spot[2]) / 2 < on[0] || (spot[0] + spot[2]) / 2 > on[2] || (spot[1] + spot[3]) / 2 < on[1] || (spot[1] + spot[3]) / 2 > on[3]);
    if (under !== hue || beside) return hue === "paper" ? "#ffffff" : set[hue].rim;
    if (hue === "paper") return set.paper.mark;
    return palette === "natural" ? "#ffffff" : set[hue].mark;
  };

  function leaf(shape: Shape, next: Shape | undefined, m: Matrix): Shape[] {
    const { fill: rawFill, stroke: rawStroke, ...rest } = shape.attrs;
    const fill = read(rawFill), stroke = read(rawStroke);
    const width = Number(shape.attrs.strokeWidth ?? 0);
    const paint = (attrs: Shape["attrs"]): Shape => ({ ...shape, attrs: { ...rest, ...attrs } });

    if (shape.role === "body") {
      // the inner face of a tile or a pearl becomes the light lying on its upper half
      if (skin === "sticker" || under === "paper") return [];
      return [paint({ fill: gradient("gloss", [[0, "#ffffff", 0.5], [0.5, "#ffffff", 0.08], [0.62, "#ffffff", 0]]) })];
    }
    if (fill && stroke) {
      const mine = under, spot = placed(boxOf(shape), m);
      const hidden = !!spot && laid.some(({ hue, box: b }) => hue === fill[0] && Math.min(spot[2], b[2]) - Math.max(spot[0], b[0]) > 2 && Math.min(spot[3], b[3]) - Math.max(spot[1], b[1]) > 2);
      if (spot && fill[1] !== "line" && fill[1] !== "shine") laid.push({ hue: fill[0], box: spot });
      const over = !spot || !row.length || row.some((b) => spot[0] < b[2] && spot[2] > b[0] && spot[1] < b[3] && spot[3] > b[1]);
      if (fill[1] !== "line") {
        if (spot) floor.push(spot);
        under = fill[1] === "shine" ? "paper" : fill[0];
        bed = spot;
        if (under !== mine) row = [];
        if (spot) row = [...row, spot];
      }
      if (skin === "sticker") {
        const seam = fill[1] !== "shine" && (hidden || (mine === fill[0] && over));
        // white on the white sheet would be a hole, so it takes the pale shade of its colour there
        const face = mine === null && fill[1] !== "base" && fill[1] !== "shade" ? (fill[0] === "paper" || fill[1] === "shine" ? cover("paper", "base") : gradient(`${fill[0]}-pale`, [[0, set[fill[0]].top, 0.45], [1, set[fill[0]].top, 0.8]], true)) : cover(...fill);
        return [paint({ fill: face, stroke: seam ? "#ffffff" : face, strokeWidth: seam ? 1.4 : 0.8 })];
      }
      return [paint({ fill: cover(...fill), stroke: set[stroke[0]].rim, strokeWidth: Math.max(0.8, width * 0.42), strokeOpacity: stroke[0] === "paper" ? 1 : 0.62 })];
    }
    if (fill) {
      const [hue, tone] = fill;
      if (tone === "line") return [paint({ fill: skin === "premium" && shape.bare && hue !== "paper" ? lifted(blend(set[hue].rim, set[hue].low, 0.55), set[hue].low, set[hue].mid, set[hue].top) : mark(hue, shape, m) })];
      if (tone === "shine") return [paint({ fill: "#ffffff", ...(shape.tag === "rect" ? {} : skin === "premium" ? { fillOpacity: 0.72 } : { fillOpacity: under === "paper" ? 1 : 0.55 }) })];
      if (tone === "shade" && under === hue) {
        return [paint(skin === "premium" ? { fill: gradient(`${hue}-dusk`, [[0, set[hue].rim, 0], [1, set[hue].rim, 0.34]]) } : { fill: set[hue].rim, fillOpacity: 0.3 })];
      }
      if (tone !== "light") {
        under = hue;
        bed = placed(boxOf(shape), m);
        if (bed) floor.push(bed);
      }
      return [paint({ fill: cover(hue, tone) })];
    }
    if (stroke) {
      const [hue, tone] = stroke;
      const bold = next && read(next.attrs.stroke);
      // a wide line with a narrower one on top of it is a tube with its outline
      if (tone === "line" && bold && bold[1] !== "line" && next.tag === shape.tag && next.attrs.d === shape.attrs.d && Number(next.attrs.strokeWidth) < width) {
        if (skin === "sticker") {
          tube = width - 0.6;
          // one lying on another of its colour, like the fingers of a hand, gets the same white seam as a surface
          const spot = placed(boxOf(shape), m), edge = width / 2;
          const met = spot && laid.some((was) => was.hue === bold[0] && spot[0] - edge < was.box[2] && spot[2] + edge > was.box[0] && spot[1] - edge < was.box[3] && spot[3] + edge > was.box[1]);
          if (spot) laid.push({ hue: bold[0], box: [spot[0] - edge / 2, spot[1] - edge / 2, spot[2] + edge / 2, spot[3] + edge / 2] });
          return met ? [paint({ fill: "none", stroke: "#ffffff", strokeWidth: width + 1.8 })] : [];
        }
        return [paint({ fill: "none", stroke: set[hue].rim, strokeWidth: Number(next.attrs.strokeWidth) + 2.4, strokeOpacity: 0.75 })];
      }
      if (!tube && (tone === "light" || tone === "shine")) {
        if (skin === "sticker" && under !== null && width < 4) return under === hue && width < 2.8 ? [] : [paint({ fill: "none", stroke: "#ffffff", strokeOpacity: width < 2.8 ? 0.6 : 1 })];
        return [paint({ fill: "none", stroke: skin === "premium" || tone === "shine" ? "#ffffff" : set[hue].top, strokeWidth: width < 4 ? width * 0.8 : width, strokeOpacity: width < 2.8 ? 0.55 : 1 })];
      }
      if (tone === "line") return [paint({ fill: "none", stroke: skin === "premium" && hue !== "paper" && (shape.bare || bare(shape, m)) ? lifted(palette === "natural" && hue === "slate" ? set.slate.top : blend(set[hue].rim, set[hue].low, 0.55), set[hue].low, set[hue].mid, set[hue].top) : mark(hue, shape, m) })];
      if (tone === "base") {
        under = hue;
        bed = null;
      }
      const thick = tube;
      tube = 0;
      return [paint({ fill: "none", stroke: tone === "shade" ? set[hue].low : tone === "base" ? set[hue].mid : set[hue].top, ...(thick && { strokeWidth: thick }) })];
    }
    return [shape];
  }

  const paintAll = (list: Shape[], m: Matrix): Shape[] =>
    list.flatMap((shape, i) => {
      // what is only there while it plays leaves the rest as it was
      const kept = shape.role === "extra" ? { under, bed, row, many: laid.length, floors: floor.length } : null;
      const painted = paintOne(shape, list[i + 1], m);
      if (kept) [under, bed, row, laid.length, floor.length] = [kept.under, kept.bed, kept.row, kept.many, kept.floors];
      return painted;
    });
  const paintOne = (shape: Shape, next: Shape | undefined, m: Matrix): Shape[] => (shape.children ? [{ ...shape, children: paintAll(shape.children, within(m, shape.attrs.transform)) }] : leaf(shape, next, m));

  const painted = paintAll(drawing, still);
  const soft = (dy: number, blur: number, colour: string, opacity: number): Shape => ({ tag: "feDropShadow", attrs: { dx: 0, dy, stdDeviation: blur, floodColor: colour, floodOpacity: opacity } });
  defs.set("shadow", {
    tag: "filter",
    attrs: { id: `${id}-shadow`, ...reach(drawing, 20), colorInterpolationFilters: "sRGB" },
    children: skin === "premium" ? [soft(0.8, 0.6, "#0b1020", 0.16), soft(2, 1.8, "#0b1020", 0.12)] : sheet,
  });
  const art: Shape =
    skin === "premium"
      ? { tag: "g", attrs: { filter: url("shadow") }, children: painted }
      : onSheet(drawing, url("shadow"), painted, edge);
  return [{ tag: "defs", attrs: {}, children: [...defs.values()] }, art];
}
