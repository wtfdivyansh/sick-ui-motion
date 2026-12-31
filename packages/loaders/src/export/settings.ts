import { isPalette, type LoaderColours } from "../colours";
import type { Finish } from "../engine/paint";
import type { Curve } from "../engine/timing";
import { loaders, type LoaderEntry } from "../gallery";

export type LoaderSettings = {
  size: number;
  colours: LoaderColours;
  /** Shows the way it goes, for those that travel. */
  path: boolean;
  /** Shows the empty board behind it, for those whose board goes dark. */
  grid: boolean;
  /** The colour of what isn't lit, for boards and paths. Left out, it is a pale tone of the text. */
  rest?: string;
  /** Leaves out what isn't lit, for those that have such parts. */
  onlyLit: boolean;
  /** How long one round takes, in milliseconds. Left out, it is the time it was drawn for. */
  duration?: number;
  /** Left out, it moves as it was drawn. */
  ease?: Curve;
  bounce: number;
  blur: number;
  round: boolean;
  finish?: Finish;
  /** How solid its faint parts are, 0 to 1. At 0.5 it is as it was drawn. Left out, it goes by the size. */
  strength?: number;
  /** How far the whole loader turns in one round, in degrees. */
  rotate: number;
};

export const MIN_SIZE = 8;
export const MAX_SIZE = 512;
export const MAX_BLUR = 1.5;
/** Every loader has its own time, so a slider goes from a quarter of it to twice as long. */
export const durationsOf = ({ loader: { beat } }: LoaderEntry) => {
  const own = Math.round(beat * 1000),
    step = beat >= 5 ? 100 : own % 50 ? 10 : 50;
  return { own, step, min: Math.max(100, Math.round((own * 0.25) / step) * step), max: Math.round((own * 2) / step) * step };
};
export const defaults: LoaderSettings = { size: 64, colours: "text", path: false, grid: false, onlyLit: false, bounce: 0, blur: 1, round: false, rotate: 0 };
export const finishes = { lamps: "Phosphor", dither: "Dither", halftone: "Halftone" } satisfies Partial<Record<Finish, string>>;
const isFinish = (value: string): value is keyof typeof finishes => Object.hasOwn(finishes, value);

/** Whether what isn't lit can be left out. */
export const canHide = ({ rest }: Pick<LoaderEntry, "rest">) => rest === true;
/** Whether it has motion blur, the way it is printed now. */
export const canBlur = (entry: Pick<LoaderEntry, "blur" | "finish">, finish = entry.finish) => entry.blur === true || (entry.blur === "lamps" && finish === "lamps");
/** Only these exports need to build a background from the whole loop. */
export const needsTrack = (entry: LoaderEntry) => entry.path || (entry.grid && !entry.loader.board);
/** Whether anything in it has the colour of what isn't lit. */
export const hasRest = (entry: LoaderEntry, { path, grid, onlyLit }: Pick<LoaderSettings, "path" | "grid" | "onlyLit">) => !!((entry.rest && !(canHide(entry) && onlyLit)) || (entry.path && path) || (entry.grid && grid));

/** Its name in an install command. Whatever is not as usual is written behind it. */
export function itemName({ slug, ...entry }: LoaderEntry, { size, colours, path, grid, rest, onlyLit, duration, ease, bounce, blur, round, finish, strength, rotate }: LoaderSettings) {
  const parts = [slug, `s${size}`];
  if (Array.isArray(colours)) parts.push(`c${colours.map((colour) => (colour === "currentColor" ? "text" : colour.replace("#", ""))).join("-")}`);
  else if (colours !== defaults.colours) parts.push(colours);
  if (entry.path && path) parts.push("path");
  if (entry.grid && grid) parts.push("grid");
  if (hasRest({ slug, ...entry }, { path, grid, onlyLit }) && rest) parts.push(rest.replace("#", "r"));
  if (canHide(entry) && onlyLit) parts.push("lit");
  if (duration) parts.push(`t${duration}`);
  if (ease) parts.push(`e${ease.map((value) => Math.round(value * 100)).join(".")}`);
  if (entry.bounce && bounce) parts.push(`bounce${Math.round(bounce * 100)}`);
  if (canBlur(entry, finish) && blur !== 1) parts.push(`b${Math.round(blur * 100)}`);
  if (entry.round && round) parts.push("round");
  if (entry.finish && finish && finish !== entry.finish) parts.push(finish);
  if (strength !== undefined) parts.push(`strong${Math.round(strength * 100)}`);
  if (rotate) parts.push(`turn${rotate}`);
  return parts.join("_");
}

/** The way back: a loader and its settings from the name of an item, or null if it isn't one. */
export function parseItem(name: string): { entry: LoaderEntry; settings: LoaderSettings } | null {
  const [slug, ...parts] = name.split("_");
  if (!Object.hasOwn(loaders, slug)) return null;
  const settings = { ...defaults };
  for (const part of parts) {
    const [, key, digits] = /^(s|t|b|bounce|strong|turn)(\d{1,5})$/.exec(part) ?? [];
    if (key === "s") settings.size = Number(digits);
    else if (key === "t") settings.duration = Number(digits);
    else if (key === "b") settings.blur = Number(digits) / 100;
    else if (key === "bounce") settings.bounce = Number(digits) / 100;
    else if (key === "strong") settings.strength = Number(digits) / 100;
    else if (key === "turn") settings.rotate = Number(digits);
    else if (part === "path") settings.path = true;
    else if (part === "grid") settings.grid = true;
    else if (part === "lit") settings.onlyLit = true;
    else if (part === "round") settings.round = true;
    else if (part === "own" || isPalette(part)) settings.colours = part;
    else if (isFinish(part)) settings.finish = part;
    else if (/^r[\da-f]{6}$/.test(part)) settings.rest = part.replace("r", "#");
    else if (/^c(text|[\da-f]{6})(-(text|[\da-f]{6})){0,4}$/.test(part)) settings.colours = part.slice(1).split("-").map((colour) => (colour === "text" ? "currentColor" : `#${colour}`));
    else if (/^e\d{1,3}(\.-?\d{1,3}){3}$/.test(part)) {
      const [x1, y1, x2, y2] = part.slice(1).split(".").map((value) => Number(value) / 100);
      if (x1 > 1 || x2 < 0 || x2 > 1) return null;
      settings.ease = [x1, y1, x2, y2];
    } else return null;
  }
  const { size, duration = 1000, bounce, blur, strength = 0, rotate } = settings;
  if (size < MIN_SIZE || size > MAX_SIZE || duration < 100 || bounce > 1 || blur > MAX_BLUR || strength > 1 || rotate > 360) return null;
  return { entry: loaders[slug], settings };
}
