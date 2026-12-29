import { climb } from "./lines";
import {
  group,
  oval,
  badge,
  box,
  burst,
  checkList,
  cloud,
  dot,
  form,
  line,
  move,
  path,
  pearl,
  pop,
  rect,
  rotate,
  screen,
  slide,
  spin,
  star,
  tick,
  tilt,
  tube,
  waves,
  balloon,
} from "./parts";
import { book, bulb, globe, type Motifs } from "./essentials";
import type { Inks } from "./ink";

function processor(p: Inks) {
  return [
    ...[0, 90, 180, 270].map((a) => rotate(a, tube(p.slate, "M19 7V15M32 7V15M45 7V15", 6.8))),
    box(p.violet, 12, 12, 40, 40),
    pop(32, 32, [box(p.sky, 21, 21, 22, 22)]),
  ];
}
function bars(p: Inks) {
  return [p.sky, p.blue, p.violet].map((c, i) =>
    move(18, 52, ["scaleY(.4)", "scaleY(1.09)"], [box(c, 9 + 16 * i, 36 - i * 10, 13, 17 + i * 10, 3)], 450, i * 75)
  );
}
function page(p: Inks) {
  return [box(p.paper, 11, 7, 40, 50), line("M19 17H40M19 25H34M19 33H42", p.paper.line, 3)];
}

/** A message, in the pieces it is counted in. */
export const tokenRows: [x: number, y: number, w: number, hue: "blue" | "gold" | "violet" | "green" | "red" | "sky"][] = [
  [10.5, 11.5, 17, "blue"], [29.5, 11.5, 9, "gold"], [40.5, 11.5, 13, "violet"],
  [10.5, 21.8, 10, "green"], [22.5, 21.8, 19, "red"], [43.5, 21.8, 10, "sky"],
  [10.5, 32.1, 14, "violet"], [26.5, 32.1, 11, "green"],
];

export const intelligence: Motifs = {
  generate: (p) => [spin(28, 35, burst(28, 35, 23, p.violet)), pop(49, 14, [burst(49, 14, 10, p.gold)])],
  thinking: (p) => [
    slide(0, -4, [cloud(p.paper)]),
    ...[20, 32, 44].map((x, i) => pop(x, 32, [dot(x, 32, 4, p.violet.shade)], 85 * i)),
    dot(22, 52, 4, p.blue.base),
    dot(13, 57, 2.5, p.blue.base),
  ],
  model: (p) => [
    form(p.blue, "M8 19L32 32V58L8 45Z"),
    form(p.blue, "M56 19L32 32V58L56 45Z"),
    form(p.sky, "M8 19L32 6L56 19L32 32Z", "M17 19L31 11.5"),
    burst(20, 38, 8, p.gold),
  ],
  memory: (p) => [...processor(p), line("M26 32H38M32 26V38", p.blue.line, 3)],
  prompt: (p) => [
    ...screen(p, 12, 40),
    line("M19 24L26 31L19 38", p.slate.line, 4),
    slide(6, 0, [line("M31 38H41", p.slate.line, 4)]),
  ],
  tools: (p) => [
    rotate(-45, box(p.gold, 26, 6, 12, 52), box(p.slate, 15, 10, 34, 14)),
    tilt(32, 32, 14, [tube(p.blue, "M14 50L44 20", 12), form(p.blue, "M49 7L39 18L46 25L57 15Q59 37 38 31L32 23Q31 5 49 7Z")]),
  ],
  knowledge: book,
  context: (p) => [
    group("translate(0)", box(p.paper, 7, 9, 21, 34, 3.5), line("M12.5 16.5H22M12.5 23H22M12.5 29.5H18", p.paper.line, 2.6)),
    group("translate(0)", box(p.sky, 36, 12, 22, 30, 3.5), dot(43, 19, 2.8, p.gold.base), form(p.green, "M38 34L44.5 24.5L49 30L52 27L56 34Z")),
    group("translate(0)", form(p.blue, "M24 6H42Q47 6 47 11V21Q47 26 42 26H34L27.5 32V26H24Q19 26 19 21V11Q19 6 24 6Z", "M23.5 11Q24 9.6 26 9.6"), line("M27 16H39", p.paper.shine, 3.5)),
    form(p.violet, "M5 37Q4.5 33 8.5 33H55.5Q59.5 33 59 37L57 53Q56.4 58 51.5 58H12.5Q7.6 58 7 53Z", "M10.5 37.4H26"),
    burst(32, 46, 7.5, p.gold),
  ],
  tokens: (p) => [
    form(p.paper, "M13 5H51Q60 5 60 14V38Q60 47 51 47H29L17 58V47H13Q4 47 4 38V14Q4 5 13 5Z"),
    ...tokenRows.map(([x, y, w, hue]) => rect(x, y, w, 8.4, 3, p[hue].base)),
  ],
  safety: (p) => [
    form(p.blue, "M10 15Q24 12 32 6L54 15Q56 46 32 58Q9 46 10 15Z", "M16 24V19L28 15"),
    pop(32, 33, [line("M21 32L29 40L44 23", p.blue.shine, 5)]),
  ],
  stop: (p) => [group("translate(0)", oval(32, 32, 25, 25, p.red.shade, p.red.line), oval(31.6, 28.4, 21.4, 18.6, p.red.base)), pop(32, 32, [rect(21, 21, 22, 22, 5, p.paper.shine)])],
  temperature: (p) => [
    box(p.paper, 22, 6, 20, 42, 10),
    pearl(32, 45, 13, p.red),
    move(32, 45, ["scaleY(.4)", "scaleY(1.12)"], [line("M32 16V44", p.red.shade, 8)]),
    line("M45 14H51M45 22H49", p.slate.line, 3),
  ],
  deploy: (p) => [
    form(p.gold, "M25 46Q25 55 32 61Q39 55 39 46Z"),
    group("translate(0)", form(p.red, "M23 27Q10 33 11 51Q17 46 25 46Z"), form(p.red, "M41 27Q54 33 53 51Q47 46 39 46Z")),
    form(p.paper, "M32 3C44 11 47 27 43 44Q42 47 39 47H25Q22 47 21 44C17 27 20 11 32 3Z", "M26 14Q23 21 23.5 30"),
    pearl(32, 24, 6.8, p.blue),
  ],
  plan: (p) => [...checkList(p), badge(p.green, 46, 46, tick)],
  workflow: (p) => [
    line("M32 20V33H15V45M30 33H49V45", p.slate.line, 4),
    box(p.blue, 21, 6, 22, 17),
    ...[p.gold, p.green].map((c, i) => pop(15 + i * 34, 48, [box(c, 5 + i * 34, 40, 20, 17)], 80 * i)),
  ],
  vision: (p) => [
    ...[0, 90, 180, 270].map((a) => rotate(a, tube(p.blue, "M9 20V9H20", 6.8))),
    form(p.sky, "M8 32Q32 3 56 32Q32 61 8 32Z"),
    slide(5, 0, [pearl(32, 32, 10, p.violet)]),
  ],
  connect: (p) => [
    tube(p.sky, "M14 32H50", 9),
    slide(6, 0, [pearl(16, 32, 11, p.blue)]),
    slide(-6, 0, [pearl(48, 32, 11, p.green)]),
  ],
  idea: bulb,
  waiting: (p) => [
    move(
      32,
      32,
      ["rotate(180deg)"],
      [
        form(p.sky, "M15 9H49Q47 27 37 32Q49 40 49 55H15Q15 40 27 32Q15 23 15 9Z"),
        path("M20 19H44L32 32ZM20 53L32 41L44 53Z", p.gold.base),
        box(p.gold, 11, 6, 42, 8),
        box(p.gold, 11, 50, 42, 8),
      ],
      730,
      0,
      "rotate(360deg)"
    ),
  ],
  feedback: (p) => [
    form(p.violet, balloon(5, 9, 54, 39, 14), "M11 22.5Q11.5 15 19 14.5"),
    tilt(32, 28, 20, [star(32, 28, 14, p.gold)]),
  ],
  dataset: (p) => [
    box(p.paper, 7, 9, 50, 46),
    rect(8, 10, 48, 12, 4, p.blue.base),
    line("M8 22H56M8 33H56M8 44H56M23 23V54M40 23V54", p.paper.line, 2.4),
    slide(15, 0, [rect(11, 25, 10, 6, 2, p.green.base)]),
  ],
  training: (p) => [...bars(p), group("translate(0)", line(climb, p.green.line, 4), line("M39.5 5.5L49.5 5L47.8 15", p.green.line, 4))],
  experiment: (p) => [
    form(p.sky, "M24 9H40V25L55 48Q58 56 49 56H15Q6 56 9 48L24 25Z", "M16 47L24 35"),
    box(p.violet, 20, 6, 24, 8),
    path("M20 36Q32 31 44 36L52 52H12Z", p.violet.base),
    slide(0, -9, [dot(31, 36, 4, p.violet.line), dot(39, 46, 3, p.violet.shine)]),
  ],
  accuracy: (p) => [
    pearl(32, 32, 25, p.red),
    dot(32, 32, 17, p.paper.light),
    group("translate(0)", pearl(32, 32, 11, p.red), line("M27 32L31 36L38 28", p.paper.shine, 3)),
  ],
  compute: (p) => [...processor(p), form(p.gold, "M34 19L24 33H31L29 45L40 29H33Z")],
  embedding: (p) => [
    line("M13 19L46 47L32 13L18 49L52 24", p.slate.base, 3),
    ...[
      [13, 19],
      [46, 47],
      [32, 13],
      [18, 49],
      [52, 24],
    ].map(([x, y], i) => pop(x, y, [pearl(x, y, 7, i % 2 ? p.violet : p.sky)], 55 * i)),
  ],
  speech: (p) => [form(p.sky, balloon(5, 9, 54, 39, 14), "M11 22.5Q11.5 15 19 14.5"), ...waves(p.blue, 32, 28.5)],
  sandbox: (p) => [
    form(p.gold, "M6 31L15 16H49L58 31Z", "M14 25H32"),
    burst(32, 21, 13, p.violet),
    box(p.gold, 8, 29, 48, 26),
  ],
  debug: (p) => [...screen(p), line("M16 18L25 26L16 34", p.slate.line, 4),
    group("translate(0)",
      line("M37 39L33 36M36 45H31.5M37 51L33.5 54.5M53 39L57 36M54 45H58.5M53 51L56.5 54.5", p.slate.line, 2.8),
      pearl(45, 35, 5.2, p.slate),
      form(p.red, "M45 35.5Q54.5 35.5 54.5 46Q54.5 56.5 45 56.5T35.5 46Q35.5 35.5 45 35.5Z", "M39.5 43Q40 40 42 39.4"),
      line("M45 36V56", p.red.line, 2.4),
    ),
  ],
  compare: (p) => [
    box(p.blue, 8, 11, 20, 42),
    box(p.violet, 36, 11, 20, 42),
    slide(5, 0, [line("M32 7V57", p.slate.line, 3), pearl(32, 32, 7, p.paper)]),
  ],
  approve: (p) => [...page(p), badge(p.green, 44, 42, tick)],
  cite: (p) => [
    box(p.paper, 7, 6, 38, 51),
    line("M15 15.2H36M15 23.2H37M15 31.2H24M15 39.2H22M15 47.2H22", p.paper.line, 3),
    group(
      "translate(0)",
      box(p.gold, 27, 30, 32, 27, 6),
      path("M33.6 48.6V43.4Q33.6 37.6 39.6 37V40.4Q37.6 41 37.6 43H41.2V48.6ZM45 48.6V43.4Q45 37.6 51 37V40.4Q49 41 49 43H52.6V48.6Z", p.gold.line)
    ),
  ],
  translate: (p) => [
    box(p.blue, 4, 6, 33, 32),
    line("M13 31L20.5 14.5L28 31M16.4 25.5H24.6", p.blue.shine, 3.5),
    box(p.red, 26, 24, 33, 33),
    line("M42.5 30V34M33.5 35H51.5M47.5 35.6Q45 46 34 51M37.6 40.5Q42 48 51 51", p.red.shine, 3.5),
  ],
  browse: (p) => [group("translate(3 3) scale(.85)", ...globe(p)), slide(-4, -4, [form(p.gold, "M34 34L58 44L48 47L45 57Z")])],
  retrieval: (p) => [
    form(p.green, "M10 23Q10 19 14 19H24Q26 19 27 21L28 23H51Q54 23 54 26V48H10Z"),
    group("translate(0)", box(p.gold, 14, 4, 36, 32, 4), line("M22 12.5H42M22 19.5H36", p.gold.line, 3)),
    form(p.rose, "M10 30Q10 27 13 27H36L37 25Q38 23 40 23H50Q54 23 54 27V49H10Z"),
    form(p.paper, "M10 37Q10 34 13 34H21L22 32Q23 30 25 30H37Q39 30 40 32L41 34H51Q54 34 54 37V50H10Z"),
    box(p.sky, 5, 39, 54, 20, 5),
    rect(22, 45.5, 20, 6.5, 3.2, p.sky.line),
  ],
  speed: (p) => [
    pearl(32, 33, 26, p.blue),
    dot(32, 33, 20, p.paper.shine),
    line("M19.8 39.4Q16.4 30 23.2 23.8", p.green.base, 5.4),
    line("M27.4 21.4Q32 19.6 36.6 21.4", p.gold.base, 5.4),
    line("M40.8 23.8Q47.6 30 44.2 39.4", p.red.base, 5.4),
    group("translate(0)", path("M31 30.4L46.6 29.2Q48 29.6 46.8 30.6L33.2 37.4Z", p.slate.line), dot(32, 34, 4.8, p.slate.line)),
  ],
  layers: (p) =>
    [p.violet, p.blue, p.sky].map((c, i) =>
      slide(0, 4 - i * 4, [group(`translate(0 ${11 - 11 * i})`, form(c, "M6 32L32 18L58 32L32 46Z", "M16 32L31 24"))])
    ),
  warning: (p) => [
    form(p.gold, "M28 10Q32 3 36 10L58 48Q61 55 54 55H10Q3 55 6 48Z", "M13 45L28 18"),
    group("translate(0)", line("M32 23V35.5", p.gold.line, 6), dot(32, 46, 3.5, p.gold.line)),
  ],
  plugin: (p) => [
    tube(p.slate, "M32 14V3", 8),
    group("translate(0)", rect(21, 24, 6.8, 22, 2.6, p.gold.base, p.gold.line, 2), rect(36.2, 24, 6.8, 22, 2.6, p.gold.base, p.gold.line, 2)),
    form(p.violet, "M26 9H38Q41 9 42 12L43 14.5H45Q49.5 14.5 49.5 19V26Q49.5 30.5 45 30.5H19Q14.5 30.5 14.5 26V19Q14.5 14.5 19 14.5H21L22 12Q23 9 26 9Z", "M19.5 19H31"),
    box(p.sky, 8, 39, 48, 20, 7),
    burst(32, 49, 7.2, p.gold),
  ],
  random: (p) => [
    tilt(32, 32, 16, [
      rotate(
        0,
        box(p.rose, 11, 11, 42, 42, 10),
        ...[
          [22, 22],
          [42, 42],
          [22, 42],
          [42, 22],
          [32, 32],
        ].map(([x, y]) => dot(x, y, 4, p.paper.shine))
      ),
    ]),
  ],
};
