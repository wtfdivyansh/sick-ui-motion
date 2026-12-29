import type { Extra } from "./acting";
import type { Inks } from "./ink";
import { eased, type Frame, type Score, type Track } from "./score";
import { zest } from "./stories/post";

/**
 * A score written as cues, for motion that needs no rule of its own.
 *
 *   told(900, { "0 1": "@32,56 0 | 120 h.9 | 300 y-8 r6 out | 520 bounce" })
 *
 * Each cue is a time and where the part is by then; anything left out is at rest.
 *   x y  how far it has moved     r  how far it is turned     z w h  its size, width and height     k  how far it leans
 *   s  how visible it is          d  how much of its line is drawn
 * A cue ends with how it gets there: in, out, even, cut (at once), bounce (past it and back), or hop9 (through the air, 9 high).
 * `all` is the whole drawing. Extras are a, b, c, and are only there between their first cue and their last.
 */
type Values = { x: number; y: number; r: number; w: number; h: number; k: number; s: number; d: number };
type Cue = { at: number; to: Values; ease: string; hop: number };
const still: Values = { x: 0, y: 0, r: 0, w: 1, h: 1, k: 0, s: 1, d: 1 };
const names = Object.keys(still) as (keyof Values)[];

function read(line: string): { pivot?: [number, number]; cues: Cue[] } {
  const [, spot, rest] = /^(?:@(-?[\d.]+,-?[\d.]+)\s+)?([\s\S]*)$/.exec(line.trim())!;
  const cues = rest.split("|").map((part): Cue => {
    const [at, ...words] = part.trim().split(/\s+/), to = { ...still };
    let ease = "both", hop = 0;
    for (const word of words) {
      const [, name, n] = /^([a-z]+)(-?[\d.]*)$/.exec(word) ?? [];
      if (name === "hop") [ease, hop] = ["even", Number(n || 8)];
      else if (name === "z") to.w = to.h = Number(n);
      else if (name in still && n) to[name as keyof Values] = Number(n);
      else if (/^(in|out|even|cut|both|bounce)$/.test(name)) ease = name;
      else throw new Error(`Cannot read "${word}" in "${line}"`);
    }
    return { at: Number(at), to, ease, hop };
  });
  return { pivot: spot?.split(",").map(Number) as [number, number] | undefined, cues };
}

function track(line: string, z: number, extra: boolean): Track {
  const { pivot, cues } = read(line), last = cues.at(-1)!;
  const frame = ({ x, y, r, w, h, k, s, d }: Values): Frame => ({ x, y, turn: r, wide: Math.max(0.001, w), tall: Math.max(0.001, h), skew: k, seen: s, ...(line.match(/\bd[\d.]/) && { drawn: d }) });
  return {
    pivot,
    at: (ms) => {
      if (extra && (ms < cues[0].at || ms >= last.at)) return { ...frame(ms < cues[0].at ? cues[0].to : last.to), seen: 0 };
      const i = cues.findIndex((cue) => cue.at > ms);
      if (i < 0) return frame(last.to);
      if (!i) return frame(cues[0].at ? still : cues[0].to);
      const a = cues[i - 1], b = cues[i], u = (ms - a.at) / (b.at - a.at);
      const t = b.ease === "cut" ? 1 : b.ease === "bounce" ? 1 - Math.exp(-5.2 * u) * Math.cos(3 * Math.PI * u) * (1 - u * u) - (z - 1) * Math.exp(-5.2 * u) * Math.sin(3 * Math.PI * u) * 0.5 : eased[b.ease as "both"](u);
      const now = Object.fromEntries(names.map((name) => [name, a.to[name] + (b.to[name] - a.to[name]) * (name === "s" || name === "d" ? Math.min(1, Math.max(0, t)) : t)])) as Values;
      now.y -= b.hop * z * 4 * u * (1 - u);
      return frame(now);
    },
  };
}

export function told(ms: number, lines: Record<string, string>, cast?: (p: Inks) => Extra[], more?: (z: number) => Record<string, Track>): Score {
  return {
    ms,
    cast,
    tracks: (how) => ({ ...Object.fromEntries(Object.entries(lines).flatMap(([who, line]) => who.split(" ").map((name) => [name, track(line, zest[how], /^[a-h]$/.test(name))]))), ...more?.(zest[how]) }),
  };
}
