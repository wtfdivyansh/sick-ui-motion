import {
  box,
  burst,
  clock,
  cloud,
  dot,
  form,
  group,
  heart,
  line,
  move,
  oval,
  path,
  pearl,
  pop,
  rect,
  screen,
  slide,
  spin,
  star,
  tilt,
  tube,
} from "./parts";
import type { Motifs } from "./essentials";
import type { Inks, Paint } from "./ink";

function bottle(p: Paint) {
  return [box(p, 25, 6, 14, 17, 3), box(p, 17, 18, 30, 40, 9), rect(18, 30, 28, 16, 1, p.light), line("M26 10H38", p.line, 3)];
}
function moon(p: Inks) {
  return form(p.gold, "M37 6C15 31 37 47 55 39C42 73 1 52 10 23Q16 6 37 6Z", "M15 28Q16 18 26 13");
}
function caseBody(p: Inks) {
  return [
    tube(p.slate, "M24 20V11H40V20", 9),
    box(p.gold, 7, 18, 50, 36),
    box(p.gold, 7, 18, 50, 17, 5),
    box(p.slate, 27, 30, 10, 11, 3),
  ];
}
export function flame(p: Inks) {
  return [
    move(
      32,
      54,
      ["skewX(-6deg) scaleY(.86)", "skewX(6deg)", "scaleY(1.06)"],
      [
        form(p.red, "M16 21L23 26Q31 18 28 5Q43 10 43 29L50 20C72 68 -6 72 16 21Z"),
        form(p.gold, "M32 26Q50 46 34 55Q15 52 32 26Z"),
      ]
    ),
  ];
}
export function speaker(p: Inks) {
  return [
    tube(p.slate, "M14 36V28C14 1 50 1 50 28V36", 9),
    ...[12, 40].map((x, i) => slide(i ? -4 : 4, 0, [box(p.blue, x - 3, 27, 17, 26, 8)], i * 75)),
  ];
}

export const living: Motifs = {
  call: (p) => [
    form(p.red, "M9 49L19 26H45L55 49Q56 55 51 55H13Q8 55 9 49Z", "M15 47L21 33"),
    pearl(32, 40, 10, p.paper),
    dot(32, 40, 4, p.red.shade),
    move(
      32,
      19,
      ["rotate(8deg)", "rotate(-7deg)", "translateY(-4px)", "rotate(4deg)"],
      [form(p.red, "M6 24V17C6 5 58 5 58 17V24H45L42 18H22L19 24Z", "M12 15L25 12")]
    ),
  ],
  video: (p) => [
    box(p.blue, 8, 20, 48, 34),
    form(p.paper, "M27 29V47L43 38Z"),
    tilt(9, 19, -13, [
      box(p.slate, 9, 9.5, 46, 11, 3), line("M19 11.5L15 18.5M33 11.5L29 18.5M47 11.5L43 18.5", p.paper.shine, 4),
    ]),
  ],
  volume: (p) => [
    box(p.gold, 14, 6, 36, 52),
    pearl(32, 18, 7, p.slate),
    pop(32, 41, [pearl(32, 41, 13, p.slate), pearl(32, 41, 6, p.paper)]),
  ],
  shop: (p) => [
    box(p.paper, 10, 19, 44, 37),
    box(p.sky, 17, 32, 15, 15, 3),
    box(p.blue, 36, 32, 11, 24, 3),
    tilt(32, 17, -5, [
      form(p.red, "M6 22L13 9H51L58 22V28H6Z"),
      ...[18, 32, 46].map((x) => line(`M${x} 12V26`, p.paper.light, 6)),
    ]),
  ],
  sale: (p) => [
    group("translate(0)", oval(32, 32, 25, 25, p.rose.shade, p.rose.line), oval(31.6, 28.4, 21.4, 18.6, p.rose.base)),
    spin(32, 32, line("M22 45L42 19", p.rose.shine, 5), dot(22, 22, 5, p.rose.shine), dot(42, 42, 5, p.rose.shine)),
  ],
  ticket: (p) => [
    form(p.gold, "M8 16H42V48H8Q5 48 5 45V38Q13 32 5 26V19Q5 16 8 16Z", "M10 21H20"),
    form(p.gold, "M42 16H56Q59 16 59 19V26Q51 32 59 38V45Q59 48 56 48H42Z"),
    line("M42 20V24M42 30V34M42 40V44", p.paper.shine, 2.6),
    star(25, 32, 10, p.red),
  ],
  food: (p) => [
    box(p.gold, 9, 36, 46, 17, 8),
    box(p.red, 6, 31, 52, 11),
    tube(p.green, "M10 31L19 28L29 33L41 28L53 30", 8),
    slide(0, -5, [
      form(p.gold, "M8 27Q9 11 32 11Q55 11 56 27Z", "M16 21L23 17"),
      dot(32, 18, 2, p.paper.shine),
      dot(42, 21, 2, p.paper.light),
    ]),
  ],
  coffee: (p) => [
    tube(p.red, "M42 27Q63 24 53 41L44 44", 8),
    box(p.red, 10, 22, 36, 33, 10),
    oval(28, 24, 18, 5, p.slate.line, p.red.line),
    ...[21, 33].map((x, i) => slide(2, -5, [line(`M${x} 16q4 -3 1 -7`, p.paper.shade, 3)], i * 110)),
  ],
  birthday: (p) => [
    box(p.rose, 8, 27, 48, 27),
    box(p.paper, 8, 26, 48, 10),
    line("M9 44H55", p.rose.line, 3),
    ...[20, 32, 44].flatMap((x, i) => [
      rect(x - 2, 17, 5, 10, 1, p.blue.base),
      tilt(x, 15, 16, [form(p.gold, `M${x} 6q-8 10 0 10q8 0 0 -10`)], i * 80),
    ]),
  ],
  car: (p) => [
    slide(4, 0, [form(p.red, "M6 33L16 29L24 16H39L48 28L57 31V45H6Z", "M12 36H25"), form(p.sky, "M21 29L27 20H37L44 29Z")]),
    pearl(18, 46, 7, p.slate),
    pearl(46, 46, 7, p.slate),
  ],
  travel: (p) => [
    group(
      "translate(0 2.5)",
      form(p.paper, "M27 11Q32 -1 37 11V24L56 37V42L37 36V47L43 54V58L32 55L21 58V54L27 47V36L8 42V37L27 24Z"),
      line("M30 16H34", p.blue.line, 4)
    ),
  ],
  rain: (p) => [
    group("translate(4 -3) scale(.86)", cloud(p.blue)),
    ...[19, 32, 45].map((x, i) => slide(-3, 6, [line(`M${x} 42l-3 8`, p.sky.shade, 4)], 65 * i)),
  ],
  night: (p) => [moon(p), spin(44, 20, burst(44, 20, 10, p.blue))],
  streak: flame,
  trophy: (p) => [
    tube(p.gold, "M17 15H6Q6 34 22 34M47 15H58Q58 34 42 34", 7),
    box(p.gold, 26, 36, 12, 19),
    box(p.slate, 16, 50, 32, 8),
    form(p.gold, "M15 9H49C50 51 14 51 15 9Z", "M20 15V22"),
    pop(32, 23, [star(32, 23, 10, p.red)]),
  ],
  games: (p) => [
    form(p.violet, "M8 25C11 10 24 14 32 17C49 10 53 16 56 28C67 61 50 54 42 41H22C9 58 -1 56 8 25Z", "M12 25L16 20"),
    line("M13 29H25M19 23V35", p.violet.line, 4),
    pop(44, 28, [dot(41, 31, 4, p.gold.base), dot(49, 25, 4, p.red.base)]),
  ],
  battery: (p) => [
    box(p.slate, 48, 24, 11, 16),
    box(p.paper, 5, 16, 48, 32),
    move(11, 32, ["scaleX(.16)", "scaleX(1.11)"], [rect(10, 21, 34, 22, 3, p.green.base, p.green.line, 2)]),
  ],
  plant: (p) => [
    tilt(31, 42, 10, [
      line("M31 43V19", p.green.line, 4),
      form(p.green, "M31 27Q7 29 8 10Q30 9 31 27M32 35Q32 13 55 15Q56 36 32 35"),
    ]),
    form(p.gold, "M16 38H48L44 57H20Z"),
    box(p.red, 13, 35, 38, 8),
  ],
  pets: (p) => [
    form(p.gold, "M12 45Q11 37 32 26Q54 35 52 47Q51 58 32 53Q13 58 12 45Z"),
    ...[11, 24, 40, 53].map((x, i) => slide(0, -4, [pearl(x, i === 0 || i === 3 ? 28 : 16, 6, p.gold)], 55 * i)),
  ],
  health: (p) => [pop(32, 32, [heart(p.red), line("M23 30H41M32 21V39", p.paper.light, 6)])],
  tv: (p) => [
    tilt(32, 19, 12, [tube(p.slate, "M20 7L32 19L45 7", 6.8)]),
    ...screen(p, 17, 36),
    form(p.paper, "M27 25V44L42 34Z"),
  ],
  sleep: (p) => [moon(p), slide(4, -4, [line("M37 19H46L37 29H46M48 10H55L48 17H55", p.violet.shade, 3)])],
  train: (p) => [
    form(p.slate, "M42 25V14H39V8H53V14H50V25Z"),
    form(p.blue, "M22 22H49Q60 22 60 33V45H22Z", "M32 27H46"),
    group("translate(0)", box(p.red, 6, 11, 22, 35, 4), box(p.sky, 11, 18, 12, 11, 3), box(p.slate, 2, 6, 30, 7, 3)),
    box(p.gold, 53, 28, 8, 9, 3),
    form(p.slate, "M4 42H60L64 52H57L55 48H4Z"),
    ...[14, 32, 50].map((x) => group("translate(0)", pearl(x, 51, 7, p.slate), line(`M${x} 46.5V55.5M${x - 4.5} 51H${x + 4.5}`, p.paper.light, 1.8))),
    line("M14 53.6H50", p.gold.line, 3.2),
  ],
  fuel: (p) => [
    tube(p.slate, "M40 32Q47 31 47 43C47 53 56 53 56 44V22L50 16", 6),
    box(p.red, 9, 9, 33, 46),
    box(p.paper, 14, 15, 23, 14, 3),
    tilt(26, 47, 32, [line("M26 47L21 36", p.red.line, 4)]),
  ],
  dessert: (p) => [
    form(p.gold, "M16 29H48L32 58Z", "M24 36L32 45"),
    tilt(32, 34, 8, [pearl(32, 23, 16, p.rose), box(p.rose, 13, 30, 38, 9)]),
  ],
  drink: (p) => [tilt(32, 46, 8, bottle(p.sky)), line("M26 38H38", p.blue.line, 4)],
  sport: (p) => [
    spin(32, 32, pearl(32, 32, 25, p.gold), line("M8 32H56M32 8V56M16 15Q36 32 16 49M48 15Q28 32 48 49", p.gold.line, 3)),
  ],
  listen: speaker,
  phone: (p) => [
    move(
      32,
      32,
      ["rotate(7deg)", "rotate(-7deg)", "rotate(6deg)", "rotate(-3deg)"],
      [box(p.slate, 15, 5, 34, 54), box(p.sky, 19, 10, 26, 39), line("M29 54H35", p.paper.light, 3)]
    ),
  ],
  work: (p) => [tilt(32, 11, 9, caseBody(p))],
  laundry: (p) => [
    box(p.paper, 11, 6, 42, 52),
    dot(20, 14, 3, p.red.base),
    line("M29 14H43", p.slate.line, 3),
    spin(32, 36, pearl(32, 36, 15, p.sky), path("M20 37Q30 32 44 37Q34 58 20 37", p.blue.shade)),
  ],
  art: (p) => [
    tilt(22, 44, 13, [
      tube(p.gold, "M23 41L51 11", 12),
      form(p.violet, "M28 45Q27 56 6 54Q13 50 12 43Q13 30 27 34Z"),
      line("M19 31L31 43", p.slate.line, 6),
    ]),
  ],
  study: (p) => [
    box(p.blue, 18, 28, 28, 19),
    form(p.violet, "M5 24L32 11L59 24L32 37Z", "M15 24L31 17"),
    tilt(54, 25, 10, [line("M54 25V45", p.gold.line, 3), pearl(54, 47, 4, p.gold)]),
  ],
  camp: (p) => [
    form(p.green, "M5 53L32 8L59 53Z", "M15 46L31 18"),
    move(32, 52, ["scaleX(.25)", "scaleX(1.3)"], [form(p.slate, "M21 53L32 30L43 53Z")]),
  ],
  party: (p) => [
    form(p.gold, "M7 56L19 21L42 45Z", "M13 49L20 31"),
    line("M14 38L25 49M18 29L34 45", p.red.shade, 4),
    slide(6, -6, [burst(34, 18, 8, p.violet), burst(48, 30, 7, p.red), dot(49, 14, 3, p.sky.shade)]),
  ],
  savings: (p) => [
    oval(30, 35, 22, 16, p.rose.base, p.rose.line),
    box(p.rose, 46, 30, 12, 11),
    group("translate(0)", tube(p.rose, "M18.5 47V53M39.5 47V53", 8), line("M24 24.5H34", p.rose.line, 3.6)),
    dot(41, 31, 2, p.rose.line),
    slide(0, 10, [pearl(28, 13, 7, p.gold)]),
  ],
  news: (p) => [
    box(p.slate, 31, 18, 26, 36),
    box(p.paper, 7, 10, 42, 44),
    line("M14 19H42M15 45H41M33 29H41M33 36H41", p.slate.line, 3),
    pop(21, 32, [box(p.blue, 13, 25, 15, 15, 3)]),
  ],
  print: (p) => [
    box(p.paper, 15, 7, 34, 23, 3),
    box(p.slate, 6, 20, 52, 25),
    dot(48, 27, 3, p.green.light),
    slide(0, 5, [box(p.paper, 16, 34, 32, 19, 3), line("M22 41H41M22 47H35", p.blue.line, 2.5)]),
  ],
  alarm: (p) => [
    tube(p.slate, "M15.5 55L20 47M48.5 55L44 47", 7.4),
    tilt(32, 26, 12, [pearl(14, 15, 9, p.red), pearl(50, 15, 9, p.red)]),
    clock(p.red, 32, 33, 22),
  ],
  premium: (p) => [
    form(p.gold, "M7 17L21 30L32 10L43 30L57 17L52 50H12Z", "M14 34L16 44"),
    box(p.gold, 11, 46, 42, 9),
    pop(32, 35, [pearl(32, 35, 6, p.red)]),
  ],
};
