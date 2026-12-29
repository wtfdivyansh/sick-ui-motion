import type { Shape } from "./drawing";
import { reach } from "./geometry";

/** The silhouette wavers at a coarser scale than the pigment. Mask the wash
 * back to the ink so even standalone files have a transparent background. */
export function onPaper(id: string, drawing: Shape[]): Shape[] {
  const filter: Shape = {
    tag: "filter",
    attrs: { id, colorInterpolationFilters: "sRGB", ...reach(drawing, 10) },
    children: [
      { tag: "feTurbulence", attrs: { type: "fractalNoise", baseFrequency: ".32", numOctaves: 3, seed: 17, result: "tooth" } },
      { tag: "feDisplacementMap", attrs: { in: "SourceGraphic", in2: "tooth", scale: .94, xChannelSelector: "R", yChannelSelector: "G", result: "ink" } },
      { tag: "feTurbulence", attrs: { type: "fractalNoise", baseFrequency: ".95", numOctaves: 3, seed: 7 } },
      { tag: "feColorMatrix", attrs: { values: ".3 .6 .1 0 0  .3 .6 .1 0 0  .3 .6 .1 0 0  0 0 0 0 1", result: "paper" } },
      { tag: "feComposite", attrs: { in: "ink", in2: "paper", operator: "arithmetic", k2: .97, k3: .215, k4: -.083 } },
      { tag: "feComposite", attrs: { in2: "ink", operator: "in" } },
    ],
  };
  return [filter, { tag: "g", attrs: { filter: `url(#${id})` }, children: drawing }];
}
