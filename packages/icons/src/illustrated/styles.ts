import { passing } from "./passing";
import { bare, perform, reboil, type Manner } from "./acting";
import { group, type Drawing, type Shape } from "./drawing";
import type { Inks } from "./ink";
import { atRest, direct } from "./score";
import { stories } from "./stories";

export const styles = { extra: "Extra premium", premium: "Premium", sticker: "Sticker", twotone: "Two tone", jelly: "Jelly", toy: "Toy", glossy: "Glossy", sketch: "Sketch", scribble: "Scribble", pixel: "Pixel" };
export type IconStyle = keyof typeof styles;
export const styleNames = Object.keys(styles) as IconStyle[];

export function isStyle(value: string | null): value is IconStyle {
  return !!value && Object.hasOwn(styles, value);
}

/** Jelly, Toy and Scribble act like the style they are closest to, each at its own pace. */
const actsLike = (style: Exclude<IconStyle, "pixel">): [manner: Manner, pace: number] => (style === "jelly" ? ["glossy", 1.1] : style === "toy" ? ["sticker", 0.94] : style === "scribble" ? ["sketch", 0.92] : [style, 1]);
const paced = (shapes: Shape[], by: number): Shape[] =>
  by === 1
    ? shapes
    : shapes.map((shape) => ({
        ...shape,
        ...(shape.children && { children: paced(shape.children, by) }),
        ...(shape.motion && { motion: { ...shape.motion, duration: Math.round(shape.motion.duration * by), delay: Math.round(shape.motion.delay * by) } }),
      }));

const seedOf = (name: string) => [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);

export function styledDrawing(name: string, base: Drawing, style: Exclude<IconStyle, "pixel">): Drawing {
  const paper = style === "sketch";
  const [manner, pace] = actsLike(style), drawn = paper || style === "scribble";
  // The felt-tip originals use denim and rose. Their polished versions
  // have a bolder outline, cool enamel and extra specular highlights.
  const coloursOf = (ink: Inks) => (!paper && base.paper ? { ...ink, denim: ink.sky, rose: ink.red, sun: ink.gold } : ink);
  const seated = (shapes: Shape[]) => (!drawn || (paper && base.paper) ? shapes : [group("translate(32 33) scale(.94) translate(-32 -32)", ...shapes)]);
  return {
    label: base.label,
    paper,
    style,
    ...(style !== "sketch" && style !== "glossy" && { skin: style }),
    ...(style === "twotone" && passing[name] && { passing: passing[name] }),
    rest(ink) {
      const parts = base.draw(coloursOf(ink), !paper), story = stories[name];
      return seated(typeof story === "object" && "tracks" in story ? atRest(parts, story, manner) : parts.map(bare));
    },
    draw(ink) {
      const colours = coloursOf(ink);
      const parts = base.draw(colours, !paper);
      const story = stories[name];
      const cast = typeof story === "string" ? undefined : story.cast?.(colours);
      const { shapes, length } =
        typeof story === "object" && "tracks" in story ? direct(parts, story, manner, cast) : perform(parts, typeof story === "string" ? story : story.play, manner, cast);
      return seated(paced(drawn ? reboil(shapes, length, seedOf(name) + (paper ? 0 : 2), typeof story === "object" && "loop" in story && story.loop) : shapes, pace));
    },
  };
}
