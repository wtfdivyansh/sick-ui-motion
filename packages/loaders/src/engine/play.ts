import { abs, clamp, linger, min, mix, mod, smooth } from "./maths";
import { type Env, type Finish, type G, type Loader, type Rgb, blank, units } from "./paint";
import { timed, type Curve } from "./timing";
import { showTrack, trackOf, whole } from "./track";

export type Look = {
  size: number;
  /** Any CSS colours, the same on every page. "currentColor" follows the text around it. */
  colors: readonly string[];
  /** Shows the way it goes, in the colour of what isn't lit. */
  path?: boolean;
  /** Shows the empty board behind it, in the colour of what isn't lit. */
  grid?: boolean;
  /** The colour of what isn't lit. Left out, it is a pale tone of the text around it. */
  rest?: string;
  /** Leaves out what isn't lit. */
  onlyLit?: boolean;
  /** How long one round takes, in milliseconds. Left out, it is the time it was drawn for. */
  duration?: number;
  /** How a round speeds up and slows down, as the four numbers of a cubic-bezier. */
  ease?: Curve;
  /** How far a round shoots past its end before it settles, 0 to 1. */
  bounce?: number;
  blur: number;
  round: boolean;
  finish?: Finish;
  /** How solid its faint parts are, 0 to 1. At 0.5 it is as it was drawn. Left out, it goes by the size: the smaller, the stronger. */
  strength?: number;
};
/** The strength a loader has by itself: as it was drawn from 60 pixels up, a good deal more at the size of an icon. */
export const strengthAt = (size: number) => 0.5 + 0.25 * smooth(60, 26, size);
/** Drawn smaller than this, small parts blur into each other. So a small loader is this one, shrunk: the same picture with every part in it. */
const FULL = 64;
const easels = new Map<number, G>();
/** Lays a large picture down `by` times smaller. In the middle, half, it is as it was drawn. The stronger, the more solid is what is faint and the clearer the gaps between small parts. The weaker, the more only the brightest is left. */
function shrink(from: G, to: G, by: number, strength: number) {
  const firm = clamp(strength * 4 - 2),
    // Past what small sizes need, even what isn't lit comes forward.
    more = clamp(strength * 4 - 3),
    less = clamp(1 - strength * 2),
    side = to.canvas.width,
    wide = side * by,
    v = from.getImageData(0, 0, wide, wide).data,
    out = to.createImageData(side, side),
    o = out.data,
    n = side * side,
    alpha = new Float32Array(n),
    /** The strongest thing in each pixel. Small parts may fill it better, but never get stronger than they were drawn. */
    peak = new Float32Array(n),
    // What isn't lit is fainter than what this lifts, and stays back.
    solid = Float32Array.from({ length: 256 }, (_, i) => {
      const a = i / 255;
      return 1 - (1 - mix(a, 1 - (1 - a) ** 2.4, firm * smooth(0.14, 0.4, a)) ** (1 + 1.6 * less)) ** (1 + 2.2 * more);
    });
  for (let y = 0, at = 0; y < side; y++)
    for (let x = 0; x < side; x++, at++) {
      let r = 0,
        g = 0,
        b = 0,
        all = 0,
        most = 0;
      for (let j = 0; j < by; j++)
        for (let i = 0; i < by; i++) {
          const p = ((y * by + j) * wide + x * by + i) * 4,
            a = solid[v[p + 3]];
          r += v[p] * a;
          g += v[p + 1] * a;
          b += v[p + 2] * a;
          all += a;
          if (a > most) most = a;
        }
      if (!all) continue;
      o[at * 4] = r / all;
      o[at * 4 + 1] = g / all;
      o[at * 4 + 2] = b / all;
      alpha[at] = all / (by * by);
      peak[at] = most;
    }
  for (let y = 0, at = 0; y < side; y++)
    for (let x = 0; x < side; x++, at++) {
      const a = alpha[at];
      if (!a) continue;
      const near = ((x ? alpha[at - 1] : 0) + (x < side - 1 ? alpha[at + 1] : 0) + (y ? alpha[at - side] : 0) + (y < side - 1 ? alpha[at + side] : 0)) / 4,
        top = peak[at],
        lift = firm * smooth(0.14, 0.3, top);
      o[at * 4 + 3] = 255 * clamp(a + lift * (SHARP * (a - near) + LIFT * a * (1 - a / top)), 0, top);
    }
  to.putImageData(out, 0, 0);
}
const SHARP = 0.9,
  LIFT = 1;

const probe = () =>
  (dye ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!);
let dye: CanvasRenderingContext2D | undefined;
const read = new Map<string, Rgb>();
/** Any CSS colour as red, green and blue. */
const rgb = (colour: string): Rgb => {
  let c = read.get(colour);
  if (!c) {
    const g = probe();
    g.clearRect(0, 0, 1, 1);
    g.fillStyle = "#888";
    g.fillStyle = colour;
    g.fillRect(0, 0, 1, 1);
    const [r, green, b] = g.getImageData(0, 0, 1, 1).data;
    read.set(colour, (c = [r, green, b]));
  }
  return c;
};

/** Every loader on the page runs on this one clock. It stops when none is on screen. */
const running = new Set<(seconds: number, late: number) => void>();
let frame = 0,
  last = 0;
const tick = (now: number) => {
  const by = last ? Math.min(0.05, (now - last) / 1000) : 0;
  last = now;
  running.forEach((step) => step(by, now));
  frame = running.size ? requestAnimationFrame(tick) : 0;
  if (!frame) last = 0;
};

/** Plays a loader on a canvas. Gives back what stops it. */
export function play(canvas: HTMLCanvasElement, loader: Loader, look: () => Look, clock = { at: loader.still, frame: -1 }) {
  const g = canvas.getContext("2d", { willReadFrequently: true })!,
    calm = matchMedia("(prefers-reduced-motion: reduce)");
  let finish: Finish | undefined,
    draw = loader.make(),
    breath = 0,
    ink: Rgb = [0, 0, 0],
    checked = -1e9,
    drawn: Look | undefined,
    /** When the path came in, 0 while it isn't there. */
    lane = 0;
  const step = (gone: number, now: number) => {
    const shown = look(),
      { size, colors, path, grid, rest, onlyLit, duration = loader.beat * 1000, ease: curve, bounce, blur, round, finish: next, strength = strengthAt(size) } = shown,
      still = calm.matches,
      // Both are everywhere it comes. Only a loader with a board of its own draws that itself.
      ground = path || (grid && !loader.board);
    if (next !== finish) {
      draw = loader.make((finish = next));
      lane = 0;
    }
    // The theme shows in the colour of the text, so nothing has to be passed in.
    if (now - checked > 120) {
      checked = now;
      const text = rgb(getComputedStyle(canvas).color);
      if (text !== ink) drawn = undefined;
      ink = text;
    }
    // Paused, one picture is enough.
    if (duration === Infinity && drawn === shown && (!ground || (lane && now - lane > 400 && whole(loader, finish, round)))) return;
    drawn = shown;
    // Two views sharing a clock advance it only once per frame.
    if (clock.frame !== now && duration !== Infinity) {
      clock.at = still ? loader.still : (clock.at + (gone * 1000) / duration) % loader.beats;
      clock.frame = now;
    }
    const at = still ? loader.still : clock.at;
    breath += gone;
    // Eased, it goes fast and slow within a round, and its blur with it.
    const eased = !still && !!(curve || bounce),
      place = (k: number) => (eased ? timed(k, curve, bounce) : k),
      pace = eased ? min(1.8, abs(place(at + 0.01) - place(at - 0.01)) * 50) : 1;
    const dark = ink[0] * 0.3 + ink[1] * 0.59 + ink[2] * 0.11 > 128,
      all = colors.map((c) => (c === "currentColor" ? ink : rgb(c))),
      side = Math.round(size * Math.min(3, devicePixelRatio || 1));
    if (canvas.width !== side) canvas.width = canvas.height = side;
    const e: Env = { one: all[0] ?? ink, two: all[1] ?? all[0] ?? ink, all: all.length ? all : [ink], ink, rest: rest ? rgb(rest) : undefined, onlyLit, grid, dark, round, blur: still ? 0 : min(1.5, blur * pace) };
    linger(still ? 1 : e.blur);
    // A large one is drawn as it is, unless it has to be stronger or weaker.
    const by = Math.ceil(FULL / size);
    let on = g;
    if (by > 1 || strength !== 0.5) {
      on = easels.get(side * by) ?? blank(side * by);
      easels.set(side * by, on);
    }
    on.setTransform(1, 0, 0, 1, 0, 0);
    on.clearRect(0, 0, side * by, side * by);
    units(on, side * by);
    if (ground) lane = showTrack(on, trackOf(loader, finish, round), draw, loader.beats, e, now, lane);
    else lane = 0;
    on.save();
    draw(on, eased ? mod(place(at), loader.beats) : at, e);
    on.restore();
    if (on !== g) shrink(on, g, by, strength);
    canvas.style.opacity = still ? String(0.75 + 0.25 * Math.cos(breath * 2.2)) : "";
  };
  const seen = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      running.add(step);
      frame ||= requestAnimationFrame(tick);
    } else running.delete(step);
  });
  seen.observe(canvas);
  return () => {
    seen.disconnect();
    running.delete(step);
  };
}
