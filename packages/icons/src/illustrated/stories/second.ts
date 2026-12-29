import type { Score } from "../score";
import { player } from "./player";
import { signs } from "./signs";

/** The plain signs, and the player buttons. */
export const second: Record<string, Score> = { ...signs, ...player };
