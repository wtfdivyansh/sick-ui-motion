import { arrow } from "./loops";
import { inTone } from "./drawing";
import { signed } from "./lines";
import { pencil, box, dot, form, group, icon, line, move, oval, pearl, rect, rotate, slide, tilt, tube } from "./parts";
import type { Inks } from "./ink";

function alignment(p: Inks, direction: "centre" | "right" | "justify") {
  const widths = direction === "justify" ? [46, 46, 46, 32] : [45, 31, 46, 25];
  return widths.map((width, i) => {
    const x = direction === "right" ? 55 - width : direction === "centre" ? (64 - width) / 2 : 9;
    const pivot = direction === "right" ? 55 : direction === "centre" ? 32 : 9;
    return move(
      pivot,
      32,
      ["scaleX(.48)", "scaleX(1.04)"],
      [box(i % 2 ? p.sky : p.blue, x, 9.3 + 13 * i, width, 5.4, 2.7)],
      480,
      i * 60
    );
  });
}

function indent(p: Inks, out: boolean) {
  return [
    box(p.blue, 7, 9.3, 50, 5.4),
    box(p.blue, 7, 49.3, 50, 5.4),
    ...[23.3, 36.3].map((y) => box(p.sky, out ? 7 : 29, y, 28, 5.4)),
    form(p.rose, out ? "M56 25.4Q56 22.8 53.8 24.3L45 30.4Q43 32 45 33.6L53.8 39.7Q56 41.2 56 38.6Z" : "M8 25.4Q8 22.8 10.2 24.3L19 30.4Q21 32 19 33.6L10.2 39.7Q8 41.2 8 38.6Z"),
  ];
}

function list(p: Inks, numbers: boolean) {
  return [12, 31, 50].flatMap((y, i) => [
    move(24, y, ["scaleX(.22)", "scaleX(1.03)"], [box(p.blue, 24, y - 2.7, i === 2 ? 28 : 34, 5.4, 2.7)], 420, i * 90),
    numbers
      ? line(
          ["M9 10L14 7V18M10 18H18", "M9 28Q17 22 17 29L9 36H18", "M9 45H17L12 50Q18 49 17 53Q15 57 9 54"][i],
          p.violet.base,
          4
        )
      : pearl(13, y, 5, [p.green, p.gold, p.red][i]),
  ]);
}

export const editing = {
  aligncenter: icon("Center text", "spring", (p) => alignment(p, "centre")),
  alignright: icon("Align right", "flutter", (p) => alignment(p, "right")),
  justify: icon("Justify", "nod", (p) => alignment(p, "justify")),
  bullets: icon("Bulleted list", "stamp", (p) => list(p, false)),
  ordered: icon("Numbered list", "lift", (p) => list(p, true)),
  indent: icon("Indent", "sway", (p) => indent(p, false)),
  outdent: icon("Outdent", "sway", (p) => indent(p, true)),
  strike: icon("Strikethrough", "scribble", (p) => [
    tube(p.blue, "M47 16C26 -1 7 21 23 28L41 36C58 44 38 65 15 49", 10),
    move(5, 32, ["scaleX(.08)", "scaleX(1.03)"], [tube(p.red, "M7 32H57", 7)]),
  ]),
  textcolor: icon("Text colour", "stamp", (p) => [
    tube(p.blue, "M16 39L32 9L48 39M22 30H42", 9),
    ...[p.red, p.gold, p.green, p.blue].map((c, i) => box(c, 8.6 + 12 * i, 47, 10.8, 10.8, 3)),
  ]),
  fontsize: icon("Text size", "spring", (p) => [
    tube(p.blue, "M8 20V14H34V20M21 14V50M15 50H27", 9),
    move(47, 49, ["scaleY(1.55)", "scaleY(.85)"], [tube(p.sky, "M37 32V28H56V32M47 28V50M42 50H52", 7.4)]),
  ]),
  unlink: icon("Unlink", "shake", (p) =>
    [p.blue, p.sky].map((c, i) =>
      rotate(
        i * 180,
        slide(5, -5, [
          tube(c, "M31 19L37 13Q45 5 53 13Q60 21 53 29L47 35", 10),
          line("M13 21L20 24M21 12L24 18", p.gold.shade, 4),
        ])
      )
    )
  ),
  resize: icon("Resize", "lift", (p) => [
    box(p.sky, 10, 11, 44, 44),
    line("M21 43L44 20M31 20H44V32M21 31V43H34", p.sky.line, 4),
    box(p.paper, 5, 6, 11, 11, 3),
    box(p.blue, 48, 49, 11, 11, 3),
  ]),
  rotate: icon("Rotate", "flutter", (p) => [
    move(
      32,
      35,
      ["rotate(-94deg)", "rotate(-90deg)", "rotate(6deg)"],
      [box(p.blue, 20.5, 30, 28, 27), dot(27, 36.5, 2.8, p.paper.shine)]
    ),
    tilt(32, 32, -35, [arrow(p.violet, "M55 25Q51 9 33 9Q20 9 11.5 19M11 7.5V19.5H23", 5.8)]),
  ]),
  flip: icon("Flip", "sway", (p) => [
    line("M32 6V12M32 19V25M32 32V38M32 45V51M32 56V58", p.slate.shade, 3),
    form(p.rose, "M7 45Q4 51 10 51H21Q25 51 25 47V17Q25 11 21.6 17Z", "M20.5 25L12.5 42"),
    form(p.sky, "M57 45Q60 51 54 51H43Q39 51 39 47V17Q39 11 42.4 17Z", "M43 25V44"),
  ]),
  drag: icon("Drag handle", "shake", (p) =>
    [0, 1, 2].flatMap((row) =>
      [0, 1].map((col) => slide(col ? 4 : -4, 0, [pearl(22 + 20 * col, 14 + 18 * row, 7, col ? p.blue : p.violet)], row * 75))
    )
  ),
  move: icon("Move", "spring", (p) =>
    [0, 90, 180, 270]
      .map((a, i) => rotate(a, slide(0, -3, [inTone({ tint: 1, join: true, gap: false }, tube(p.blue, "M32 31V15", 8)), inTone({ tint: 1, gap: false }, form(p.blue, "M20 16L32 5L44 16Z"))], i * 45)))
      .concat(inTone({ tint: 0, gap: false }, pearl(32, 32, 6, p.sky)))
  ),
  wrap: icon("Wrap text", "sway", (p) => [
    box(p.blue, 7, 9, 49, 8),
    box(p.blue, 7, 25, 19, 8),
    box(p.blue, 7, 43, 15, 8),
    slide(-5, 0, [tube(p.sky, "M34 29H44Q56 29 56 38Q56 48 44 48H34", 8), form(p.sky, "M39 38L26 48L39 58Z")]),
  ]),
  opacity: icon("Opacity", "lift", (p) => [
    oval(32, 32, 24, 24, p.paper.light, p.slate.line),
    group("translate(0)", ...([[32, 11], [40, 19], [32, 27], [48, 27], [40, 35], [32, 43]] as const).map(([x, y]) => rect(x, y, x === 48 ? 6.4 : 8, 8, 0, p.slate.base))),
    form(p.blue, "M32 8A24 24 0 0 0 32 56Z", "M14 24Q17 15 26 14"),
  ]),
  paintroller: icon("Copy style", "scribble", (p) => [
    tube(p.slate, "M45 17H55V31L30 36V43", 7.5),
    box(p.gold, 24, 38, 13, 21),
    move(
      27,
      18,
      ["translateY(-3px)", "translateY(4px)", "translateY(-2px)"],
      [box(p.violet, 7, 8, 41, 19), line("M14 15H34", p.violet.light, 3)]
    ),
  ]),
  signature: icon("Signature", "scribble", (p) => [
    line("M7 55H57", p.paper.shade, 4),
    line(signed, p.blue.line, 4.2),
    group("translate(43 43) scale(.72) translate(-31 -46)", pencil(p)),
  ]),
};
