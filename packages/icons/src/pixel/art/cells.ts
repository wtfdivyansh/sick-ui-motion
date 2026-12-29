import type { Part } from "../types";

type Grid = Pick<Part, "x" | "y" | "g">;
type At = (x: number, y: number) => number | string | undefined;

export const fill = (w: number, h: number, t: number | string) => Array.from({ length: h }, () => String(t).repeat(w));
export const none: { g: string[] } = { g: [] };
// shapes worked out from a rule: at(x, y) gives a tone or "."
export const plot = (w: number, h: number, at: At): string[] => Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => at(x, y) ?? ".").join(""));
// a lit ball, w cells across
export const ball = (w: number, bright = 0) => plot(w, w, (x, y) => {
  const c = (w - 1) / 2, X = (x - c) / (w / 2), Y = (y - c) / (w / 2);
  if (Math.hypot(X, Y) > 1.0) return ".";
  const l = X + Y;
  return Math.min(6, (Math.hypot(X + 0.42, Y + 0.42) < 0.26 ? 6 : l < -0.65 ? 5 : l < 0.2 ? 4 : l < 0.85 ? 3 : 2) + bright);
});
// turn a part about a point, cell by cell; the outline is worked out again after the turn, so the light stays put
export const turn = (p: Grid, deg: number, cx: number, cy: number) => {
  const a = (-deg * Math.PI) / 180, w = 24;
  return { x: -4, y: -4, g: plot(w, w, (X, Y) => {
    const dx = X - 4 - cx, dy = Y - 4 - cy;
    const x = Math.round(cx + dx * Math.cos(a) - dy * Math.sin(a)) - p.x, y = Math.round(cy + dx * Math.sin(a) + dy * Math.cos(a)) - p.y;
    return p.g[y]?.[x] ?? ".";
  }) };
};
export const dot = (x: number, y: number, g = ["65", "54"]) => ({ x, y, g });
