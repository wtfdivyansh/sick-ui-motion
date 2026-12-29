import type { Shape } from "./drawing";
import { lifted } from "./bare";
import { boxOf, placed, reach, scaleOf, still, within, type Box, type Matrix } from "./geometry";
import { inks, type Inks } from "./ink";
import { matteFor } from "./matte";
import { blend, EDGE, materials, onSheet, read, sheet, sheetScale, sheetSize, surfaces, type Hue } from "./skin";
import { tonesOf } from "./tones";
import { toyTones } from "./toy";
import { graphiteShade, isGraphite, paletteFor, presetFor, twoTones, type PaletteChoice } from "../pixel/palettes";
import type { IconStyle } from "./styles";

/* Any drawing with its fills taken out. Every shape is laid down twice: once in black and white as a mask, where a
   shape's black inside hides the lines of whatever is behind it, and once in colour. So the background stays clear
   and parts still pass in front of each other while they move. A sticker keeps its white paper and needs no mask. */

type Drawn = Exclude<IconStyle, "pixel">;
type Pen = { width: number; from: string; to: string; core?: string };
type Laid = { mask: Shape[]; art: Shape[] };
type Look = { fill?: string; stroke?: string; strokeWidth?: number };

/** The regular line of every style, on the 64 by 64 grid: 1 px in an icon of 16, 1.5 in one of 24, 2 in one of 32. How heavy
    a line is belongs to the stroke slider and not to the style. */
export const LINE = 4;
/** Dry chalk leaves gaps in a line, so it starts out a little wider to look as heavy as the others. */
const DRY = 1.07;
/** A detail may be lighter than the main lines, but not by more than this. */
const DETAIL = 0.7;
/** The least room between the two edges of a tube, so it looks hollow and not clogged. They may give a little to keep it. */
const GAP = 2.4, GIVE = 0.8;
/** Anything thinner than this has no room for an inside, so it stays solid. */
const ROOM = 8.2;
const GREY = { slate: ["#8b8d98", "#666874"], paper: ["#aeb4c2", "#8f97a7"] };

const shine = (hex: string) => [1, 3, 5].reduce((sum, i) => sum + parseInt(hex.slice(i, i + 2), 16), 0) / 765;
const most = (hex: string) => Math.max(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))) / 255;
/** A pale colour has no body behind it here, so it goes deeper until its line shows on a white page. */
const firm = (colour: string, deep: string) => {
  let part = 0;
  while (part < 0.6 && shine(blend(colour, deep, part)) > 0.66) part += 0.1;
  return blend(colour, deep, part);
};

function penFor(style: Drawn, hue: Hue, palette: PaletteChoice, ink: Inks): Pen {
  const width = LINE;
  // every ink of graphite is grey, so none needs a grey of its own
  if (isGraphite(palette) && (style === "jelly" || style === "toy" || style === "scribble")) {
    const colour = graphiteShade(paletteFor(palette).ramps[materials[hue]]) === "light" ? "#a2a2a8" : "#5a5a5f";
    return { width, from: colour, to: colour };
  }
  if (style === "extra") {
    const { mid, low, ink: deep } = matteFor(hue, palette);
    return { width, from: firm(blend(mid, deep, 0.12), deep), to: firm(blend(low, deep, 0.32), deep) };
  }
  if (style === "twotone") {
    const [pale, full] = twoTones(palette, materials[hue]), colour = hue === "paper" || hue === "slate" ? pale : full;
    return { width, from: colour, to: colour };
  }
  if (style === "premium") {
    if (palette === "natural" && (hue === "slate" || hue === "paper")) return { width, from: GREY[hue][0], to: GREY[hue][1] };
    const { top, mid, low, rim } = surfaces("premium", palette)[hue];
    return { width, from: firm(blend(top, mid, 0.55), rim), to: firm(low, rim) };
  }
  if (style === "sticker") {
    const { mid, low, rim } = surfaces("sticker", palette)[hue];
    return hue === "paper" ? { width, from: rim, to: rim } : { width, from: firm(mid, rim), to: firm(low, rim) };
  }
  if (style === "toy") {
    const { base, deep } = toyTones(hue, palette), colour = hue === "paper" ? deep : firm(base, deep);
    return { width, from: colour, to: colour };
  }
  if (style === "jelly" || style === "scribble") {
    const { light, base, deep } = tonesOf(hue, palette), soft = hue === "paper" || hue === "slate";
    if (style === "scribble") return { width, from: soft ? "#7f8595" : firm(blend(deep, base, 0.55), deep), to: soft ? "#7f8595" : firm(blend(deep, base, 0.55), deep) };
    return soft ? { width, from: "#7b8090", to: "#a3a9b8" } : { width, from: firm(base, deep), to: firm(blend(base, light, 0.4), deep) };
  }
  const { line, shade, base, light } = ink[hue];
  // the ink of a chosen colour is too deep to be a line on a dark page
  if (style === "sketch" && palette.startsWith("#")) return { width, from: blend(line, base, 0.75), to: blend(line, base, 0.75) };
  if (style === "sketch") return hue === "slate" ? { width, from: base, to: base } : { width, from: line, to: line };
  const soft = hue === "paper" || hue === "slate";
  return { width, from: soft ? ink.slate.shade : shade, to: soft ? ink.slate.shade : shade, core: soft ? ink.slate.light : hue === "sky" || hue === "mint" || hue === "denim" ? light : blend(base, light, 0.6) };
}

/** The attributes that make a bar no thicker than a line. */
function slimmed(attrs: Shape["attrs"], thick: number): Shape["attrs"] | null {
  const [x, y, w, h] = ["x", "y", "width", "height"].map((key) => Number(attrs[key] ?? 0)), spare = Math.min(w, h) - thick;
  if (spare <= 0) return null;
  const inset = (value: number) => +(value + spare / 2).toFixed(2), less = (value: number) => +(value - spare).toFixed(2);
  return { x: inset(x), y: inset(y), width: less(w), height: less(h), rx: +(thick / 2).toFixed(2) };
}

/** `scale` is how much smaller the whole drawing is made afterwards. The lines keep their width all the same. */
export function outlined(style: Drawn, drawing: Shape[], palette: PaletteChoice, id: string, stroke = 1, edge = EDGE, scale = 1): Shape[] {
  // the lines of the artwork are 2.6 wide, and what is drawn beyond that would eat into the white edge
  const more = style === "sticker" ? ((LINE * stroke) / sheetScale(edge) - 2.6) / 2 : 0;
  const by = (stroke * (style === "scribble" ? DRY : 1)) / (style === "sticker" ? sheetSize(drawing, edge, more) : scale);
  const paper = style === "sticker" ? "#ffffff" : null;
  // Sketch and Scribble draw every icon a little smaller. What is hollow in the other styles is hollow in them as well.
  const whole = (style === "sketch" || style === "scribble") && drawing.length === 1 ? scaleOf(within(still, drawing[0].attrs.transform)) : 1;
  const room = ROOM * whole;
  const ink = inks(palette, style === "sketch");
  const preset = presetFor(palette);
  const pens = new Map<string, Pen>();
  const defs = new Map<string, Shape>();
  // A colour is a hue of the drawing, or for a logo the colour itself
  const penOf = (key: string): Pen => {
    // Preset pens already account for the background. Logos keep their own colours.
    if (preset?.line && !key.startsWith("#")) {
      return { width: LINE, from: preset.tone, to: preset.tone };
    }
    const known = pens.get(key);
    if (known) return known;
    // black turns grey and navy lighter, or they are gone on a dark page
    const dark = key.startsWith("#") ? shine(key) : 1;
    const colour = dark < 0.2 ? "#6f727d" : dark < 0.3 && most(key) < 0.55 ? blend(key, "#ffffff", 0.32) : key;
    const drawn: Pen = key.startsWith("#") ? { width: LINE, from: colour, to: colour, ...(style === "glossy" && { core: blend(colour, "#ffffff", 0.45) }) } : penFor(style, key as Hue, palette, ink);
    // there is no fill to help a line here, so a deep one is made to show on a dark page. A sticker has its own white sheet.
    const pen = paper ? drawn : { ...drawn, from: lifted(drawn.from, "#ffffff"), to: lifted(drawn.to, "#ffffff") };
    pens.set(key, pen);
    return pen;
  };
  const colourOf = (key: string, across: boolean) => {
    const { from, to } = penOf(key);
    if (from === to) return from;
    // a straight line has no height to spread a gradient over, so lines share the height of the icon
    const name = `${key.replace("#", "c")}${across ? "" : "-line"}`;
    if (!defs.has(name))
      defs.set(name, {
        tag: "linearGradient",
        attrs: { id: `${id}-${name}`, ...(across ? { x1: 0, y1: 0, x2: 0, y2: 1 } : { gradientUnits: "userSpaceOnUse", x1: 0, y1: 4, x2: 0, y2: 60 }) },
        children: [from, to].map((stopColor, offset) => ({ tag: "stop", attrs: { offset, stopColor } })),
      });
    return `url(#${id}-${name})`;
  };

  const beds: { box: Box; key: string }[] = [];
  const bedOf = (box: Box | null) => {
    if (!box) return undefined;
    const x = (box[0] + box[2]) / 2, y = (box[1] + box[3]) / 2;
    return beds.findLast(({ box: b }) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);
  };
  /** How thick the short solid blocks are. A long one beside them, as in a histogram, has to stay as thick as they are. */
  const blocks: number[] = [];
  const findBlocks = (list: Shape[], m: Matrix) =>
    list.forEach((shape) => {
      if (shape.children) return findBlocks(shape.children, within(m, shape.attrs.transform));
      const box = shape.tag === "rect" && shape.attrs.fill !== "none" ? placed(boxOf(shape), m) : null, w = box ? box[2] - box[0] : 0, h = box ? box[3] - box[1] : 0;
      if (box && Math.min(w, h) > LINE && Math.min(w, h) < room && Math.max(w, h) <= 2.2 * Math.min(w, h)) blocks.push(Math.min(w, h));
    });
  findBlocks(drawing, still);
  const nothing: Laid = { mask: [], art: [] };
  let inner = 0;

  function leaf(shape: Shape, before: Shape | undefined, next: Shape | undefined, m: Matrix): Laid {
    const { fill: rawFill, stroke: rawStroke, fillOpacity: _f, strokeOpacity: _s, opacity: _o, strokeWidth: _w, ...rest } = shape.attrs;
    if (shape.role === "body" || shape.pen === 0) return nothing;
    const fill = read(rawFill), stroke = read(rawStroke), size = scaleOf(m);
    const box = placed(boxOf(shape, true), m), bed = bedOf(box);
    const wide = box ? box[2] - box[0] : 0, high = box ? box[3] - box[1] : 0;
    const flat = rawFill && rawFill !== "none";
    const tone = (flat ? fill : stroke)?.[1];
    let key = String((flat ? fill : stroke)?.[0] ?? (flat ? rawFill : rawStroke ?? "slate"));
    const same = bed?.key === key;
    // white on a colour is a mark in that colour
    if (bed && (key === "paper" || (key.startsWith("#") && shine(key) > 0.9))) key = bed.key;
    else if (key.startsWith("#") && shine(key) > 0.97) key = "slate";
    const { width, core } = penOf(key);
    const weight = +((width * by * (shape.pen ?? 1)) / size).toFixed(2);
    // a bar with no room inside is one line as well
    const bar = shape.tag === "rect" && Math.max(wide, high) > 2.2 * Math.min(wide, high) && Math.min(wide, high) < room && !blocks.some((thick) => Math.abs(thick - Math.min(wide, high)) < 0.5) ? slimmed(rest, weight) : null;
    const as = (look: Look): Shape => ({ ...shape, attrs: { ...rest, ...bar, fill: "none", ...look } });
    const lay = (...layers: { white: Look | null; colour: Look | null }[]): Laid => ({
      mask: layers.flatMap(({ white }) => (white ? [as(white)] : [])),
      art: layers.flatMap(({ colour }) => (colour ? [as(colour)] : [])),
    });

    if (flat) {
      if (tone === "shine" && before?.role === "body") return nothing;
      if (tone === "shade" && same && !stroke) return nothing;
      const colour = colourOf(key, true);
      const least = Math.min(wide, high);
      if (shape.role === "ink" || shape.solid || least < (key.startsWith("#") ? 6 : room) || (tone === "line" && !stroke && wide * high < 170)) return lay({ white: { fill: "#fff" }, colour: { fill: colour } });
      if (box) beds.push({ box, key });
      const layers = [{ white: { fill: "#000", stroke: "#fff", strokeWidth: weight } as Look, colour: { fill: paper ?? colour, stroke: colour, strokeWidth: weight } as Look | null }];
      if (core) layers.push({ white: { stroke: "#fff", strokeWidth: +(weight * 0.4).toFixed(2) }, colour: { stroke: core, strokeWidth: +(weight * 0.4).toFixed(2) } });
      return lay(...layers);
    }
    if (!rawStroke) return nothing;

    let thick = Number(shape.attrs.strokeWidth ?? 0);
    // a wide line with a narrower one on top of it is a tube with its outline
    const over = next && next.tag === shape.tag && next.attrs.d === shape.attrs.d && read(next.attrs.stroke);
    if (tone === "line" && over && over[1] !== "line" && Number(next.attrs.strokeWidth) < thick) {
      inner = thick;
      return nothing;
    }
    if (inner) [thick, inner] = [inner, 0];
    else if ((tone === "light" && thick < 3.2 && same) || (tone === "shine" && ((thick < 3 && same) || (thick < 3.4 && wide * high < 45)))) return nothing;
    const colour = colourOf(key, false);
    // a tube with no room inside is one line, or it would be twice as heavy as the rest. The regular line decides, so an
    // arrow does not change from one to the other while the stroke slider moves
    if (thick * size < (2 * GIVE * LINE * (shape.pen ?? 1) + GAP) * whole) {
      const strokeWidth = +Math.max(Math.min(thick * by, weight), DETAIL * weight).toFixed(2);
      const layers = [{ white: { stroke: "#fff", strokeWidth } as Look, colour: { stroke: colour, strokeWidth } as Look }];
      if (core && strokeWidth * size > 3) layers.push({ white: { stroke: "#fff", strokeWidth: +(strokeWidth * 0.4).toFixed(2) }, colour: { stroke: core, strokeWidth: +(strokeWidth * 0.4).toFixed(2) } });
      return lay(...layers);
    }
    const side = Math.min(weight, (thick - GAP / size) / 2);
    const hollow = +Math.max(0, thick - 2 * side).toFixed(2);
    return lay(
      { white: { stroke: "#fff", strokeWidth: thick }, colour: { stroke: colour, strokeWidth: thick } },
      ...(core ? [{ white: null, colour: { stroke: core, strokeWidth: +(thick - 0.6 * side).toFixed(2) } }, { white: null, colour: { stroke: colour, strokeWidth: +(thick - 1.4 * side).toFixed(2) } }] : []),
      { white: { stroke: "#000", strokeWidth: hollow }, colour: paper ? { stroke: paper, strokeWidth: hollow } : null }
    );
  }

  const layAll = (list: Shape[], m: Matrix): Laid => {
    const laid = list.map((shape, i): Laid => {
      if (!shape.children) return leaf(shape, list[i - 1], list[i + 1], m);
      const many = beds.length, { mask, art } = layAll(shape.children, within(m, shape.attrs.transform));
      // what is only there while it plays leaves the rest as it was
      if (shape.role === "extra") beds.length = many;
      return { mask: mask.length ? [{ ...shape, children: mask }] : [], art: art.length ? [{ ...shape, children: art }] : [] };
    });
    return { mask: laid.flatMap(({ mask }) => mask), art: laid.flatMap(({ art }) => art) };
  };
  const { mask, art } = layAll(drawing, still);
  const url = (name: string) => `url(#${id}-${name})`;

  if (paper) {
    defs.set("shadow", {
      tag: "filter",
      attrs: { id: `${id}-shadow`, ...reach(drawing, 20), colorInterpolationFilters: "sRGB" },
      children: sheet,
    });
    return [
      { tag: "defs", attrs: {}, children: [...defs.values()] },
      onSheet(drawing, url("shadow"), art, edge, more),
    ];
  }
  // the mask reaches well past the canvas, for parts that lean or hop out of it
  defs.set("lines", { tag: "mask", attrs: { id: `${id}-lines`, maskUnits: "userSpaceOnUse", x: -32, y: -32, width: 128, height: 128 }, children: mask });
  return [
    { tag: "defs", attrs: {}, children: [...defs.values()] },
    { tag: "g", attrs: { mask: url("lines") }, children: art },
  ];
}
