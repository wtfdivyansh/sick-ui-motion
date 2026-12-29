import { dot, group, line, move, outline, oval, path, pearl, pop, rect, slide, tile, tilt, type Drawing } from "./drawing";
import type { Inks, Paint } from "./ink";

function portrait(p: Paint) {
  return [
    outline("M12 47C14 35 24 32 32 32S50 35 52 47Q53 54 43 54H21Q11 54 12 47Z", p),
    line("M17 46Q18 41 24 39", p.light, 2.7),
    pearl(32, 20, 12, p),
  ];
}

function door({ violet, blue, green, red }: Inks, exit: boolean) {
  const p = exit ? violet : blue;
  return [
    group(exit ? "translate(64 0) scale(-1 1)" : "translate(0)", tile(28, 6, 25, 52, 7, p),
      line("M46 17V46", p.line, 2.2)),
    slide(6, 0, [
      group(exit ? "translate(10 0)" : "translate(0)",
        outline("M12 26H26V20Q26 15 30 18L43 29Q46 32 43 35L30 46Q26 49 26 44V38H12C4 38 4 26 12 26Z", exit ? red : green),
        line("M12 30H21", p.shine, 2.5),
      ),
    ]),
  ];
}

function eye({ blue, slate, paper, red }: Inks, hide: boolean) {
  return [
    move(32, 32, ["scaleY(.96)", "scaleY(.06)", "scaleY(1.03)"], [
      path("M5 32C18 5 46 5 59 32C46 59 18 59 5 32Z", paper.light, slate.line, 3),
      slide(4, 0, [
        oval(32, 32, 14, 14, blue.base, blue.line),
        dot(32, 32, 8, slate.line), dot(28.5, 27, 3.5, paper.shine), dot(37, 35, 1.7, paper.shine),
      ]),
    ], 470),
    ...(hide ? [group("translate(0)", line("M51 12L13 52", red.line, 9), line("M51 12L13 52", red.base, 4.6))] : []),
  ];
}

export const account = {
  share: {
    label: "Share",
    draw: ({ sky, blue, violet, slate }) => [
      ...["M15 32L47 15", "M15 32L47 49"].flatMap((d) => [line(d, slate.line, 8), line(d, slate.light, 3.3)]),
      pop(15, 32, [pearl(15, 32, 10, blue)]),
      pop(47, 15, [pearl(47, 15, 10, sky)], 100),
      pop(47, 49, [pearl(47, 49, 10, violet)], 180),
    ],
  },
  reply: {
    label: "Reply",
    draw: ({ blue, paper }) => [
      tile(8, 22, 48, 33, 7, paper),
      line("M10 27L29 41Q32 43 35 41L54 27M12 51L24 40M52 51L40 40", paper.line, 2.1),
      slide(-5, 0, [outline("M10 17L24 6Q27 4 27 8V12C44 11 51 18 49 35Q48 39 46 35Q40 23 27 25V30Q27 34 24 32L10 21Q7 19 10 17Z", blue),
        line("M17 17L22 13M32 16Q39 16 42 19", blue.light, 2)]),
    ],
  },
  inbox: {
    label: "Inbox",
    draw: ({ sky, blue, paper }) => [
      outline("M6 40L14 17Q15 14 19 14H45Q49 14 50 17L58 40Z", blue),
      slide(0, 9, [tile(16, 9, 32, 36, 5, paper), line("M22 17H41M22 24H37", blue.line, 2.7)]),
      outline("M6 36Q6 33 10 33H20Q23 33 24 37Q26 42 32 42Q38 42 40 37Q41 33 44 33H54Q58 33 58 36V48Q58 55 51 55H13Q6 55 6 48Z", sky),
      path("M7.5 44Q8 49 14 49H50Q56 49 56.5 44V48Q56.5 53.5 51 53.5H13Q7.5 53.5 7.5 48Z", sky.shade),
      line("M11 41V38H17", sky.shine, 2.5),
    ],
  },
  contacts: {
    label: "Contacts",
    draw: ({ violet: p, paper, gold }) => [
      rect(45, 12, 12, 16, 4, gold.base, gold.line),
      rect(45, 32, 12, 16, 4, p.light, p.line),
      tile(10, 6, 40, 52, 8, p),
      ...[17, 31, 45].map(y => rect(5, y, 11, 5, 2, paper.base, paper.line, 2.2)),
      tilt(32, 32, 12, [group("translate(11 11) scale(.68)", ...portrait(paper))]),
    ],
  },
  invite: {
    label: "Add user",
    draw: ({ green, blue }) => [
      group("translate(-6 1)", ...portrait(blue)),
      pop(48, 39, [
        oval(48, 39, 12, 12, green.base, green.line), line("M42 39H54M48 33V45", green.line, 3.5),
      ]),
    ],
  },
  signin: { label: "Sign in", draw: ink => door(ink, false) },
  signout: { label: "Sign out", draw: ink => door(ink, true) },
  show: { label: "Show", draw: ink => eye(ink, false) },
  hide: { label: "Hide", draw: ink => eye(ink, true) },
  unlock: {
    label: "Unlock",
    draw: ({ gold, slate }) => [
      group("translate(0)", ...[[slate.line, 9.4], [slate.base, 4.8]].map(([c, w]) => line("M20 36V19C20 4 44 4 44 19V21", String(c), Number(w)))),
      tile(10, 29, 44, 28, 8, gold),
      dot(32, 40, 4.6, gold.line), line("M32 40V48", gold.line, 5),
    ],
  },
} satisfies Record<string, Drawing>;
