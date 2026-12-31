import { ceil, floor, min, smooth } from "./maths";
import { type Draw, type Env, type Finish, type G, type Loader, type Rgb, blank, layer, unlit, units } from "./paint";

const TRACK = 256;
const NONE: Rgb = [0, 0, 0];
type Trodden = { g: G; done: number; all: number; at: number };
const tracks = new WeakMap<Loader, Map<string, Trodden>>();
/** Everywhere a loader comes in one loop, as one flat shape. It is put together over many frames, a little in each, and shared by all that look the same. */
function trackOf(loader: Loader, finish: Finish | undefined, round: boolean): Trodden {
  const key = `${finish} ${round}`;
  let set = tracks.get(loader);
  if (!set) tracks.set(loader, (set = new Map()));
  let it = set.get(key);
  if (!it) {
    set.set(key, (it = { g: blank(TRACK), done: 0, all: 240 * min(3, ceil(loader.beats)), at: -1 }));
    units(it.g, TRACK);
  }
  return it;
}
// Several cards can request tracks at once. Divide one time budget among them.
let trackFrame = -1, remaining = 0;
/** Adds to it for a few milliseconds, once a frame however many show it. */
function lengthen(it: Trodden, draw: Draw, beats: number, e: Env, now: number) {
  if (it.done === it.all || it.at === now) return;
  if (trackFrame !== now) {
    trackFrame = now;
    remaining = 4;
  }
  if (remaining <= 0) return;
  it.at = now;
  // Black doesn't glow, so the path is as wide as what moves along it and no wider.
  const bare: Env = { ...e, one: NONE, two: NONE, all: e.all.map(() => NONE), onlyLit: true, dark: false, blur: 0 },
    from = performance.now();
  // Four rounds, each in between the ones before, so that the first already gives the shape.
  const part = it.all / 4,
    place = () => (it.done % part) * 4 + [0, 2, 1, 3][floor(it.done / part)];
  do layer(it.g, (l) => draw(l, (place() / it.all) * beats, bare));
  while (++it.done < it.all && performance.now() - from < remaining);
  remaining -= performance.now() - from;
  if (it.done < it.all) return;
  // Laid over itself a few times, what is still faint fills up.
  it.g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 4; i++) it.g.drawImage(it.g.canvas, 0, 0);
}
/** The fade starts at `since`. Infinity signals that the background has settled. */
export function showTrack(g: G, loader: Loader, draw: Draw, finish: Finish | undefined, e: Env, now: number, since: number, still: boolean) {
  const it = trackOf(loader, finish, e.round);
  lengthen(it, draw, loader.beats, e, now);
  if (it.done < it.all / 4) return 0;
  const began = since || now;
  const settled = still || since === Infinity || now - began >= 260;
  layer(
    g,
    (l) => {
      l.drawImage(it.g.canvas, -1, -1, 2, 2);
      l.globalCompositeOperation = "source-in";
      l.fillStyle = unlit({ ...e, onlyLit: false }, 0.13);
      l.fillRect(-1, -1, 2, 2);
    },
    settled ? 1 : smooth(0, 1, (now - began) / 260),
  );
  return it.done === it.all && settled ? Infinity : began;
}
