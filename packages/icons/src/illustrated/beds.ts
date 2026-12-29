import type { Shape } from "./drawing";
import type { Box } from "./geometry";
import { read, type Hue } from "./skin";

/* What has been laid down so far, so a mark can take its colour from the surface it lies on. */

export const area = (box: Box | null) => (box ? (box[2] - box[0]) * (box[3] - box[1]) : 0);
const shared = (a: Box, b: Box) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));

export function bedding() {
  const beds: { box: Box; hue: Hue; dark: boolean }[] = [];
  return {
    under(box: Box | null) {
      if (!box) return undefined;
      const x = (box[0] + box[2]) / 2, y = (box[1] + box[3]) / 2;
      const bed = beds.findLast(({ box: b }) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);
      // rays round a sun are centred on it, but they lie beside it
      if (!bed || area(box) > 1.25 * area(bed.box)) return undefined;
      // and so does a pole that stands on it and sticks well out
      return Math.max(bed.box[0] - box[0], bed.box[1] - box[1], box[2] - bed.box[2], box[3] - bed.box[3]) > 5 ? undefined : bed;
    },
    /** One that lies partly on another of its colour has nothing else to tell them apart by. */
    meets: (box: Box | null, hue: Hue) => !!box && beds.some((bed) => bed.hue === hue && !bed.dark && shared(box, bed.box) > 12 && shared(box, bed.box) < 0.97 * area(bed.box)),
    /** The lit face inside a shape: nearly as large, in the same colour, and with nothing to say of its own. */
    repeats: (box: Box | null, hue: Hue) => {
      const last = beds.at(-1);
      return !!box && last?.hue === hue && !last.dark && shared(box, last.box) > 0.92 * area(box) && area(box) > 0.55 * area(last.box);
    },
    /** A line from one side of a surface to the other is a crease in it, not a mark on it. */
    crosses: (box: Box | null, bed?: { box: Box }) => !!box && !!bed && Math.max((box[2] - box[0]) / (bed.box[2] - bed.box[0]), (box[3] - box[1]) / (bed.box[3] - bed.box[1])) > 0.84 && Math.min(box[2] - box[0], box[3] - box[1]) < 6,
    lay(box: Box | null, hue: Hue, dark = false) {
      if (box) beds.push({ box, hue, dark });
    },
    /** What is only there while an icon plays leaves the rest as it was. */
    aside<T>(paint: () => T): T {
      const many = beds.length, done = paint();
      beds.length = many;
      return done;
    },
  };
}

/** A wide line with a narrower one on top of it is a tube with its outline. */
export function isTubeUnder(shape: Shape, next: Shape | undefined) {
  const line = read(shape.attrs.stroke), bold = next && read(next.attrs.stroke);
  return line?.[1] === "line" && !!bold && bold[1] !== "line" && next.tag === shape.tag && next.attrs.d === shape.attrs.d && Number(next.attrs.strokeWidth) < Number(shape.attrs.strokeWidth);
}

/** The hues whose shine is only ever a reflection. */
export const glints = new Set<Hue>(["lime", "mint", "sky"]);
