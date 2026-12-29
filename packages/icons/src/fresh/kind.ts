import type { Drawing } from "../illustrated/drawing";
import type { Score } from "../illustrated/score";
import type { Act } from "../pixel/act";
import type { Part } from "../pixel/types";

/** One icon in one place: how it is drawn and moves, and the same for its pixel version. */
export type Fresh = { label: string; draw: Drawing["draw"]; score: Score; art: Record<string, Part>; act: Act };
export type FreshSet = Record<string, Fresh>;
