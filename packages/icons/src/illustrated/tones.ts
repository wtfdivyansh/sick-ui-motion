import { blend, surfaces, type Hue } from "./skin";
import type { PaletteChoice } from "../pixel/palettes";

/** Five tones of one colour, from the palest to the darkest. */
export type Five = { pale: string; light: string; base: string; deep: string; dark: string };

const natural: Partial<Record<Hue, Five>> = {
  blue: { pale: "#e0edff", light: "#a5ccff", base: "#3b8bff", deep: "#1259d6", dark: "#0a2f80" },
  violet: { pale: "#ece6ff", light: "#c4b1ff", base: "#8b5cf6", deep: "#5b2fd0", dark: "#33167f" },
  green: { pale: "#d9f7e4", light: "#93e2b1", base: "#22b866", deep: "#0c7d43", dark: "#064526" },
  red: { pale: "#ffe5e5", light: "#ffb1b0", base: "#f04444", deep: "#b91c28", dark: "#6d0c17" },
  sky: { pale: "#d5f6f4", light: "#8fe0db", base: "#14b3ae", deep: "#0a7776", dark: "#054343" },
  denim: { pale: "#d5f6f4", light: "#8fe0db", base: "#14b3ae", deep: "#0a7776", dark: "#054343" },
  paper: { pale: "#ffffff", light: "#ffffff", base: "#e6eaf2", deep: "#929cb0", dark: "#4c5468" },
  slate: { pale: "#e6e7ec", light: "#a4a7b3", base: "#6a6d7a", deep: "#484a56", dark: "#26272e" },
};

export function tonesOf(hue: Hue, palette: PaletteChoice): Five {
  const known = palette === "natural" && natural[hue];
  if (known) return known;
  const { top, mid, low, rim, mark } = surfaces("premium", palette)[hue];
  if (hue === "paper") return { pale: blend(top, "#ffffff", 0.6), light: top, base: blend(mid, low, 0.15), deep: blend(low, mark, 0.55), dark: mark };
  return { pale: blend(top, "#ffffff", 0.74), light: top, base: blend(mid, low, 0.15), deep: blend(rim, low, 0.22), dark: palette === "natural" ? blend(rim, "#000000", 0.35) : blend(rim, mark, 0.75) };
}
