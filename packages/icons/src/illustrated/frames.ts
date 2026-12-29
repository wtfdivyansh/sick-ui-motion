import { STRAIGHT } from "./curves";
import type { Motion } from "./drawing";

export const easing = "cubic-bezier(.34,.02,.24,1)";

export function framesFor(motion: Motion) {
  const { transforms, offsets, dash, opacity, bends, linear, eases, curves } = motion;
  const count = offsets?.length ?? transforms.length;
  return Array.from({ length: count }, (_, i) => ({
    offset: offsets?.[i] ?? i / (count - 1),
    easing: eases?.[i] ?? (curves?.[i] && curves[i] !== STRAIGHT ? `cubic-bezier(${curves[i]})` : linear ? "linear" : easing),
    transformOrigin: motion.origin,
    ...(transforms[i] && { transform: transforms[i] }),
    ...(dash && { strokeDashoffset: dash[i] }),
    ...(opacity && { opacity: opacity[i] }),
    ...(bends && { d: `path("${bends[i]}")` }),
  }));
}

/** The same speeds for an <animate>. */
export const splines = (curves: Motion["curves"]): Record<string, string> => (curves?.some((curve) => curve !== STRAIGHT) ? { calcMode: "spline", keySplines: curves.map((curve) => curve.join(" ").replace(/(^| )0\./g, "$1.")).join(";") } : {});
