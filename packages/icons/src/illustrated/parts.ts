import { dot, group, line, move, oval, path, pearl, pop, rect, slide, tile, tilt, type Drawing, type Shape } from "./drawing";
import type { Inks, Paint } from "./ink";

export type Gesture = "nod" | "spring" | "shake" | "scribble" | "lift" | "sway" | "flutter" | "stamp";

export function icon(label: string, gesture: Gesture, draw: (ink: Inks) => Shape[]): Drawing {
  return { label, gesture, draw };
}

/** Rounded solid with a shaded lower edge, shared by the two ink treatments. */
export function box(p: Paint, x: number, y: number, w: number, h: number, radius = 6) {
  return tile(x, y, w, h, Math.min(w / 2, h / 2, radius), p);
}

export function form(p: Paint, d: string, light?: string, shadow?: string) {
  return group(
    "translate(0)",
    path(d, p.base, p.line, 2.6),
    ...(shadow ? [path(shadow, p.shade)] : []),
    ...(light ? [line(light, p.light, 2.3)] : [])
  );
}

export function tube(p: Paint, d: string, width = 10) {
  return group("translate(0)", line(d, p.line, width), line(d, p.base, width - 4.6));
}

/** The same with finer edges in the outline look, for tubes that lie close together, like fingers. */
export const finger = (p: Paint, d: string, width = 10): Shape => {
  const { children, ...rest } = tube(p, d, width);
  return { ...rest, children: children!.map((shape) => ({ ...shape, pen: 0.65 })) };
};

export function spin(x: number, y: number, ...parts: Shape[]) {
  return move(x, y, [], parts, 600, 0, "rotate(360deg)");
}

export function rotate(angle: number, ...children: Shape[]) {
  return group(`rotate(${angle} 32 32)`, ...children);
}

export function burst(x: number, y: number, r: number, p: Paint) {
  return group(
    `translate(${x} ${y}) scale(${r / 10})`,
    path("M0 -11Q2 -2 10 0Q2 2 0 11Q-2 2 -10 0Q-2 -2 0 -11Z", p.base, p.line, 2)
  );
}

export function badge(p: Paint, x: number, y: number, symbol: string) {
  return pop(x, y, [group(`translate(${x} ${y})`, pearl(0, 0, 12, p), line(symbol, p.line, 3.5))]);
}

export function screen(p: Inks, y = 9, h = 36) {
  return [
    box(p.slate, 8, y, 48, h, 7),
    rect(12, y + 4, 40, h - 9, 3.5, p.sky.base, p.slate.line, 1.9),
    line(`M17 ${y + 15}l6 -6M18 ${y + 21}l12 -12`, p.sky.light, 2.6),
  ];
}

export function cloud(p: Paint) {
  return form(
    p,
    "M18 47C2 47 1 26 14 24C16 5 43 5 47 23C64 24 62 47 47 47Z",
    "M19 23Q23 14 32 15M11 33L13 30",
    "M7 34Q10 41 18 41H47Q55 41 57 34Q57 46 46 45.6H18Q8 45 7 34"
  );
}

export function star(x: number, y: number, r: number, p: Paint) {
  return group(
    `translate(${x} ${y}) scale(${r / 24})`,
    form(
      p,
      "M-3 -22Q0 -27 3 -22L9 -10L22 -8Q27 -7 23 -2L14 7L16 20Q16 25 11 22L0 16L-12 22Q-17 24 -16 19L-14 7L-24 -3Q-26 -8 -21 -8L-9 -10Z",
      "M-17 -4L-6 -6L-1 -16",
      "M-14 15L0 9L14 15V21L0 14L-14 21Z"
    )
  );
}

export function heart(p: Paint) {
  return form(
    p,
    "M32 18C20 0 0 15 8 32Q13 43 32 56Q54 40 57 29C62 10 42 4 32 18Z",
    "M12 24Q12 17 20 16",
    "M9 29Q18 40 32 48Q47 39 55 30Q49 42 32 54Q14 41 9 29"
  );
}

/** The back with its dark inside, the pocket a letter slides into, and the flap over both. */
export function letter(p: Inks, colour: Paint, flap = p.paper, folds = true) {
  const fold = colour === p.paper ? flap.line : colour.line;
  return [
    group("translate(0)", box(colour, 6, 16, 51, 36), path("M9 19H54V34H9Z", colour.shade)),
    group(
      "translate(0)",
      path("M6 21L28 36.6Q31.5 39 35 36.6L57 21V46Q57 52 51 52H12Q6 52 6 46Z", colour.base, colour.line, 2.6),
      ...(folds ? [line("M9 49L26 35.4M54 49L37 35.4", fold, 2)] : [])
    ),
    form(flap, "M7 19Q8 15 12 15H51Q56 15 56 19L35 35Q32 37 29 35Z", "M15 19H37"),
  ];
}

/** Its point is at 31 46. */
export function pencil(p: Inks) {
  return group(
    "translate(31 46) rotate(45)",
    form(p.gold, "M-6.6 -14L-6.6 -33H6.6L6.6 -14Z", "M-2.6 -30V-16"),
    path("M-6.6 -13.5Q-3.3 -16 0 -13.5Q3.3 -16 6.6 -13.5L0 0Z", p.paper.light, p.gold.line, 2.4),
    path("M-2.4 -5L0 0L2.4 -5Z", p.slate.line, p.slate.line, 1.6),
    path("M-6.6 -33V-35.5Q-6.6 -39.5 -2.6 -39.5H2.6Q6.6 -39.5 6.6 -35.5V-33Z", p.red.base, p.red.line, 2.4)
  );
}

export const tick = "M-6 0L-2 4L6 -5";
export const plus = "M-6 0H6M0 -6V6";
export const cross = "M-4 -4L4 4M4 -4L-4 4";

export function waves(p: Paint, x: number, y: number) {
  return [-1, 0, 1].map((n, i) =>
    move(
      x + 8 * n,
      y,
      ["scaleY(.55)", "scaleY(1.24)"],
      [line(`M${x + 8 * n} ${y - (n ? 5 : 10)}v${n ? 10 : 20}`, p.line, 4.2)],
      420,
      i * 80
    )
  );
}

/** A slice of a pie with soft corners, from one angle to another. 0 is up, and it goes round to the right. */
export function slice(x: number, y: number, r: number, from: number, to: number, soft = 2.6) {
  const at = (deg: number, far: number) => { const a = (deg * Math.PI) / 180; return `${+(x + far * Math.sin(a)).toFixed(2)} ${+(y - far * Math.cos(a)).toFixed(2)}`; };
  const turn = (soft / r) * (180 / Math.PI), tip = soft * Math.max(1, 1 / Math.tan(((to - from) * Math.PI) / 360));
  return `M${at(from, tip)}L${at(from, r - soft)}Q${at(from, r)} ${at(from + turn, r)}A${r} ${r} 0 ${to - from - 2 * turn > 180 ? 1 : 0} 1 ${at(to - turn, r)}Q${at(to, r)} ${at(to, r - soft)}L${at(to, tip)}Q${x} ${y} ${at(from, tip)}Z`;
}

/** A speech bubble in one piece, its tail grown out of the bottom left. */
export function balloon(x: number, y: number, w: number, h: number, r: number) {
  const right = x + w, low = y + h;
  return `M${x + r} ${y}H${right - r}Q${right} ${y} ${right} ${y + r}V${low - r}Q${right} ${low} ${right - r} ${low}H${x + 27}Q${x + 22} ${low + 6} ${x + 13} ${low + 8.4}Q${x + 9.6} ${low + 9} ${x + 10.6} ${low + 5.8}L${x + 11.6} ${low - 0.4}Q${x} ${low - 1.6} ${x} ${low - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
}

export function clock(p: Paint, x = 32, y = 32, r = 23) {
  return group(
    `translate(${x} ${y}) scale(${r / 23})`,
    pearl(0, 0, 23, p),
    oval(0, 0, 17.5, 17.5, p.shine, p.line, 2),
    line("M0 0L8 6", p.line, 3.5),
    spin(0, 0, line("M0 0V-12", p.line, 3.6)),
    dot(0, 0, 2.8, p.line)
  );
}

export function checkList(p: Inks) {
  return [
    box(p.paper, 12, 8, 40, 48),
    line("M32 23H44M32 33H44M32 43H40", p.paper.line, 3),
    ...[23, 33, 43].map((y, i) => pop(23, y, [line(`M19 ${y}l3 3l5 -6`, p.green.line, 3.3)], i * 90)),
  ];
}

/** A cog about a point, `r` from there to the tips of its teeth. */
export function gear(p: Paint, x: number, y: number, r: number, teeth = 8) {
  const step = 360 / teeth;
  const at = (deg: number, far: number) => { const a = (deg * Math.PI) / 180; return `${(far * r * Math.sin(a)).toFixed(2)} ${(-far * r * Math.cos(a)).toFixed(2)}`; };
  const d = Array.from({ length: teeth }, (_, i) => `L${at(step * (i - 0.31), 0.74)}L${at(step * (i - 0.2), 1)}L${at(step * (i + 0.2), 1)}L${at(step * (i + 0.31), 0.74)}`).join("");
  return group(`translate(${x} ${y})`, path(`M${d.slice(1)}Z`, p.base, p.line, 2.4), dot(0, 0, 0.3 * r, p.line));
}

export function pin(p: Paint) {
  return form(
    p,
    "M32 58C26 52 11 37 11 26A21 21 0 0 1 53 26C53 37 38 52 32 58Z",
    "M16 24Q17 14 27 11",
    "M15 35Q32 56 49 35L32 56Z"
  );
}

export function bust(p: Paint, x: number, y: number, scale = 1) {
  return group(
    `translate(${x} ${y}) scale(${scale})`,
    form(p, "M-20 17C-19 -2 19 -2 20 17Q20 23 12 23H-12Q-20 23 -20 17Z", "M-15 15Q-13 10 -8 9"),
    pearl(0, -10, 12, p)
  );
}

export { dot, group, line, move, oval, path, pearl, pop, rect, slide, tilt };
