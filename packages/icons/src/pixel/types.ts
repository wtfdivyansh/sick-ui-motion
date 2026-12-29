export type Material =
  | "ruby" | "gold" | "copper" | "clay" | "bone" | "steel" | "paper" | "gem" | "sapphire" | "amethyst" | "leaf" | "pink"
  | "coal" | "land" | "trim";

/** One material and a grid of tones: 2 shadow, 3 base, 4 light, 5 bright, 6 spark, "." empty. */
export type Part = {
  /** Its material. */
  m: Material;
  x: number;
  y: number;
  g: string[];
  /** Without an outline. Outlines (tones 0 and 1) are worked out from the shape. */
  bare?: boolean;
  /** Thin, and with nothing behind it, so a dark tone would be lost on a dark page. Found by `alone`. */
  lone?: boolean;
  /** Cut off at the edge of the canvas, for things that leave through it. */
  clip?: boolean;
};

/** What a part does in one step: any of its own values, plus a move in whole cells. */
export type Pose = Partial<Part> & {
  dx?: number;
  dy?: number;
  /** Cells the bottom row is pushed sideways. */
  skew?: number;
  /** The diagonal a glint sits on. */
  shine?: number;
  /** All white for a moment, the flash of a hit. */
  white?: boolean;
  /** How much of it is there, 0 to 1. Cells go in a checked order, the way old games faded. */
  fade?: number;
};

/** Poses by part name. "all" moves the whole icon. */
export type Poses = Record<string, Pose>;

/** Milliseconds, then the poses held for that long. */
export type Step = [ms: number, poses: Poses];

export type IconArt = { label: string; parts: Record<string, Part>; play: Step[] };
export type IconSet = Record<string, IconArt>;
