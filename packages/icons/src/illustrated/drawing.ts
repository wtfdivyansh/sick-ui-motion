import type { Curve } from "./curves";
import type { Inks, Paint } from "./ink";

export type Motion = {
  origin: string;
  transforms: string[];
  offsets?: number[];
  dash?: number[];
  opacity?: number[];
  /** Outlines to bend through, each with the same points. */
  bends?: string[];
  linear?: boolean;
  /** How each step is paced, in place of the shared curve. */
  eases?: string[];
  /** The speed of each stretch between two steps. Without them they are even. */
  curves?: Curve[];
  duration: number;
  delay: number;
  /** Ends where it began, so it can go on without a jump. */
  loop?: boolean;
};

export type Shape = {
  /** For two tone, where the rules get it wrong. The pale tint is 0 and the full one 1. `join` keeps a part whole where
      another crosses it, `gap` sets it off from what is under it, and `none` leaves it out. */
  flat?: { tint?: 0 | 1; join?: boolean; gap?: boolean; none?: boolean };
  /** A sticker keeps its white sheet inside this open line, or in the holes of this path. */
  whole?: boolean;
  /** A line with no surface behind it. Found by `bared`, so nobody has to say it. */
  bare?: boolean;
  /** It leaves what it lies on while it plays, so it can't count on that to be seen. Worked out from its score. */
  loose?: boolean;
  /** Too fine to have an inside, like the letters of a name: the outline look leaves it filled. */
  solid?: boolean;
  /** For a mark with narrow parts: how thick its lines are in the outline look, next to the usual 1. 0 leaves it out. */
  pen?: number;
  tag: "animate" | "g" | "mask" | "path" | "use" | "ellipse" | "rect" | "filter" | "feTurbulence" | "feDisplacementMap" | "feColorMatrix" | "feComposite" | "defs" | "linearGradient" | "stop" | "feDropShadow" | "feOffset" | "feGaussianBlur" | "feFlood" | "feComponentTransfer" | "feFuncA" | "pattern";
  attrs: Record<string, number | string>;
  children?: Shape[];
  motion?: Motion;
  /** The lit face inside a tile or a pearl, which some styles light in their own way. Or something that is only there while the icon plays. Or ink that stays solid when only the outlines are drawn. */
  role?: "body" | "extra" | "ink";
};

export type Drawing = {
  label: string;
  paper?: boolean;
  style?: string;
  /** Paint it in another material: the drawing is then given names in place of colours. */
  skin?: import("./skin").Skin;
  gesture?: import("./parts").Gesture;
  /** Two tone: the tints of what is only there while it plays, see `passing.ts`. */
  passing?: string;
  draw: (ink: Inks, glossy?: boolean) => Shape[];
  /** The same without any movement. Working out how an icon moves takes far longer than drawing it. */
  rest?: (ink: Inks) => Shape[];
};

export const path = (d: string, fill: string, stroke?: string, width = 2.6): Shape =>
  ({ tag: "path", attrs: { d, fill, ...(stroke && { stroke, strokeWidth: width }) } });

export const line = (d: string, stroke: string, width = 2.6) => path(d, "none", stroke, width);

export const oval = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke?: string, width = 2.6): Shape =>
  ({ tag: "ellipse", attrs: { cx, cy, rx, ry, fill, ...(stroke && { stroke, strokeWidth: width }) } });

export const dot = (x: number, y: number, r: number, fill: string) => oval(x, y, r, r, fill);

export const rect = (x: number, y: number, width: number, height: number, rx: number, fill: string, stroke?: string, weight = 2.6): Shape =>
  ({ tag: "rect", attrs: { x, y, width, height, rx, fill, ...(stroke && { stroke, strokeWidth: weight }) } });

export const group = (transform: string, ...children: Shape[]): Shape =>
  ({ tag: "g", attrs: { transform }, children });

/** The origin is in the local drawing coordinates, even inside a tilted group. */
export function move(x: number, y: number, transforms: string[], children: Shape[], duration = 540, delay = 0, end = "none"): Shape {
  const motion = { origin: `${x}px ${y}px`, transforms: ["none", ...transforms, end], duration, delay };
  return { tag: "g", attrs: {}, children, motion };
}

export const pop = (x: number, y: number, children: Shape[], delay = 0) =>
  move(x, y, ["scale(.84)", "scale(1.1)", "scale(.98)"], children, 460, delay);

export const tilt = (x: number, y: number, angle: number, children: Shape[], delay = 0) =>
  move(x, y, [`rotate(${-angle / 2}deg)`, `rotate(${angle}deg)`, `rotate(${-angle / 4}deg)`], children, 540, delay);

export const slide = (x: number, y: number, children: Shape[], delay = 0) =>
  move(32, 32, [`translate(${x}px,${y}px)`, `translate(${-x * .16}px,${-y * .16}px)`], children, 480, delay);

/** A rounded enamel tile. Keep its highlight inside the outline at small sizes. */
export function tile(x: number, y: number, w: number, h: number, r: number, p: Paint): Shape {
  return group(`translate(${x} ${y})`,
    rect(0, 0, w, h, r, p.shade, p.line),
    { ...rect(1.3, 1.3, w - 2.6, h - Math.min(6, h * .42), Math.max(r - 1, 2), p.base), role: "body" },
    line(`M4 ${Math.min(r, h / 2)} Q4 4 ${Math.max(4, r)} 4 H${Math.max(r + 1, w * .51)}`, p.light, 1.8),
  );
}

export function pearl(x: number, y: number, r: number, p: Paint): Shape {
  return group(`translate(${x} ${y})`,
    oval(0, 0, r, r, p.shade, p.line),
    { ...oval(-.4, -r * .15, r * .85, r * .74, p.base), role: "body" },
    oval(-r * .3, -r * .42, r * .27, r * .15, p.shine),
  );
}

export const allLines = ({ children, attrs }: Shape): boolean => (children ? children.every(allLines) : attrs.fill === "none");

export const outline = (d: string, p: Paint, width = 2.6) => path(d, p.base, p.line, width);

/** Tells the two tone style about a part and all that is in it. */
export const inTone = (flat: NonNullable<Shape["flat"]>, shape: Shape): Shape =>
  shape.children ? { ...shape, children: shape.children.map((child) => inTone(flat, child)) } : { ...shape, flat: { ...flat, ...shape.flat } };
