import { inTone } from "./drawing";
import { HALF, RING, arrow } from "./loops";
import { bend, ridges } from "./lines";
import type { Inks } from "./ink";
import {
  badge,
  box,
  bust,
  clock,
  cloud,
  dot,
  form,
  group,
  icon,
  line,
  move,
  oval,
  path,
  pearl,
  plus,
  pop,
  rect,
  rotate,
  screen,
  slide,
  spin,
  tick,
  tube,
} from "./parts";

function zoom(p: Inks, symbol: string) {
  return [
    group("translate(47 47) rotate(45)", box(p.violet, -14, -6, 28, 12, 6)),
    pearl(26, 26, 20, p.sky),
    pop(26, 26, [group("translate(26 26) scale(1.5)", line(symbol, p.blue.line, 3.6))]),
  ];
}

function drive(p: Inks, y: number) {
  return [
    box(p.slate, 6, y, 52, 22),
    line(`M15 ${y + 11}h20`, p.slate.line, 6.4),
    line(`M15 ${y + 11}h10`, p.sky.base, 4.4),
    dot(47, y + 11, 4.2, p.green.base),
  ];
}
/** The three jobs in Tasks: two done, one to do. */
export function job(p: Inks, y: number, done: boolean) {
  const mark = group("translate(0)", rect(15.5, y - 5.5, 11, 11, 3.2, p.green.base, p.green.line, 2), line(`M18.3 ${y + 0.2}l2 2.2l3.6 -4.6`, p.green.shine, 3.6));
  return group("translate(0)", rect(15.2, y - 5.8, 11.6, 11.6, 3.6, p.slate.shade), rect(17.3, y - 3.7, 7.4, 7.4, 1.8, p.paper.base), line(`M32 ${y}H46`, p.slate.shade, 3.6), ...(done ? [mark] : []));
}

/** The line that leaves the trunk, from the trunk to its own end. */
export const offshoot = { branch: "M17 46Q17 32 32 32Q47 32 47 17", merge: "M17 17Q17 30 32 30Q47 30 47 47" };
function branch(p: Inks, way: keyof typeof offshoot) {
  return [
    tube(p.blue, offshoot[way], 9),
    tube(p.violet, "M17 46V17", 9),
    pearl(17, 15, 9, p.violet),
    pearl(17, 49, 9, p.violet),
    pearl(47, way === "merge" ? 49 : 15, 9, p.green),
  ];
}
/** A card on the board. What column it is in says how far along it is. */
export function ticket(p: Inks, column: 0 | 1 | 2, row: 0 | 1) {
  return box([p.blue, p.gold, p.green][column], 10 + 15.5 * column, 13.5 + 19.5 * row, 13, 16, 4);
}

/** What the eraser is after. It starts at the far end, so that it can be rubbed out from the near one. */
export const rubbed = "M59 55C55 47 51 47 48 54S41 61 38 54S31 48 28 55S20 60 16 55";
export function savedFile(p: Inks) {
  return group("translate(0)", box(p.paper, 34, 32, 23, 28, 4), line("M39.5 40.5H51.5M39.5 46.5H51.5M39.5 52.5H46.5", p.slate.shade, 3));
}

export const studio = {
  laptop: icon("Laptop", "nod", (p) => [
    move(32, 46, ["scaleY(.5)", "scaleY(1.04)"], screen(p, 10, 37)),
    form(p.paper, "M7 45H57L60 51Q59 55 52 55H12Q5 55 4 51Z"),
    line("M27 49H37", p.slate.shade, 3),
  ]),
  palette: icon("Palette", "flutter", (p) => [
    form(p.gold, "M5 32C6 5 44 -2 56 22C63 37 51 38 44 36Q31 35 36 46C44 64 5 61 5 32Z", "M12 25L17 18"),
    ...[p.red, p.violet, p.blue, p.green].map((c, i) =>
      pop([17, 25, 37, 47][i], [31, 19, 16, 25][i], [pearl([17, 25, 37, 47][i], [31, 19, 16, 25][i], 5, c)], i * 65)
    ),
    oval(23, 44, 5, 4, p.paper.shine, p.gold.line),
  ]),
  cloud: icon("Cloud", "sway", (p) => [slide(0, -4, [group("translate(0 5)", cloud(p.sky))])]),
  sticky: icon("Sticky note", "lift", (p) => [
    form(p.gold, "M8 11Q8 7 12 7H52Q56 7 56 11V41L41 57H12Q8 57 8 53Z", "M13 15V12H32"),
    line("M18 24H46M18 33H38", p.gold.line, 3.8),
    path("M41 57V46Q41 41 46 41H56Z", p.gold.light, p.gold.line, 2.4),
  ]),
  cursor: icon("Cursor", "stamp", (p) => [
    move(
      13,
      10,
      ["scale(.8)", "scale(1.03)"],
      [form(p.blue, "M11 10Q10 6 15 8L55 28Q59 30 54 32L38 36L32 53Q30 58 28 53Z", "M19 17L39 27", "M15 14L33 36L30 53Z")]
    ),
  ]),
  mouse: icon("Mouse", "shake", (p) => [
    box(p.paper, 14, 6, 36, 52, 18),
    line("M15 29H49M32 7V26", p.slate.line, 2.6),
    slide(0, 5, [box(p.blue, 28, 12, 8, 15, 4)]),
  ]),
  keyboard: icon("Keyboard", "flutter", (p) => [
    box(p.slate, 4, 13, 56, 38, 8),
    ...[0, 1].flatMap((j) =>
      [0, 1, 2, 3, 4].map((i) =>
        slide(0, 2, [rect(10 + i * 9, 19 + j * 10, 7, 7, 2, i === 4 ? p.gold.base : p.paper.light)], (i + j) * 47)
      )
    ),
    rect(17, 39, 30, 5, 2, p.paper.light),
  ]),
  desktop: icon("Desktop", "spring", (p) => [
    box(p.paper, 25, 39, 14, 15, 3),
    tube(p.slate, "M19 54H45", 8),
    ...screen(p, 7, 36),
    pop(39, 27, [path("M31 18L46 26L39 29L36 36Z", p.paper.light, p.blue.line, 2)]),
  ]),
  tablet: icon("Tablet", "sway", (p) => [
    group("translate(0)", box(p.slate, 11, 4, 42, 56, 7), rect(15.5, 9, 33, 42, 3.5, p.violet.base), dot(32, 55.4, 2, p.paper.light)),
    group("translate(0)", box(p.sky, 18, 19.5, 28, 21, 4), pearl(39, 25.8, 3.2, p.gold), path("M19.8 38.4L27 28.5L33 34.6L36.6 31L44.2 38.4Z", p.green.base)),
  ]),
  scanner: icon("Scanner", "stamp", (p) => [
    box(p.paper, 11, 4, 42, 56, 5),
    line("M19 13H45M19 21.5H39M19 43.5H45M19 52H37", p.slate.shade, 3.4),
    path("M12.5 9Q12.5 5.5 16 5.5H48Q51.5 5.5 51.5 9V34H12.5Z", p.sky.base),
    line("M19 13H45", p.paper.shine, 3.8),
    line("M19 21.5H39", p.paper.shine, 3.8),
    line("M9 38.5H55", p.red.base, 4),
    box(p.blue, 4, 25, 56, 12, 5),
  ]),
  webcam: icon("Webcam", "shake", (p) => [
    box(p.slate, 15, 45, 34, 11),
    box(p.blue, 6, 12, 52, 34, 15),
    pearl(32, 29, 15, p.slate),
    move(32, 29, ["scale(.5)", "scale(1.13)"], [pearl(32, 29, 9, p.sky), dot(32, 29, 4, p.slate.line)]),
    dot(52, 25, 2.3, p.red.base),
  ]),
  smartwatch: icon("Smartwatch", "lift", (p) => [
    box(p.violet, 20, 3, 24, 58, 5),
    tube(p.slate, "M53.5 25V31", 7),
    box(p.slate, 12, 12, 40, 40, 12),
    line("M32 20A12 12 0 1 1 31.9 20", p.green.base, 4.6),
    line("M32 27A5 5 0 1 1 31.9 27", p.sky.base, 4),
  ]),
  charger: icon("Charger", "sway", (p) => [
    tube(p.slate, "M32 44V50Q32 57 43 57", 7),
    tube(p.slate, "M22 24V11M42 24V11", 8),
    box(p.green, 11, 20, 42, 26, 8),
    path("M33 23L24 34H31L29 43L40 31H33L36 23Z", p.green.shine, p.green.line, 1.5),
  ]),
  sync: icon("Sync", "shake", (p) => [
    spin(
      32,
      32,
      ...[p.blue, p.sky].map((c, i) =>
        rotate(i * 180, arrow(c, HALF, RING))
      )
    ),
  ]),
  database: icon("Database", "sway", (p) => [
    ...[36, 23, 10].map((y, i) =>
      slide(
        0,
        -2 * i,
        [
          group(
            `translate(0 ${y})`,
            form(p.blue, "M10 5V14C10 24 54 24 54 14V5Z"),
            oval(32, 5, 22, 7, p.blue.light, p.blue.line),
            dot(44, 15, 2, p.blue.shine)
          ),
        ],
        i * 45
      )
    ),
  ]),
  server: icon("Server", "shake", (p) => [...drive(p, 8), ...drive(p, 34)]),
  disk: icon("Hard drive", "lift", (p) => [
    box(p.slate, 10, 4, 44, 56),
    pearl(32, 26, 17, p.paper),
    line("M32 14.5A11.5 11.5 0 0 1 43.5 26M32 37.5A11.5 11.5 0 0 1 20.5 26", p.slate.shade, 2.8),
    pearl(32, 26, 5, p.blue),
    dot(18.5, 52, 2.6, p.green.base),
    tube(p.gold, "M45 51L38 32", 7),
    pearl(45, 51, 5, p.gold),
  ]),
  backup: icon("Backup", "flutter", (p) => [group("translate(0 -4)", cloud(p.sky)), savedFile(p)]),
  firewall: icon("Firewall", "nod", (p) => [
    move(
      32,
      38,
      ["scale(.87) rotate(7deg)", "scale(1.06)"],
      [form(p.gold, "M15 44Q7 31 25 16L28 23Q36 16 31 5Q56 19 48 44Z"), form(p.red, "M24 42Q20 32 35 22Q34 32 43 31V43Z")]
    ),
    box(p.red, 7, 35, 50, 22, 4),
    line("M8 46H56M20 36V46M42 36V46M31 46V56", p.red.line, 2.6),
  ]),
  fingerprint: icon("Fingerprint", "stamp", (p) => [
    ...ridges.map((d, i) => slide(0, -3, [line(d, [p.blue, p.violet, p.blue, p.sky][i].line, 4)], i * 55)),
  ]),
  incognito: icon("Incognito", "sway", (p) => [
    line("M26 45Q32 40 38 45", p.slate.shade, 4),
    pearl(18, 46, 10.5, p.slate),
    pearl(46, 46, 10.5, p.slate),
    form(p.slate, "M14 30L20 9Q24 5 32.5 10Q41 5 45 9L51 30Z"),
    rect(15, 19.5, 34, 7.5, 2, p.violet.base),
    tube(p.slate, "M8 30.5H56", 8),
  ]),
  signal: icon("Signal", "nod", (p) =>
    [p.blue, p.sky, p.green, p.gold].map((c, i) =>
      move(13 + 13 * i, 54, ["scaleY(.35)", "scaleY(1.04)"], [box(c, 7 + 13 * i, 39 - i * 10, 10, 15 + i * 10, 4)], 430, i * 55)
    )
  ),
  tasks: icon("Tasks", "sway", (p) => [box(p.paper, 9, 5, 46, 54, 7), job(p, 18.5, true), job(p, 32, true), job(p, 45.5, false)]),
  clipboard: icon("Clipboard", "shake", (p) => [
    box(p.gold, 11, 10, 42, 47),
    box(p.paper, 16, 17, 32, 35, 3),
    line("M23 30H41M23 37H41M23 44H34", p.slate.shade, 3),
    slide(0, -3, [box(p.slate, 21, 8, 22, 13, 5)]),
  ]),
  board: icon("Kanban", "stamp", (p) => [
    box(p.paper, 5, 7, 54, 50),
    ...([[0, 0], [0, 1], [1, 0], [2, 0], [2, 1]] as const).map(([column, row]) => ticket(p, column, row)),
  ]),
  project: icon("Project", "lift", (p) => [
    box(p.violet, 7, 15, 50, 37),
    form(p.violet, "M8 21V15Q8 10 14 10H26L34 20Z"),
    box(p.violet, 7, 20, 50, 32),
    line("M15 34H41", p.violet.line, 7),
    line("M15 34H41", p.green.base, 4.6),
    badge(p.green, 46, 46, tick),
  ]),
  reminder: icon("Reminder", "scribble", (p) => [clock(p.sky, 29, 33, 23), badge(p.red, 47, 17, "M0 -6V0M0 5v.1")]),
  schedule: icon("Schedule", "nod", (p) => [
    box(p.paper, 7, 11, 46, 43),
    box(p.red, 7, 11, 46, 14, 4),
    ...[19, 41].map((x) => box(p.slate, x - 3, 5, 6, 13, 3)),
    dot(16, 33, 3.4, p.slate.shade),
    dot(16, 44, 3.4, p.slate.shade),
    dot(26, 33, 3.4, p.slate.shade),
    clock(p.blue, 44, 43, 15),
  ]),
  meeting: icon("Meeting", "sway", (p) => [
    box(p.slate, 4, 8, 56, 48, 7),
    rect(8.5, 12.5, 22.5, 29.5, 3, p.sky.base),
    inTone({ tint: 0, gap: true }, bust(p.violet, 19.75, 32, 0.43)),
    group("translate(0)", rect(33, 12.5, 22.5, 29.5, 3, p.gold.base), inTone({ tint: 0, gap: true }, bust(p.green, 44.25, 32, 0.43))),
    dot(23, 49, 2.6, p.paper.base),
    dot(41, 49, 2.6, p.paper.base),
    pearl(32, 49, 4, p.red),
  ]),
  ruler: icon("Ruler", "flutter", (p) => [
    box(p.gold, 5, 21, 54, 23, 4),
    line("M13 22V33M21 22V29M29 22V33M37 22V29M45 22V33", p.gold.line, 2.9),
    dot(52, 37, 2, p.gold.line),
  ]),

  code: icon("Code", "stamp", (p) => [
    box(p.paper, 3, 5, 52, 47, 7),
    rect(10, 12, 15, 6.4, 3.2, p.violet.base),
    rect(28, 12, 19, 6.4, 3.2, p.sky.base),
    rect(17, 21.5, 19, 6.4, 3.2, p.green.base),
    rect(17, 31, 9, 6.4, 3.2, p.gold.base),
    rect(10, 40.5, 12, 6.4, 3.2, p.violet.base),
    box(p.blue, 26, 34, 36, 25, 7),
    line("M37 41L31.5 46.5L37 52", p.paper.shine, 3.8),
    line("M51 41L56.5 46.5L51 52", p.paper.shine, 3.8),
    line("M46 39.5L42 53.5", p.paper.shine, 3.8),
  ]),
  terminal: icon("Terminal", "lift", (p) => [
    box(p.slate, 6, 10, 52, 44),
    line("M8 21H56", p.slate.line, 2),
    dot(14, 16, 2, p.red.base),
    dot(21, 16, 2, p.gold.base),
    line("M16 31L24 38L16 45", p.green.light, 4.4),
    line("M31 45H40", p.paper.light, 4.4),
  ]),
  bug: icon("Bug", "shake", (p) => [
    ...["M22 29L10 22M21 38H6M22 45L10 54", "M42 29L54 22M43 38H58M42 45L54 54"].map((d) => tube(p.slate, d, 6)),
    tube(p.slate, "M27 16L21 6M37 16L43 6", 6),
    pearl(32, 20, 10.5, p.slate),
    oval(32, 40, 12, 15, p.slate.shade, p.slate.line, 2),
    group("translate(0)", form(p.red, "M31.4 24V57Q15 56 15 40Q15 25 31.4 24Z"), dot(24, 35, 3, p.slate.line), dot(26, 47, 2.6, p.slate.line)),
    group("translate(0)", form(p.red, "M32.6 24V57Q49 56 49 40Q49 25 32.6 24Z"), dot(40, 35, 3, p.slate.line), dot(38, 47, 2.6, p.slate.line)),
  ]),
  branch: icon("Branch", "lift", (p) => branch(p, "branch")),
  merge: icon("Merge", "flutter", (p) => branch(p, "merge")),
  braces: icon("Braces", "sway", (p) => [
    tube(p.violet, "M20 9Q12 9 12 18V25Q12 31 6 32Q12 33 12 39V46Q12 55 20 55", 10),
    tube(p.blue, "M44 9Q52 9 52 18V25Q52 31 58 32Q52 33 52 39V46Q52 55 44 55", 10),
    ...[22.5, 32, 41.5].map((x) => pearl(x, 32, 3.8, p.gold)),
  ]),
  crop: icon("Crop", "spring", (p) => [
    inTone({ none: true }, group("translate(0)", rect(17, 17, 30, 30, 1, p.sky.light), oval(37.5, 26.5, 3.6, 3.6, p.gold.base), path("M17 41L26 30L33 38L38 33L47 42V47H17Z", p.green.base))),
    tube(p.blue, "M6 17H47V58", 10),
    tube(p.violet, "M17 6V47H58", 10),
  ]),
  dropper: icon("Eyedropper", "nod", (p) => [
    rotate(
      42,
      form(p.paper, "M25 24H39V43Q39 47 36 49L32 56L28 49Q25 47 25 43Z"),
      path("M27.8 34H36.2V43Q36 45 34 46.6L32 50L30 46.6Q28 45 27.8 43Z", p.blue.base),
      box(p.violet, 23, 3, 18, 18, 8),
      box(p.violet, 18, 18, 28, 8.5, 4)
    ),
    pearl(12, 55, 5, p.blue),
  ]),
  zoomin: icon("Zoom in", "lift", (p) => zoom(p, plus)),
  zoomout: icon("Zoom out", "shake", (p) => zoom(p, "M-6 0H6")),
  align: icon("Align left", "stamp", (p) => [
    group("translate(0)", ...[48, 31, 44, 26].map((w, i) => box(i % 2 ? p.blue : p.sky, 8, 9.8 + 13 * i, w, 5.4, 2.7))),
  ]),
  bold: icon("Bold", "sway", (p) => [
    form(p.blue, "M10 11Q10 5.5 15.5 5.5H36Q51 5.5 51 18.5Q51 27 44.5 30.5Q54.5 34 54.5 44Q54.5 58.5 38 58.5H15.5Q10 58.5 10 53ZM23 16V26.5H33.5Q38 26.5 38 21.2Q38 16 33.5 16ZM23 36.5V48H35.5Q41.5 48 41.5 42.2Q41.5 36.5 35.5 36.5Z", "M15 26V13Q15 10.5 18 10.5H26"),
  ]),
  italic: icon("Italic", "nod", (p) => [
    group("translate(0)", form(p.violet, "M21 6.5H52Q57.5 6.5 57.5 12T52 17.5H43.6L35.1 46.5H43Q48.5 46.5 48.5 52T43 57.5H12Q6.5 57.5 6.5 52T12 46.5H22.4L30.9 17.5H21Q15.5 17.5 15.5 12T21 6.5Z", "M21 10.5H33")),
  ]),
  underline: icon("Underline", "flutter", (p) => [
    form(p.blue, "M10 10Q10 5 15.5 5T21 10V25Q21 35 32 35T43 25V10Q43 5 48.5 5T54 10V25Q54 45.5 32 45.5T10 25Z", "M14.5 24V11"),
    box(p.red, 8, 50.5, 48, 9, 4.5),
  ]),
  highlight: icon("Highlight", "nod", (p) => [
    rect(4, 45, 46, 15, 3.5, p.gold.base),
    line("M11 52.5H41", p.slate.shade, 4),
    form(p.slate, "M40.5 33H53.5V39L40.5 46Z"),
    box(p.gold, 36, 3, 22, 25, 6),
    box(p.slate, 38, 26, 18, 9, 3),
  ]),
  text: icon("Text", "spring", (p) => [
    form(p.sky, "M6 12Q6 6 12 6H52Q58 6 58 12V22Q58 27 53 27T48 22V17H16V22Q16 27 11 27T6 22Z", "M11 20V13Q11 11 13 11H24"),
    form(p.blue, "M26 11Q26 6.5 32 6.5T38 11V47H43Q48.5 47 48.5 52.5T43 58H21Q15.5 58 15.5 52.5T21 47H26Z", "M30.5 14V28"),
  ]),
  nib: icon("Pen tool", "sway", (p) => [
    line(bend, p.blue.line, 3.2),
    box(p.paper, 5, 5, 9, 9, 2),
    group(
      "translate(13.5 19) scale(.75)",
      form(p.gold, "M11 10L45 19L50 34L33 51L18 45Z", "M17 15L37 21"),
      line("M12 11L29 28", p.gold.line, 3),
      pearl(30, 29, 5, p.slate),
      rotate(-45, box(p.blue, 16, 44, 32, 12, 4))
    ),
  ]),
  eraser: icon("Eraser", "flutter", (p) => [
    line(rubbed, p.violet.base, 5),
    rotate(38, box(p.rose, 17, 2, 29, 48), box(p.blue, 16, 1, 31, 30, 6)),
  ]),
  browser: icon("Browser", "nod", (p) => [
    box(p.paper, 5, 8, 54, 48, 7),
    box(p.blue, 5, 8, 54, 15, 6),
    dot(13, 15, 2.5, p.red.base),
    dot(20.5, 15, 2.5, p.gold.base),
    line("M29 15H51", p.paper.shine, 4.6),
    box(p.sky, 11, 29, 18, 20, 4),
    line("M35.5 32H52", p.slate.shade, 3.8),
    line("M35.5 39.5H52", p.slate.shade, 3.8),
    line("M35.5 47H46", p.slate.shade, 3.8),
  ]),
  fullscreen: icon("Full screen", "lift", (p) => [
    box(p.slate, 4, 8, 56, 48, 8),
    rect(9, 13, 46, 38, 4, p.violet.base),
    group(
      "translate(0)",
      rect(9, 13, 46, 38, 4, p.sky.base),
      path("M27 25.5Q27 23 29.4 24.3L39 30.2Q41.4 32 39 33.8L29.4 39.7Q27 41 27 38.5Z", p.paper.shine),
      line("M21 18.5H14.5V25M43 18.5H49.5V25M21 45.5H14.5V39M43 45.5H49.5V39", p.paper.shine, 3.8)
    ),
  ]),
};
