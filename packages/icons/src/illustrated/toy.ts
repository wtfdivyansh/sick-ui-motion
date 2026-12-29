import type { Shape } from "./drawing";
import { area, bedding, glints, isTubeUnder } from "./beds";
import { boxOf, placed, scaleOf, still, within, type Box, type Matrix } from "./geometry";
import { blend, read, type Hue } from "./skin";
import { tonesOf, type Five } from "./tones";
import type { PaletteChoice } from "../pixel/palettes";

/* Toy: bright flat colour, as if cut from soft board. What stands by itself has a deeper lip along its bottom, what lies
   behind another of its colour is a shade deeper, and light is one fat stroke or one slanting band. No outline, no blur. */

const LIP = 2.3;
const sun: Five = { pale: "#fff3d6", light: "#ffe3a1", base: "#ffcb57", deep: "#ffa51f", dark: "#c97400" };
const teal: Five = { pale: "#d8f7f6", light: "#aeeceb", base: "#5fd8d9", deep: "#27b1ba", dark: "#0c6c75" };
const natural: Record<Hue, Five> = {
  blue: { pale: "#dcf1ff", light: "#a8dcff", base: "#5fc0ff", deep: "#2a98f2", dark: "#1762ad" },
  sky: teal,
  denim: teal,
  violet: { pale: "#eee7ff", light: "#d6c7ff", base: "#b096ff", deep: "#8461ec", dark: "#5434b0" },
  red: { pale: "#ffe4dc", light: "#ffb7a4", base: "#ff623d", deep: "#dc3d1a", dark: "#8f1f08" },
  rose: { pale: "#ffe6ef", light: "#ffc6da", base: "#ff90b7", deep: "#ec5c91", dark: "#a42658" },
  green: { pale: "#d8f8e7", light: "#9ceac4", base: "#25cf82", deep: "#0ba35f", dark: "#046039" },
  lime: { pale: "#e8f9d9", light: "#c5efa2", base: "#8ddb57", deep: "#5cb52b", dark: "#356e14" },
  mint: { pale: "#ecfaee", light: "#dcf5e0", base: "#b9eac4", deep: "#83cc97", dark: "#3f8354" },
  gold: sun,
  sun,
  paper: { pale: "#ffffff", light: "#ffffff", base: "#f3e6d5", deep: "#cfb698", dark: "#93795b" },
  slate: { pale: "#dfe5f0", light: "#9fadc8", base: "#5b6c90", deep: "#3f4e6e", dark: "#22304a" },
};
export function toyTones(hue: Hue, palette: PaletteChoice): Five {
  if (palette === "natural") return natural[hue];
  // the deep tones of the other palettes are made for outlines, too dark for a lip
  const tones = tonesOf(hue, palette);
  return { ...tones, deep: blend(tones.base, tones.deep, hue === "paper" ? 0.8 : 0.5) };
}

const bright = (hex: string) => [0.3, 0.59, 0.11].reduce((sum, part, i) => sum + part * parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16), 0) / 255;
/** The same step down the page, seen from inside a part that is turned or scaled. */
function down([a, b, c, d]: Matrix, by: number) {
  const size = a * d - b * c;
  return size ? `translate(${+((-c * by) / size).toFixed(2)} ${+((a * by) / size).toFixed(2)})` : "translate(0)";
}

export function toy(drawing: Shape[], palette: PaletteChoice, id: string): Shape[] {
  const known = new Map<Hue, Five>();
  const of = (hue: Hue) => known.get(hue) ?? known.set(hue, toyTones(hue, palette)).get(hue)!;
  const defs = new Map<string, Shape>();
  /** A slanting band of light with hard edges. It belongs to the surface, so it moves with it. */
  const band = (colour: string, light: string) => {
    const name = `band-${colour.slice(1)}`;
    if (!defs.has(name))
      defs.set(name, {
        tag: "linearGradient",
        attrs: { id: `${id}-${name}`, x1: 0, y1: 1, x2: 1, y2: 0 },
        children: [[0, colour], [0.44, colour], [0.44, light], [0.68, light], [0.68, colour], [1, colour]].map(([offset, stopColor]) => ({ tag: "stop", attrs: { offset, stopColor } })),
      });
    return `url(#${id}-${name})`;
  };

  /** How many surfaces of the same colour lie over each one. Found on a first round, painted on the second. */
  const covered = new Map<Shape, number>();
  let beds = bedding(), laid: { shape: Shape; box: Box; hue: Hue }[] = [], finding = true, passing = false, tube = 0;

  function leaf(shape: Shape, before: Shape | undefined, next: Shape | undefined, m: Matrix): Shape[] {
    if (shape.role === "body") return [];
    const { fill: rawFill, stroke: rawStroke, strokeWidth: _w, ...rest } = shape.attrs;
    const fill = read(rawFill), stroke = read(rawStroke), width = Number(shape.attrs.strokeWidth ?? 0), size = scaleOf(m);
    const box = placed(boxOf(shape, true), m), bed = beds.under(box);
    const paint = (attrs: Shape["attrs"]): Shape => ({ ...shape, attrs: { ...rest, ...attrs } });
    const line = (colour: string, strokeWidth: number, more: Shape["attrs"] = {}) => paint({ fill: "none", stroke: colour, strokeWidth: +strokeWidth.toFixed(2), ...more });
    const wide = box ? box[2] - box[0] : 0, high = box ? box[3] - box[1] : 0, least = Math.min(wide, high);
    /** White only well inside a surface. At its edge it would be a hole on a white page, so there it is cream. */
    const held = !!box && !!bed && box[0] - width / 2 > bed.box[0] + 1 && box[1] - width / 2 > bed.box[1] + 1 && box[2] + width / 2 < bed.box[2] - 1 && box[3] + width / 2 < bed.box[3] - 1;
    const white = held ? "#ffffff" : blend(of("paper").base, of("paper").deep, bed ? 0.16 : 0);
    /** It sticks out of what it lies on, like the rings of a calendar. */
    const proud = !!box && !!bed && Math.max(bed.box[0] - box[0], bed.box[1] - box[1], box[2] - bed.box[2], box[3] - bed.box[3]) > 1.5;
    /** White on a colour, a deeper tone of it on a pale one, and a colour of its own on paper or beside everything. */
    const ink = (hue: Hue) => {
      if (!bed) return hue === "paper" ? of(hue).deep : of(hue).base;
      if (bed.hue === "paper") return hue === "paper" || hue === "slate" ? of("paper").deep : of(hue).base;
      return bright(of(bed.hue).base) > 0.76 ? blend(of(bed.hue).deep, of(bed.hue).dark, 0.45) : hue === "paper" ? white : proud ? (bed.hue === hue ? of(hue).deep : of(hue).base) : "#ffffff";
    };

    const body = (hue: Hue): Shape[] => {
      const tones = of(hue), inside = !!bed && !proud && !(shape.loose && hue === "paper");
      // what is only there while it plays leaves the rest as it was
      if (box && finding && !inside && !passing)
        for (const was of laid) {
          const over = Math.max(0, Math.min(box[2], was.box[2]) - Math.max(box[0], was.box[0])) * Math.max(0, Math.min(box[3], was.box[3]) - Math.max(box[1], was.box[1]));
          if (was.hue === hue && over > 14) covered.set(was.shape, Math.min(2, (covered.get(was.shape) ?? 0) + 1));
        }
      if (box && !inside) laid.push({ shape, box, hue });
      // a part lying on one of its own colour takes the paler shade of it, also where a palette paints two hues alike
      const same = inside && !!bed && (bed.hue === hue || of(bed.hue).base === tones.base), back = covered.get(shape) ?? 0;
      const colour = same ? (hue === "paper" ? blend(tones.base, tones.deep, 0.35) : blend(tones.base, tones.light, 0.8)) : hue === "paper" && inside ? white : back ? blend(tones.base, tones.deep, back * (hue === "paper" ? 0.22 : 0.42)) : tones.base;
      beds.lay(box, hue);
      const banded = !inside && !back && hue !== "paper" && least > 25 && wide / high < 1.35 && high / wide < 1.35 && !glinting.has(shape);
      const face = banded ? band(colour, blend(colour, "#ffffff", 0.24)) : colour;
      // cream on a white page needs an edge of its own
      const soft = { stroke: hue === "paper" && !inside ? blend(tones.base, tones.deep, 0.75) : face, strokeWidth: +(1.2 / size).toFixed(2) };
      return [
        ...(!inside && least > 8 ? [{ tag: "g" as const, attrs: { transform: down(m, Math.min(LIP, least * 0.13)) }, children: [paint({ fill: blend(tones.deep, tones.dark, back * 0.16), stroke: blend(tones.deep, tones.dark, back * 0.16), strokeWidth: soft.strokeWidth })] }] : []),
        paint({ fill: face, ...soft }),
      ];
    };

    if (fill) {
      const [hue, tone] = fill;
      if (stroke) return tone === "line" ? [paint({ fill: ink(hue) })] : body(tone === "shine" ? "paper" : hue);
      // the spot of light on a pearl
      if (tone === "shine" && (before?.role === "body" || glints.has(hue))) return bed ? [paint({ fill: "#ffffff", fillOpacity: 0.5 })] : [];
      if (tone === "line" || (tone === "shine" && bed && area(box) < 200)) {
        if (!bed && area(box) > 90) return body(hue);
        if (area(box) > 200) beds.lay(box, bed && bed.hue !== "paper" ? "paper" : hue);
        return [paint({ fill: ink(tone === "shine" ? "paper" : hue) })];
      }
      if (bed?.hue === hue && (tone === "shade" || (tone === "base" && beds.repeats(box, hue)))) return [];
      if (tone === "light" || tone === "shine") {
        if (area(box) > 60) beds.lay(box, tone === "shine" ? "paper" : hue);
        return [paint({ fill: tone === "shine" ? white : of(hue).light })];
      }
      if (area(box) > 60) return body(hue);
      return [paint({ fill: bed?.hue === hue ? ink(hue) : hue === "paper" && bed ? white : tone === "shade" ? blend(of(hue).base, of(hue).deep, 0.5) : of(hue).base })];
    }
    if (stroke) {
      const [hue, tone] = stroke;
      if (isTubeUnder(shape, next)) {
        tube = width - 1;
        return [];
      }
      if (tube) {
        const thick = tube;
        tube = 0;
        const spot: Box | null = box && [box[0] - (thick * size) / 2, box[1] - (thick * size) / 2, box[2] + (thick * size) / 2, box[3] + (thick * size) / 2];
        const near = !!spot && laid.some((was) => was.hue === hue && was.shape !== shape && spot[0] < was.box[2] && spot[2] > was.box[0] && spot[1] < was.box[3] && spot[3] > was.box[1]);
        if (spot) laid.push({ shape, box: spot, hue });
        const colour = bed?.hue === hue ? blend(of(hue).base, of(hue).light, 0.8) : hue === "paper" ? (bed ? white : blend(of(hue).base, of(hue).deep, 0.6)) : tone === "shade" ? of(hue).deep : tone === "base" ? of(hue).base : blend(of(hue).light, of(hue).base, bed ? 0 : 0.6);
        // two that touch, like the fingers of a hand, are told apart by the lip of the upper one
        return [...(near ? [{ tag: "g" as const, attrs: { transform: down(m, 1.6) }, children: [line(of(hue).deep, thick)] }] : []), line(colour, thick)];
      }
      const same = !bed || bed.hue === hue;
      if ((tone === "light" && width < 3.2 && same) || (tone === "shine" && ((width < 3 && same) || (width < 3.4 && area(box) < 45)))) {
        // light along an edge becomes one fat stroke of it, where there is room
        return bed && area(bed.box) > 420 && bed.hue !== "paper" ? [line("#ffffff", Math.min(3.4, Math.max(width * 1.35, 2.8 / size)), { strokeOpacity: 0.5 })] : [];
      }
      if (tone === "line" && same && beds.crosses(box, bed)) return [line(of(hue).deep, width)];
      if (bed) return [line(tone === "base" && !same ? (hue === "paper" ? white : of(hue).base) : ink(tone === "shine" ? "paper" : hue), width)];
      return [line(tone === "light" || tone === "shine" ? (hue === "paper" ? blend(of(hue).base, of(hue).deep, 0.45) : blend(of(hue).light, of(hue).base, 0.6)) : ink(hue), width)];
    }
    return [shape];
  }

  /** The surfaces that already have a stroke of light drawn on them. */
  const glinting = new Set<Shape>();
  const paintAll = (list: Shape[], m: Matrix): Shape[] =>
    list.flatMap((shape, i) => {
      if (!shape.children) {
        const tone = read(shape.attrs.stroke)?.[1], last = laid.at(-1);
        // the spot of light on a pearl
        if (finding && !passing && last && shape.tag === "ellipse" && read(shape.attrs.fill)?.[1] === "shine" && list[i - 1]?.role === "body") glinting.add(last.shape);
        if (finding && !passing && !shape.attrs.fill?.toString().includes(".") && (tone === "light" || tone === "shine") && Number(shape.attrs.strokeWidth ?? 0) < 3.2 && laid.length) glinting.add(laid.at(-1)!.shape);
        return leaf(shape, list[i - 1], list[i + 1], m);
      }
      const many = laid.length, was = passing;
      passing ||= shape.role === "extra";
      const inner = () => paintAll(shape.children!, within(m, shape.attrs.transform));
      const children = shape.role === "extra" ? beds.aside(inner) : inner();
      if (shape.role === "extra") laid.length = many;
      passing = was;
      return [{ ...shape, children }];
    });

  paintAll(drawing, still);
  [beds, laid, finding, tube] = [bedding(), [], false, 0];
  // what the first round took for a lit surface may turn out to be a shaded one
  defs.clear();
  const painted = paintAll(drawing, still);
  return [...(defs.size ? [{ tag: "defs" as const, attrs: {}, children: [...defs.values()] }] : []), { tag: "g", attrs: { transform: `translate(0 ${-LIP / 2})` }, children: painted }];
}
