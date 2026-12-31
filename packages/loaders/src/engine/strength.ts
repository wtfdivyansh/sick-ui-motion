import { clamp, mix, smooth } from "./maths";

/** The small-size contrast adjustment is shared by the SVG and raster paths. */
export const strengthAt = (size: number) => 0.5 + 0.25 * smooth(60, 26, size);
export const strengthCurve = (strength: number) => {
  const firm = clamp(strength * 4 - 2), more = clamp(strength * 4 - 3), less = clamp(1 - strength * 2);
  return (a: number) => 1 - (1 - mix(a, 1 - (1 - a) ** 2.4, firm * smooth(0.14, 0.4, a)) ** (1 + 1.6 * less)) ** (1 + 2.2 * more);
};
