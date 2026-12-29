import { ownNames } from "./own-names";
import type { IconStyle } from "./illustrated/styles";
import { presetKey, themeTones, type PaletteChoice, type Tone } from "./pixel/palettes";

/** The colours an icon can start out in. The first few are also the quick ones to change every icon to. */
export const accents = {
  blue: "#3b8bfd",
  violet: "#8b5cf6",
  pink: "#ee4d9b",
  red: "#f0483e",
  orange: "#fb7a1e",
  amber: "#f7ab1b",
  green: "#22b95f",
  teal: "#12b5b0",
  indigo: "#5b6cf9",
  slate: "#64748b",
  ink: "#33353d",
} satisfies Record<string, Tone>;

export { themeTones };

export const mixedHues = ["Blue", "Violet", "Pink", "Orange", "Green"] as const;
export type QuickTheme = "Mixed" | keyof typeof themeTones;
export const quickThemes: QuickTheme[] = ["Mixed", ...mixedHues, "Slate", "Ink"];
export type IconColour = PaletteChoice | "own" | QuickTheme;
export const isQuickTheme = (value: string): value is QuickTheme => value === "Mixed" || Object.hasOwn(themeTones, value);

// Keep related colours together, independent of search results and sorting.
const mixed = {
  blue: "Blue", indigo: "Blue", violet: "Violet", pink: "Pink", red: "Pink",
  amber: "Orange", orange: "Orange", green: "Green", teal: "Green",
} satisfies Record<keyof typeof ownNames, (typeof mixedHues)[number]>;

const own = new Map(
  Object.entries(ownNames).flatMap(([accent, names]) => names.split(" ").map((name) => [name, accent as keyof typeof ownNames] as const))
);

/** The real palette for one icon. Company logos have no colour of their own to change, so they stay as they are. Toys come in several colours at once. */
export function colourOf(name: string, colour: IconColour, style?: IconStyle, dark = false, outlined = false): PaletteChoice {
  if (colour === "own" || colour === "Mixed") {
    const accent = own.get(name);
    if (colour === "own") return style === "toy" || !accent ? "natural" : accents[accent];
    if (!accent && name.endsWith("logo")) return "natural";
    // New artwork can appear before its own colour has been assigned.
    colour = accent ? mixed[accent] : mixedHues[name.length % mixedHues.length];
  }
  // Sticker outlines always sit on white paper.
  return isQuickTheme(colour) ? presetKey(colour, outlined, dark && style !== "sticker") : colour;
}
