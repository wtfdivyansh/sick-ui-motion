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
