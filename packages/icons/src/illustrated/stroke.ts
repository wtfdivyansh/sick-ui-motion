import { allLines, type Shape } from "./drawing";

/* How heavy the lines of a drawing are. Signs that are nothing but thick strokes, like a cross or an arrow, are drawn
   bold, so they are brought down to the weight of the icons around them first. */

const SIGN = 0.74;
const open = (shape: Shape) => shape.tag !== "g" && shape.attrs.fill === "none" && !!shape.attrs.stroke;
const leaves = (list: Shape[]): Shape[] => list.flatMap((shape) => (shape.role === "extra" ? [] : shape.children ? leaves(shape.children) : [shape]));

/** The middle one of all the widths, tubes counted by their outer edge. 0 without any. */
export function usualWidth(drawing: Shape[]) {
  const widths = leaves(drawing).filter((shape, i, all) => open(shape) && !(i && all[i - 1].attrs.d === shape.attrs.d && open(all[i - 1]))).map((shape) => Number(shape.attrs.strokeWidth)).sort((a, b) => a - b);
  return widths[widths.length >> 1] ?? 0;
}

/** Mostly thick strokes: what isn't a stroke is only the head of an arrow or a dot. */
function isSign(drawing: Shape[]) {
  const all = leaves(drawing);
  const thick = all.filter((shape) => open(shape) && Number(shape.attrs.strokeWidth) >= 8);
  const filled = all.filter((shape) => !open(shape));
  return thick.length > 0 && (all.every(allLines) || (filled.length <= 2 && filled.every((shape) => shape.tag === "path" && / ?Q/.test(String(shape.attrs.d)) && String(shape.attrs.d).length < 130)));
}

function weigh(list: Shape[], by: number, least: number): Shape[] {
  let rim = 0;
  return list.map((shape, i) => {
    if (shape.children) return { ...shape, children: weigh(shape.children, by, least) };
    if (!open(shape)) return shape;
    const width = Number(shape.attrs.strokeWidth), next = list[i + 1];
    // a tube is a wide line with a narrower one on it: both edges keep their width
    const strokeWidth = +(rim ? Math.max(0.55 * width * by, rim * by - (rim - width)) : width * by).toFixed(2);
    rim = next && open(next) && next.attrs.d === shape.attrs.d && Number(next.attrs.strokeWidth) < width ? width : 0;
    return width < least ? shape : { ...shape, attrs: { ...shape.attrs, strokeWidth } };
  });
}

const signs = new WeakMap<Shape[], Shape[]>();
/** The drawing at its usual weight. */
export function evened(drawing: Shape[]) {
  let even = signs.get(drawing);
  if (!even) signs.set(drawing, (even = isSign(drawing) ? weigh(drawing, SIGN, 5) : drawing));
  return even;
}

export const weighed = (drawing: Shape[], stroke: number) => (stroke === 1 ? drawing : weigh(drawing, stroke, 0));
