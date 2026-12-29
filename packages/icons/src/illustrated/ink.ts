import { paletteFor, type PaletteChoice } from "../pixel/palettes";
import type { Material } from "../pixel/types";

export type Paint = { line: string; shade: string; base: string; light: string; shine: string };

function paint(line: string, shade: string, base: string, light: string, shine = "#ffffff"): Paint {
  return { line, shade, base, light, shine };
}

// Hue-matched outlines, with separate washes for the light and shaded edges.
const natural = {
  blue: paint("#30569a", "#5088dc", "#77b9ff", "#bfe8ff"),
  sky: paint("#397989", "#50b3c6", "#87dce6", "#d4faf9"),
  violet: paint("#62479d", "#8666d5", "#b397fa", "#e2d5ff"),
  red: paint("#ad394f", "#e45166", "#ff8086", "#ffd1cc"),
  rose: paint("#b84260", "#d94768", "#f47c94", "#ffb4bc"),
  green: paint("#267661", "#3eb181", "#76dc9d", "#c5ffd2"),
  gold: paint("#ae6521", "#ec9c32", "#ffce56", "#fff0a1"),
  paper: paint("#465478", "#abbcdc", "#e4eeff", "#fbfdff"),
  slate: paint("#33385a", "#545e87", "#828fb6", "#ccd6f4"),
  lime: paint("#416c3c", "#5c9752", "#91d674", "#c6f7a4", "#f6ffe7"),
  mint: paint("#527b4a", "#98c991", "#c6e9b5", "#e7ffd9", "#fbfff0"),
  sun: paint("#e19b2b", "#ffbc25", "#ffda49", "#ffe991", "#fffbcd"),
  denim: paint("#427d93", "#70b6cc", "#9ed8e8", "#d8eff3"),
};

export type Inks = typeof natural;
const materials: Record<keyof Inks, Material> = {
  blue: "sapphire",
  sky: "gem",
  violet: "amethyst",
  red: "ruby",
  rose: "pink",
  green: "leaf",
  gold: "gold",
  paper: "paper",
  slate: "coal",
  lime: "leaf",
  mint: "bone",
  sun: "trim",
  denim: "gem",
};

// Felt-tip colours, with a darker pass of each pen along the edges.
const sketch = {
  ...natural,
  rose: paint("#be4561", "#db3e61", "#f77793", "#ffa8b9", "#ffdae0"),
  sun: paint("#efa927", "#fbbb1d", "#ffcf27", "#ffe170", "#fff6c6"),
  denim: paint("#4b8ca4", "#78b4cc", "#9dd2e3", "#c6e2f0", "#e6f3fa"),
  paper: paint("#9299ad", "#c0c8d5", "#f9f8f4", "#fffdf3"),
  slate: paint("#513c46", "#64474e", "#75535e", "#d39ca1"),
};

export function inks(palette: PaletteChoice, paper = false): Inks {
  if (palette === "natural")
    return paper
      ? {
          ...sketch,
          red: sketch.rose,
          gold: { ...sketch.sun, line: "#cd8029" },
          blue: sketch.denim,
          sky: sketch.denim,
          violet: sketch.rose,
          green: paint("#388479", "#64ad94", "#91d4ac", "#c8efd2"),
          lime: sketch.denim,
          mint: sketch.paper,
        }
      : natural;
  const { ramps } = paletteFor(palette);
  return Object.fromEntries(
    Object.entries(materials).map(([key, material]) => {
      const ramp = ramps[material];
      return [key, paint(ramp[0], ramp[2], ramp[4], ramp[5], ramp[6])];
    })
  ) as Inks;
}
