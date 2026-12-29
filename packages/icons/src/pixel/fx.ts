import { plot } from "./art/cells";
import type { Material, Part } from "./types";

/** One drawing of an effect: the tone at a distance from its middle, in cells. */
type Drawn = (u: number, v: number, size: number) => number | false;
type Effect = { m: Material; size: number; behind?: boolean; frames: Drawn[] };

const far = Math.hypot;
const blob = (u: number, v: number, x: number, y: number, r: number) => far(u - x, v - y) <= r;
const cross = (u: number, v: number, r: number) => (u === 0 && Math.abs(v) <= r) || (v === 0 && Math.abs(u) <= r);
const star = (u: number, v: number, r: number) => cross(u, v, r) || (Math.abs(u) === Math.abs(v) && Math.abs(u) <= Math.round(r * 0.6));
const pairs = (list: number[][]) => (tone: number): Drawn => (u, v) => list.some(([x, y]) => x === u && y === v) && tone;
const lumps = (u: number, v: number, r: number) => far(u, v) <= r + 0.7 * Math.cos(5 * Math.atan2(v, u));
const two = (u: number, v: number, x: number, y: number, r: number) => blob(u, v, x, y, r) || blob(u, v, -x, y, r);
const wind = (dx: number, dy: number): Drawn[] =>
  [[0, 3], [1, 5], [3, 6], [5, 6]].map(([from, to], i): Drawn => (u, v, size) => {
    // three streaks left behind, the middle one longest, each shrinking towards where it was going
    const along = -(u * dx + v * dy), side = u * dy + v * dx;
    const row = [-size, 0, size].indexOf(side);
    return row >= 0 && along >= from + (row === 1 ? 0 : 1) && along <= to - (row === 1 ? 0 : 1) && (i < 2 ? 4 : 3);
  });

/** Drawn the way games draw them: a solid flash first, then it hollows out, then only its rim is left in pieces. */
export const effects: Record<string, Effect> = {
  hit: { m: "gold", size: 4, frames: [
    (u, v) => far(u, v) <= 1.5 && 6,
    (u, v, r) => (far(u, v) <= 2 ? 6 : star(u, v, r) && 5),
    (u, v, r) => far(u, v) > 1.6 && star(u, v, r) && 4,
    (u, v, r) => far(u, v) >= r - 1 && cross(u, v, r) && 3,
  ] },
  boom: { m: "gold", size: 5, frames: [
    (u, v, r) => far(u, v) <= r * 0.5 && 6,
    (u, v, r) => (far(u, v) <= r * 0.6 ? 6 : lumps(u, v, r * 0.9) && 5),
    (u, v, r) => far(u, v) > r * 0.4 && lumps(u, v, r) && (far(u, v) < r * 0.75 ? 4 : 2),
    (u, v, r) => far(u, v) > r * 0.8 && lumps(u, v, r + 0.6) && (u + v) % 2 === 0 && 2,
    (u, v, r) => far(u, v) > r && lumps(u, v, r + 1) && (u * 3 + v) % 4 === 0 && 1,
  ] },
  puff: { m: "steel", size: 4, frames: [
    (u, v, r) => far(u, v) <= r * 0.6 && 5,
    (u, v, r) => lumps(u, v, r * 0.9) && (u + v < 0 ? 5 : 3),
    (u, v, r) => far(u, v) > r * 0.5 && lumps(u, v, r) && 4,
    (u, v, r) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].some(([x, y]) => blob(u, v, x * r * 0.75, y * r * 0.75, 0.8)) && 3,
  ] },
  // two clouds kicked out from under something that lands; the middle is the ground, the size half its width
  dust: { m: "steel", size: 5, behind: true, frames: [
    (u, v, r) => two(u, v, r, 0, 1.1) && 4,
    (u, v, r) => two(u, v, r + 1, 0, 1.5) && v <= 0 && 4,
    (u, v, r) => two(u, v, r + 2, -1, 1.5) && !two(u, v, r + 2, -1, 0.6) && v <= 0 && 3,
    (u, v, r) => (two(u, v, r + 3, -2, 0.4) || two(u, v, r + 2, -1, 0.4)) && 3,
  ] },
  twinkle: { m: "gold", size: 2, frames: [
    (u, v) => u === 0 && v === 0 && 5,
    (u, v) => cross(u, v, 1) && (u === 0 && v === 0 ? 6 : 5),
    (u, v, r) => cross(u, v, r) && (far(u, v) <= 1 ? 6 : 4),
    (u, v, r) => cross(u, v, r) && far(u, v) >= r - 0.5 && 4,
  ] },
  ring: { m: "steel", size: 7, behind: true, frames: [0.35, 0.65, 0.9, 1].map((part, i): Drawn => (u, v, r) => Math.abs(far(u, v) - r * part) < 0.55 && (i < 3 || (u + v) % 3 === 0) && (i < 2 ? 4 : 3)) },
  bits: { m: "gold", size: 4, frames: [
    pairs([[-1, -1], [1, -1], [0, -2], [-1, 0], [1, 0]])(6),
    pairs([[-3, -3], [3, -3], [0, -5], [-3, 0], [3, -1]])(5),
    pairs([[-4, -3], [5, -3], [1, -6], [-5, 1], [4, 1]])(4),
    pairs([[-5, 0], [6, 0], [1, -4], [-6, 4], [5, 4]])(3),
  ] },
  charge: { m: "gem", size: 7, frames: [1, 0.7, 0.4].map((part, i): Drawn => (u, v, r) => (i % 2 ? cross(u, v, 99) : Math.abs(u) === Math.abs(v)) && Math.abs(far(u, v) - r * part) < 0.75 && 4 + i) },
  rise: { m: "leaf", size: 5, frames: [0, 1, 2, 3].map((i): Drawn => (u, v, r) => {
    const lane = [-r, -Math.round(r / 3), Math.round(r / 3), r].indexOf(u);
    const top = lane >= 0 ? 1 - i * 2 - (lane % 2) * 2 : 0;
    return lane >= 0 && v >= top && v < top + (i === 1 || i === 2 ? 3 : 1) && 5 - (i >> 1);
  }) },
  zap: { m: "gold", size: 5, frames: [
    pairs([[-2, -4], [-1, -3], [0, -2], [-1, -1], [0, 0], [1, 1], [0, 2], [1, 3]])(6),
    pairs([[2, -4], [1, -3], [2, -2], [0, -1], [-1, 0], [0, 1], [-1, 2], [-2, 3], [-1, 4]])(5),
    pairs([[-2, -3], [-1, -2], [1, 1], [2, 2]])(4),
  ] },
  sweat: { m: "gem", size: 4, frames: [
    pairs([[-1, -1], [1, -1]])(5), pairs([[-2, -2], [-3, -3], [2, -2], [3, -3]])(4), pairs([[-4, -3], [4, -3]])(3),
  ] },
  windright: { m: "steel", size: 2, behind: true, frames: wind(1, 0) },
  windleft: { m: "steel", size: 2, behind: true, frames: wind(-1, 0) },
  windup: { m: "steel", size: 2, behind: true, frames: wind(0, -1) },
  winddown: { m: "steel", size: 2, behind: true, frames: wind(0, 1) },
};

export type Shot = { name: string; at: number; part: Part; frames: string[][] };

/** Reads "hit 8 12,10 ruby 5 | dust 14 8,15": the effect, its first step, its middle, and maybe a material and a size. */
export function shots(line: string): Shot[] {
  return line.split("|").map((text, i) => {
    const [kind, at, spot, ...more] = text.trim().split(/\s+/);
    const effect = effects[kind];
    if (!effect) throw new Error(`No effect "${kind}"; there are ${Object.keys(effects).join(", ")}`);
    const [cx, cy] = spot.split(",").map(Number);
    const size = Number(more.find((word) => !Number.isNaN(Number(word))) ?? effect.size);
    const m = (more.find((word) => Number.isNaN(Number(word))) ?? effect.m) as Material;
    return {
      name: `${effect.behind ? "_" : ""}fx${i}`,
      at: Number(at),
      part: { m, x: cx - 9, y: cy - 9, bare: true, g: [] },
      frames: effect.frames.map((tone) => plot(19, 19, (x, y) => tone(x - 9, y - 9, size) || ".")),
    };
  });
}
