import { box, icon, rect, tube, line, group, dot, form, path, oval } from "./parts";

/** Panels, frames and how a page is put together. */
export const layout = {
  closepanel: icon("Close panel", "nod", (p) => [
    box(p.paper, 4, 9, 56, 46, 8),
    rect(9, 14, 17, 34.5, 4, p.blue.base, p.blue.line, 2),
    tube(p.violet, "M46.5 23L38 31.5L46.5 40", 8.5),
  ]),
  openpanel: icon("Open panel", "nod", (p) => [
    box(p.paper, 4, 9, 56, 46, 8),
    rect(9, 14, 9, 34.5, 3.5, p.blue.base, p.blue.line, 2),
    tube(p.violet, "M30 23L38.5 31.5L30 40", 8.5),
  ]),
  apps: icon("Apps", "spring", (p) => [13, 32, 51].flatMap((y, r) => [13, 32, 51].map((x, c) => box([p.red, p.gold, p.green, p.gold, p.blue, p.violet, p.green, p.violet, p.sky][3 * r + c], x - 7, y - 7, 14, 14, 5)))),
  rightpanel: icon("Right panel", "nod", (p) => [
    box(p.paper, 4, 9, 56, 46, 8),
    line("M12 21H29M12 30H29M12 39H22", p.slate.shade, 3.6),
    group("translate(0)", rect(36, 14, 19, 34.5, 4, p.violet.base, p.violet.line, 2), line("M41 22H50M41 29H47", p.violet.line, 3)),
  ]),
  template: icon("Template", "stamp", (p) => [box(p.blue, 6, 7, 52, 15, 5), box(p.violet, 6, 26, 30, 31, 5), box(p.sky, 40, 26, 18, 13.5, 5), box(p.gold, 40, 43.5, 18, 13.5, 5)]),
  topbar: icon("Top bar", "nod", (p) => [
    box(p.paper, 5, 7, 54, 50, 8),
    line("M14 32H50M14 40H50M14 48H34", p.slate.shade, 3.6),
    group("translate(0)", box(p.blue, 5, 7, 54, 16, 7), line("M38 14.5H51", p.blue.line, 3.6), dot(14.5, 14.5, 2.8, p.blue.line)),
  ]),
  tablerows: icon("Table rows", "nod", (p) => [p.blue, p.sky, p.violet].map((c, i) => group("translate(0)", box(c, 6, 7.5 + 17.5 * i, 52, 14.5, 5), dot(14, 14.7 + 17.5 * i, 2.6, c.line), line(`M22 ${14.7 + 17.5 * i}H${[46, 38, 42][i]}`, c.line, 3.4)))),
  collapserows: icon("Collapse rows", "nod", (p) => [
    form(p.blue, "M16 6.5Q19 3.5 22.5 6.5L32 14.8L41.5 6.5Q45 3.5 48 6.5Q51 10 47.5 13L35.5 23.5Q32 26 28.5 23.5L16.5 13Q13 10 16 6.5Z"),
    form(p.blue, "M16 57.5Q19 60.5 22.5 57.5L32 49.2L41.5 57.5Q45 60.5 48 57.5Q51 54 47.5 51L35.5 40.5Q32 38 28.5 40.5L16.5 51Q13 54 16 57.5Z"),
    tube(p.violet, "M8 32H56", 8.5),
  ]),
  responsive: icon("Responsive screens", "nod", (p) => [
    tube(p.slate, "M27 40V51M16 53H34", 7),
    group("translate(0)", box(p.slate, 4, 7, 47, 36, 6), rect(8.5, 11.5, 38, 27, 3, p.sky.base, p.slate.line, 1.8), rect(12.5, 15.5, 12, 18, 2, p.sky.light), rect(28, 15.5, 14, 4.5, 2, p.sky.light)),
    group("translate(0)", box(p.slate, 38, 22, 22, 36, 5.5), rect(41.5, 26, 15, 26, 2.5, p.violet.base, p.slate.line, 1.8), rect(44, 29, 10, 7, 1.6, p.violet.light), rect(44, 39, 10, 3.6, 1.6, p.violet.light)),
  ]),
  heading: icon("Heading", "stamp", (p) => [tube(p.violet, "M20 32H44", 11), tube(p.blue, "M16.5 10V54", 12.5), tube(p.blue, "M47.5 10V54", 12.5)]),
  addtolist: icon("Add to list", "nod", (p) => [tube(p.blue, "M9 14H55", 8.5), tube(p.blue, "M9 30H55", 8.5), tube(p.sky, "M28 46H9", 8.5), group("translate(0)", line("M36 47.5H58M47 36.5V58.5", p.green.line, 9), line("M36 47.5H58M47 36.5V58.5", p.green.base, 4.6))]),
  textcursor: icon("Text cursor", "nod", (p) => [tube(p.blue, "M22 8.5Q32 8.5 32 16.5Q32 8.5 42 8.5M32 14V50M22 55.5Q32 55.5 32 47.5Q32 55.5 42 55.5", 8.5)]),
  codeblock: icon("Code block", "nod", (p) => [
    box(p.slate, 5, 8, 54, 48, 7),
    group("translate(0)", dot(13.5, 16, 2.4, p.red.base), dot(20.5, 16, 2.4, p.gold.base), dot(27.5, 16, 2.4, p.green.base)),
    line("M13 26.5H28", p.violet.base, 4.4),
    line("M20 35.5H44", p.sky.base, 4.4),
    line("M20 44.5H36", p.gold.base, 4.4),
  ]),
  pip: icon("Picture in picture", "nod", (p) => [box(p.slate, 4, 9, 56, 46, 8), box(p.sky, 9, 14, 46, 36, 4), box(p.violet, 31, 30, 21, 17, 4)]),
  selection: icon("Selection", "nod", (p) => [
    line("M20 10H27M37 10H44", p.blue.base, 4.6),
    line("M54 20V27M54 37V44", p.blue.base, 4.6),
    line("M20 54H27M37 54H44", p.blue.base, 4.6),
    line("M10 20V27M10 37V44", p.blue.base, 4.6),
    ...[[10, 10], [54, 10], [54, 54], [10, 54]].map(([x, y]) => box(p.violet, x - 6, y - 6, 12, 12, 3.5)),
  ]),
  replace: icon("Replace", "nod", (p) => [
    box(p.violet, 5, 5, 26, 26, 7),
    box(p.violet, 33, 33, 26, 26, 7),
    group("translate(0)", line("M46 25Q46 15.5 38 15.5", p.slate.shade, 4.6), path("M40.5 9.4V21.6L33.6 15.5Z", p.slate.shade, p.slate.shade, 2)),
  ]),
  frame: icon("Frame", "nod", (p) => [tube(p.blue, "M19 6V58", 9), tube(p.blue, "M45 6V58", 9), tube(p.violet, "M6 19H58", 9), tube(p.violet, "M6 45H58", 9)]),
  carousel: icon("Carousel", "nod", (p) => [
    box(p.sky, 3, 17, 18, 30, 5),
    box(p.sky, 43, 17, 18, 30, 5),
    group("translate(0)", box(p.blue, 15, 9, 34, 46, 7), dot(25, 20, 3.8, p.gold.base), path("M19 47L28 35Q30 33 32 35L38 41.5L40 39.5Q41.6 38 43.2 39.6L45.6 42.5V48Q45.6 51.6 42 51.6H22.6Q18.6 51.6 18.6 48Z", p.blue.light)),
  ]),
  borders: icon("Borders", "nod", (p) => [
    line("M32 19V45M19 32H45", p.sky.base, 5),
    tube(p.blue, "M10 10H54", 9),
    tube(p.blue, "M54 10V54", 9),
    tube(p.blue, "M54 54H10", 9),
    tube(p.blue, "M10 54V10", 9),
  ]),
  bottompanel: icon("Bottom panel", "nod", (p) => [
    box(p.slate, 5, 7, 54, 50, 8),
    group("translate(0)", rect(10, 12, 44, 40, 4, p.paper.base), line("M17 20H38M17 28H30", p.paper.line, 3.4)),
    box(p.violet, 10, 36, 44, 16, 4),
  ]),
  blend: icon("Blend", "nod", (p) => [
    oval(22.5, 32, 18, 18, p.blue.base, p.blue.line, 2.6),
    oval(41.5, 32, 18, 18, p.rose.base, p.rose.line, 2.6),
    path("M32 16.8C36.8 20 40.4 25.6 40.4 32C40.4 38.4 36.8 44 32 47.2C27.2 44 23.6 38.4 23.6 32C23.6 25.6 27.2 20 32 16.8Z", p.violet.base, p.violet.line, 2.2),
  ]),
};
