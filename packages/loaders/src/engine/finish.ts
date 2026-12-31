import { clamp, floor, hypot, max, min, mix, round, smooth, sqrt, wide } from "./maths";
import { type Draw, type Finish, type G, keepSurface, blank, blend, css, layer, units, unlit, shine } from "./paint";
import { type Outline, dot } from "./shapes";

const ORDER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const small = new Map<string, G>();
const masks = new Map<string, HTMLCanvasElement>();
/** One cut-out for a whole board of cells. */
function mask(side: number, n: number, form: "dot" | "pixel" | "tile" | "round") {
  const key = `${side} ${n} ${form}`;
  let c = masks.get(key);
  if (!c) {
    const g = blank(side),
      s = side / n;
    g.beginPath();
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * s,
          y = (j + 0.5) * s;
        if (form === "dot" || form === "round") dot(g, x, y, s * (form === "dot" ? 0.43 : 0.37));
        else if (form === "tile") g.roundRect(x - s * 0.335, y - s * 0.335, s * 0.67, s * 0.67, s * 0.07);
        else {
          const gap = s < 3 ? 0 : max(1, round(s * 0.26));
          g.rect(round(i * s), round(j * s), round((i + 1) * s) - round(i * s) - gap, round((j + 1) * s) - round(j * s) - gap);
        }
      }
    g.fill();
    keepSurface(masks, key, (c = g.canvas), side);
  }
  return c;
}
/** Draws a loader on a tiny canvas and shows every one of its pixels as a lamp, a pixel, a dot of ink or a square. */
export const on =
  (finish: Finish, n: number, draw: Draw, glow = 0): Draw =>
  (g, k, e) => {
    const id = `${n}`,
      side = g.canvas.width;
    let s = small.get(id);
    if (!s) small.set(id, (s = blank(n)));
    s.setTransform(1, 0, 0, 1, 0, 0);
    s.globalAlpha = 1;
    s.globalCompositeOperation = "source-over";
    s.clearRect(0, 0, n, n);
    units(s, n);
    if (finish === "lamps" && glow && e.blur) {
      // What was lit a moment ago is still glowing, in the second colour.
      const old = { ...e, one: e.two, all: [e.two, ...e.all.slice(1)], blur: 0 };
      for (let m = 3; m > 0; m--) layer(s, (l) => draw(l, k - (glow * m * wide(e.blur)) / 3, old), min(1, 0.3 + 0.7 * e.blur) * 0.5 * (1 - m / 4) ** 1.3);
    }
    draw(s, k, e);
    const big = (l: G, from: CanvasImageSource, soft = false) => {
      l.setTransform(1, 0, 0, 1, 0, 0);
      l.imageSmoothingEnabled = soft;
      l.drawImage(from, 0, 0, side, side);
    };
    if (finish === "squares") {
      g.save();
      g.setTransform(1, 0, 0, 1, 0, 0);
      layer(g, (l) => {
        l.fillStyle = unlit(e, 0.13);
        l.fillRect(-1, -1, 2, 2);
        l.globalCompositeOperation = "destination-in";
        big(l, mask(side, n, e.round ? "round" : "tile"));
      });
      g.restore();
    }
    if (finish === "lamps" || finish === "squares") {
      g.save();
      g.globalAlpha = (finish === "lamps" ? 0.34 : 0.16) * shine(e.one);
      big(g, s.canvas, true);
      g.restore();
      layer(g, (l) => {
        big(l, s.canvas);
        l.globalCompositeOperation = "destination-in";
        big(l, mask(side, n, finish === "lamps" ? "dot" : e.round ? "round" : "tile"));
      });
      return;
    }
    const data = s.getImageData(0, 0, n, n),
      v = data.data;
    if (finish === "dither") {
      for (let o = 0; o < n * n; o++) {
        const q = max(0, (v[o * 4 + 3] / 255) ** 0.75 * 1.08 - 0.08) * 4,
          t = floor(q) + (q % 1 > ORDER[(floor(o / n) & 3) * 4 + ((o % n) & 3)] ? 1 : 0);
        v[o * 4 + 3] = [0, 84, 140, 200, 255][t];
      }
      s.putImageData(data, 0, 0);
      layer(g, (l) => {
        big(l, s!.canvas);
        l.globalCompositeOperation = "destination-in";
        big(l, mask(side, n, "pixel"));
      });
      return;
    }
    layer(g, (l) => {
      l.setTransform(1, 0, 0, 1, 0, 0);
      const c = side / n;
      l.beginPath();
      for (let o = 0; o < n * n; o++) if (v[o * 4 + 3] > 8) dot(l, ((o % n) + 0.5) * c, (floor(o / n) + 0.5) * c, c * 0.5 * sqrt(v[o * 4 + 3] / 255));
      l.fill();
      for (let o = 3; o < v.length; o += 4) if (v[o] > 4) v[o] = 255;
      s!.putImageData(data, 0, 0);
      l.globalCompositeOperation = "source-in";
      big(l, s!.canvas);
    });
  };

const sheets = new Map<number, { g: G; data: ImageData }>();
const sheet = (n: number) => {
  let s = sheets.get(n);
  if (!s) {
    const g = blank(n);
    sheets.set(n, (s = { g, data: g.createImageData(n, n) }));
  }
  return s;
};
/** A picture worked out cell by cell: how strong each one is. Strong ones have the first colour, weak ones the second. `hot` ones keep the second colour further in. */
export const picture =
  (n: number, at: (k: number) => (x: number, y: number) => number, hot = false): Draw =>
  (g, k, e) => {
    const { g: s, data } = sheet(n),
      ink = at(k),
      v = data.data;
    for (let j = 0, o = 0; j < n; j++)
      for (let i = 0; i < n; i++, o += 4) {
        const a = clamp(ink(((i + 0.5) / n) * 2 - 1, ((j + 0.5) / n) * 2 - 1)),
          h = hot ? 0.85 * smooth(0.85, 0.2, a) : smooth(0.95, 0.35, a);
        for (let c = 0; c < 3; c++) v[o + c] = mix(e.one[c], e.two[c], h);
        v[o + 3] = a * 255;
      }
    s.putImageData(data, 0, 0);
    g.imageSmoothingEnabled = false;
    g.drawImage(s.canvas, -1, -1, 2, 2);
  };
/** The same in two colours: how strong each cell is in the first and in the second. */
export const duet =
  (n: number, at: (k: number) => (x: number, y: number) => readonly [number, number]): Draw =>
  (g, k, e) => {
    const { g: s, data } = sheet(n),
      ink = at(k),
      v = data.data;
    for (let j = 0, o = 0; j < n; j++)
      for (let i = 0; i < n; i++, o += 4) {
        const [a, b] = ink(((i + 0.5) / n) * 2 - 1, ((j + 0.5) / n) * 2 - 1),
          h = smooth(-0.25, 0.25, b - a);
        for (let c = 0; c < 3; c++) v[o + c] = mix(e.one[c], e.two[c], h);
        v[o + 3] = clamp(max(a, b)) * 255;
      }
    s.putImageData(data, 0, 0);
    g.imageSmoothingEnabled = false;
    g.drawImage(s.canvas, -1, -1, 2, 2);
  };
/** Something drawn on n by n lamps that glow on for a moment. */
export const lamps = (n: number, draw: Draw, glow = 0): Draw => on("lamps", n, draw, glow);

const SCREEN = (() => {
  const out: [number, number][] = [],
    s = 0.118;
  for (let j = -9; j < 9; j++)
    for (let i = -9; i < 9; i++) {
      const x = (i + 0.5 + (j + 0.5)) * s * Math.SQRT1_2,
        y = (j + 0.5 - (i + 0.5)) * s * Math.SQRT1_2;
      if (hypot(x, y) <= 0.92) out.push([x, y]);
    }
  return out;
})();
/** A round halftone screen at 45 degrees. The dots stand still; `at` says how much ink each one holds. */
export const screen =
  (at: (k: number) => (x: number, y: number) => number, shutter = 0.04): Draw =>
  (g, k, e) => {
    const looks = Array.from({ length: 4 }, (_, i) => at(k - (i / 4) * shutter * wide(e.blur)));
    for (const [x, y] of SCREEN) {
      const v = looks.reduce((sum, look) => sum + clamp(look(x, y)), 0) / looks.length;
      const lit = smooth(0, 0.7, v);
      g.beginPath();
      dot(g, x, y, 0.118 * mix(0.12, 0.56, v));
      for (const ink of [unlit(e, 0.18, 1 - lit), css(e.one, lit)]) {
        g.fillStyle = ink;
        g.fill();
      }
    }
  };
/** A shape that burns and cools where it has been: first colour, second colour, nothing. For drawing on lamps. */
export const cooling =
  (path: Outline, shutter: number, moments = 20): Draw =>
  (g, k, e) => {
    const lay = (at: number, fill: string) => {
      g.beginPath();
      path(g, at);
      g.globalCompositeOperation = "destination-out";
      g.fillStyle = "#000";
      g.fill();
      g.globalCompositeOperation = "source-over";
      g.fillStyle = fill;
      g.fill();
    };
    if (e.blur)
      for (let m = moments; m > 0; m--) {
        const age = m / moments;
        lay(k - age * shutter * e.blur, css(blend(e.one, e.two, smooth(0, 0.4, age)), 0.82 * (1 - age) ** 2));
      }
    lay(k, css(e.one));
  };
