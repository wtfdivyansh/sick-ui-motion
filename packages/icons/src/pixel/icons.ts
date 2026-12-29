import { arrows } from "./art/arrows";
import { data } from "./art/data";
import { security } from "./art/security";
import { network } from "./art/network";
import { sounds } from "./art/sounds";
import { clever } from "./art/clever";
import { papers } from "./art/papers";
import { layout } from "./art/layout";
import { people } from "./art/people";
import { business } from "./art/business";
import { talk } from "./art/talk";
import { coding } from "./art/coding";
import { agents } from "./art/agents";
import { making } from "./art/making";
import { models } from "./art/models";
import { asking } from "./art/asking";
import { freshSprites } from "../fresh";
import { states } from "./art/states";
import { things } from "./art/things";
import { mixed } from "./art/mixed";
import { organize } from "./art/organize";
import { editing } from "./art/editing";
import { social } from "./art/social";
import { utilities } from "./art/utilities";
import { daily } from "./art/daily";
import { studio } from "./art/studio";
import { actions } from "./art/actions";
import { ai as aiFirst } from "./art/ai";
import { aiMore } from "./art/ai-more";
import { arcade } from "./art/arcade";
import { basics } from "./art/basics";
import { everyday } from "./art/everyday";
import { finance } from "./art/finance";
import { life as lifeFirst } from "./art/life";
import { lifeMore } from "./art/life-more";
import { nature } from "./art/nature";
import { space } from "./art/space";
import type { Sprite } from "./art/kit";
import type { IconSet } from "./types";

const ai: IconSet = { ...aiFirst, ...aiMore };
const life: IconSet = { ...lifeFirst, ...lifeMore };

export const iconSets = {
  basics: { name: "Basics", icons: basics },
  everyday: { name: "Everyday", icons: everyday },
  ai: { name: "AI", icons: ai },
  life: { name: "Life", icons: life },
  nature: { name: "Nature", icons: nature },
  space: { name: "Space", icons: space },
  arcade: { name: "Arcade", icons: arcade },
  finance: { name: "Finance", icons: finance },
} satisfies Record<string, { name: string; icons: IconSet }>;

export type IconSetName = keyof typeof iconSets;

export const pixelIcons: IconSet = Object.assign({}, ...Object.values(iconSets).map(set => set.icons));

/** Drawn for subjects that take their name from the gallery. */
export const sprites: Record<string, Sprite> = { ...actions, ...studio, ...daily, ...mixed, ...organize, ...social, ...editing, ...utilities, ...arrows, ...states, ...security, ...network, ...sounds, ...clever, ...papers, ...layout, ...people, ...business, ...talk, ...coding, ...agents, ...making, ...models, ...asking, ...things, ...data, ...freshSprites };
