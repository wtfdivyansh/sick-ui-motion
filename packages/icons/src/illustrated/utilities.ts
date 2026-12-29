import {
  badge,
  group,
  box,
  burst,
  dot,
  form,
  icon,
  line,
  move,
  oval,
  path,
  pearl,
  plus,
  rect,
  rotate,
  screen,
  slide,
  tilt,
  tube,
} from "./parts";
import type { Inks } from "./ink";

export function page(p: Inks) {
  return [
    form(p.paper, "M11 11Q11 6 17 6H37L52 21V52Q52 58 46 58H17Q11 58 11 52Z", "M15 21V13Q15 10 20 10H30"),
    form(p.blue, "M37 6V16Q37 21 42 21H52Z"),
  ];
}
export function disable(p: Inks) {
  return move(9, 9, ["scale(.12)", "scale(1.05)"], [tube(p.red, "M9 9L55 55", 8)]);
}
function brackets(p: Inks) {
  return [0, 90, 180, 270].map((a) => rotate(a, tube(p.blue, "M7 18V10Q7 7 10 7H18", 6.5)));
}
/** The next picture along, standing behind the one you are looking at. */
export function nightPicture(p: Inks) {
  return group("translate(0)", box(p.violet, 32, 20, 28, 24), pearl(53, 27, 3.4, p.paper), form(p.blue, "M33 40Q40 30 46 36Q52 31 59 38V43H33Z"));
}
/** One ray of the sun in Theme, at an angle. */
export function ray(angle: number) {
  const [x, y] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
  return `M${(32 + 24 * x).toFixed(1)} ${(32 + 24 * y).toFixed(1)}L${(32 + 28.5 * x).toFixed(1)} ${(32 + 28.5 * y).toFixed(1)}`;
}
export function filmFrame(p: Inks) {
  return group("translate(0)", rect(16, 15, 32, 34, 3, p.blue.base), form(p.paper, "M26 22L41 32L26 42Z"));
}

export const utilities = {
  screenshare: icon("Share screen", "lift", (p) => [
    tube(p.slate, "M32 45V55M20 55.5H44", 7),
    ...screen(p, 8, 38),
    slide(0, -5, [form(p.green, "M32 15L46 29H38V39H26V29H18Z")]),
  ]),
  cameraoff: icon("Camera off", "shake", (p) => [
    form(p.blue, "M6 23Q6 17 12 17H20L24 11H40L44 17H52Q58 17 58 23V46Q58 51 52 51H12Q6 51 6 46Z"),
    pearl(32, 34, 14, p.slate),
    pearl(32, 34, 8, p.sky),
    disable(p),
  ]),
  wifioff: icon("Wi-Fi off", "sway", (p) => [
    ...["M7 23Q32 1 57 23", "M16 34Q32 20 48 34", "M24 44Q32 38 40 44"].map((d) => tube(p.sky, d, 8)),
    pearl(32, 53, 4.6, p.blue),
    disable(p),
  ]),
  qrscan: icon("Scan code", "stamp", (p) => [
    ...brackets(p),
    box(p.paper, 11.5, 15, 41, 34, 4.5),
    ...[16.5, 24, 29, 37, 43.5].map((x, i) => rect(x, 20.5, i % 2 ? 3 : 4.4, 23, 1, p.slate.line)),
    move(32, 32, ["translateY(-15px)", "translateY(15px)"], [tube(p.red, "M9 32H55", 6.4)], 740),
  ]),
  zip: icon("Zip file", "lift", (p) => [
    ...page(p),
    ...[10, 16, 22, 28, 34].map((y, i) => rect(24 + 6 * (i % 2), y, 6, 6, 1, p.slate.line)),
    slide(0, -14, [box(p.gold, 23, 37, 15, 14, 4), rect(27, 43, 7, 4, 2, p.gold.line)]),
  ]),
  folderopen: icon("Open folder", "flutter", (p) => [
    form(p.gold, "M6 17Q6 11 12 11H26L32 18H48Q53 18 53 23V51H6Z", "M11 18H23"),
    slide(2, -5, [box(p.paper, 13, 19, 36, 23, 3), line("M19 25H38", p.blue.shade, 3)]),
    move(
      9,
      51,
      ["scaleY(.5) skewX(-18deg)", "scaleY(1.08)"],
      [form(p.gold, "M6 53L14 32Q15 29 20 29H55Q61 29 58 35L52 52Z", "M17 37L19 34H37")]
    ),
  ]),
  fileplus: icon("New document", "spring", (p) => [
    ...page(p),
    line("M19 26H34M19 34H27", p.slate.shade, 3),
    badge(p.green, 46, 45, plus),
  ]),
  gallery: icon("Gallery", "flutter", (p) => [
    group("translate(0)", box(p.rose, 4, 20, 28, 24), pearl(18, 32, 5, p.gold)),
    nightPicture(p),
    group("translate(0)", box(p.sky, 12, 14, 40, 36), pearl(41, 25, 5.4, p.gold), form(p.green, "M13 43L25 29L34 40L41 34L51 44V49H13Z")),
  ]),
  movie: icon("Film", "sway", (p) => [box(p.slate, 6, 11, 52, 42), filmFrame(p), ...[11, 53].flatMap((x) => [16, 25, 34, 43].map((y) => rect(x - 2, y, 4, 5, 1, p.paper.light)))]),
  pdf: icon("PDF", "stamp", (p) => [
    ...page(p),
    box(p.red, 5, 24, 54, 25, 6),
    ...["M13 43V30H18Q25 30 22 35Q21 37 13 37", "M28 30V43Q39 45 39 37Q39 29 28 30", "M45 43V30H53M45 36H51"].map((d) => line(d, p.paper.shine, 3)),
  ]),
  password: icon("Password", "scribble", (p) => [
    box(p.paper, 4, 11, 56, 26, 9),
    ...[15, 27, 39].map((x) => dot(x, 24, 4, p.slate.line)),
    tube(p.slate, "M42 43V39Q42 33 48 33Q54 33 54 39V43", 7),
    box(p.gold, 36, 41, 24, 18, 6),
    dot(48, 50, 2.8, p.gold.line),
  ]),
  twofactor: icon("Two-factor", "stamp", (p) => [
    box(p.slate, 6, 4, 34, 56, 8),
    rect(10.5, 9, 25, 42, 3, p.blue.base),
    line("M20 55.5H26", p.paper.light, 2.4),
    box(p.paper, 20, 23, 40, 21, 7),
    ...[29, 40, 51].map((x) => pearl(x, 33, 4, p.green)),
  ]),
  shieldalert: icon("Security alert", "shake", (p) => [
    form(
      p.red,
      "M32 5L54 14V27Q53 48 32 58Q10 48 10 26V14Z",
      "M15 26V17L30 11",
      "M13 30Q21 44 32 49Q46 43 51 30Q47 48 32 55Q19 48 13 30"
    ),
    line("M32 19V32", p.paper.shine, 6),
    dot(32, 42.4, 3.3, p.paper.shine),
  ]),
  accessibility: icon("Accessibility", "lift", (p) => [
    ...["M10 20L30 26", "M54 20L34 26", "M30 38L19 56", "M34 38L45 56"].map((d) => tube(p.blue, d, 10)),
    tube(p.blue, "M32 27V38", 13),
    pearl(32, 11, 6.6, p.blue),
  ]),
  flashlight: icon("Flashlight", "shake", (p) => [
    path("M18 20L8 5Q32 -1 56 5L46 20Z", p.gold.light),
    box(p.blue, 23, 31, 18, 29, 5),
    form(p.blue, "M15 23H49L41 36H23Z"),
    box(p.slate, 13, 17, 38, 8.5, 4),
    line("M32 44V51", p.blue.line, 7),
    pearl(32, 44, 4, p.gold),
  ]),
  streetmap: icon("Map", "flutter", (p) => [
    move(
      32,
      32,
      ["scaleX(.62)", "scaleX(1.03)"],
      [
        form(p.green, "M6 15L23 9L41 15L58 9V49L41 55L23 49L6 55Z"),
        path("M23 10L41 16V54L23 48Z", p.green.shade),
        line("M23 11V49M41 16V54", p.green.line, 2),
        line("M9 39L23 30L41 36L52 29", p.paper.light, 5),
      ]
    ),
    slide(0, -5, [form(p.red, "M41 35Q29 24 29 17A12 12 0 0 1 53 17Q53 24 41 35Z"), dot(41, 17, 5, p.red.light)]),
  ]),
  calendarevent: icon("Add event", "spring", (p) => [
    box(p.paper, 7, 11, 46, 43),
    box(p.red, 7, 11, 46, 14),
    ...[18, 42].map((x) => box(p.slate, x - 3, 5, 6, 13, 3)),
    line("M15 47H25", p.slate.shade, 3.4),
    box(p.blue, 13, 30, 24, 9, 3.5),
    badge(p.green, 46, 45, plus),
  ]),
  deadline: icon("Due date", "nod", (p) => [
    box(p.paper, 8, 11, 48, 46),
    box(p.violet, 8, 11, 48, 14, 5),
    ...[19, 45].map((x) => box(p.slate, x - 3, 5, 6, 13, 3)),
    ...[[18, 34], [31, 34], [18, 47]].map(([x, y]) => line(`M${x - 3} ${y - 3}l6 6M${x + 3} ${y - 3}l-6 6`, p.slate.shade, 3)),
    dot(41, 43.5, 3.2, p.slate.line),
    tube(p.red, "M41 34.7A8.8 8.8 0 1 1 40.9 34.7", 5.4),
  ]),
  theme: icon("Theme", "sway", (p) => [
    oval(32, 32, 18.5, 18.5, p.slate.base, p.slate.line, 2.6),
    form(p.gold, "M32 13.5A18.5 18.5 0 0 0 32 50.5Z"),
    burst(40, 27, 5.6, p.paper),
    dot(38, 39, 2, p.paper.shine),
    line([-90, -135, 180, 135, 90].map(ray).join(""), p.gold.base, 4),
  ]),
  support: icon("Support", "lift", (p) => [
    tube(p.slate, "M10 32C10 0 54 0 54 32", 9),
    line("M13 22Q17 9.5 29 8.2", p.slate.light, 1.8),
    ...[12, 52].map((x) => slide(0, 4, [box(p.blue, x - 7, 26, 14, 22, 6)])),
    tilt(52, 42, -17, [tube(p.slate, "M52 43Q52 55 35 55", 6.8), box(p.sky, 26, 51, 12, 8, 4)]),
  ]),
};
