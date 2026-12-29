import type { Material, Part, Pose, Poses, Step } from "../types";

export function part(m: Material, x: number, y: number, ...g: string[]): Part {
  return { m, x, y, g };
}

export function detail(m: Material, x: number, y: number, ...g: string[]): Part {
  return { m, x, y, g, bare: true };
}

/** One pose for each entry. A still can be held by repeating the same value. */
export function sequence<T>(values: T[], pose: (value: T, index: number) => Poses, ms = 85): Step[] {
  return values.map((value, i) => [ms, pose(value, i)]);
}

export function glint(name: string, end = 18): Step[] {
  return sequence(Array.from({ length: Math.ceil(end / 3) }, (_, i) => i * 3), shine => ({ [name]: { shine } }), 65);
}

export function spark(x: number, y: number, large = false): Pose {
  return large ? { x: x - 1, y: y - 1, g: [".4.", "464", ".4."] } : { x, y, g: ["4"] };
}
