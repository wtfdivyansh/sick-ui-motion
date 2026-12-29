import { dot, group, line, move, outline, oval, path, pop, rect, slide, tile, tilt, type Drawing } from "./drawing";
import type { Paint } from "./ink";

function page(p: Paint, ruled: boolean) {
  return [
    outline("M19 6H37L52 21V50Q52 58 44 58H19Q11 58 11 50V14Q11 6 19 6Z", p),
    path("M12.4 46Q13 52 20 52H43Q50 52 50.6 46V50Q50.6 56.6 44 56.6H19Q12.4 56.6 12.4 50Z", p.shade),
    line("M15 19V14Q15 10 20 10H28", p.shine, 2),
    ...(ruled ? [line("M20 26H30M20 34H42M20 42H37", p.line, 3.2)] : []),
  ];
}

function chain(p: Paint) {
  const d = "M23 38H18A12 12 0 0 1 18 14H31A12 12 0 0 1 43 26";
  return [line(d, p.line, 13), line(d, p.base, 7.8), line("M7 23Q9 12 21 12H27", p.light, 2)];
}

export const files = {
  copy: {
    label: "Copy",
    draw: ({ blue, paper }) => [
      slide(-3, -3, [tile(8, 7, 35, 39, 8, blue)]),
      slide(4, 4, [tile(21, 19, 35, 38, 8, paper),
        line("M29 31H47M29 38H47M29 45H40", blue.line, 3.3)]),
    ],
  },
  save: {
    label: "Save",
    draw: ({ violet: v, paper: p, slate: s }) => [
      outline("M14 7H43L57 21V50Q57 57 50 57H14Q7 57 7 50V14Q7 7 14 7Z", v),
      path("M8.5 45Q9 51 16 51H48Q55 51 55.5 45V50Q55.5 55.5 50 55.5H14Q8.5 55.5 8.5 50Z", v.shade),
      line("M11 19V15Q11 11 14 11", v.light, 2),
      path("M18 7H42V21Q42 25 38 25H22Q18 25 18 21Z", p.base, v.line),
      slide(-8, 0, [rect(32, 10, 6, 11, 1.6, s.line)]),
      path("M16 57V38Q16 33 21 33H43Q48 33 48 38V57Z", p.light, v.line),
      line("M23 41H41M23 48H36", v.shade, 3),
    ],
  },
  upload: {
    label: "Upload",
    draw: ({ sky: s, blue: b }) => [
      outline("M18 53C1 52 0 28 15 25C18 5 44 5 48 24C65 26 63 53 47 53Z", s),
      path("M6.5 36Q10 46 20 46H46Q55 46 57.5 37Q58 50 46 51.6H19Q7 51 6.5 36Z", s.shade),
      line("M20 23Q22 15 31 14M11 34Q12 31 15 30", s.shine, 2.6),
      slide(0, -7, [
        path("M26 55V38H20Q16 38 19 34L29 23Q32 20 35 23L45 34Q48 38 44 38H38V55Q38 58 35 58H29Q26 58 26 55Z", b.light, b.line),
        line("M30 33L32 30L34 33", b.shine, 2.4),
      ]),
    ],
  },
  link: {
    label: "Link",
    draw: ({ blue, sky }) => [
      group("rotate(-43 32 32) translate(0 6) scale(.84 1) translate(6 0)",
        slide(-5, 0, chain(blue)),
        group("rotate(180 32 26)", slide(-5, 0, chain(sky))),
        line("M22 26H42", blue.line, 6), line("M22 25H41", blue.light, 2),
      ),
    ],
  },
  paste: {
    label: "Paste",
    draw: ({ gold, paper, slate }) => [
      tile(9, 10, 40, 46, 8, gold),
      path("M18 13Q18 9 24 9A5 5 0 0 1 34 9Q40 9 40 13V18H18Z", slate.light, slate.line),
      dot(29, 10, 1.8, slate.line),
      slide(-7, -4, [group("translate(0)", tile(23, 22, 33, 36, 6, paper),
        line("M31 33H48M31 40H48M31 47H41", slate.shade, 3.1))]),
    ],
  },
  cut: {
    label: "Cut",
    draw: ({ red, paper, slate }) => [
      ...[-1, 1].map(side => group(side === 1 ? "translate(64 0) scale(-1 1)" : "translate(0)",
        move(32, 33, ["rotate(-11deg)", "rotate(14deg)", "rotate(-5deg)"], [
          outline("M20 44L47 7Q50 5 51 10C53 18 49 24 42 30L25 47Z", paper),
          line("M33 36L45 22", paper.shade, 2),
          oval(18, 47, 10, 10, red.base, red.line), oval(18, 47, 4, 4, paper.light, red.line, 2),
          line("M11 46Q12 42 16 41", red.light, 2),
        ], 450))),
      dot(32, 33, 3.3, slate.line), dot(31, 32, 1, paper.shine),
    ],
  },
  archive: {
    label: "Archive",
    draw: ({ gold, paper }) => [
      tile(10, 18, 44, 38, 7, gold),
      rect(22, 30, 20, 11, 3, paper.light, gold.line),
      line("M28 35.5H36", gold.line, 2.5),
      move(10, 19, ["rotate(-8deg)", "rotate(2deg)", "rotate(-1deg)"], [tile(6, 9, 52, 15, 5, gold)]),
    ],
  },
  attach: {
    label: "Attach",
    draw: ({ blue }) => [
      tilt(32, 32, 12, [
        line("M46 21V43A14 14 0 0 1 18 43V17A10 10 0 0 1 38 17V42A5.5 5.5 0 0 1 27 42V22", blue.line, 7),
        line("M46 21V43A14 14 0 0 1 18 43V17A10 10 0 0 1 38 17V42A5.5 5.5 0 0 1 27 42V22", blue.light, 3),
      ]),
    ],
  },
  document: {
    label: "Document",
    draw: ({ paper, blue }) => [
      ...page(paper, true),
      move(44, 14, ["scale(1.26)", "scale(.94)"], [
        path("M37 6L52 21H42Q37 21 37 16Z", blue.base, paper.line),
      ]),
    ],
  },
  newfolder: {
    label: "New folder",
    draw: ({ gold, green }) => [
      outline("M6 42V16Q6 9 13 9H23Q26 9 28 12L31 16H48Q54 16 54 23V43Z", gold),
      path("M8 45L5 26Q5 22 10 22H52Q58 22 57 28L54 45Q53 52 47 52H16Q9 52 8 45Z", gold.light, gold.line),
      line("M11 27H30", gold.shine, 2.5),
      pop(45, 44, [oval(45, 44, 14, 14, green.base, green.line), line("M38 44H52M45 37V51", green.line, 4)]),
    ],
  },
} satisfies Record<string, Drawing>;
