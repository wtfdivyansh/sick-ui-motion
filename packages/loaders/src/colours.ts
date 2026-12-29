import type { Look } from "./engine/play";
import type { LoaderEntry } from "./gallery";

/** Ready-made palettes: five colours each, the two that matter most first. They are the same on a light and on a dark page. */
export const palettes = {
  warm: { name: "Warm ink", colours: ["currentColor", "#8f8a85", "#ef551a", "#b0a9a2", "#75706b"] },
  platinum: { name: "Platinum", colours: ["#6f7f95", "#b3bfce", "#8f9db0", "#566479", "#a3aebd"] },
  titanium: { name: "Titanium", colours: ["#a8937a", "#5f7d8e", "#c2b4a0", "#7f95a2", "#8a7966"] },
  obsidian: { name: "Obsidian", colours: ["#6c6880", "#a08be6", "#8a84a6", "#5c5488", "#b8aee0"] },
  pearl: { name: "Pearl", colours: ["#a193cf", "#dba3c0", "#8fb8cc", "#7f86bd", "#c3b3e0"] },
  champagne: { name: "Champagne", colours: ["#a5835f", "#d8bd98", "#8b7058", "#c9a58c", "#bfa98a"] },
  espresso: { name: "Espresso", colours: ["#85573c", "#c9a27e", "#a67552", "#70503f", "#d6b898"] },
  porcelain: { name: "Porcelain", colours: ["#3f6fbd", "#93b7e3", "#6a95d4", "#35599a", "#b0c8e6"] },
  midnight: { name: "Midnight", colours: ["#5064d8", "#a5b4f5", "#6f82ea", "#4150b0", "#8c9cf0"] },
  bordeaux: { name: "Bordeaux", colours: ["#b02e50", "#e59aab", "#c95672", "#8a2340", "#eab3bf"] },
  night: { name: "Ink and blue", colours: ["currentColor", "#3a7ff6", "#8a8681", "#7fa5f2", "#6b6762"] },
  text: { name: "Text colour", colours: ["currentColor", "#8a8a8a"] },
  blush: { name: "Blush", colours: ["#e0849b", "#937c82", "#f0aebd", "#b9626f", "#b5a2a6"] },
  lilac: { name: "Lilac", colours: ["#a88ff0", "#6a54c9", "#bfb0f0", "#8672dc", "#9dbbea"] },
  sage: { name: "Sage", colours: ["#7f9e8c", "#cf9176", "#a3bcab", "#5f7f6d", "#dbb29f"] },
  matcha: { name: "Matcha", colours: ["#7da548", "#55713a", "#a9c77f", "#678d3a", "#c0d3a0"] },
  peony: { name: "Peony", colours: ["#ec6393", "#54b17f", "#e993af", "#3a956a", "#93bda1"] },
  orchid: { name: "Orchid", colours: ["#b44fcb", "#e3a0e4", "#8a4bab", "#cf79db", "#d9b3e6"] },
  dusk: { name: "Dusk", colours: ["#7569d7", "#e88774", "#9679df", "#d4739c", "#e09f88"] },
  clay: { name: "Terracotta", colours: ["#d17257", "#6c92a2", "#e0977b", "#b45d41", "#719ba8"] },
  denim: { name: "Denim", colours: ["#6187b7", "#c99a76", "#87a7cf", "#4d71a0", "#caaa8f"] },
  fjord: { name: "Fjord", colours: ["#3c8292", "#98c3c7", "#5b9fac", "#2f6a78", "#b0cfd1"] },
  candy: { name: "Blue and pink", colours: ["#4283ff", "#f65090", "#15b99a", "#966afe", "#f57148"] },
  meadow: { name: "Violet and green", colours: ["#8367fd", "#1cb881", "#399cf5", "#f15ba7", "#93b836"] },
  sky: { name: "Blue and sky", colours: ["#3e76fe", "#3bb6e4", "#7a6ffe", "#10c4a6", "#8aa1f5"] },
  cobalt: { name: "Cobalt", colours: ["#2a67f8", "#868689", "#6b90fe", "#2c5ee1", "#98aef5"] },
  lagoon: { name: "Lagoon", colours: ["#0bb4a3", "#3a77e2", "#4dc4b2", "#1793c6", "#66a1fe"] },
  aurora: { name: "Aurora", colours: ["#06be8a", "#d85abc", "#479fe6", "#9272f9", "#90c342"] },
  nebula: { name: "Nebula", colours: ["#855af5", "#eb5aaa", "#497cf9", "#bb5ce8", "#ef7e8e"] },
  ultraviolet: { name: "Ultraviolet", colours: ["#6e60fd", "#10beca", "#a37ffd", "#6541ef", "#58c3d2"] },
  miami: { name: "Miami", colours: ["#f84498", "#02bdb7", "#f582b6", "#a361fa", "#5ac4c9"] },
  ember: { name: "Ember", colours: ["#f15b33", "#8f8682", "#f5855a", "#cc4a20", "#998880"] },
  signal: { name: "Signal red", colours: ["#f24143", "#868689", "#fb7279", "#c6323b", "#8f8f99"] },
  volt: { name: "Volt", colours: ["#93c01a", "#808680", "#b0d84a", "#6f9614", "#a2a89f"] },
  terminal: { name: "Terminal", colours: ["#17b866", "#7fd3a4", "#0e8d4d", "#4cc588", "#a0ddb9"] },
} satisfies Record<string, { name: string; colours: string[] }>;
export type PaletteKey = keyof typeof palettes;
export const paletteKeys = Object.keys(palettes) as PaletteKey[];
export const isPalette = (value: string): value is PaletteKey => Object.hasOwn(palettes, value);

/** What the text around it looks like, where a real colour is needed. */
export const INK = { light: "#1c1c1c", dark: "#fafafa" };
/** Each loader in the colours it was drawn in, a palette for all, or colours of your own. */
export type LoaderColours = "own" | PaletteKey | string[];

/** The colours behind a choice. */
export function paletteOf(colours: LoaderColours, ink?: boolean): string[] {
  if (Array.isArray(colours)) return colours;
  // Those made for one ink stay in it, without the grey that keeps two colours apart.
  if (ink && (colours === "own" || colours === "text")) return ["currentColor"];
  return palettes[colours === "own" ? "candy" : colours].colours;
}

/** The colours a loader gets, and no more than it draws with. */
export const coloursOf = (entry: LoaderEntry, colours: LoaderColours): Look["colors"] => paletteOf(colours, entry.ink).slice(0, entry.colours);

/** `count` of them, starting over when there are fewer. */
export function slotsOf(colours: LoaderColours, count: number, ink?: boolean): string[] {
  const list = paletteOf(colours, ink);
  return Array.from({ length: count }, (_, i) => list[i % list.length]);
}

/** The same with a real colour for the one of the text, for a picker. */
export const hexes = (colours: LoaderColours, dark: boolean, count: number): string[] => slotsOf(colours, count).map((colour) => (colour === "currentColor" ? INK[dark ? "dark" : "light"] : colour));

export const themeName = (colours: LoaderColours) => (Array.isArray(colours) ? "Custom" : colours === "own" ? "Own colours" : palettes[colours].name);
