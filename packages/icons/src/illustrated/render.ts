import { apart, INK_ONLY, presetFor, type PaletteChoice } from "../pixel/palettes";
import type { Material } from "../pixel/types";
import { allLines, type Drawing, type Motion, type Shape } from "./drawing";
import { bared, lifted } from "./bare";
import { plays } from "./plays";
import { easing, framesFor, splines } from "./frames";
import { flat, tintsOf } from "./flat";
import { inks } from "./ink";
import { jelly } from "./jelly";
import { keyframesOf } from "./keyframes";
import { onPage, scribble } from "./scribble";
import { LINE, outlined } from "./outline";
import { onPaper } from "./paper";
import { press } from "./matte";
import { short, tight } from "./tight";
import { toy } from "./toy";
import { evened, usualWidth, weighed } from "./stroke";
import { boxOf, placed, scaleOf, still, within, type Matrix } from "./geometry";
import { dress, EDGE, materials, read, settled, sizeOf, tokens } from "./skin";

export { framesFor };

// Computing motion tracks is expensive. Keep a few rows of uncoloured artwork so
// changing the palette or opening its menu can reuse the same paths and frames.
const moving = new Map<Drawing, Shape[]>(), resting = new Map<Drawing, Shape[]>();
function drawingFor(art: Drawing, animated: boolean) {
  const known = animated ? moving : resting;
  const drawing = known.get(art) ?? bared(evened(animated ? art.draw(tokens) : (art.rest ?? art.draw)(tokens)));
  known.delete(art);
  known.set(art, drawing);
  if (known.size > (animated ? 80 : 400)) known.delete(known.keys().next().value!);
  return drawing;
}

const spreads = new WeakMap<Shape[], Map<Material, number>>();
/** How much of an icon is in which material. */
function spreadOf(drawing: Shape[]) {
  const known = spreads.get(drawing);
  if (known) return known;
  const spread = new Map<Material, number>();
  const count = (list: Shape[], m: Matrix, extra: boolean) => {
    for (const shape of list) {
      if (shape.children) count(shape.children, within(m, shape.attrs.transform), extra || shape.role === "extra");
      const fill = read(shape.attrs.fill), hue = fill ?? read(shape.attrs.stroke), box = placed(boxOf(shape), m);
      if (!hue || !box || (fill && fill[1] !== "base" && fill[1] !== "shade")) continue;
      const w = box[2] - box[0], h = box[3] - box[1], size = fill ? w * h : Math.min(w * h * 0.4 + 1, Math.hypot(w, h) * Number(shape.attrs.strokeWidth ?? 0) * scaleOf(m));
      const material = materials[hue[0]];
      spread.set(material, (spread.get(material) ?? 0) + size * (extra || shape.role === "extra" ? 0.05 : 1));
    }
  };
  count(drawing, still, false);
  spreads.set(drawing, spread);
  return spread;
}

/** How thick the main lines of an icon are on its 64 by 64 grid. 0 when it has none. */
/** The parts of an icon in Two tone, with what only shows while it plays. */
export const tintsFor = (art: Drawing) => tintsOf(drawingFor(art, true));
export const penOf = (art: Drawing, lines: boolean) => (lines ? LINE : usualWidth(drawingFor(art, false)));

/** `edge` is how far the white paper of a sticker reaches past the drawing, on its 64 by 64 grid. */
export type Look = { lines?: boolean; stroke?: number; edge?: number; /** How large it is shown, for a style whose grain has to be calmer when it is small. */ size?: number };

// Use the same geometry and timing for the live controls and the three standalone formats.
export function scene(art: Drawing, palette: PaletteChoice, animated = true, id = "sketch-paper", { lines = false, stroke = 1, edge = EDGE, size }: Look = {}) {
  const resting = drawingFor(art, false), spread = spreadOf(resting);
  // an arrow or a tick has no body to be glass, so in graphite it is all ink
  const inkOnly = palette === "graphite" && spread.size === 1 && resting.every(allLines);
  const colours = art.skin === "twotone" ? palette : inkOnly ? INK_ONLY : apart(palette, spread);
  const motions: Motion[] = [];
  const ink = art.skin || lines ? null : inks(colours, art.paper);
  // Share the narrow highlight across faces of the same tint. Strokes and details stay solid.
  const faces = art.style === "glossy" && !lines && presetFor(palette) ? new Map<string, Shape>() : null;
  function prepare(shape: Shape): Shape {
    let attrs = shape.attrs;
    if (ink && !shape.children) {
      const fill = read(attrs.fill);
      const stroke = read(attrs.stroke);
      const tint = ([hue, tone]: NonNullable<ReturnType<typeof read>>) => {
        const { line, shade, base, light } = ink[hue];
        return shape.bare && tone === "line" ? lifted(line, shade, base, light) : ink[hue][tone];
      };
      if (fill && faces && fill[1] === "base") {
        const { base, light, shade } = ink[fill[0]];
        const key = `${id}-face-${base.slice(1)}`;
        if (!faces.has(key)) {
          faces.set(key, {
            tag: "linearGradient",
            attrs: { id: key, x1: 0, y1: 0, x2: 0, y2: 1 },
            children: [light, base, shade].map((stopColor, i) => ({ tag: "stop", attrs: { offset: [0, 0.14, 1][i], stopColor } })),
          });
        }
        attrs = { ...attrs, fill: `url(#${key})` };
      } else if (fill) attrs = { ...attrs, fill: tint(fill) };
      if (stroke) attrs = { ...attrs, stroke: tint(stroke) };
    }
    if (animated && shape.motion) attrs = { ...attrs, "data-part": motions.push(shape.motion) - 1 };
    if (!shape.children) return attrs === shape.attrs ? shape : { ...shape, attrs };
    return { ...shape, attrs, children: shape.children?.filter((child) => animated || child.role !== "extra").map(prepare) };
  }
  const shapes = weighed(drawingFor(art, animated), lines ? 1 : stroke).filter((shape) => animated || shape.role !== "extra").map(prepare);
  // a sticker is moved in together with its white edge
  // and a toy has a lip under it, and lines that are never thin
  const place = art.style === "sticker" ? null : settled(shapes, 1, lines ? LINE * stroke : 0, art.skin === "toy" && !lines ? 2.2 : undefined);
  const painted = () => {
    if (faces?.size) return [{ tag: "defs" as const, attrs: {}, children: [...faces.values()] }, ...shapes];
    if (lines) {
      const drawn = outlined(art.style as Parameters<typeof outlined>[0], shapes, colours, art.paper || art.skin === "scribble" ? `${id}-pen` : id, stroke, edge, sizeOf(place));
      if (art.skin === "scribble") return onPage(id, shapes, drawn, size, { lines: true, logo: !spreadOf(drawingFor(art, false)).size });
      return art.paper ? onPaper(id, drawn) : drawn;
    }
    if (art.skin === "twotone") return flat(shapes, palette, id, stroke, art.passing);
    if (art.skin === "jelly") return jelly(shapes, colours, id);
    if (art.skin === "toy") return toy(shapes, colours, id);
    if (art.skin === "scribble") return scribble(shapes, colours, id, size);
    if (art.skin) return art.skin === "extra" ? press(shapes, colours, id) : dress(art.skin, shapes, colours, id, edge);
    return art.paper ? onPaper(id, shapes) : shapes;
  };
  return { shapes: place ? [{ tag: "g" as const, attrs: { transform: place }, children: painted() }] : painted(), motions };
}

// Every part says how it moves, and one rule sets them all off. Until then nothing about them changes.
function timeline(name: string, motions: Motion[]) {
  const icon = `[data-drawing="${name}"]`, few = (n: number) => (n ? ` ${n}ms` : "");
  const parts = motions.map((motion, i) => {
    const { origin, duration, delay, linear, loop, bends } = motion, id = `sick-${name}-${i}`;
    // For a bend it only says when to start: the outline itself is bent by an <animate>, see `bending`
    const frames = bends ? "to{--bend:1}" : keyframesOf(framesFor(motion), linear ? "linear" : easing);
    const play = `${id} ${duration}ms${bends ? "" : ` ${linear ? "linear" : easing}`}${few(delay)}${loop ? " infinite" : ""}`;
    return `@keyframes ${id}{${frames}}\n${icon} [data-part="${i}"]{--play:${play};--pivot:${bends ? "0 0" : origin}}`;
  });
  return `@media (prefers-reduced-motion:no-preference){\nsvg${icon}${plays} [data-part]{animation:var(--play);transform-origin:var(--pivot)}\n${parts.join("\n")}\n}`;
}

/** Safari can't bend an outline from CSS, but every browser can with an <animate>. It waits for the CSS animation of its own
    path, so it starts and stops with everything else, and stands still for people who want less motion. */
function bending({ bends = [], offsets, curves, duration, loop }: Motion): Shape {
  const last = bends.length - 1;
  return {
    tag: "animate",
    attrs: {
      attributeName: "d",
      values: bends.map(tight).join(";"),
      keyTimes: bends.map((_, i) => String(+(offsets?.[i] ?? i / last).toFixed(4)).replace(/^0\./, ".")).join(";"),
      ...splines(curves),
      dur: `${duration}ms`,
      begin: "animationstart",
      end: "animationcancel",
      ...(loop && { repeatCount: "indefinite" }),
    },
  };
}

/** An attribute in fewer letters. Names, addresses and moves in CSS stay as they are. */
const brief = (key: string, value: string | number) =>
  /^(id|href|data-.*|result|in2?|filter|mask)$/.test(key) ? value : String(value).replace(/(^|[ (,-])0\.(?=\d)/g, "$1.").replace(/^#(.)\1(.)\2(.)\3$/, "#$1$2$3").replace(/ scale\(1\)/, "");

export function vectorSvg(art: Drawing, name: string, size: number, palette: PaletteChoice, animated: boolean, react: boolean, look: Look = {}) {
  const { lines = false, stroke = 1, edge = EDGE } = look;
  const scope = `${art.style}-${name}${lines ? "-outline" : ""}${stroke === 1 ? "" : `-w${Math.round(stroke * 100)}`}${edge === EDGE ? "" : `-e${Math.round(edge * 10)}`}`;
  const ids = `${scope}-art`;
  const { shapes, motions } = scene(art, palette, animated, ids, { ...look, size });
  const prop = (key: string) =>
    react || !/^(stroke|stop|flood|fill|colorInterpolation)/.test(key) ? key : key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
  function svgNode({ tag, attrs, children }: Shape): string {
    // a group that does nothing, and what every browser assumes anyway
    if (tag === "g" && children && !Object.keys(attrs).length) return children.map(svgNode).join("");
    const moved = motions[Number(attrs["data-part"] ?? -1)];
    if (moved?.bends && tag === "path" && !children) children = [bending(moved)];
    const props = Object.entries(attrs)
      .filter(([key, value]) => !(Number(value) === 0 && (tag === "ellipse" ? /^c[xy]$/ : tag === "linearGradient" ? /^[xy]1$|^y2$/ : /^$/).test(key)))
      .map(([key, value]) => {
        // ids have to stay unique when the same icon is on a page twice
        const [before, after] = react ? String(value).split(ids) : [];
        if (after !== undefined) return ` ${key}={"${before}" + id + "${after}"}`;
        return ` ${prop(key)}="${key === "d" ? short(String(value)) : brief(key, value)}"`;
      })
      .join("");
    return children ? `<${tag}${props}>${children.map(svgNode).join("")}</${tag}>` : `<${tag}${props}/>`;
  }
  const css = animated ? timeline(scope, motions) : "";
  const styles = css ? `<style>${react ? "{`" + css + "`}" : css}</style>\n` : "";
  const dimension = react ? "{size}" : `"${size}"`;
  const motion = animated ? ` data-drawing="${scope}" overflow="visible"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width=${dimension} height=${dimension} viewBox="0 0 64 64" ${prop(
    "strokeLinecap"
  )}="round" ${prop("strokeLinejoin")}="round" role="img" aria-label="${art.label}"${motion}${react ? " {...props}" : ""}>
${styles}${shapes.map(svgNode).join("\n")}
</svg>`;
}
