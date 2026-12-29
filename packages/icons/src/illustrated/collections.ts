import { inTone } from "./drawing";
import { rise } from "./lines";
import { slice, box, burst, dot, form, group, line, move, oval, pearl, pop, rotate, slide, spin, tilt, tube } from "./parts";
import { card, type Motifs } from "./essentials";

export const collections: Motifs = {
  flower: (p) => [
    inTone({ tint: 1, join: true }, line("M32 34V56M32 51L18 44M32 53L46 45", p.green.line, 5)),
    spin(
      32,
      25,
      ...Array.from({ length: 8 }, (_, i) => inTone({ tint: 0, join: true, gap: false }, group(`rotate(${i * 45} 32 25)`, oval(32, 13, 6, 9, p.gold.base, p.gold.line, 2)))),
      inTone({ tint: 1, gap: true }, pearl(32, 25, 10, p.red))
    ),
  ],
  mushroom: (p) => [
    box(p.paper, 22, 28, 20, 29),
    pop(32, 32, [
      form(p.red, "M6 34C8 0 56 0 58 34Q57 44 32 39Q6 43 6 34Z"),
      pearl(18, 27, 5, p.paper),
      pearl(33, 18, 6, p.paper),
      pearl(47, 28, 4.4, p.paper),
    ]),
  ],
  cactus: (p) => [
    tilt(32, 43, 8, [tube(p.green, "M32 12V43M32 33Q12 36 12 20M32 28Q52 30 52 14", 12)]),
    form(p.gold, "M18.5 43H45.5L43.4 55Q42.9 58.5 39.5 58.5H24.5Q21.1 58.5 20.6 55Z"),
    box(p.gold, 15.5, 39, 33, 8.5, 3.5),
  ],
  tree: (p) => [
    box(p.gold, 27, 44, 10, 14),
    tilt(32, 46, -8, [form(p.green, "M32 5L13 30H21L8 48H56L43 30H51Z", "M24 22L32 12")]),
  ],
  mountain: (p) => [
    slide(0, -5, [pearl(46, 20, 11, p.gold)]),
    form(p.blue, "M5 53L29 10L57 53Z"),
    form(p.paper, "M18 30L29 10L42 30L33 27L29 33L24 27Z"),
  ],
  butterfly: (p) => [
    ...[-1, 1].map((side) =>
      group(
        `translate(32 32) scale(${side} 1)`,
        move(
          0,
          0,
          ["scaleX(.35)", "scaleX(1)", "scaleX(.4)"],
          [pearl(12, 10, 11, p.rose), form(p.violet, "M2 4Q0 -23 20 -22Q35 -8 2 4Z"), dot(16, -12, 4, p.violet.light)]
        )
      )
    ),
    tube(p.slate, "M32 22V44M32 24L25 14M32 24L39 14", 6.6),
  ],
  bee: (p) => [
    move(32, 32, ["scaleY(.7)", "scaleY(1.08)", "scaleY(.76)"], [pearl(23, 21, 11, p.sky), pearl(42, 21, 11, p.sky)]),
    oval(32, 37, 23, 15, p.gold.base, p.gold.line),
    line("M22 25V49M33 23V51", p.slate.line, 5),
    dot(46, 35, 3, p.slate.line),
  ],
  wave: (p) => [
    slide(4, 0, [
      form(p.blue, "M6 49Q13 44 18 25C23 6 53 3 55 31C36 14 29 47 56 50Q30 60 6 49Z", "M18 39Q24 10 43 17"),
      line("M21 48Q38 52 42 49", p.sky.light, 3),
    ]),
  ],
  apple: (p) => [
    line("M32 22L28 8", p.gold.line, 4),
    tilt(31, 17, 23, [form(p.green, "M32 17Q33 4 47 6Q46 18 32 17Z")]),
    form(p.red, "M32 20C57 6 62 40 43 56L32 54L21 56C0 40 8 6 32 20Z", "M16 35Q15 26 24 24"),
  ],
  snowflake: (p) => [
    spin(32, 32, ...Array.from({ length: 6 }, (_, i) => rotate(i * 60, line("M32 32V7M25 12L32 19L39 12", p.blue.shade, 3.8)))),
    pearl(32, 32, 6, p.sky),
  ],
  saturn: (p) => [
    rotate(-19, tube(p.violet, "M3 32A29 8.5 0 0 1 61 32", 5.4)),
    pearl(32, 32, 20, p.gold),
    rotate(-19, tube(p.violet, "M3 32A29 8.5 0 0 0 61 32", 5.4)),
  ],
  astronaut: (p) => [
    box(p.slate, 6, 22, 52, 15),
    box(p.blue, 16, 42, 32, 14),
    box(p.paper, 10, 7, 44, 42, 17),
    box(p.slate, 15, 17, 34, 23, 10),
    slide(6, 0, [line("M20 27L26 22M25 30L31 25", p.sky.light, 2.6)]),
  ],
  comet: (p) => [
    form(p.gold, "M9 33Q22 13 54 6Q46 14 43 20Q51 17 59 17Q48 26 45 33Q50 32 54 33Q46 46 30 54Z", "M29 23Q35 17 42 14"),
    pearl(22, 42, 16, p.red),
    dot(26, 48, 4, p.red.shade),
  ],
  ufo: (p) => [
    tilt(32, 32, 13, [
      pearl(32, 27, 17, p.sky),
      oval(32, 37, 27, 12, p.violet.base, p.violet.line),
      ...[16, 32, 48].map((x) => dot(x, 38, 4, p.gold.light)),
    ]),
  ],
  satellite: (p) => [
    tube(p.slate, "M17 34H47", 6.8),
    ...[3, 42].map((x) => group("translate(0)", box(p.blue, x, 23, 19, 22, 3.5), line(`M${x + 9.5} 26V42M${x + 3} 34H${x + 16}`, p.blue.light, 2))),
    group("translate(0)", tube(p.slate, "M32 24V14", 6.8), form(p.paper, "M19.5 9Q32 13 44.5 9Q42 20 32 20T19.5 9Z"), line("M32 11V5", p.slate.line, 2.8), pearl(32, 4.5, 3.4, p.gold)),
    box(p.paper, 22, 23, 20, 28, 5),
    pearl(32, 36, 5, p.sky),
  ],
  antenna: (p) => [
    box(p.slate, 22, 45, 25, 12),
    tilt(32, 43, 11, [form(p.paper, "M9 14L49 45Q13 57 9 14Z"), tube(p.slate, "M28 29L40 14", 6.8), pearl(41, 13, 6, p.gold)]),
    line("M50 9Q56 13 56 20", p.blue.shade, 3),
  ],
  alien: (p) => [
    form(p.green, "M32 57C-18 28 16 7 32 7C52 7 80 30 32 57Z", "M13 26Q16 13 30 12"),
    move(
      32,
      31,
      ["scaleY(.05)", "scaleY(1.12)"],
      [rotate(-30, oval(24, 26, 6, 10, p.slate.line)), rotate(30, oval(40, 26, 6, 10, p.slate.line))]
    ),
  ],
  galaxy: (p) => [
    ...[90, 270].map((a) => rotate(a, form(p.blue, "M30 25C40 13 56 20 57 35C50 25 42 27 36 34Z"))),
    ...[0, 180].map((a) => rotate(a, form(p.violet, "M27 24C38 4 63 12 61 38C54 21 42 24 37 34Z", "M37 17Q44 12.5 50 16"))),
    pearl(32, 32, 9, p.gold),
  ],
  lander: (p) => [
    tube(p.slate, "M20 42L10 55M44 42L54 55M5.5 56H14M50 56H58.5", 6.8),
    form(p.slate, "M28 44H36L40 53H24Z"),
    form(p.paper, "M20 29V17Q20 7 32 7T44 17V29Z", "M25 20Q25 12 31 11.6"),
    pearl(32, 19, 5.4, p.sky),
    box(p.gold, 12, 27, 40, 18, 5),
    line("M25 30V42M39 30V42", p.gold.line, 2.4),
  ],
  rover: (p) => [
    tilt(27, 32, 16, [tube(p.slate, "M26 35V14H43", 7), box(p.blue, 31, 7, 17, 14)]),
    box(p.gold, 8, 30, 48, 16),
    ...[15, 32, 49].map((x) => group("translate(0)", pearl(x, 48, 7.4, p.slate), line(`M${x - 3} 48H${x + 3}M${x} 45V51`, p.slate.light, 2))),
  ],

  joystick: (p) => [
    box(p.blue, 7, 37, 50, 18),
    tilt(29, 39, 24, [tube(p.slate, "M29 16V39", 9), inTone({ tint: 1, gap: false }, pearl(29, 17, 12, p.red))]),
    box(p.gold, 40, 31, 10, 7),
  ],
  sword: (p) => [
    tilt(19, 45, 13, [
      rotate(45, box(p.gold, 28, 38, 8, 22), form(p.paper, "M32 3L40 13V41H24V13Z", "M29 15V34"), box(p.blue, 15, 37, 34, 8)),
    ]),
  ],
  potion: (p) => [
    box(p.gold, 24, 6, 16, 15),
    form(p.violet, "M22 16H42V25C65 44 46 57 32 57C12 57 3 41 22 25Z", "M18 40L24 32"),
    slide(0, -8, [dot(32, 33, 4, p.violet.light), dot(41, 45, 3, p.violet.light)]),
  ],
  chest: (p) => [
    box(p.gold, 7, 26, 50, 28),
    slide(0, -6, [box(p.red, 7, 14, 50, 15), line("M16 15V27M48 15V27", p.gold.base, 5)]),
    box(p.gold, 25, 24, 14, 16),
    dot(32, 32, 3, p.gold.line),
  ],
  diamond: (p) => [
    form(p.sky, "M6 24L18 10H46L58 24L32 55Z", "M16 20L23 14"),
    line("M8 24H56M25 11L19 24L32 53L45 24L39 11", p.sky.line, 2),
    pop(44, 17, [burst(44, 17, 10, p.gold)]),
  ],
  ghost: (p) => [
    slide(0, -5, [
      form(p.paper, "M11 55V31C11 3 53 3 53 31V55L42 48L32 55L21 48Z", "M17 29Q18 19 28 17"),
      oval(24, 30, 3, 5, p.slate.line),
      oval(40, 30, 3, 5, p.slate.line),
    ]),
  ],
  bomb: (p) => [tube(p.gold, "M36 23Q41 8 48 14", 6.8), pearl(28, 36, 21, p.slate), pop(49, 13, [burst(49, 13, 10, p.gold)])],
  map: (p) => [
    form(p.gold, "M8 14L24 8L40 15L56 9V49L40 56L24 49L8 56Z"),
    line("M24 8V49M40 15V56", p.gold.line, 2),
    group("translate(0)", ...[[14, 46], [17.5, 37], [25, 32], [32, 37]].map(([x, y]) => dot(x, y, 2.6, p.red.line))),
    line("M38 22L50 34M50 22L38 34", p.red.shade, 5),
  ],
  bow: (p) => [
    tube(p.gold, "M8 10Q53 10 53 55", 7),
    line("M8 10L12 53L53 55", p.slate.line, 2),
    slide(5, -5, [tube(p.red, "M9 55L46 18", 6.4), form(p.red, "M39 14L52 12L50 25Z")]),
  ],
  boot: (p) => [
    form(p.red, "M16 9H34Q36 9 36 11V27Q37 33 45 35Q58 38 58 49H14V11Q14 9 16 9Z", "M19 14H29"),
    line("M36 27L30 28M38.5 33L32.5 35.5", p.gold.light, 3.4),
    box(p.gold, 11, 46, 49, 9, 4),
    form(p.paper, "M25 36Q9 37 3 22Q9 25 13 24Q6 19 5 11Q11 16 16 16Q13 12 13 7Q21 17 28 23Q33 33 25 36Z"),
  ],

  bank: (p) => [
    box(p.paper, 8, 46, 48, 10),
    ...[16, 32, 48].map((x, i) => move(x, 46, ["scaleY(.78)", "scaleY(1.1)"], [box(p.blue, x - 5, 23, 10, 24, 2)], 430, i * 55)),
    form(p.paper, "M6 24L32 7L58 24Z"),
    dot(32, 17, 4, p.gold.base),
  ],
  card,
  cash: (p) => [
    box(p.green, 6, 16, 52, 32),
    group("translate(0)", pearl(32, 32, 11, p.gold), line("M32 27V37", p.gold.line, 4)),
    dot(14, 32, 3, p.green.line),
    dot(50, 32, 3, p.green.line),
  ],
  receipt: (p) => [
    form(p.paper, "M13 8H51V57L42 51L32 57L23 51L13 57Z"),
    line("M21 19H41M21 26H35M21 33H41", p.paper.line, 3),
    slide(-5, 0, [line("M31 43H44", p.green.line, 4)]),
  ],
  growth: (p) => [
    line("M9 10V54H56", p.slate.line, 4),
    group("translate(0)", tube(p.green, rise, 7), form(p.green, "M40.5 13.5L56 10L54.5 26Z")),
  ],
  safe: (p) => [
    box(p.slate, 7, 9, 50, 46),
    box(p.paper, 13, 15, 38, 34),
    spin(32, 32, pearl(32, 32, 12, p.blue), line("M32 21V32L40 38M32 32L24 38", p.blue.line, 3)),
  ],
  calculator: (p) => [
    box(p.slate, 12, 6, 40, 52),
    box(p.sky, 17, 12, 30, 12, 3),
    ...[20, 32, 44].flatMap((x, i) =>
      [33, 44].map((y) => pop(x, y, [dot(x, y, 4, i === 2 ? p.gold.base : p.paper.light)], i * 65))
    ),
  ],
  budget: (p) => [
    form(p.blue, slice(31, 34, 24, 176, 360), "M13.5 31.5Q14.5 21.5 22 17"),
    form(p.green, slice(31, 34, 24, 98, 170)),
    form(p.gold, slice(34, 31, 24, 4, 92), "M41.5 14.5Q48 16.5 51 22"),
  ],
  exchange: (p) => [
    pearl(20, 32, 12, p.gold),
    pearl(44, 32, 12, p.green),
    spin(32, 32, ...[0, 180].map((a) => rotate(a, line("M14 15Q30 3 46 14M45 6L47 15L38 16", p.blue.line, 4)))),
  ],
  atm: (p) => [
    box(p.slate, 9, 7, 46, 49),
    box(p.sky, 15, 13, 34, 14, 3),
    line("M16 35H48", p.slate.line, 5),
    move(32, 35, ["scaleY(.08)", "scaleY(1.04)"], [box(p.green, 19, 35, 26, 23, 2), pearl(32, 46, 6, p.gold)]),
  ],
};
