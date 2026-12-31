import { AROUND, ARROW, arrow as turning } from "./loops";
import { group, move, slide, tile, tilt, type Drawing } from "./drawing";
import type { Paint } from "./ink";
import { tube } from "./parts";

function arrow(p: Paint, flip = false) {
  return [
    group(flip ? "rotate(180 32 32)" : "translate(0)",
      slide(-3.5, 0, [
        tube(p, "M54 32H10M29 12L9.5 32L29 52", 9.8),
      ]),
    ),
  ];
}

function corners(p: Paint, inward = false) {
  return [0, 90, 180, 270].map(angle =>
    group(`rotate(${angle} 32 32)`, slide(inward ? 3 : -3, inward ? 3 : -3, [
      group(inward ? "rotate(180 17.5 17.5)" : "translate(0)",
        tube(p, "M12 25V16Q12 12 16 12H25", 9.8),
      ),
    ])));
}

export const navigation = {
  menu: {
    label: "Menu",
    draw: ({ blue, sky }) => [blue, sky, blue].map((p, i) =>
      move(32, 16 + 16 * i, ["scaleX(.67)", "scaleX(1.07)"], [tile(8, 13.3 + 16 * i, 48, 5.4, 2.7, p)], 420, 65 * i)),
  },
  close: {
    label: "Close",
    draw: ({ red: p }) => [
      tilt(32, 32, 18, [
        tube(p, "M14 14L50 50M50 14L14 50", 9.8),
      ]),
    ],
  },
  back: { label: "Back", draw: ({ blue }) => arrow(blue) },
  forward: { label: "Forward", draw: ({ blue }) => arrow(blue, true) },
  refresh: {
    label: "Refresh",
    draw: ({ green: p }) => [
      group("translate(0)", move(32, 33, [], [
        turning(p, AROUND, ARROW),
      ], 610, 0, "rotate(360deg)")),
    ],
  },
  external: {
    label: "Open link",
    draw: ({ blue, paper }) => [
      tile(7, 15, 42, 42, 10, paper),
      slide(4, -4, [tube(blue, "M25 38L52 11M33 11H52V30", 9)]),
    ],
  },
  expand: { label: "Expand", draw: ({ blue }) => corners(blue) },
  collapse: { label: "Collapse", draw: ({ violet }) => corners(violet, true) },
  grid: {
    label: "Grid",
    draw: ({ blue, sky, violet, gold }) => [blue, sky, violet, gold].map((p, i) =>
      tilt(19 + 26 * (i % 2), i < 2 ? 19 : 45, 15, [tile(8 + 26 * (i % 2), i < 2 ? 8 : 34, 22, 22, 7, p)], [0, 50, 150, 100][i])),
  },
  list: {
    label: "List",
    draw: ({ blue, sky, violet, paper }) => [blue, sky, violet].flatMap((p, i) => {
      const y = 10 + 16 * i;
      return [
        tile(8, y + 1.5, 9, 9, 3.4, p),
        move(25, y + 6, ["scaleX(.52)", "scaleX(1.04)"], [tile(26, y + 3.3, 30, 5.4, 2.7, paper)], 460, i * 65),
      ];
    }),
  },
} satisfies Record<string, Drawing>;
