import { ceil, floor, max, mix, mod, round, smooth, wide } from "./maths";

// Plain 2D canvas, no WebGL. Everything is drawn in a square from -1 to 1, x to the right and y down.
export type G = CanvasRenderingContext2D;
export type Rgb = readonly [number, number, number];
export type Env = {
  one: Rgb;
  two: Rgb;
  /** Every colour in use. The first two are `one` and `two`. */
  all: readonly Rgb[];
  /** The colour of the text around it. */
  ink: Rgb;
  /** The colour of what isn't lit, if it has one of its own. */
  rest?: Rgb;
  /** What isn't lit isn't drawn. */
  onlyLit?: boolean;
  /** Those that can draw their own empty board do. */
  grid?: boolean;
  dark: boolean;
  /** Round tiles in place of square ones. */
  round: boolean;
  /** Motion blur, 0 to 1. */
  blur: number;
};
/** Draws the moment `k`, counted in beats. */
export type Draw = (g: G, k: number, e: Env) => void;
export type Finish = "lamps" | "dither" | "halftone" | "squares";
export type Loader = {
  /** How long a beat is, in seconds. */
  beat: number;
  /** After this many beats it is back where it began. */
  beats: number;
  /** The moment to show when nothing may move. */
  still: number;
  /** Only for artwork made of a fixed number of distinct poses per beat. */
  steps?: number;
  /** It draws its own empty board. For the others that is everywhere they ever light up. */
  board?: true;
  make: (finish?: Finish) => Draw;
};

/** A colour as CSS, with how strong it is. */
export const css = (c: Rgb, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a < 0.004 ? 0 : a > 1 ? 1 : a.toFixed(3)})`;
/** How much a colour glows: bright ones do, black doesn't. It goes by the colour alone, so it looks the same on any page. */
export const shine = (c: Rgb) => smooth(0.08, 0.4, (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255);
/** What isn't lit: a pale tone of the text, or a colour of its own. Nothing at all, if only what is lit may show. */
export const unlit = (e: Env, tone: number, v = 1) => (e.onlyLit ? "transparent" : e.rest ? css(e.rest, v) : css(e.ink, tone * v));
export const blend = (a: Rgb, b: Rgb, k: number): Rgb => [round(mix(a[0], b[0], k)), round(mix(a[1], b[1], k)), round(mix(a[2], b[2], k))];
/** A colour of the palette by number. In between, a blend; past the end it starts over. */
export const tint = (e: Env, h: number): Rgb => {
  const n = e.all.length,
    i = floor(h),
    q = h - i,
    a = e.all[mod(i, n)];
  return q < 0.01 ? a : blend(a, e.all[mod(i + 1, n)], q);
};
/** `tint` as CSS. In one colour only, the second and third tone become lighter shades of it. */
export const tinted = (e: Env, h: number, a = 1) => {
  const t = mod(h, 3),
    shade = e.all.length > 1 ? 1 : t < 1 ? mix(1, 0.45, t) : t < 2 ? mix(0.45, 0.72, t - 1) : mix(0.72, 1, t - 2);
  return css(tint(e, h), a * shade);
};
/** Keep a few working sizes, without retaining every stop of a size slider. */
export function keepSurface<K, V>(cache: Map<K, V>, key: K, value: V, side: number) {
  // Keep only one large layer stack, even on a 3× display.
  while (cache.size >= (side > 384 ? 1 : 4)) cache.delete(cache.keys().next().value!);
  cache.set(key, value);
}
/** Spare canvases, used again and again. */
const pools = new Map<number, { all: G[]; used: number }>();
export function blank(w: number) {
  const c = document.createElement("canvas");
  c.width = c.height = w;
  return c.getContext("2d", { willReadFrequently: true })!;
}
export const units = (g: G, side: number) => g.setTransform(side / 2, 0, 0, side / 2, side / 2, side / 2);
/** Draws something on its own sheet first, then lays the whole of it down. */
export function layer(g: G, draw: (l: G) => void, alpha = 1, how: GlobalCompositeOperation = "source-over") {
  const side = g.canvas.width;
  let pool = pools.get(side);
  if (!pool) keepSurface(pools, side, (pool = { all: [], used: 0 }), side);
  const l = (pool.all[pool.used++] ??= blank(side));
  l.setTransform(1, 0, 0, 1, 0, 0);
  l.globalAlpha = 1;
  l.globalCompositeOperation = "source-over";
  l.fillStyle = l.strokeStyle = "#000";
  l.lineCap = "butt";
  l.imageSmoothingEnabled = true;
  l.clearRect(0, 0, side, side);
  units(l, side);
  draw(l);
  pool.used--;
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = alpha;
  g.globalCompositeOperation = how;
  g.drawImage(l.canvas, 0, 0);
  g.restore();
}
export const both =
  (...all: Draw[]): Draw =>
  (g, k, e) =>
    all.forEach((draw) => {
      g.save();
      draw(g, k, e);
      g.restore();
    });
/** Drawn at another size, for boards whose tiles swell or move past the edge. */
export const fit =
  (s: number, draw: Draw, x = 0, y = 0): Draw =>
  (g, k, e) => {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    draw(g, k, e);
    g.restore();
  };
/** Lays down where something was, fading, and then where it is now. */
export const smear =
  (at: (g: G, k: number, e: Env) => void, shutter: number, moments: number): Draw =>
  (g, k, e) => {
    const open = shutter * wide(e.blur),
      many = ceil(moments * max(1, wide(e.blur)));
    if (open)
      layer(g, (l) => {
        for (let i = 1; i <= many; i++) layer(l, (m) => at(m, k - (open * i) / many, e), 1 / many, "lighter");
        // Where it is now nothing older shows through.
        layer(l, (m) => at(m, k, { ...e, all: [[0, 0, 0]], one: [0, 0, 0], two: [0, 0, 0] }), 1, "destination-out");
      });
    at(g, k, e);
  };
