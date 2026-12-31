import { icon, tube, group, box, pearl, line, form, dot, path, oval, star } from "./parts";
import { tag } from "./daily";

/** Money, orders and the people who deal with them. */
export const business = {
  dollar: icon("Dollar", "spring", (p) => [
    tube(p.green, "M32 6V58", 8),
    tube(p.green, "M46.5 21.5C44.5 15.5 39.5 13 32 13C23.5 13 17.5 16.5 17.5 22.5C17.5 29.5 24 31 32 32C40 33 46.5 34.5 46.5 41.5C46.5 47.5 40.5 51 32 51C24.5 51 19.5 48.5 17.5 42.5", 10.5),
  ]),
  tags: icon("Tags", "sway", (p) => [
    group("translate(13 0) scale(.86)", ...tag(p.violet)),
    group("translate(0 8) scale(.86)", ...tag(p.gold)),
  ]),
  scale: icon("Scale", "sway", (p) => [
    tube(p.slate, "M32 12V54", 7),
    box(p.slate, 18, 52, 28, 7.5, 3.5),
    tube(p.gold, "M10 15H54", 7.5),
    pearl(32, 12, 5.5, p.gold),
    group("translate(0)", line("M11 16L4.5 35M11 16L17.5 35", p.slate.line, 2.6), form(p.blue, "M1.5 35H20.5Q20 45 11 45Q2 45 1.5 35Z")),
    group("translate(0)", line("M53 16L46.5 35M53 16L59.5 35", p.slate.line, 2.6), form(p.blue, "M43.5 35H62.5Q62 45 53 45Q44 45 43.5 35Z")),
  ]),
  percent: icon("Percent", "spring", (p) => [
    tube(p.violet, "M47.5 11L16.5 53", 8.5),
    ...[[17.5, 18], [46.5, 46]].map(([x, y]) => group("translate(0)", pearl(x, y, 10.5, p.blue), dot(x, y, 3.6, p.blue.line))),
  ]),
  calendarcheck: icon("Calendar check", "stamp", (p) => [
    box(p.paper, 7, 12, 50, 45, 7),
    group("translate(0)", box(p.paper, 7, 14, 50, 43, 7)),
    line("M21.5 40.5L29 47.5L43 32.5", p.green.shade, 6),
    group("translate(0)", box(p.blue, 7, 9, 50, 15.5, 6), tube(p.slate, "M20 6V13.5", 7.4), tube(p.slate, "M44 6V13.5", 7.4)),
  ]),
  award: icon("Award", "stamp", (p) => [
    form(p.blue, "M20 36L30 41L24.6 58Q23.4 61 21.4 58.6L18 54L12.6 55Q9.6 55.2 10.8 52.4Z"),
    form(p.blue, "M44 36L34 41L39.4 58Q40.6 61 42.6 58.6L46 54L51.4 55Q54.4 55.2 53.2 52.4Z"),
    group("translate(32 24)", path(Array.from({ length: 12 }, (_, i) => { const at = (deg: number, r: number) => `${(r * Math.sin((deg * Math.PI) / 180)).toFixed(1)} ${(-r * Math.cos((deg * Math.PI) / 180)).toFixed(1)}`; return `${i ? "" : `M${at(-15, 18)}`}Q${at(30 * i, 24.6)} ${at(30 * i + 15, 18)}`; }).join("") + "Z", p.gold.base, p.gold.line, 2.6), oval(0, 0, 12.6, 12.6, p.gold.light, p.gold.line, 1.8)),
    star(32, 24, 9.6, p.red),
  ]),
  daterange: icon("Date range", "nod", (p) => [
    box(p.paper, 7, 12, 50, 45, 7),
    group("translate(0)", box(p.violet, 7, 9, 50, 15.5, 6), tube(p.slate, "M20 6V13.5", 7.4), tube(p.slate, "M44 6V13.5", 7.4)),
    tube(p.sky, "M18.5 40.5H45.5", 8.5),
    pearl(18.5, 40.5, 6.6, p.violet),
    pearl(45.5, 40.5, 6.6, p.violet),
  ]),
  certificate: icon("Certificate", "stamp", (p) => [
    group("translate(0)", box(p.paper, 4, 8, 56, 40, 6), line("M13 18.5H37", p.slate.shade, 3.6)),
    line("M13 36.5C16 28 20 28 19 33C18 38 22 37 24 33C26 30 27 36 31 34", p.blue.shade, 3.2),
    group("translate(0)", form(p.red, "M39 40H53V58Q53 60.6 50.8 59.2L46 56L41.2 59.2Q39 60.6 39 58Z"), pearl(46, 34, 10.8, p.gold), dot(46, 34, 4.4, p.gold.line)),
  ]),
  // from the back to the front, so that what comes out of it passes between the flaps
  openpackage: icon("Open package", "lift", (p) => [
    path("M10 27L32 17L54 27L32 37Z", p.gold.line),
    form(p.sun, "M10 27L32 17L25.5 8.5L3.5 18.5Z"),
    form(p.sun, "M54 27L32 17L38.5 8.5L60.5 18.5Z"),
    form(p.gold, "M10 27L32 37V59L13 50.6Q10 49.2 10 46Z", "M14.5 34V45"),
    form(p.gold, "M54 27L32 37V59L51 50.6Q54 49.2 54 46Z"),
    form(p.sun, "M10 27L32 37L25.5 45.5L3.5 35.5Z"),
    form(p.sun, "M54 27L32 37L38.5 45.5L60.5 35.5Z"),
  ]),
  packagecheck: icon("Package check", "stamp", (p) => [
    group("translate(0)", box(p.gold, 5, 11, 46, 44, 6), line("M6 25H50", p.gold.line, 2.6)),
    line("M28 12.5V36", p.red.base, 8.5),
    group("translate(0)", dot(47, 46, 13.4, p.green.line), dot(47, 46, 11.2, p.green.base), line("M41.4 46.4L45.4 50.4L53 41.8", p.green.line, 4)),
  ]),
};
