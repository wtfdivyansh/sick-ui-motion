import { dot, group, line, move, outline, oval, path, tilt, type Drawing } from "./drawing";
import { written } from "./lines";
import { box, form, heart, tube } from "./parts";
import type { Inks } from "./ink";

// Broken ends of a broad, almost dry felt tip. Leave the paper visible between passes.
function scuff(x: number, y: number, angle: number, length: number, color: string) {
  return group(`translate(${x} ${y}) rotate(${angle}) scale(${length / 14} 1)`,
    path("M0 1Q2 -.5 12 .35L6 .72L14 1.1Q11 1.75 4 1.55L11 2.1L1 2.6L6 2L-.8 1.8Z M2 3.2L8 2.7L5 3.3Z M11 3L13 2.5L12 3.1Z", color));
}

function pencil({ rose, gold, slate, paper, blue }: Inks) {
  return [
    line(written, blue.line, 3.2),
    group("translate(46 52) scale(1.22)",
      path("M-6.6 -14L-6.6 -33H6.6L6.6 -14Z", gold.base, gold.line, 2.3), line("M-2.6 -30V-16", gold.light, 2.1),
      path("M-6.6 -13.5Q-3.3 -16 0 -13.5Q3.3 -16 6.6 -13.5L0 0Z", paper.light, gold.line, 2.1),
      path("M-2.4 -5L0 0L2.4 -5Z", slate.line, slate.line, 1.5),
      path("M-6.6 -33V-35.5Q-6.6 -39.5 -2.6 -39.5H2.6Q6.6 -39.5 6.6 -35.5V-33Z", rose.base, rose.line, 2.1),
    ),
  ];
}

function megaphone({ red, gold, blue, slate }: Inks) {
  return [
    outline("M17 38H29L32 52Q33 57 28 57H24Q20 57 19 53Z", blue),
    outline("M14 20H10Q4 20 4 26V34Q4 40 10 40H14Z", blue),
    group("translate(0)",
      outline("M13 20Q30 19 43 7V53Q30 41 13 40Z", gold),
      path("M14.3 34Q31 35 41.7 45V50.5Q30 40.5 14.3 38.8Z", gold.shade), line("M19 25Q28 24 35 19", gold.shine, 2.4),
    ),
    group("translate(0)", oval(44, 30, 7, 24.5, red.base, red.line), oval(45, 30, 3.6, 18.5, slate.line)),
    line("M55 21Q61 30 55 39", red.line, 3.6),
  ];
}

function bag({ rose: r, slate, paper: w, gold }: Inks) {
  return [
    group(
      "translate(0)",
      tube(slate, "M22 26V17C22 2 42 2 42 17V26", 8),
      form(r, "M13.6 20H50.4Q54.6 20 55 24L58 51Q58.6 58.4 51.4 58.4H12.6Q5.4 58.4 6 51L9 24Q9.4 20 13.6 20Z", "M13.4 46L15 28Q15.4 25 18.4 25H25"),
      path("M7 48.6Q8 53 13 53H51Q56 53 57 48.6L57.4 52Q57.4 57.2 51.4 57.2H12.6Q6.6 57.2 6.6 52Z", r.shade),
      group("translate(32 40) scale(.38) translate(-32 -33)", heart(w)),
      dot(22, 26.6, 2.2, gold.light),
      dot(42, 26.6, 2.2, gold.light)
    ),
  ];
}

function notes({ rose: r, slate, green, paper: w }: Inks) {
  return [
    group(
      "translate(0)",
      box(w, 8, 11, 48, 48, 7),
      form(r, "M8 24V18Q8 11 15 11H49Q56 11 56 18V24Z", "M13.4 19.6Q13.6 16 17 15.6"),
      ...[19, 32, 45].map((x) => tube(slate, `M${x} 7V15.4`, 7)),
      line("M15.6 35L19 38.6L25 31.6M15.6 48L19 51.6L25 44.6", green.shade, 4),
      line("M32 35.4H48M32 48.4H43", w.line, 3.6)
    ),
  ];
}

function plane({ sky, blue }: Inks) {
  return [
    outline("M20 33L25 52Q26 55 28 52L36 40Z", blue),
    outline("M5 13Q3 9 8 10L59 29Q62 31 59 33L8 53Q3 54 5 50L18 33Q19 31 18 30Z", sky),
    path("M19 32H58.5L9 51.5Q5.5 52 7 49Z", sky.shade), line("M12 15L44 27", sky.shine, 2.4), line("M19 31.5H54", sky.line, 2.2),
  ];
}

export const sketch = {
  announce: { label: "Announce", paper: true, draw: megaphone },
  pencil: { label: "Write", paper: true, draw: pencil },
  bag: { label: "Shopping", paper: true, draw: bag },
  notes: { label: "Notes", paper: true, draw: notes },
  plane: { label: "Paper plane", paper: true, draw: plane },
} satisfies Record<string, Drawing>;
