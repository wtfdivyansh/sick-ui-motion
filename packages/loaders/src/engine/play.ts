import { abs, clamp, linger, min, mod, smooth } from "./maths";
import { type Draw, type Env, type Finish, type G, type Loader, type Rgb, blank, keepSurface, units } from "./paint";
import { strengthAt, strengthCurve } from "./strength";
import { timed, type Curve } from "./timing";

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
  /** How far the whole loader turns in one round, in degrees. 0 keeps it upright. */
  rotate?: number;
};
/** Drawn smaller than this, small parts blur into each other. So a small loader is this one, shrunk: the same picture with every part in it. */
const FULL = 64;
const easels = new Map<number, G>();
const buffers = new Map<number, { out: ImageData; alpha: Float32Array; peak: Float32Array }>();
const strengths = new Map<number, Float32Array>();
/** Lays a large picture down `by` times smaller. In the middle, half, it is as it was drawn. The stronger, the more solid is what is faint and the clearer the gaps between small parts. The weaker, the more only the brightest is left. */
function shrink(from: G, to: G, by: number, strength: number) {
  const firm = clamp(strength * 4 - 2),
    side = to.canvas.width,
    wide = side * by,
    v = from.getImageData(0, 0, wide, wide).data,
    n = side * side;
  let buffer = buffers.get(side);
  if (!buffer) {
    buffer = { out: to.createImageData(side, side), alpha: new Float32Array(n), peak: new Float32Array(n) };
    keepSurface(buffers, side, buffer, side);
  }
  const { out, alpha, peak } = buffer,
    o = out.data;
  let solid = strengths.get(strength);
  if (!solid) {
    // What isn't lit is fainter than what this lifts, and stays back.
    const adjust = strengthCurve(strength);
    solid = Float32Array.from({ length: 256 }, (_, i) => adjust(i / 255));
    if (strengths.size >= 16) strengths.clear();
    strengths.set(strength, solid);
  }
  const area = by * by;
  for (let y = 0, at = 0; y < side; y++)
    for (let x = 0; x < side; x++, at++) {
      const corner = (y * by * wide + x * by) * 4;
      let r = 0,
        g = 0,
        b = 0,
        all = 0,
        most = 0;
      for (let j = 0, row = corner; j < by; j++, row += wide * 4)
        for (let i = 0, p = row; i < by; i++, p += 4) {
          // Most of a loader is empty.
          if (!v[p + 3]) continue;
          const a = solid[v[p + 3]];
          r += v[p] * a;
          g += v[p + 1] * a;
          b += v[p + 2] * a;
          all += a;
          if (a > most) most = a;
        }
      if (!all) {
        alpha[at] = o[at * 4 + 3] = 0;
        continue;
      }
      o[at * 4] = r / all;
      o[at * 4 + 1] = g / all;
      o[at * 4 + 2] = b / all;
      alpha[at] = all / area;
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
  return out;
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

/** One clock for the visible players. */
const running = new Set<(seconds: number, now: number, even: boolean) => void>();
let frame = 0,
  last = 0;
function tick(now: number) {
  // Screens refresh in even steps, but their timestamps are a little off. Straightened out, every lap comes by the same moments.
  const gone = last ? (now - last) * 0.12 : 0,
    whole = Math.round(gone),
    even = abs(gone - whole) < 0.1;
  last = now;
  running.forEach((step) => step(min(0.05, (even ? whole : gone) / 120), now, even));
  frame = running.size ? requestAnimationFrame(tick) : 0;
  if (!frame) last = 0;
}

/** A small loader is the costly one, and every lap is the same. So one lap is drawn, and after that it is played back. */
type Lap = { loader: Loader; key: string; users: number; size: number; frames: ImageData[] };
const laps = new Set<Lap>();
/** The most that all of them may take together, in bytes. Past it the rest is simply drawn. */
const ROOM = 32e6;
let taken = 0;
function lapOf(loader: Loader, key: string) {
  for (const lap of laps)
    if (lap.loader === loader && lap.key === key) {
      lap.users++;
      return lap;
    }
  const lap: Lap = { loader, key, users: 1, size: 0, frames: [] };
  laps.add(lap);
  return lap;
}
function leave(lap?: Lap) {
  if (!lap || --lap.users) return;
  laps.delete(lap);
  taken -= lap.size;
}

/** Optional so a drawing without a path or board can ship without the track builder. */
type PaintTrack = (g: G, loader: Loader, draw: Draw, finish: Finish | undefined, e: Env, now: number, since: number, still: boolean) => number;

export function play(canvas: HTMLCanvasElement, loader: Loader, track?: PaintTrack, clock = { at: loader.still, frame: -1 }) {
  const g = canvas.getContext("2d", { willReadFrequently: true })!,
    calm = matchMedia("(prefers-reduced-motion: reduce)");
  let look: Look | undefined,
    visible = false,
    finish: Finish | undefined,
    draw = loader.make(),
    ink: Rgb = [0, 0, 0],
    checked = -Infinity,
    shown = 0,
    pose = -1,
    lane = 0,
    angle = 0,
    faced = 0,
    lap: Lap | undefined;

  function wake() {
    checked = -Infinity;
    pose = -1;
    if (!visible || !look) return;
    running.add(step);
    frame ||= requestAnimationFrame(tick);
  }
  function rest() {
    running.delete(step);
    leave(lap);
    lap = undefined;
  }

  // While a still is on screen, repaint on theme changes without polling every frame.
  const changes = new MutationObserver(wake);
  let watching = false;
  function watch(on: boolean) {
    if (watching === on) return;
    watching = on;
    if (on) {
      for (let node: HTMLElement | null = canvas; node; node = node.parentElement)
        changes.observe(node, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
      window.addEventListener("resize", wake);
      document.addEventListener("transitionend", changedColour, true);
    } else {
      changes.disconnect();
      window.removeEventListener("resize", wake);
      document.removeEventListener("transitionend", changedColour, true);
    }
  }
  function changedColour(event: TransitionEvent) {
    if (event.propertyName === "color" && event.target instanceof Element && event.target.contains(canvas)) wake();
  }
  function step(gone: number, now: number, even: boolean) {
    const { size, colors, path, grid, rest: empty, onlyLit, duration = loader.beat * 1000, ease: curve, bounce, blur, round, strength = strengthAt(size), rotate = 0 } = look!,
      still = calm.matches,
      frozen = still || duration === Infinity,
      small = size < FULL,
      ground = track && (path || (grid && !loader.board));
    // The wall and dialog may follow the same clock.
    if (clock.frame !== now && !frozen) {
      clock.at = (clock.at + (gone * 1000) / duration) % loader.beats;
      clock.frame = now;
    }
    // The browser turns the finished picture, so every loader can do it and what was drawn once is still good.
    angle = still || !rotate ? 0 : (angle + ((gone * 1000) / duration) * rotate) % 360;
    if (angle !== faced) canvas.style.rotate = (faced = angle) ? `${angle.toFixed(2)}deg` : "";
    // On a 120 Hz screen a small one moves less than half a pixel a frame. Every other one is enough.
    if (small && !frozen && checked > 0 && now - shown < 10) return;
    shown = now;
    if (now - checked > 120) {
      checked = now;
      const text = rgb(getComputedStyle(canvas).color);
      if (text !== ink) pose = -1;
      ink = text;
    }
    const side = Math.round(size * min(3, devicePixelRatio || 1)),
      many = Math.round(loader.beats * duration * 0.06),
      keep = small && even && !frozen && many <= 600 && (!ground || lane === Infinity),
      // Off the half, so that rounding never lands on one moment twice.
      nth = keep ? Math.floor((clock.at / loader.beats) * many + 0.41) % many : 0,
      at = still ? loader.still : keep ? (nth / many) * loader.beats : clock.at,
      eased = !still && !!(curve || bounce),
      place = (k: number) => (eased ? timed(k, curve, bounce) : k),
      k = eased ? mod(place(at), loader.beats) : at;
    if (canvas.width !== side || canvas.height !== side) {
      canvas.width = canvas.height = side;
      pose = -1;
    }
    if (loader.steps) {
      const next = Math.floor(k * loader.steps + 1e-6);
      if (!frozen && next === pose && (!ground || lane === Infinity)) return;
      pose = next;
    }
    if (frozen && (!ground || lane === Infinity)) {
      running.delete(step);
      // Reading the setting can keep its change event from coming, so don't wait for that one.
      watch(true);
    }
    if (keep) {
      const key = [side, size, many, finish, ink, colors, empty, onlyLit, grid, path, round, blur, strength, curve, bounce].join("|");
      if (lap?.key !== key) {
        leave(lap);
        lap = lapOf(loader, key);
      }
      if (lap.frames[nth]) {
        g.putImageData(lap.frames[nth], 0, 0);
        return;
      }
    }
    const pace = eased ? min(1.8, abs(place(at + 0.01) - place(at - 0.01)) * 50) : 1,
      dark = ink[0] * 0.3 + ink[1] * 0.59 + ink[2] * 0.11 > 128,
      all = colors.map((c) => (c === "currentColor" ? ink : rgb(c))),
      e: Env = { one: all[0] ?? ink, two: all[1] ?? all[0] ?? ink, all: all.length ? all : [ink], ink, rest: empty ? rgb(empty) : undefined, onlyLit, grid, dark, round, blur: still ? 0 : min(1.5, blur * pace) };
    linger(still ? 1 : e.blur);
    const by = Math.ceil(FULL / size);
    let on = g;
    if (by > 1 || strength !== 0.5) {
      const wide = side * by;
      on = easels.get(wide) ?? blank(wide);
      if (!easels.has(wide)) keepSurface(easels, wide, on, wide);
    }
    on.setTransform(1, 0, 0, 1, 0, 0);
    on.clearRect(0, 0, side * by, side * by);
    units(on, side * by);
    lane = ground ? track(on, loader, draw, finish, e, now, lane, still) : 0;
    on.save();
    draw(on, k, e);
    on.restore();
    if (on === g) return;
    const out = shrink(on, g, by, strength);
    if (keep && lap && taken + out.data.length < ROOM) {
      lap.frames[nth] = new ImageData(out.data.slice(), side);
      lap.size += out.data.length;
      taken += out.data.length;
    }
  }

  function refresh() {
    watch(visible && (calm.matches || look?.duration === Infinity));
    wake();
  }
  const seen = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (!visible) rest();
    refresh();
  });
  calm.addEventListener("change", refresh);
  seen.observe(canvas);
  return {
    update(next: Look) {
      if (next.finish !== finish) draw = loader.make(next.finish);
      if (next.finish !== finish || next.round !== look?.round) lane = 0;
      finish = next.finish;
      look = next;
      refresh();
    },
    stop() {
      visible = false;
      seen.disconnect();
      calm.removeEventListener("change", refresh);
      watch(false);
      rest();
    },
  };
}
