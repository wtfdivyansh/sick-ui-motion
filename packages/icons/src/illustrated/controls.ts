import { arrow } from "./loops";
import { group, line, move, outline, path, pearl, pop, slide, tile, tilt, type Drawing } from "./drawing";
import type { Paint } from "./ink";
import { tube } from "./parts";

// a line lying flat has no height for a gradient or a shadow to go by, so the minus is a bar
const cross = (p: Paint, minus = false) => [minus ? tile(10, 29.2, 44, 5.6, 2.8, p) : tube(p, "M10 32H54M32 10V54", 9.8)];

function curve(p: Paint, flip = false) {
  return [
    group(flip ? "translate(64 0) scale(-1 1)" : "translate(0)",
      move(48, 49, ["rotate(-7deg)", "rotate(3deg)"], [
        arrow(p, "M22 11L9 24L22 37M10 24H39Q55 24 55 40V51", 7.6),
      ])),
  ];
}

export const controls = {
  add: { label: "Add", draw: ({ green }) => [pop(32, 32, cross(green))] },
  remove: { label: "Remove", draw: ({ red }) => [move(32, 32, ["scale(.72,1.07)", "scale(1.06,.94)"], cross(red, true))] },
  done: {
    label: "Done",
    draw: ({ green: g }) => [
      move(29, 48, ["scale(.92) rotate(-6deg)", "scale(1.05) rotate(4deg)", "scale(.99)"], [
        tube(g, "M10 35L25 49L54 16", 9.8),
      ]),
    ],
  },
  more: {
    label: "More",
    draw: ({ violet, blue, sky }) => [blue, violet, sky].map((p, i) =>
      slide(0, -8, [pearl(13 + i * 19, 32, 7.7, p)], i * 85)),
  },
  filter: {
    label: "Filter",
    draw: ({ violet: p }) => [
      move(32, 11, ["scale(.91,1.07)", "scale(1.05,.91)"], [
        outline("M11 10H53Q60 10 56 17L39 37V48Q39 51 36 52L28 56Q25 57 25 53V37L8 17Q4 10 11 10Z", p),
        path("M9 16H55L46 26H18ZM26.5 36H37.5V40H26.5Z", p.shade),
        line("M12 14H30M35 14H39", p.shine, 2.4),
        line("M22 28L28 35V45", p.light, 2),
      ]),
    ],
  },
  sort: {
    label: "Sort",
    draw: ({ sky, blue }) => [
      slide(0, -4, [group("translate(1 -1)", outline("M13 49V26H8Q4 26 7 22L17 10Q20 7 23 10L33 22Q36 26 32 26H27V49C27 58 13 58 13 49Z", sky),
        line("M16 20L20 15M17 30V42", sky.shine, 2.3))]),
      group("rotate(180 32 32)", slide(0, -4, [outline("M13 49V26H8Q4 26 7 22L17 10Q20 7 23 10L33 22Q36 26 32 26H27V49C27 58 13 58 13 49Z", blue),
        line("M16 20L20 15M17 30V42", blue.light, 2.3)], 75)),
    ],
  },
  adjust: {
    label: "Adjust",
    draw: ({ slate, paper, blue, violet, sky }) => [blue, violet, sky].flatMap((p, i) => {
      const y = 14 + 18 * i, x = i === 1 ? 43 : 20;
      return [
        line(`M9 ${y}H55`, slate.line, 7.5), line(`M9 ${y}H55`, paper.shade, 3.5),
        slide(i === 1 ? -21 : 21, 0, [pearl(x, y, 7.4, p)], i * 72),
      ];
    }),
  },
  undo: { label: "Undo", draw: ({ blue }) => curve(blue) },
  redo: { label: "Redo", draw: ({ violet }) => curve(violet, true) },
  pin: {
    label: "Pin",
    draw: ({ red: p, slate, paper }) => [
      tilt(19, 46, 10, [group("translate(0 -2)",
        path("M29 37L32 62L35 37Z", paper.base, slate.line, 2.2),
        outline("M21 14H43V27Q51 31 51 37Q51 40 47 40H17Q13 40 13 37Q13 31 21 27Z", p),
        path("M22.4 17H41.6V23H22.4Z", p.shade), line("M19 35L24 31", p.light, 2.5),
        tile(16, 6, 32, 13, 6, p),
      )]),
    ],
  },
} satisfies Record<string, Drawing>;
