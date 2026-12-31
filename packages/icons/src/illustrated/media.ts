import { inTone } from "./drawing";
import { BACK, RING, arrow, whole } from "./loops";
import { dot, group, line, move, outline, oval, path, pearl, pop, slide, tile, tilt, type Drawing } from "./drawing";
import type { Paint } from "./ink";
import { tube } from "./parts";

function triangle(p: Paint) {
  return [
    outline("M13 15C13 8 19 5 25 9L53 26Q60 32 53 38L25 55C19 59 13 56 13 49Z", p),
    path("M14.4 44Q16 52 23 49L55 30Q56 34 52 37L24 54Q15 59 14.4 49Z", p.shade),
    line("M18 25V16Q18 11 24 14L31 18", p.light, 3),
  ];
}

function skip(p: Paint, reverse: boolean) {
  return [
    group(reverse ? "translate(64 0) scale(-1 1)" : "translate(0)",
      slide(5, 0, [group("translate(-3 4) scale(.8 .875)", ...triangle(p))]),
      tile(45, 11, 11, 42, 5.5, p)),
  ];
}

export const media = {
  play: {
    label: "Play",
    draw: ({ green }) => [move(31, 32, ["scale(.9)", "translateX(3px) scale(1.04)"], triangle(green))],
  },
  pause: {
    label: "Pause",
    draw: ({ gold }) => [slide(3, 0, [tile(11, 8, 16, 48, 7, gold)]), slide(-3, 0, [tile(37, 8, 16, 48, 7, gold)])],
  },
  previous: { label: "Previous", draw: ({ blue }) => skip(blue, true) },
  next: { label: "Next", draw: ({ blue }) => skip(blue, false) },
  mute: {
    label: "Mute",
    draw: ({ slate, red, blue }) => [
      tile(5, 21, 20, 22, 5, slate),
      outline("M17 21L30 10Q35 6 35 12V52Q35 58 30 54L17 43Z", blue),
      line("M22 23L30 16V34", blue.light, 2.5),
      tilt(50, 32, 14, [
        line("M43 25L57 39M43 39L57 25", red.line, 8),
        line("M43 25L57 39M43 39L57 25", red.base, 3.6),
      ]),
    ],
  },
  wifi: {
    label: "Wi-Fi",
    draw: ({ blue, sky }) => [
      pop(32, 49, [pearl(32, 49, 6.4, blue)]),
      ...["M20 36Q32 25 44 36", "M9 24Q32 3 55 24"].map((d, i) =>
        slide(0, -4, [line(d, blue.line, 11.8), line(d, i ? sky.base : blue.base, 6.8),
          line(i ? "M9 23Q16 16 25 14" : "M20 35Q24 31 28 30", sky.shine, 2)], 65 + 85 * i)),
    ],
  },
  bluetooth: {
    label: "Bluetooth",
    draw: ({ blue, paper }) => [
      tile(12, 5, 40, 54, 19, blue),
      tilt(32, 32, 9, [
        line("M22 23L42 41L30 51V13L42 23L22 41", blue.line, 6),
        line("M22 23L42 41L30 51V13L42 23L22 41", paper.shine, 3.5),
      ]),
    ],
  },
  history: {
    label: "History",
    draw: ({ blue }) => [
      group("translate(0)", whole(arrow(blue, BACK, RING))),
      inTone({ tint: 1 }, arrow(blue, "M32 33V23", 5)), inTone({ tint: 1 }, arrow(blue, "M32 33L38.6 37", 5)),
    ],
  },
  info: {
    label: "Info",
    draw: ({ blue: p }) => [
      oval(32, 32, 25, 25, p.shade, p.line), oval(32, 29.5, 23.4, 20.8, p.base),
      line("M13 26Q15 19 22 15", p.light, 2.7),
      slide(0, -5, [dot(32, 20, 4.4, p.line)]),
      line("M29 30H32V45M28 45H36", p.line, 5.7),
    ],
  },
  help: {
    label: "Help",
    draw: ({ violet: p }) => [
      oval(32, 32, 25, 25, p.shade, p.line), oval(32, 29.5, 23.4, 20.8, p.base),
      line("M13 26Q15 19 22 15", p.light, 2.7),
      tilt(32, 37, 14, [line("M23 25C23 14 42 14 42 25C42 32 32 31 32 38", p.line, 5.7)]),
      dot(32, 46, 3.2, p.line),
    ],
  },
} satisfies Record<string, Drawing>;
