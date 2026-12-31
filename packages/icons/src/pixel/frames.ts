import { stage, type Staged } from "./act";
import { loaders } from "../fresh/loaders";
import { acts } from "./acts";
import { alone, coloured, draw, shared } from "./draw";
import { pixelIcons } from "./icons";
import { apart, paletteFor, type PaletteChoice, type Ramps } from "./palettes";
import { sprites } from "./sprites";
import type { Material } from "./types";

const kept = new Map<string, Staged>();

/** An icon's parts and steps, worked out the first time it is asked for. */
export function artOf(name: string): Staged {
  const known = kept.get(name);
  if (known) return known;
  const base = pixelIcons[name] ?? sprites[name];
  const staged = acts[name] ? stage(base.parts, acts[name]) : base;
  const art = { ...staged, parts: alone(staged.parts) };
  kept.set(name, art);
  return art;
}

/** The colours of one pixel icon, kept apart when they all come from one. */
export function pixelRamps(name: string, choice: PaletteChoice): Ramps {
  const sizes = new Map<Material, number>();
  for (const { m, g } of Object.values(artOf(name).parts)) sizes.set(m, (sizes.get(m) ?? 0) + g.join("").replaceAll(".", "").length);
  return paletteFor(apart(choice, sizes)).ramps;
}

/** Both the player and the exported files use -1 for the resting pose. */
export const pixelLayers = (name: string, step: number, ramps: Ramps, outlined = false) => draw(artOf(name), artOf(name).play[step]?.[1] ?? {}, ramps, outlined);
/** The resting pose and every step after it, with what never changes taken out. */
export const pixelPoses = (name: string, ramps: Ramps, outlined = false) => shared([{}, ...artOf(name).play.map(([, poses]) => poses)].map((poses) => coloured(artOf(name), poses, ramps, outlined)));
/** Loaders go round and round. */
export const isLoop = (name: string) => Object.hasOwn(loaders, name);
export const pixelTiming = (name: string): number[] => artOf(name).play.map(([ms]) => ms);
