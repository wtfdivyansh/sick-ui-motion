import type { Shape } from "./drawing";
import { bedding, area, glints, isTubeUnder } from "./beds";
import { boxOf, placed, reach, scaleOf, still, within, type Matrix } from "./geometry";
import { blend, read, type Hue } from "./skin";
import { tonesOf, type Five } from "./tones";
import type { PaletteChoice } from "../pixel/palettes";

/* Jelly: a soft body that is deepest along its rim and lets light through at the bottom, with one lit lip along its top
   edge. No glow round it, only a small shadow. Rim and lip are worked out from the shape itself, so they move with it. */

/** Reads how far in from the edge a point is off a blurred shape: nothing at the edge, full in a thin band, nothing further in. */
const BAND = "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .15 .9 1 .75 .1 0";

/** Nearly white, so a white mark on it is lost. */
const isPale = (hex: string) => [1, 3, 5].every((i) => parseInt(hex.slice(i, i + 2), 16) > 215);

export function jelly(drawing: Shape[], palette: PaletteChoice, id: string): Shape[] {
  const known = new Map<Hue, Five>();
  const of = (hue: Hue) => known.get(hue) ?? known.set(hue, tonesOf(hue, palette)).get(hue)!;
  const defs = new Map<string, Shape>();
  const define = (name: string, make: () => Shape) => {
    if (!defs.has(name)) {
      const { attrs, ...rest } = make();
      defs.set(name, { ...rest, attrs: { id: `${id}-${name}`, ...attrs } });
    }
    return `url(#${id}-${name})`;
  };
  const slope = (name: string, stops: [offset: number, colour: string][], across: Shape["attrs"] = { x1: 0, y1: 0, x2: 0, y2: 1 }) =>
    define(name, () => ({ tag: "linearGradient", attrs: across, children: stops.map(([offset, stopColor]) => ({ tag: "stop", attrs: { offset, stopColor } })) }));
  const stopsOf = (hue: Hue): [number, string][] => {
    const { light, base } = of(hue);
    return hue === "paper" ? [[0, blend(light, base, 0.35)], [0.55, light], [1, light]] : [[0, base], [0.55, blend(base, light, 0.18)], [1, blend(base, light, 0.62)]];
  };
  const face = (hue: Hue) => slope(hue, stopsOf(hue));
  // a straight line has no height to spread a gradient over, so lines share the height of the icon
  const cord = (hue: Hue) => slope(`${hue}-line`, stopsOf(hue), { gradientUnits: "userSpaceOnUse", x1: 0, y1: 4, x2: 0, y2: 60 });

  const inside = { x: "-8%", y: "-8%", width: "116%", height: "116%", colorInterpolationFilters: "sRGB" };
  const rim = (hue: Hue) =>
    define(`${hue}-rim`, (): Shape => ({
      tag: "filter",
      attrs: inside,
      children: [
        { tag: "feGaussianBlur", attrs: { in: "SourceAlpha", stdDeviation: 1.5 } },
        { tag: "feColorMatrix", attrs: { values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.5 1.45", result: "edge" } },
        { tag: "feFlood", attrs: { floodColor: of(hue).deep, floodOpacity: hue === "paper" ? 0.8 : 0.72 } },
        { tag: "feComposite", attrs: { in2: "edge", operator: "in" } },
        { tag: "feComposite", attrs: { in2: "SourceGraphic", operator: "atop" } },
      ],
    }));
  /** White that is strongest at the top, cut down to the band. How white it is comes from how light it was painted. */
  const lip = () =>
    define("lip", (): Shape => ({
      tag: "filter",
      attrs: inside,
      children: [
        { tag: "feGaussianBlur", attrs: { in: "SourceAlpha", stdDeviation: 2 } },
        { tag: "feComponentTransfer", attrs: { result: "band" }, children: [{ tag: "feFuncA", attrs: { type: "table", tableValues: BAND } }] },
        { tag: "feColorMatrix", attrs: { in: "SourceGraphic", values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 1 0 0 0 0" } },
        { tag: "feComposite", attrs: { in2: "band", operator: "in" } },
      ],
    }));

  const beds = bedding();
  let tube = 0;

  function leaf(shape: Shape, before: Shape | undefined, next: Shape | undefined, m: Matrix): Shape[] {
    if (shape.role === "body") return [];
    const { fill: rawFill, stroke: rawStroke, strokeWidth: _w, ...rest } = shape.attrs;
    const fill = read(rawFill), stroke = read(rawStroke), width = Number(shape.attrs.strokeWidth ?? 0), size = scaleOf(m);
    const box = placed(boxOf(shape, true), m), bed = beds.under(box);
    const paint = (attrs: Shape["attrs"]): Shape => ({ ...shape, attrs: { ...rest, ...attrs } });
    const line = (colour: string, strokeWidth: number, more: Shape["attrs"] = {}) => paint({ fill: "none", stroke: colour, strokeWidth: +strokeWidth.toFixed(2), ...more });
    /** White on a colour, and the deep tone of its own colour on white or beside everything. */
    const ink = (hue: Hue) => (bed && bed.hue !== "paper" && isPale(of(bed.hue).base) ? of(bed.hue).dark : !bed ? (hue === "paper" ? of(hue).deep : of(hue).base) : bed.hue === "paper" ? (hue === "paper" ? of(hue).deep : blend(of(hue).base, of(hue).deep, 0.35)) : "#ffffff");
    const least = box ? Math.min(box[2] - box[0], box[3] - box[1]) : 0;

    const body = (hue: Hue): Shape[] => {
      const met = beds.meets(box, hue) ? [line(of(hue).dark, 3.4 / size, { strokeOpacity: 0.26 })] : [];
      beds.lay(box, hue);
      const edge = { strokeWidth: +(1 / size).toFixed(2) };
      return [
        ...met,
        paint({ fill: face(hue), stroke: face(hue), ...edge, ...(least > 5 ? { filter: rim(hue) } : {}) }),
        ...(least > 13 ? [paint({ fill: slope("light", [[0, hue === "paper" ? "#ffffff" : "#d9d9d9"], [0.42, "#000000"]]), filter: lip() })] : []),
      ];
    };

    if (fill) {
      const [hue, tone] = fill;
      if (stroke) {
        if (tone === "line") return [paint({ fill: ink(hue) })];
        return body(tone === "shine" ? "paper" : hue);
      }
      // the spot of light on a pearl
      if (tone === "shine" && (before?.role === "body" || glints.has(hue))) return [];
      if (tone === "line" || (tone === "shine" && bed && area(box) < 200)) {
        if (!bed && area(box) > 90) return body(hue);
        const mark = paint({ fill: ink(tone === "shine" ? "paper" : hue) });
        if (area(box) > 200) beds.lay(box, bed && bed.hue !== "paper" ? "paper" : hue);
        return [mark];
      }
      if (bed?.hue === hue && (tone === "shade" || (tone === "base" && beds.repeats(box, hue)))) return [];
      if (tone === "light" || tone === "shine") {
        if (area(box) > 60) beds.lay(box, tone === "shine" ? "paper" : hue);
        return [paint({ fill: blend(of(hue).light, "#ffffff", 0.45) })];
      }
      if (area(box) > 60) return body(hue);
      return [paint({ fill: tone === "shade" ? blend(of(hue).base, of(hue).deep, 0.3) : of(hue).base })];
    }
    if (stroke) {
      const [hue, tone] = stroke;
      if (isTubeUnder(shape, next)) {
        tube = width - 0.6;
        return [line(blend(of(hue).base, of(hue).deep, hue === "paper" ? 0.6 : 0.75), tube)];
      }
      const round = (thick: number, colour: string) => [
        line(colour, thick),
        ...(thick * size > 4.4 && hue !== "paper" ? [{ tag: "g" as const, attrs: { transform: `translate(${+(-0.15 * thick).toFixed(2)} ${+(-0.13 * thick).toFixed(2)})` }, children: [line("#ffffff", thick * 0.19, { strokeOpacity: 0.55 })] }] : []),
      ];
      if (tube) {
        const thick = tube - 1.7 / size;
        tube = 0;
        return round(thick, cord(hue));
      }
      // light running along an edge
      const same = !bed || bed.hue === hue;
      if ((tone === "light" && width < 3.2 && same) || (tone === "shine" && ((width < 3 && same) || (width < 3.4 && area(box) < 45)))) return [];
      if (tone === "line" && same && beds.crosses(box, bed)) return [line(of(hue).deep, width, { strokeOpacity: 0.6 })];
      if (bed) return [line(tone === "base" && !same ? of(hue).base : ink(tone === "shine" ? "paper" : hue), width)];
      return round(width, tone === "light" || tone === "shine" ? of(hue).light : tone === "line" ? blend(of(hue).base, of(hue).deep, hue === "paper" ? 0.8 : 0.3) : cord(hue));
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
  define("shadow", () => ({
    tag: "filter",
    attrs: { ...reach(drawing, 20), colorInterpolationFilters: "sRGB" },
    children: [{ tag: "feDropShadow", attrs: { dx: 0, dy: 1.1, stdDeviation: 0.8, floodColor: "#14141c", floodOpacity: 0.26 } }],
  }));
  return [
    { tag: "defs", attrs: {}, children: [...defs.values()] },
    { tag: "g", attrs: { filter: `url(#${id}-shadow)` }, children: painted },
  ];
}
