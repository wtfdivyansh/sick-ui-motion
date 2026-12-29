import { clamp, floor, max, round } from "./maths";
import { type Draw, type Env, type Rgb, blend } from "./paint";

/** A tone from 0 (darkest) to 5, plus 8 for each further colour of the palette. -1 is nothing. */
export type Tone = number;
const boards = new Map<number, { s: CanvasRenderingContext2D; data: ImageData; map: Int16Array }>();
const board = (n: number) => {
  let it = boards.get(n);
  if (!it) {
    const c = document.createElement("canvas");
    c.width = c.height = n;
    const s = c.getContext("2d", { willReadFrequently: true })!;
    boards.set(n, (it = { s, data: s.createImageData(n, n), map: new Int16Array(n * n) }));
  }
  return it;
};
const WHITE: Rgb = [255, 255, 255],
  DEEP: Rgb = [24, 18, 52];
const ramps = new Map<string, Rgb[]>();
/** Solid sprites: outline, shade, base, light, pale, white. Light ones (`glow`) keep one colour and only get stronger. */
const LIT = [0.14, 0.32, 0.52, 0.72, 0.88, 1];
const ramp = (e: Env, hue: number, glow: boolean) => {
  const c = e.all[hue % e.all.length],
    id = `${c} ${glow}`;
  let r = ramps.get(id);
  if (!r) {
    r = glow
      ? LIT.map(() => c)
      : [blend(c, DEEP, 0.66), blend(c, DEEP, 0.32), c, blend(c, WHITE, 0.3), blend(c, WHITE, 0.62), blend(c, WHITE, 0.93)];
    ramps.set(id, r);
  }
  return r;
};
/** A small drawing made of whole pixels, moved in steps like a sprite. Every pixel asks for its tone; x and y count pixels from the middle. */
export const sprite =
  (
    n: number,
    steps: number,
    at: (k: number) => (x: number, y: number) => Tone,
    { glow = false, line = !glow }: { glow?: boolean; line?: boolean } = {},
  ): Draw =>
  (g, k, e) => {
    const { s, data, map } = board(n),
      ink = at(floor(k * steps + 1e-6) / steps),
      used: Rgb[][] = [],
      v = data.data,
      mid = (n - 1) / 2;
    for (let j = 0, o = 0; j < n; j++) for (let i = 0; i < n; i++, o++) map[o] = ink(i - mid, j - mid);
    for (let j = 0, o = 0; j < n; j++)
      for (let i = 0; i < n; i++, o++) {
        let t = map[o];
        // The outline is one pixel of the darkest tone, all the way round.
        if (t < 0 && line) {
          const near = max(i ? map[o - 1] : -1, i < n - 1 ? map[o + 1] : -1, j ? map[o - n] : -1, j < n - 1 ? map[o + n] : -1);
          if (near >= 0) t = floor(near / 8) * 8;
        }
        if (t < 0) {
          v[o * 4 + 3] = 0;
          continue;
        }
        const hue = floor(t / 8),
          c = (used[hue] ??= ramp(e, hue, glow))[t % 8];
        v[o * 4] = c[0];
        v[o * 4 + 1] = c[1];
        v[o * 4 + 2] = c[2];
        v[o * 4 + 3] = glow ? LIT[t % 8] * 255 : 255;
      }
    s.putImageData(data, 0, 0);
    g.save();
    g.imageSmoothingEnabled = false;
    g.drawImage(s.canvas, -1, -1, 2, 2);
    g.restore();
  };
/** Light from 0 to 1 as one of six tones, or nothing. */
export const tone = (v: number, hue = 0): Tone => (v < 0.09 ? -1 : round(clamp((v - 0.09) / 0.86) * 5) + hue * 8);
