import { arrows } from "./arrows";
import { data } from "./data";
import { security } from "./security";
import { network } from "./network";
import { sounds } from "./sounds";
import { clever } from "./clever";
import { papers } from "./papers";
import { layout } from "./layout";
import { people } from "./people";
import { business } from "./business";
import { talk } from "./talk";
import { coding } from "./coding";
import { agents } from "./agents";
import { making } from "./making";
import { models } from "./models";
import { asking } from "./asking";
import { brands } from "./brands";
import { freshDrawings } from "../fresh";
import { states } from "./states";
import { things } from "./things";
import { organize } from "./organize";
import { social } from "./social";
import { editing } from "./editing";
import { utilities } from "./utilities";
import { studio } from "./studio";
import { daily } from "./daily";
import { collections } from "./collections";
import { essentials } from "./essentials";
import { intelligence } from "./intelligence";
import { living } from "./living";
import { pixelIcons } from "../pixel/icons";
import { styledDrawing, type IconStyle } from "./styles";
import { account } from "./account";
import { controls } from "./controls";
import { files } from "./files";
import { glass } from "./glass";
import { marker } from "./marker";
import { media } from "./media";
import { navigation } from "./navigation";
import { sketch } from "./sketch";
import type { Drawing } from "./drawing";

export const actions = { ...files, ...account, ...controls, ...navigation, ...media };
const motifs = { ...essentials, ...intelligence, ...living, ...collections };
const previous = Object.fromEntries(
  Object.entries(pixelIcons).map(([name, art]) => [name, { label: art.label, draw: motifs[name] }])
);
/** What websites and apps reach for most often. */
export const web = { ...arrows, ...states, ...security, ...network, ...sounds, ...clever, ...papers, ...layout, ...people, ...business, ...talk, ...coding, ...agents, ...making, ...models, ...asking, ...brands, ...things, ...data, ...freshDrawings };
export const general = { ...organize, ...social, ...editing, ...utilities };
export const originals: Record<string, Drawing> = { ...actions, ...glass, ...marker, ...sketch, ...studio, ...daily, ...general, ...web };
export const drawings: Record<string, Drawing> = { ...originals, ...previous };

function version(style: Exclude<IconStyle, "pixel">) {
  return Object.fromEntries(Object.entries(drawings).map(([name, art]) => [name, styledDrawing(name, art, style)]));
}

export const versions = { extra: version("extra"), premium: version("premium"), sticker: version("sticker"), twotone: version("twotone"), jelly: version("jelly"), toy: version("toy"), scribble: version("scribble"), sketch: version("sketch"), glossy: version("glossy") };
export { glass, marker, sketch, studio, daily, organize, social, editing, utilities };
