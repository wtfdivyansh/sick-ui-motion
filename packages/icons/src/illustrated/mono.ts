import type { Motion, Shape } from "./drawing";
import { flatMask } from "./flat";

/* The two tone drawing in one colour, for the library's own buttons. It is a mask: how light a shape is there says how
   much of the text colour shows, so a pale body and a full accent can overlap without adding up. */

export type Mono = { parts: Shape[]; motions: Motion[] };

const slim = (value: string) => value.replace(/-?\d+\.\d{3,}/g, (n) => String(+(+n).toFixed(2)));

/** The same motion in fewer characters: whatever never changes along the way is left out. */
function lean({ transforms, opacity, offsets, eases, ...motion }: Motion): Motion {
  const still = [/translate\(0(px)?, ?0(px)?\) ?/g, /rotate\(0(deg)?\) ?/g, /scale\(1(, ?1)?\) ?/g].filter((part) => transforms.every((t) => t === "none" || !t || t.search(part) >= 0));
  return {
    ...motion,
    transforms: transforms.map((t) => slim(still.reduce((left, part) => left.replace(part, ""), t ?? "")).trim() || "none"),
    ...(opacity?.some((o) => o !== opacity[0]) && { opacity: opacity.map((o) => +o.toFixed(3)) }),
    ...(offsets && { offsets: offsets.map((o) => +o.toFixed(4)) }),
    ...(eases && { eases }),
  };
}

export function mono(drawing: Shape[], solid = false): Mono {
  const motions: Motion[] = [];
  const numbered = ({ motion, children, ...shape }: Shape): Shape => ({
    ...shape,
    attrs: motion ? { ...shape.attrs, "data-part": motions.push(lean(motion)) - 1 } : shape.attrs,
    ...(children && { children: children.map(numbered) }),
  });
  const parts = flatMask(drawing.map(numbered), solid).map(function plain({ tag, attrs, children }): Shape {
    return { tag, attrs, ...(children && { children: children.map(plain) }) };
  });
  return { parts, motions };
}
