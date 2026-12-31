import { inTone } from "./drawing";
import { BACK, RING, arrow, whole } from "./loops";
import { pace } from "./lines";
import {
  box,
  bust,
  dot,
  form,
  group,
  icon,
  line,
  oval,
  path,
  pearl,
  pop,
  rect,
  rotate,
  slide,
  tilt,
  tube,
} from "./parts";
import type { Inks } from "./ink";

function exchangeFile(p: Inks, incoming: boolean) {
  const x = incoming ? -6 : 7;
  return [
    form(p.paper, "M10 10Q10 6 14 6H33L45 18V54Q45 58 41 58H14Q10 58 10 54Z", "M15 19V11H24"),
    form(p.blue, "M33 6V15Q33 19 37 19H45Z"),
    line("M17 24H27M17 48H34", p.slate.shade, 3.2),
    slide(x, 0, [
      group(
        incoming ? "translate(77 0) scale(-1 1)" : "translate(0)",
        form(incoming ? p.green : p.violet, "M21 31H41V24L58 36L41 48V41H21Z", "M26 34H41")
      ),
    ]),
  ];
}

function track(p: Inks) {
  return [tube(p.slate, "M13 32H51", 7), pearl(10, 32, 6, p.blue), pearl(54, 32, 6, p.green)];
}

export const organize = {
  views: icon("Views", "lift", (p) => [
    group(
      "translate(0)",
      box(p.red, 5, 5, 54, 38, 7),
      path("M26.5 15.5Q26.5 12.6 29 14L39.6 20.2Q42 21.6 39.6 23L29 29.2Q26.5 30.6 26.5 27.7Z", p.paper.shine)
    ),
    bust(p.blue, 13.5, 48.5, 0.5),
    bust(p.green, 50.5, 48.5, 0.5),
    bust(p.gold, 32, 47.5, 0.58),
  ]),
  workspace: icon("Workspace", "spring", (p) => [
    box(p.gold, 5, 38, 54, 9, 3),
    tube(p.slate, "M12.5 46V56M51.5 46V56", 7.5),
    box(p.slate, 22, 28, 9, 10, 2),
    box(p.blue, 8, 9, 36, 24),
    line("M16 21L22 16M21 25L31 16", p.sky.light, 3),
    tilt(51, 31, 12, [form(p.green, "M51 28Q39 22 46 16Q52 17 51 28M51 28Q51 12 59 14Q60 24 51 28Z")]),
    box(p.rose, 45, 27, 13, 11, 3),
  ]),
  sources: icon("Sources", "flutter", (p) => [
    ...([[p.blue, 6, 10, 15], [p.red, 22, 17, 14], [p.gold, 37, 6, 16]] as const).map(([c, x, y, w]) =>
      group("translate(0)", box(c, x, y, w, 55 - y, 3.5), rect(x + 3.6, y + 13, w - 7.2, 15, 1.8, p.paper.light), line(`M${x + 4.4} ${y + 6.5}h${w - 8.8}M${x + 4.4} 48h${w - 8.8}`, c.line, 2.6))
    ),
    box(p.slate, 3, 54, 58, 6, 3),
  ]),
  table: icon("Table", "stamp", (p) => [
    box(p.paper, 5, 7, 54, 50, 7),
    box(p.blue, 5, 7, 54, 13, 6),
    ...([[p.green, 27], [p.gold, 19], [p.red, 11]] as const).map(([c, w], i) =>
      group("translate(0)", rect(11, 24.4 + 10.4 * i, 9, 6.8, 2.4, c.base), line(`M27 ${27.8 + 10.4 * i}h${w - 2}`, p.slate.shade, 3.4))
    ),
  ]),
  columns: icon("Columns", "lift", (p) =>
    ([[p.violet, 5], [p.blue, 43], [p.sky, 24]] as const).map(([c, x]) =>
      group("translate(0)", box(c, x, 9, 16, 46, 5), line(`M${x + 5} 17.5h6m-6 8h6m-6 8h6`, p.paper.shine, 3.5))
    )
  ),
  group: icon("Group", "stamp", (p) => [
    line("M10 10H54V54H10Z", p.slate.shade, 2.5),
    ...[0, 90, 180, 270].map((a) => rotate(a, box(p.paper, 6, 6, 9, 9, 2))),
    slide(6, 6, [box(p.blue, 17, 17, 22, 22, 4)]),
    slide(-5, -5, [pearl(37, 37, 12, p.rose)]),
  ]),
  priority: icon("Priority", "shake", (p) =>
    [p.red, p.gold].map((c, i) =>
      slide(0, -6, [group(`translate(0 ${i * 20})`, form(c, "M11 24L32 8L53 24V36L32 21L11 36Z", "M17 23L32 12"))], i * 90)
    )
  ),
  status: icon("Status", "nod", (p) => [
    box(p.slate, 18, 5, 28, 54, 12),
    ...[p.red, p.gold, p.green].map((c, i) => pop(32, 17 + i * 15, [pearl(32, 17 + i * 15, 6, c)], i * 125)),
  ]),
  assign: icon("Assign", "stamp", (p) => [
    bust(p.blue, 25, 34, 1),
    group("translate(0)", box(p.gold, 35, 32, 24, 26, 5), line("M42 41H52M42 48.5H48", p.gold.line, 3.2)),
  ]),
  queue: icon("Queue", "sway", (p) => [
    ...[12, 27, 42].map((y, i) => slide(4, 0, [box(p.blue, 7, y, i === 0 ? 47 : 26, 8, 3)], 80 * i)),
    pop(46, 40, [form(p.green, "M41 30Q41 27 44 29L58 39Q59 41 56 43L44 52Q41 54 41 51Z")], 200),
  ]),
  log: icon("Activity log", "scribble", (p) => [
    box(p.paper, 6, 5, 44, 53),
    ...([[p.green, 21], [p.red, 16], [p.gold, 9]] as const).map(([c, w], i) =>
      group("translate(0)", dot(15, 16 + 14 * i, 3.8, c.base), line(`M23.5 ${16 + 14 * i}h${w - 1}`, p.slate.shade, 3.2))
    ),
    pearl(47, 45, 13, p.violet),
    line("M47 45H52", p.violet.shine, 3.5),
    line("M47 45V37", p.violet.shine, 3.5),
  ]),
  checkpoint: icon("Checkpoint", "spring", (p) => [
    ...track(p),
    group("translate(0)", pearl(32, 32, 16, p.violet), line("M24.5 32.5L30 38L40 26.5", p.violet.shine, 4.4)),
  ]),
  restore: icon("Restore", "sway", (p) => [
    group("translate(0)", box(p.paper, 8, 5, 40, 50, 5), line("M16 14H40M16 22H40M16 38H23M16 46H23", p.paper.line, 3)),
    group("translate(0)", pearl(45, 43, 15, p.green), line("M38 44A7.2 7.2 0 1 0 40.6 37.4M39.4 33V38.4H45", p.green.shine, 3.5)),
  ]),
  diff: icon("Changes", "flutter", (p) => [
    box(p.paper, 6, 5, 52, 53, 7),
    line("M14 13.5H42", p.paper.line, 3.2),
    group("translate(0)", rect(6, 20, 52, 12.5, 0, p.red.base), line("M13 26.2H19M26 26.2H48", p.red.shine, 3.5)),
    group("translate(0)", rect(6, 32.5, 52, 12.5, 0, p.green.base), line("M13 38.7H19M16 35.7V41.7M26 38.7H42", p.green.shine, 3.5)),
    line("M14 51.5H36", p.slate.shade, 3.2),
  ]),
  sidebar: icon("Sidebar", "nod", (p) => [
    box(p.paper, 5, 7, 54, 50, 7),
    group("translate(0)", rect(9.5, 23, 17, 30, 4, p.violet.base), line("M14 30.5H22M14 38H22M14 45.5H19", p.violet.shine, 3.5)),
    rect(30, 23, 24.5, 14, 4, p.sky.base),
    line("M32 43.5H46M32 50H42", p.slate.shade, 3.2),
    group("translate(0)", box(p.blue, 5, 7, 54, 12.5, 6), dot(12.5, 13.2, 2, p.blue.shine), dot(19, 13.2, 2, p.blue.shine)),
  ]),
  chevron: icon("Chevron", "lift", (p) => [
    tube(p.blue, "M13 23L32 42L51 23", 9.8),
  ]),
  export: icon("Export", "lift", (p) => exchangeFile(p, false)),
  activity: icon("Activity", "shake", (p) => [
    line("M8 12V53H57", p.slate.line, 4),
    line(pace, p.blue.shade, 5),
    pearl(50, 18, 7, p.gold),
  ]),
  billing: icon("Billing", "flutter", (p) => [
    group("translate(0)", box(p.paper, 6, 4, 41, 54, 5), line("M14 13.5H30M14 21.5H39M14 45H20", p.paper.line, 3.2)),
    line("M14 30H39", p.green.base, 4.6),
    group("translate(0)", box(p.violet, 25, 35, 35, 24, 5), rect(26.3, 40, 32.4, 6, 0, p.violet.line), rect(30.5, 49.6, 8.5, 5, 1.6, p.gold.base)),
  ]),
  dashboard: icon("Dashboard", "stamp", (p) => [
    box(p.slate, 4, 7, 56, 50, 8),
    rect(9, 12, 21, 26, 4, p.paper.base),
    rect(9, 42, 21, 10, 4, p.violet.base),
    group("translate(0)", oval(19.5, 25, 7.6, 7.6, p.gold.base, p.gold.line, 2), path("M19.5 25V17.4A7.6 7.6 0 0 1 27.1 25Z", p.red.base)),
    rect(34, 12, 21, 15, 4, p.sky.base),
    line("M38 22.5L42.5 18L46 21L51 16.5", p.sky.shine, 3),
    rect(34, 31, 21, 21, 4, p.blue.base),
    ...[7, 10.5, 14].map((h, i) => rect(37 + 5.6 * i, 48.5 - h, 4, h, 1.6, p.paper.shine)),
  ]),
  retry: icon("Retry", "spring", (p) => [
    group("translate(0)", whole(arrow(p.blue, BACK, RING))),
    form(p.green, "M27.2 27.1Q27.2 24.3 29.7 25.7L40 31.7Q42 33 40 34.3L29.7 40.3Q27.2 41.7 27.2 38.9Z"),
  ]),
  import: icon("Import", "stamp", (p) => exchangeFile(p, true)),
  split: icon("Split", "flutter", (p) => [
    tube(p.violet, "M32 55V35", 9),
    ...[1, -1].map((s, i) =>
      group(
        `translate(32 0) scale(${s} 1)`,
        slide(3, -3, [tube(i ? p.violet : p.sky, "M0 36L19 17", 9), form(i ? p.violet : p.sky, "M7 12H22V27Z")])
      )
    ),
  ]),
  timeline: icon("Timeline", "sway", (p) => [
    inTone({ tint: 0, join: true }, tube(p.slate, "M8 32H56", 7)),
    ...[13, 32, 51].map((x, i) =>
      slide(
        0,
        i === 1 ? 4 : -4,
        [inTone({ tint: 0, join: true, gap: false }, line(`M${x} 32V${i === 1 ? 48 : 16}`, p.slate.shade, 3.2)), inTone({ tint: 1, gap: false }, pearl(x, i === 1 ? 48 : 16, 7, [p.red, p.green, p.blue][i]))],
        i * 80
      )
    ),
  ]),
  milestone: icon("Milestone", "lift", (p) => [
    box(p.blue, 4, 6, 26, 11, 4.5),
    box(p.sky, 17, 20, 30, 11, 4.5),
    box(p.violet, 5, 37, 30, 11, 4.5),
    group("translate(0)", form(p.gold, "M44.6 26.4Q47 24 49.4 26.4L62 39.6Q64 42 62 44.4L49.4 57.6Q47 60 44.6 57.6L32 44.4Q30 42 32 39.6Z"), line("M40.4 42.4L45 47L53.4 37.6", p.gold.line, 4)),
  ]),
};
