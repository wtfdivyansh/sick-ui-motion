import { inTone } from "./drawing";
import { dot, form, gear, group, icon, pearl, tube, box, path, line } from "./parts";

/** Version control, hooks and the rest of a developer's day. */
export const coding = {
  commit: icon("Commit", "nod", (p) => [tube(p.slate, "M5 32H59", 7.5), tube(p.blue, "M32 20C38.6 20 44 25.4 44 32C44 38.6 38.6 44 32 44C25.4 44 20 38.6 20 32C20 25.4 25.4 20 32 20", 9.5), pearl(32, 32, 7.5, p.paper)]),
  webhook: icon("Webhook", "spring", (p) => ([[p.blue, 0], [p.violet, 120], [p.rose, 240]] as const).map(([c, turn]) =>
    group(`rotate(${turn} 32 36)`, tube(c, "M42 20.5C45.5 12.5 40 5.5 32 5.5C23.5 5.5 18.5 14.5 23.2 21.2L25.8 25.2L15.6 43.5", 8), pearl(14.5, 45.6, 6, c)))),
  settingsgears: icon("Settings gears", "spring", (p) => [gear(p.blue, 25, 25.5, 21.5, 12), gear(p.violet, 45.6, 46.3, 13.2, 6)]),
  pullrequest: icon("Pull request", "lift", (p) => [
    tube(p.slate, "M14 14V50", 7.5),
    tube(p.slate, "M50 50V25Q50 14 39 14H35", 7.5),
    form(p.green, "M37 5.8Q37 2 33.8 4.2L23.5 11.8Q20.8 14 23.5 16.2L33.8 23.8Q37 26 37 22.2Z"),
    pearl(14, 13, 7.6, p.blue),
    pearl(14, 51, 7.6, p.blue),
    pearl(50, 51, 7.6, p.green),
  ]),
  comparebranches: icon("Compare branches", "lift", (p) => [
    tube(p.slate, "M50 50V25Q50 14 39 14H36", 7.5),
    tube(p.slate, "M14 14V39Q14 50 25 50H28", 7.5),
    form(p.violet, "M38 5.8Q38 2 34.8 4.2L24.5 11.8Q21.8 14 24.5 16.2L34.8 23.8Q38 26 38 22.2Z"),
    form(p.blue, "M26 41.8Q26 38 29.2 40.2L39.5 47.8Q42.2 50 39.5 52.2L29.2 59.8Q26 62 26 58.2Z"),
    pearl(14, 13.5, 7.8, p.blue),
    pearl(50, 50.5, 7.8, p.violet),
  ]),
  // the folder a project lives in, with its history on the front: a trunk, and a branch off it
  repository: icon("Repository", "nod", (p) => [
    form(p.violet, "M5 15Q5 8 12 8H22.5Q25.5 8 27.4 10.3L31 15H51Q58 15 58 22V40H5Z"),
    box(p.violet, 5, 20, 54, 38, 7.5),
    // Two tone would set every dot off from its line
    ...[line("M22 48V30", p.paper.base, 4), line("M22 43Q22 39.5 26 39.5H37Q42 39.5 42 34V30", p.paper.base, 4), dot(22, 49, 4.7, p.paper.base), dot(22, 29.5, 4.7, p.paper.base), dot(42, 29.5, 4.7, p.paper.base)].map((mark) => inTone({ tint: 0, gap: false, join: true }, mark)),
  ]),
  function: icon("Function", "spring", (p) => [
    tube(p.blue, "M36 11Q27.5 5.5 24.5 16.5L17 49Q14.5 60 6.5 54.5", 9),
    tube(p.blue, "M12.5 28.5H32", 9),
    group("translate(0)", tube(p.violet, "M39 35L56.5 53.5", 8.5), tube(p.violet, "M56.5 35L39 53.5", 8.5)),
  ]),
  asterisk: icon("Asterisk", "spring", (p) => [tube(p.blue, "M32 8V56", 11), tube(p.violet, "M32 8V56", 11), tube(p.rose, "M32 8V56", 11)].map((bar, i) => group(`rotate(${[0, 60, 120][i]} 32 32)`, bar))),
  variable: icon("Variable", "spring", (p) => [
    tube(p.slate, "M16 9Q6 20 6 32Q6 44 16 55", 7.5),
    tube(p.slate, "M48 9Q58 20 58 32Q58 44 48 55", 7.5),
    group("translate(0)", tube(p.violet, "M22.5 22.5L41.5 41.5", 9), tube(p.violet, "M41.5 22.5L22.5 41.5", 9)),
  ]),
  sum: icon("Sum", "stamp", (p) => [tube(p.violet, "M49 17V10H15L34 32L15 54H49V47", 11)]),
  atom: icon("Atom", "spring", (p) => [
    ...[0, 60, 120].map((turn) => group(`rotate(${turn} 32 32)`, { tag: "ellipse" as const, attrs: { cx: 32, cy: 32, rx: 26, ry: 10, fill: "none", stroke: p.blue.shade, strokeWidth: 3.4 } })),
    pearl(32, 32, 6.6, p.red),
    pearl(6, 32, 4.4, p.violet),
    pearl(45, 54.5, 4.4, p.violet),
    pearl(45, 9.5, 4.4, p.violet),
  ]),
  codecompletion: icon("Code completion", "scribble", (p) => [
    group("translate(0)", box(p.slate, 4, 5, 56, 32, 7), line("M13 21H23", p.sky.base, 5.6)),
    line("M33 21H52", p.slate.light, 5.6),
    line("M28 14V28", p.gold.base, 3.4),
    group("translate(0)", box(p.paper, 15, 42, 34, 18, 5), line("M23 51H36M31.5 46.5L36 51L31.5 55.5M41 46.5V55.5", p.slate.shade, 3.4)),
  ]),
};
