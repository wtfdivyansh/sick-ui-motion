import { lifted } from "../illustrated/bare";
import type { Ramps } from "./palettes";
import type { IconArt, Material, Part, Pose, Poses } from "./types";

export const CELLS = 16;

type Ink = [material: Material, tone: number, lone?: boolean];

const key = (x: number, y: number) => `${x},${y}`;

/** Too light for a line on a white page, so their outlines use a deeper tone. */
const PALE = new Set<Material>(["paper", "steel", "bone"]);

/** The order cells drop out in when something fades. */
const CHECK = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** The parts of an icon with the thin ones that stand by themselves marked, like an axis or a stand. */
export function alone(parts: Record<string, Part>): Record<string, Part> {
  const cells = Object.values(parts).map(({ x, y, g }) => new Set(g.flatMap((row, j) => [...row].flatMap((ch, i) => (ch === "." ? [] : [key(x + i, y + j)])))));
  return Object.fromEntries(
    Object.entries(parts).map(([name, part], n) => {
      const on = (i: number, j: number) => (part.g[j]?.[i] ?? ".") !== ".";
      const thick = part.g.some((row, j) => [...row].some((_, i) => [0, 1, 2].every((v) => [0, 1, 2].every((u) => on(i + u, j + v)))));
      const seen = [...cells[n]].filter((cell) => !cells.slice(n + 1).some((later) => later.has(cell)));
      const bare = seen.filter((cell) => !cells.slice(0, n).some((before) => before.has(cell)));
      return [name, !thick && bare.length > 0.6 * seen.length ? { ...part, lone: true } : part];
    })
  );
}

/** Every coloured cell of an icon in one pose, with the outline worked out from each part's shape. */
function cellsOf(art: Pick<IconArt, "parts">, poses: Poses, outlined = false) {
  const map = new Map<string, Ink>();
  const all = poses.all ?? {};
  for (const [name, base] of Object.entries(art.parts)) {
    const part: Part & Pose = { ...base, ...poses[name] };
    const left = part.x + (part.dx ?? 0) + (all.dx ?? 0);
    const top = part.y + (part.dy ?? 0) + (all.dy ?? 0);
    const own = new Map<string, { x: number; y: number; tone: number }>();
    const put = (x: number, y: number, tone: number) => {
      if (part.clip && (x < 0 || y < 0 || x >= CELLS || y >= CELLS)) return;
      if (part.fade !== undefined && CHECK[(y & 3) * 4 + (x & 3)] >= part.fade * 16) return;
      map.set(key(x, y), part.white ? ["paper", outlined ? 2 : tone < 2 ? 1 : 6] : [part.m, outlined && PALE.has(part.m) ? 1 : tone, part.lone && tone > 1]);
    };
    part.g.forEach((row, j) => {
      const push = part.skew ? Math.round((part.skew * j) / (part.g.length - 1)) : 0;
      [...row].forEach((ch, i) => {
        if (ch === ".") return;
        let tone = Number(ch);
        if (part.shine !== undefined && tone > 1 && (i + j === part.shine || i + j === part.shine + 1)) tone = Math.min(6, tone + 2);
        const x = left + i + push;
        const y = top + j;
        own.set(key(x, y), { x, y, tone });
      });
    });
    if (!part.bare) {
      const line = new Map<string, { x: number; y: number; tone: number }>();
      for (const cell of own.values()) {
        // light falls from the top left: the line is lit there and deep on the other two sides
        for (const [dx, dy, lit] of [[1, 0, 0], [0, 1, 0], [-1, 0, 1], [0, -1, 1]]) {
          const x = cell.x + dx;
          const y = cell.y + dy;
          const at = key(x, y);
          if (!own.has(at)) line.set(at, { x, y, tone: Math.min(line.get(at)?.tone ?? 1, lit) });
        }
      }
      for (const cell of line.values()) put(cell.x, cell.y, outlined ? (cell.tone ? 4 : 3) : cell.tone);
    }
    for (const cell of own.values()) {
      if (!outlined) put(cell.x, cell.y, cell.tone);
      // only the rim of a surface stays, and it hides what is behind it
      else if (part.bare && !(own.has(key(cell.x - 1, cell.y)) && own.has(key(cell.x + 1, cell.y)) && own.has(key(cell.x, cell.y - 1)) && own.has(key(cell.x, cell.y + 1)))) put(cell.x, cell.y, Math.max(3, cell.tone));
      else if (part.fade === undefined) map.delete(key(cell.x, cell.y));
    }
  }
  return map;
}

export type Layer = { fill: string; d: string };

type Colour = (x: number, y: number) => string | undefined;

/** The colour of every cell of an icon in one pose. */
export function coloured(art: Pick<IconArt, "parts">, poses: Poses, ramps: Ramps, outlined = false): Colour {
  const cells = cellsOf(art, poses, outlined);
  return (x, y) => {
    const ink = cells.get(key(x, y));
    if (!ink) return undefined;
    const [material, tone, lone] = ink, ramp = ramps[material];
    return lone ? lifted(...ramp.slice(tone)) : ramp[tone];
  };
}

/** An icon in one pose as SVG paths, one per colour. */
export const draw = (art: Pick<IconArt, "parts">, poses: Poses, ramps: Ramps, outlined = false): Layer[] => layersOf(coloured(art, poses, ramps, outlined));

/** Neighbouring cells of a colour join into one tile, and each tile is placed from the corner of the one before it. */
export function layersOf(colour: Colour): Layer[] {
  const layers = new Map<string, { d: string; x: number; y: number }>(), done = new Set<string>();
  const free = (x: number, y: number, fill: string) => colour(x, y) === fill && !done.has(key(x, y));
  // parts may reach past the canvas for a moment, like a wave or a plane leaving
  for (let y = -8; y < 24; y++) {
    for (let x = -8; x < 24; x++) {
      const fill = colour(x, y);
      if (!fill || done.has(key(x, y))) continue;
      let wide = 1, tall = 1;
      while (free(x + wide, y, fill)) wide++;
      while (y + tall < 24 && Array.from({ length: wide }, (_, i) => x + i).every((at) => free(at, y + tall, fill))) tall++;
      for (let i = 0; i < wide * tall; i++) done.add(key(x + (i % wide), y + Math.floor(i / wide)));
      const last = layers.get(fill), dx = x - (last?.x ?? 0), dy = y - (last?.y ?? 0);
      layers.set(fill, { d: `${last?.d ?? ""}${last ? "m" : "M"}${dx}${dy < 0 ? "" : " "}${dy}h${wide}v${tall}h-${wide}z`, x, y });
      x += wide - 1;
    }
  }
  return [...layers].map(([fill, { d }]) => ({ fill, d }));
}

/** An icon in several poses: what is the same in all of them once, and then what each has besides. */
export function shared(poses: Colour[]): { still: Layer[]; each: Layer[][] } {
  const same: Colour = (x, y) => (poses.every((pose) => pose(x, y) === poses[0](x, y)) ? poses[0](x, y) : undefined);
  return { still: layersOf(same), each: poses.map((pose) => layersOf((x, y) => (same(x, y) ? undefined : pose(x, y)))) };
}

/** The resting icon as a standalone SVG file. */
export function toSvg(art: IconArt, ramps: Ramps, size: number) {
  const paths = draw(art, {}, ramps).map(({ fill, d }) => `<path fill="${fill}" d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${CELLS} ${CELLS}" shape-rendering="crispEdges">${paths}</svg>`;
}
