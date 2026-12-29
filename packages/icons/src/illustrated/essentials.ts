import { inTone } from "./drawing";
import { writing } from "./lines";
import {
  pencil,
  letter,
  box,
  bust,
  clock,
  cloud,
  dot,
  form,
  group,
  heart,
  line,
  move,
  oval,
  pearl,
  pin,
  pop,
  rect,
  rotate,
  slide,
  spin,
  star,
  tilt,
  tube,
  waves,
} from "./parts";
import type { Drawing } from "./drawing";
import type { Inks } from "./ink";

export type Motifs = Record<string, Drawing["draw"]>;

export function lens(p: Inks) {
  return [
    pearl(32, 32, 18, p.slate),
    pearl(32, 32, 12, p.blue),
    move(32, 32, ["scale(.3)", "scale(1.18)"], [dot(32, 32, 7, p.slate.line), dot(29, 29, 3, p.paper.shine)]),
  ];
}
export function bulb(p: Inks) {
  return [
    box(p.slate, 23, 39, 18, 18),
    pop(32, 25, [
      form(p.gold, "M23 43Q23 38 18 34C-2 -3 65 -4 46 34Q41 39 41 43Z", "M18 22Q21 13 29 13"),
      line("M32 40V30L26 24M32 30L38 24", p.gold.line, 3),
    ]),
  ];
}
export function bubbles(p: Inks) {
  return [
    form(p.sky, "M6 29C6 1 58 1 58 29Q58 50 30 50L13 57L16 45Q6 40 6 29Z", "M13 24Q17 15 28 14"),
    ...[20, 32, 44].map((x, i) => slide(0, -5, [dot(x, 30, 3.7, p.sky.line)], i * 75)),
  ];
}
export function book(p: Inks) {
  return [
    box(p.violet, 10, 7, 44, 50),
    rect(15, 43, 38, 10, 3, p.paper.shine, p.violet.line, 2),
    line("M18 10V41M25 18H45M25 25H39", p.violet.line, 3),
    slide(0, 6, [form(p.red, "M33 44H43V54L38 51L33 54Z")]),
  ];
}
export function card(p: Inks) {
  return [
    box(p.blue, 6, 13, 52, 38),
    rect(7, 21, 50, 8, 0, p.blue.line),
    line("M13 41H24", p.blue.shine, 4),
    slide(-5, 0, [box(p.gold, 37, 34, 13, 10, 3)]),
  ];
}
export function globe(p: Inks) {
  return [
    pearl(32, 32, 25, p.sky),
    move(32, 32, ["scaleX(.1)", "scaleX(1.38)"], [oval(32, 32, 12, 24, "none", p.sky.line, 2.6)]),
    line("M9 25H55M9 40H55", p.sky.line, 2.7),
  ];
}
export function bot(p: Inks) {
  return [
    tube(p.slate, "M32 11V19", 6.8),
    pearl(32, 9, 5, p.gold),
    box(p.blue, 4, 28, 56, 15),
    box(p.paper, 9, 17, 46, 37, 12),
    rect(15, 24, 34, 20, 9, p.slate.line),
    move(32, 34, ["scaleY(.1)", "scaleY(1.12)"], [line("M24 31V37M40 31V37", p.sky.light, 4.5)]),
  ];
}
export function key(p: Inks) {
  return [
    group(
      "translate(0)",
      form(p.gold, "M27 30V56Q27 60 32 60Q37 60 37 56V54H44V47H37V43H42V36H37V30Z", "M30.5 38V54"),
      pearl(32, 19.5, 15.5, p.gold),
      dot(32, 14.5, 4.8, p.gold.line)
    ),
  ];
}

export const essentials: Motifs = {
  home: (p) => [
    box(p.gold, 13, 23, 38, 33),
    move(25, 43, ["scaleX(.25)", "scaleX(1.04)"], [box(p.blue, 25, 36, 15, 20, 3), dot(36, 46, 1.6, p.paper.shine)]),
    form(p.red, "M5 28L29 7Q32 5 35 7L59 28L53 34L32 17L11 34Z", "M12 27L28 13"),
  ],
  search: (p) => [
    move(
      32,
      32,
      ["translate(-3px,3px)", "translate(3px,1px)", "translate(0,-3px)"],
      [
        inTone({ tint: 1 }, tube(p.gold, "M37 38L54 55", 12)),
        inTone({ tint: 1 }, pearl(26, 25, 19, p.blue)),
        inTone({ tint: 0 }, dot(26, 25, 13, p.sky.light)),
        line("M18 24L24 18", p.paper.shine, 3),
      ]
    ),
  ],
  settings: (p) => [
    spin(
      32,
      32,
      ...Array.from({ length: 8 }, (_, i) => inTone({ tint: 0, join: true, gap: false }, rotate(i * 45, box(p.blue, 26, 5, 12, 19, 3)))),
      inTone({ tint: 0, gap: false }, pearl(32, 32, 21, p.blue)),
      oval(32, 32, 9, 9, p.paper.light, p.blue.line, 3)
    ),
  ],
  user: (p) => [move(32, 54, ["scaleY(.78)", "scaleY(1.05)"], [bust(p.blue, 32, 32, 1.1)])],
  bell: (p) => [
    tilt(32, 18, 14, [
      pearl(32, 48, 8, p.red),
      form(p.gold, "M9 46Q17 39 16 25Q16 12 28 10Q32 2 36 10Q49 13 49 27Q48 40 55 46Z", "M22 25Q22 17 29 16"),
      line("M11 43H53", p.gold.shade, 3),
    ]),
  ],
  mail: (p) => letter(p, p.paper, p.blue),
  heart: (p) => [move(32, 32, ["scale(1.08)", "scale(.9)", "scale(1.06)"], [heart(p.red)])],
  folder: (p) => [
    box(p.gold, 6, 10, 24, 32),
    box(p.gold, 6, 17, 51, 36),
    slide(0, -10, [box(p.paper, 11, 22, 41, 25)]),
    form(p.gold, "M6 25H57L54 50Q54 54 50 54H12Q8 54 8 50Z", "M12 30H34"),
  ],
  lock: (p) => [
    slide(0, -4, [tube(p.slate, "M19 29V23C19 4 45 4 45 23V30", 9)]),
    box(p.gold, 11, 25, 42, 32, 8),
    dot(32, 38, 5, p.gold.line),
    line("M32 38V47", p.gold.line, 5),
  ],
  trash: (p) => [
    box(p.red, 14, 16, 36, 41),
    line("M24 27V47M33 27V47M41 27V47", p.red.line, 3),
    tilt(13, 16, -10, [box(p.red, 24, 7, 16, 8), box(p.red, 9, 12, 46, 10)]),
  ],
  calendar: (p) => [
    box(p.paper, 9, 12, 46, 44),
    box(p.red, 9, 12, 46, 15),
    tube(p.slate, "M19 8V16M45 8V16", 7.4),
    ...[20, 32, 44].flatMap((x) => [35, 46].map((y) => pop(x, y, [dot(x, y, 3.6, x === 32 ? p.red.base : p.slate.base)], x * 3))),
  ],
  download: (p) => [box(p.blue, 8, 43, 48, 13), slide(0, 6, [form(p.green, "M25 7H39V26H50L32 43L14 26H25Z", "M30 12V22")])],
  camera: (p) => [box(p.slate, 21, 9, 22, 15), box(p.blue, 5, 16, 54, 37), dot(51, 23, 2.7, p.gold.light), ...lens(p)],
  cart: (p) => [
    slide(4, 0, [
      tube(p.slate, "M5.5 10H12L21 44H49", 6.6),
      form(p.sky, "M16 17H58L52 39H21Z", "M22 22H37"),
      line("M29 20L31 36M45 20L43 36", p.sky.line, 2.6),
    ]),
    pearl(24, 52, 5, p.slate),
    pearl(46, 52, 5, p.slate),
  ],
  star: (p) => [tilt(32, 32, 24, [star(32, 32, 25, p.gold)])],
  gift: (p) => [
    box(p.red, 11, 23, 42, 33),
    rect(27, 23, 10, 32, 1, p.gold.base),
    slide(0, -5, [
      line("M32 22C9 17 23 3 32 21C43 4 53 17 32 22", p.gold.line, 5),
      box(p.red, 6, 20, 52, 12, 4),
      rect(26, 21, 12, 10, 1, p.gold.base),
    ]),
  ],
  location: (p) => [
    oval(32, 55, 18, 4, p.paper.shade),
    slide(0, -5, [pin(p.red), oval(32, 25, 9, 9, p.paper.shine, p.red.line)]),
  ],
  wallet: (p) => [
    box(p.green, 12, 13, 38, 21),
    box(p.gold, 7, 20, 48, 35),
    box(p.red, 37, 30, 21, 15),
    dot(44, 37, 3, p.gold.light),
  ],
  music: (p) => [
    line("M21 44V16L51 9V37", p.violet.line, 6),
    form(p.violet, "M19 15L53 7V17L19 25Z"),
    ...[15, 45].map((x, i) => slide(0, -4, [oval(x, 48 - 7 * i, 10, 8, p.violet.base, p.violet.line)], i * 120)),
  ],
  mic: (p) => [
    box(p.blue, 21, 6, 22, 35, 11),
    tube(p.slate, "M13.5 29C13.5 53 50.5 53 50.5 29M32 48V56M22 56H42", 6.8),
    ...waves(p.paper, 32, 23),
  ],
  agent: bot,
  chat: bubbles,
  edit: (p) => [
    box(p.paper, 7, 12, 42, 44),
    line(writing, p.blue.line, 3),
    pencil(p),
  ],
  image: (p) => [
    box(p.sky, 6, 11, 52, 42),
    slide(4, -4, [pearl(41, 25, 7, p.gold)]),
    form(p.green, "M7 47L22 27L34 41L44 33L57 47V51H7Z"),
  ],
  globe,
  timer: (p) => [box(p.slate, 25, 4, 14, 8), clock(p.gold, 32, 35, 23)],
  weather: (p) => [pearl(41, 21, 15, p.gold), slide(-5, 0, [group("translate(6 13) scale(.88)", cloud(p.paper))])],
  key,
  send: (p) => [
    move(
      32,
      32,
      ["translate(-3px,3px)", "translate(17px,-18px) scale(.42)", "translate(-12px,9px) scale(.5)"],
      [form(p.blue, "M5 25L57 7L41 56L28 37L17 46L18 32Z", "M16 25L38 17"), line("M19 32L54 10L28 37", p.blue.line, 3)]
    ),
  ],
  bookmark: (p) => [
    slide(0, -5, [form(p.red, "M15 57V17Q15 10 22 10H42Q49 10 49 17V57L32 45Z", "M20 27V16H29"), star(32, 28, 11, p.gold)]),
  ],
};
