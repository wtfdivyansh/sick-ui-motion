import { bigP } from "./lines";
import {
  badge,
  box,
  bust,
  cloud,
  dot,
  form,
  group,
  heart,
  icon,
  line,
  move,
  oval,
  path,
  pearl,
  pop,
  rect,
  rotate,
  slide,
  spin,
  tick,
  tilt,
  tube,
} from "./parts";
import type { Inks, Paint } from "./ink";

function wheel(p: Inks, x: number, y: number, r = 6) {
  return spin(x, y, pearl(x, y, r, p.slate), dot(x, y, r * 0.42, p.paper.light));
}
function parcel(p: Inks) {
  return [box(p.gold, 9, 13, 46, 40, 5), form(p.rose, "M26 13H38V31L32 27L26 31Z"), line("M16 44H26", p.gold.line, 3.4)];
}
export function tag(p: Paint) {
  return [form(p, "M7 27V11Q7 7 11 7H29L57 35L35 57Z", "M12 22V13H20"), oval(18, 18, 4, 4, p.shine, p.line, 2.3)];
}
function thumb(p: Inks) {
  return [
    form(p.gold, "M16 27Q26 26 30 10C33 1 44 8 39 23H51Q61 23 56 35L51 50Q50 54 44 54H17Z", "M31 23L34 14M42 28H51"),
    box(p.blue, 6, 26, 14, 29, 5),
    dot(13, 48, 2, p.blue.shine),
  ];
}
function face(p: Inks) {
  return [pearl(32, 32, 25, p.gold), dot(24, 27, 3, p.gold.line), dot(41, 27, 3, p.gold.line)];
}
function droplet(p: Paint) {
  return form(p, "M32 5Q51 27 51 39C51 64 13 64 13 39Q13 28 32 5Z", "M19 38Q19 33 25 25", "M15 40Q32 64 49 39C47 62 18 62 15 40");
}

export const daily = {
  delivery: icon("Delivery", "sway", (p) => [
    move(
      32,
      48,
      ["translateX(-3px) rotate(-2deg)", "translateX(3px)"],
      [
        form(p.blue, "M31 23H48L58 36V47H31Z"),
        path("M42 27H47L54 36H42Z", p.sky.light, p.blue.line, 2),
        box(p.gold, 6, 14, 32, 33),
        line("M12 25H27M12 32H21", p.gold.line, 3),
      ]
    ),
    wheel(p, 17, 48, 7),
    wheel(p, 48, 48, 7),
  ]),
  compass: icon("Compass", "lift", (p) => [
    pearl(32, 32, 25, p.blue),
    dot(32, 32, 19, p.paper.shine),
    move(
      32,
      32,
      ["rotate(-100deg)", "rotate(30deg)", "rotate(-9deg)"],
      [form(p.red, "M32 14L38.5 32H25.5Z"), form(p.blue, "M32 50L25.5 32H38.5Z"), dot(32, 32, 3, p.paper.line)]
    ),
  ]),
  basket: icon("Basket", "spring", (p) => [
    tilt(32, 22, 14, [tube(p.gold, "M12 28L26 10M52 28L38 10", 9)]),
    form(p.rose, "M8 25H56L49 53H15Z"),
    box(p.rose, 5, 22, 54, 11, 5),
    line("M23 38L24 46M32 38V46M41 38L40 46", p.rose.line, 3),
  ]),
  like: icon("Thumbs up", "shake", (p) => [tilt(15, 41, -11, thumb(p))]),
  medical: icon("First aid", "lift", (p) => [
    tube(p.slate, "M22 17V9H42V17", 8),
    box(p.red, 6, 16, 52, 38, 8),
    pop(32, 35, [line("M22 35H42M32 25V45", p.paper.shine, 7)]),
  ]),
  parcel: icon("Parcel", "nod", (p) => [move(32, 52, ["translateY(-6px)", "scale(1.06,.9)", "scale(.98,1.02)"], parcel(p))]),
  returns: icon("Returns", "spring", (p) => [
    ...parcel(p).slice(0, 2),
    slide(-5, 0, [line("M27 27L18.5 35.5L27 44M19.5 35.5H40Q47 35.5 47 45", p.gold.line, 5)]),
  ]),
  barcode: icon("Barcode", "flutter", (p) => [
    box(p.paper, 5, 11, 54, 42),
    line("M13 20V43M20 20V43M34 20V43M49 20V43", p.slate.line, 3),
    line("M27 20V43M41 20V43", p.slate.line, 5),
    slide(0, 20, [line("M8 21H56", p.red.shade, 3)]),
  ]),
  qr: icon("QR code", "stamp", (p) => [
    ...[
      [8, 8],
      [36, 8],
      [8, 36],
    ].map(([x, y]) => group(`translate(${x} ${y})`, box(p.slate, 0, 0, 20, 20, 4), rect(6, 6, 8, 8, 2, p.paper.shine))),
    pop(45, 45, [rect(36, 36, 9, 9, 2, p.blue.base), path("M50 36H57V57H36V50H50Z", p.blue.line)]),
  ]),
  coupon: icon("Coupon", "shake", (p) => [
    form(p.violet, "M6 15H58V27Q48 32 58 38V49H6V38Q16 32 6 27Z", "M11 19H26"),
    group("translate(0)", line("M25 42L39 22", p.violet.shine, 3.6), dot(24, 25, 4, p.violet.light), dot(40, 39, 4, p.violet.light)),
  ]),
  tag: icon("Tag", "lift", (p) => [tilt(18, 18, -10, [...tag(p.gold), line("M24 39L39 24M31 45L45 31", p.gold.line, 3.5)])]),
  payment: icon("Payment", "nod", (p) => [
    box(p.blue, 6, 12, 49, 37),
    rect(7, 21, 47, 8, 0, p.blue.line),
    line("M14 39H24", p.blue.shine, 4),
    badge(p.green, 46, 44, tick),
  ]),
  coins: icon("Coins", "sway", (p) => [
    ...[39, 30, 21].map((y) => box(p.gold, 6, y, 32, 13, 6)),
    slide(0, -8, [
      pearl(42, 37, 17, p.gold),
      oval(42, 37, 11, 11, p.gold.base, p.gold.line, 2),
      line("M42 31V43", p.gold.line, 4),
    ]),
  ]),
  bill: icon("Invoice", "shake", (p) => [
    box(p.paper, 12, 6, 38, 52),
    ...["M20 16H41", "M20 24H34", "M20 32H38"].map((d) => line(d, p.slate.shade, 3.5)),
    pop(44, 44, [pearl(44, 44, 14, p.gold), line("M48 39Q39 36 39 41Q39 43 44 44Q52 46 48 49H39M44 36V52", p.gold.line, 2.5)]),
  ]),
  transfer: icon("Transfer", "flutter", (p) =>
    [p.green, p.blue].map((c, i) => rotate(i * 180, slide(4, 0, [tube(c, "M10 21H46"), form(c, "M41 10L54 21L41 32Z")])))
  ),
  route: icon("Route", "lift", (p) => [
    tube(p.blue, "M16 48H46Q60 48 51 35Q48 32 40 32H19Q5 32 10 20Q12 16 19 16H44", 7),
    pearl(14, 48, 8, p.green),
    slide(0, -4, [pearl(47, 16, 9, p.red)]),
  ]),
  taxi: icon("Taxi", "sway", (p) => [
    box(p.slate, 25, 8, 14, 11, 4),
    move(
      32,
      42,
      ["translateY(-4px)", "translateY(1px)"],
      [
        form(p.gold, "M6 33L16 16H48L58 33V47H6Z"),
        form(p.sky, "M15 31L21 20H43L49 31Z"),
        dot(16, 39, 4, p.paper.shine),
        dot(48, 39, 4, p.paper.shine),
      ]
    ),
    wheel(p, 16, 49),
    wheel(p, 48, 49),
  ]),
  bus: icon("Bus", "stamp", (p) => [
    group(
      "translate(0)",
      box(p.gold, 2, 13, 60, 36, 7),
      box(p.sky, 7, 19, 11, 12, 2.5),
      box(p.sky, 21, 19, 11, 12, 2.5),
      form(p.sky, "M51 19H61Q62 19 62 21V32H51Z"),
      line("M8 38H31", p.red.line, 3.4),
      line("M58 40H60", p.paper.shine, 4),
      rect(36, 19, 11, 27, 2, p.slate.shade),
      box(p.sky, 36, 19, 11, 27, 2.5)
    ),
    ...[15, 53].map((x) => group("translate(0)", pearl(x, 50, 7, p.slate), line(`M${x} 46V54M${x - 4} 50H${x + 4}`, p.paper.light, 1.8))),
  ]),
  bike: icon("Bicycle", "spring", (p) => [
    ...[16, 48].map((x) =>
      spin(x, 43, oval(x, 43, 12, 12, p.paper.light, p.slate.line, 3), line(`M${x} 32v22m-11 -11h22`, p.paper.shade, 2))
    ),
    tube(p.blue, "M16 43L26 23L32 43H16M32 43L42 23H26M48 43L40 12H49M26 23L23 17", 6.4),
    tube(p.slate, "M17.5 16H28", 6.8),
  ]),
  scooter: icon("Scooter", "sway", (p) => [
    wheel(p, 15, 48, 7),
    wheel(p, 50, 48, 7),
    tube(p.sky, "M14 40L21 46H35L45 28", 8),
    tilt(50, 46, 7, [tube(p.blue, "M50 46L41 11H33", 7.5)]),
  ]),
  parking: icon("Parking", "shake", (p) => [
    box(p.blue, 8, 7, 48, 50, 12),
    pop(32, 31, [line(bigP, p.blue.shine, 6)]),
  ]),
  suitcase: icon("Suitcase", "lift", (p) => [
    wheel(p, 21, 54, 4),
    wheel(p, 43, 54, 4),
    tube(p.slate, "M26 22V7H38V22", 7),
    box(p.violet, 13, 17, 38, 35),
    line("M22 24V45M42 24V45", p.violet.line, 3),
    rect(25.5, 28, 13, 9, 2, p.gold.base, p.gold.line, 2),
  ]),
  passport: icon("Passport", "flutter", (p) => [
    box(p.blue, 12, 6, 40, 52),
    line("M22 47H42", p.gold.light, 3.5),
    group(
      "translate(0)",
      oval(32, 28, 11, 11, p.gold.base, p.gold.line),
      oval(32, 28, 5, 11, "none", p.gold.line, 1.8),
      line("M21 28H43", p.gold.line, 2)
    ),
  ]),
  hotel: icon("Hotel", "stamp", (p) => [
    box(p.blue, 11, 8, 42, 49),
    box(p.slate, 25, 40, 14, 17, 3),
    ...[18, 30, 42].flatMap((x, i) => [16, 28].map((y) => pop(x + 3, y + 3, [rect(x, y, 7, 7, 1, p.gold.light)], i * 85))),
    tube(p.slate, "M6 57H58", 6.6),
  ]),
  navigation: icon("Navigate", "lift", (p) => [form(p.blue, "M29 8Q32 3 35 8L55 52Q56 57 51 56L32 47L13 56Q8 57 9 52Z", "M31 12L15 48", "M33 9L53 53L33 44Z")]),
  team: icon("Team", "flutter", (p) => [
    bust(p.violet, 19, 30, 0.74),
    bust(p.sky, 45, 30, 0.74),
    slide(0, -5, [bust(p.blue, 32, 38, 0.86)]),
  ]),
  dislike: icon("Thumbs down", "spring", (p) => [rotate(180, tilt(15, 41, -11, thumb(p)))]),
  mention: icon("Mention", "nod", (p) => [
    tube(p.blue, "M42 23Q40 43 46 43C65 45 59 4 29 8C-8 13 9 70 44 52", 8.5),
    pop(31, 32, [oval(31, 32, 10, 11, p.blue.light, p.blue.line, 5)]),
  ]),
  hashtag: icon("Hashtag", "spring", (p) => [
    tube(p.violet, "M22 9V55", 9),
    tube(p.violet, "M42 9V55", 9),
    tube(p.sky, "M9 22H55", 9),
    tube(p.sky, "M9 42H55", 9),
  ]),
  quote: icon("Quote", "flutter", (p) =>
    [0, 1].map((i) =>
      slide(
        0,
        -6,
        [
          group(
            `translate(${i * 28} 0)`,
            form(i ? p.blue : p.violet, "M7 22Q7 15 14 15H23Q28 15 28 21Q28 47 9 50L16 35Q7 35 7 28Z", "M11 24V20H18")
          ),
        ],
        i * 100
      )
    )
  ),
  flag: icon("Flag", "lift", (p) => [
    tube(p.slate, "M12 8V56", 7),
    move(
      12,
      20,
      ["skewY(10deg) scaleX(.9)", "skewY(-4deg)"],
      [form(p.red, "M15 12Q26 6 37 12Q48 18 56 11V36Q45 42 34 36Q26 32 15 37Z", "M20 15Q27 12 33 15")]
    ),
  ]),
  emoji: icon("Smile", "sway", (p) => [
    ...face(p),
    move(32, 36, ["scaleY(.3)", "scaleY(1.2)"], [line("M19 36Q32 54 46 36", p.gold.line, 4.5)]),
  ]),
  block: icon("Block", "shake", (p) => [
    oval(32, 32, 23, 23, p.red.light, p.red.line, 6),
    tilt(32, 32, 25, [tube(p.red, "M17 47L47 17", 10)]),
  ]),
  mutechat: icon("Mute chat", "stamp", (p) => [
    form(p.blue, "M8 16Q8 10 16 10H48Q55 10 55 18V38Q55 44 49 44H31L15 55V44Q8 44 8 38Z"),
    line("M18 21H43M18 30H33", p.blue.light, 4),
    badge(p.red, 45, 44, "M-6 0H6"),
  ]),
  poll: icon("Poll", "sway", (p) => [
    box(p.paper, 8, 8, 48, 48),
    ...[p.blue, p.rose, p.green].map((c, i) =>
      move(15, 21 + i * 11, ["scaleX(.3)", "scaleX(1.03)"], [box(c, 15, 17 + i * 11, [24, 34, 17][i], 8, 3)], 460, i * 60)
    ),
  ]),
  pill: icon("Pill", "shake", (p) => [
    form(p.paper, "M19.5 30V45C19.5 62 44.5 62 44.5 45V30Z"),
    form(p.red, "M18 33V19C18 1 46 1 46 19V33Z", "M24 21Q24 13 30 11"),
  ]),
  bandage: icon("Bandage", "stamp", (p) => [
    ...[
      ["M25 20H16Q4 20 4 32Q4 44 16 44H25Z", 11],
      ["M39 20H48Q60 20 60 32Q60 44 48 44H39Z", 47],
    ].map(([d, x]) => group("translate(0)", form(p.gold, String(d)), ...[27.5, 36.5].flatMap((y) => [0, 6].map((dx) => dot(Number(x) + dx, y, 1.7, p.gold.line))))),
    pop(32, 32, [box(p.red, 21, 20, 22, 24, 4), line("M27 32H37M32 27V37", p.paper.shine, 3)]),
  ]),
  pulse: icon("Heart rate", "lift", (p) => [
    heart(p.red),
    move(32, 32, ["scaleY(.1)", "scaleY(1.13)"], [line("M12 32H23L28 22L35 43L41 31H52", p.paper.shine, 4)]),
  ]),
  fitness: icon("Fitness", "nod", (p) => [
    tube(p.slate, "M5 32H59", 8),
    ...[9, 18, 37, 46].map((x, i) => box(i % 3 ? p.blue : p.violet, x, i % 3 ? 15 : 20, 9, i % 3 ? 34 : 24, 4)),
  ]),
  water: icon("Water", "sway", (p) => [move(32, 55, ["scale(1.12,.87)", "scale(.92,1.08)"], [droplet(p.sky)])]),
  glasses: icon("Glasses", "flutter", (p) => [
    tube(p.slate, "M7 31Q32 20 57 31M5.5 30L10.5 17M58.5 30L53.5 17", 6.6),
    ...[18, 46].map((x, i) => pop(x, 35, [pearl(x, 35, 12, p.sky)], i * 70)),
  ]),
  medicine: icon("Medication", "shake", (p) => [
    box(p.gold, 14, 16, 36, 41, 9),
    rect(15, 26, 34, 20, 1, p.paper.light),
    line("M25 36H39M32 29V43", p.red.shade, 5),
    slide(0, -3, [box(p.blue, 17, 7, 30, 12, 4)]),
  ]),
  lamp: icon("Lamp", "lift", (p) => [
    tube(p.slate, "M32 24V52M20 54H44", 8),
    slide(0, 4, [pearl(32, 33, 10, p.gold)]),
    form(p.rose, "M18 8H46L56 34H8Z", "M15 29L21 13"),
  ]),
  couch: icon("Sofa", "sway", (p) => [
    tube(p.slate, "M14 45V54M50 45V54", 8),
    box(p.blue, 11, 12, 42, 33, 10),
    line("M32 15V36", p.blue.line, 2.5),
    slide(0, 4, [box(p.sky, 10, 34, 44, 15)]),
    box(p.blue, 5, 26, 12, 22),
    box(p.blue, 47, 26, 12, 22),
  ]),
  power: icon("Power", "nod", (p) => [
    tube(p.green, "M20 14A22 22 0 1 0 44 14", 11),
    slide(0, 6, [tube(p.green, "M32 7V31", 10)]),
  ]),
  sun: icon("Sun", "spring", (p) => [
    spin(32, 32, ...Array.from({ length: 8 }, (_, i) => rotate(45 * i, line("M32 6V11", p.gold.line, 4.6)))),
    pearl(32, 32, 16, p.gold),
  ]),
  wind: icon("Wind", "sway", (p) =>
    ["M9 23H34C49 23 42 5 32 13", "M5 33H48C59 33 57 19 50 20", "M13 43H35C46 43 42 57 32 53"].map((d, i) =>
      slide(4, 0, [line(d, i === 1 ? p.blue.line : p.sky.line, 5.3)], i * 70)
    )
  ),
  umbrella: icon("Umbrella", "shake", (p) => [
    tube(p.slate, "M32 8V47Q32 62 19 52", 7),
    move(
      32,
      12,
      ["scaleX(.46)", "scaleX(1.04)"],
      [
        form(p.rose, "M6 33C8 1 56 1 58 33Q47 27 41 34Q32 28 23 34Q14 27 6 33Z", "M14 22L20 17"),
        line("M23 32Q23 15 32 10Q41 15 41 32", p.rose.line, 2),
      ]
    ),
  ]),
  forecast: icon("Forecast", "flutter", (p) => [
    slide(3, -4, [pearl(42, 22, 15, p.gold)]),
    group("translate(0 12) scale(.93)", cloud(p.sky)),
  ]),
  focus: icon("Focus", "nod", (p) => [
    oval(32, 32, 23, 23, p.red.base, p.red.line),
    dot(32, 32, 16, p.paper.shine),
    dot(32, 32, 9, p.red.shade),
    slide(-6, 6, [line("M37 27L55 9", p.slate.line, 4), form(p.blue, "M45 19V11L52 5V12H59L52 19Z")]),
  ]),
};
