import type { Shape } from "./drawing";
import { bedding, area, glints, isTubeUnder } from "./beds";
import { boxOf, placed, reach, scaleOf, still, within, type Matrix } from "./geometry";
import { blend, read, type Hue } from "./skin";
import { tonesOf, type Five } from "./tones";
import type { PaletteChoice } from "../pixel/palettes";

/* Scribble: wax crayon. A pale wash, one long back and forth stroke over it, and an outline gone over twice. The strokes
   are a pattern in the space of the part they fill, so they travel with it, and the grain of the page is one filter over all. */

const TILE = 92;

/** A back and forth stroke across a tile, the same every time. It meets itself on the next tile. */
function strokes(gap: number, seed: number) {
  let at = seed * 97 + 3;
  const wob = () => ((at = (at * 16807) % 2147483647) / 2147483647 - 0.5) * 3.4;
  const count = Math.round(TILE / gap), step = TILE / count, n = (v: number) => +v.toFixed(1);
  const down = Array.from({ length: count }, (_, i) => [i * step + wob(), i * step + step / 2 + wob(), wob(), wob()]);
  const run = (off: number) => down.map(([a, b, c, d], i) => {
    const [next] = down[(i + 1) % count], home = next + (i + 1 === count ? TILE : 0);
    return `${i ? "" : `M${n(a + off)} 1`}Q${n((a + b) / 2 + c + off)} 46 ${n(b + off)} 91Q${n((b + home) / 2 + d + off)} 46 ${n(home + off)} 1`;
  }).join("");
  return run(0) + run(-TILE);
}

/** A pit inside a shape shows the paper it was drawn on, not the page behind the icon. Only the edges stay ragged. */
const overPaper: Shape[] = [
  { tag: "feGaussianBlur", attrs: { in: "wax", stdDeviation: 0.9 } },
  { tag: "feColorMatrix", attrs: { values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 5 -3.9", result: "paper" } },
  { tag: "feComposite", attrs: { in: "worn", in2: "paper", operator: "over" } },
];

/** The page under the crayon: it pushes the lines about and keeps the wax off in its pits. Small icons get less of the pits, or they turn to noise. A logo keeps its exact shape. */
export function onPage(id: string, reached: Shape[], drawing: Shape[], size = 64, { logo = false, lines = false } = {}): Shape[] {
  const calm = Math.min(1, Math.max(0.12, (size - 10) / 74)) * (logo ? 0.5 : 1);
  return [
    {
      tag: "filter",
      attrs: { id, colorInterpolationFilters: "sRGB", ...reach(reached, 12) },
      children: [
        { tag: "feTurbulence", attrs: { type: "fractalNoise", baseFrequency: ".05", numOctaves: 2, seed: 4, result: "sway" } },
        { tag: "feDisplacementMap", attrs: { in: "SourceGraphic", in2: "sway", scale: logo ? 0.8 : 3, xChannelSelector: "R", yChannelSelector: "G", result: "wax" } },
        { tag: "feTurbulence", attrs: { type: "fractalNoise", baseFrequency: ".75", numOctaves: 2, seed: 9 } },
        { tag: "feColorMatrix", attrs: { values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${+(-4.4 * calm).toFixed(2)} ${+(1 + 2.3 * calm).toFixed(2)}` } },
        { tag: "feComposite", attrs: { in: "wax", operator: "in", result: "worn" } },
        ...(logo || lines ? [] : overPaper),
      ],
    },
    { tag: "g", attrs: { filter: `url(#${id})` }, children: drawing },
  ];
}

export function scribble(drawing: Shape[], palette: PaletteChoice, id: string, size?: number): Shape[] {
  const known = new Map<Hue, Five>();
  const of = (hue: Hue) => known.get(hue) ?? known.set(hue, tonesOf(hue, palette)).get(hue)!;
  const defs = new Map<string, Shape>();
  /** The wash and the strokes over it. `over` is a part on top of another, filled the other way and closer. */
  const wax = (hue: Hue, over: boolean, scale: number) => {
    const at = Math.max(1, Math.round(4 / scale) / 4), name = `${hue}${over ? "-over" : ""}${at === 1 ? "" : `-${at * 4}`}`;
    if (!defs.has(name)) {
      const { pale, light, base, deep } = of(hue), paper = hue === "paper", hatch = `hatch${over ? "-over" : ""}`;
      // every colour is filled with the same strokes
      if (!defs.has(hatch)) defs.set(hatch, { tag: "path", attrs: { id: `${id}-${hatch}`, d: strokes(over ? 4.6 : 6.2, over ? 6 : 5), fill: "none", strokeWidth: 2.7 } });
      defs.set(name, {
        tag: "pattern",
        attrs: { id: `${id}-${name}`, patternUnits: "userSpaceOnUse", width: TILE, height: TILE, patternTransform: `rotate(${over ? -30 : 32} 32 32) translate(-14 -14)${at === 1 ? "" : ` scale(${at})`}` },
        children: [
          { tag: "rect", attrs: { width: TILE, height: TILE, fill: over && !paper ? light : pale } },
          { tag: "use", attrs: { href: `#${id}-${hatch}`, stroke: paper ? blend(base, deep, over ? 0.3 : 0.04) : over ? deep : base } },
        ],
      });
    }
    return `url(#${id}-${name})`;
  };

  const beds = bedding();
  let tube = 0;

  function leaf(shape: Shape, before: Shape | undefined, next: Shape | undefined, m: Matrix): Shape[] {
    if (shape.role === "body") return [];
    const { fill: rawFill, stroke: rawStroke, strokeWidth: _w, ...rest } = shape.attrs;
    const fill = read(rawFill), stroke = read(rawStroke), width = Number(shape.attrs.strokeWidth ?? 0), scale = scaleOf(m);
    const box = placed(boxOf(shape, true), m), bed = beds.under(box);
    const paint = (attrs: Shape["attrs"]): Shape => ({ ...shape, attrs: { ...rest, ...attrs } });
    const small = !box || Math.min(box[2] - box[0], box[3] - box[1]) < 15;
    const line = (colour: string, strokeWidth: number) => paint({ fill: "none", stroke: colour, strokeWidth: +strokeWidth.toFixed(2) });
    const local = boxOf(shape, true);
    /** Gone over a second time, a little beside the first. */
    const spin = (shapes: Shape[]): Shape => {
      const x = local ? +((local[0] + local[2]) / 2).toFixed(1) : 32, y = local ? +((local[1] + local[3]) / 2).toFixed(1) : 32;
      return { tag: "g", children: shapes, attrs: { transform: `rotate(1.8 ${x} ${y}) translate(${+(0.5 / scale).toFixed(2)} ${+(-0.3 / scale).toFixed(2)})` } };
    };
    /** The clear edge round a mark, so it can be read over the strokes. White paper has hardly any strokes. */
    const halo = bed?.hue === "paper" ? 1.4 : area(box) < 60 && width < 3.4 ? 2 : 3;
    // a mark takes the darkest tone of what it lies on
    const ink = (hue: Hue) => bed?.hue === "paper" && hue !== "paper" ? blend(of(hue).deep, of(hue).dark, 0.4) : of(bed && (hue === "paper" || bed.hue !== "paper") ? bed.hue : hue).dark;

    const filled = (hue: Hue): Shape[] => {
      const over = !!bed && bed.hue === hue && area(box) < 0.4 * area(bed.box);
      beds.lay(box, hue);
      const { deep } = of(hue);
      return [paint({ fill: wax(hue, over, scale), stroke: deep, strokeWidth: +(2.3 / scale).toFixed(2) }), ...(small ? [] : [spin([line(deep, 1.5 / scale)])])];
    };
    const mark = (hue: Hue): Shape[] => {
      if (bed?.dark) return [paint({ fill: of(bed.hue).pale })];
      if (bed && area(box) > 90) beds.lay(box, bed.hue, true);
      return bed ? [paint({ fill: of(bed.hue).pale, stroke: of(bed.hue).pale, strokeWidth: +(halo / scale).toFixed(2) }), paint({ fill: ink(hue) })] : [paint({ fill: of(hue).deep })];
    };

    if (fill) {
      const [hue, tone] = fill;
      if (stroke) return tone === "line" ? mark(hue) : filled(tone === "shine" ? "paper" : hue);
      // the spot of light on a pearl
      if (tone === "shine" && (before?.role === "body" || glints.has(hue))) return [];
      if (tone === "line" || (tone === "shine" && bed && area(box) < 200)) return !bed && area(box) > 170 ? filled(hue) : mark(tone === "shine" ? "paper" : hue);
      if (bed?.hue === hue && (tone === "shade" || (tone === "base" && beds.repeats(box, hue)))) return [];
      if (tone === "light" || tone === "shine") {
        if (bed?.hue === hue && area(box) < 60) return [];
        if (area(box) > 60) beds.lay(box, tone === "shine" ? "paper" : hue);
        return [paint({ fill: tone === "shine" ? "#ffffff" : of(hue).pale })];
      }
      return area(box) > 60 ? filled(hue) : [paint({ fill: bed?.hue === hue ? of(hue).dark : of(hue).deep })];
    }
    if (stroke) {
      const [hue, tone] = stroke;
      if (isTubeUnder(shape, next)) {
        tube = width;
        return [line(of(hue).deep, width)];
      }
      if (tube) {
        const thick = Math.max(tube * 0.35, tube - 4 / scale);
        tube = 0;
        return [line(wax(hue, false, scale), thick)];
      }
      // light running along an edge
      const same = !bed || bed.hue === hue;
      if ((tone === "light" && width < 3.2 && same) || (tone === "shine" && ((width < 3 && same) || (width < 3.4 && area(box) < 45)))) return [];
      if (bed?.dark) return [line(of(bed.hue).pale, width)];
      if (tone === "line" && same && beds.crosses(box, bed)) return [line(of(hue).deep, width)];
      if (bed) return [line(of(bed.hue).pale, width + halo / scale), line(ink(tone === "shine" ? "paper" : hue), width)];
      if (width * scale > 6) return [line(of(hue).deep, width), line(wax(hue, false, scale), width - 4 / scale)];
      return [line(of(hue).deep, width), spin([line(of(hue).base, width * 0.6)])];
    }
    return [shape];
  }

  const paintAll = (list: Shape[], m: Matrix): Shape[] =>
    list.flatMap((shape, i) => {
      if (!shape.children) return leaf(shape, list[i - 1], list[i + 1], m);
      const inner = () => paintAll(shape.children!, within(m, shape.attrs.transform));
      return [{ ...shape, children: shape.role === "extra" ? beds.aside(inner) : inner() }];
    });

  const painted = paintAll(drawing, still);
  return [...(defs.size ? [{ tag: "defs" as const, attrs: {}, children: [...defs.values()] }] : []), ...onPage(`${id}-page`, drawing, painted, size, { logo: !known.size })];
}
