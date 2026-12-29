import { box, burst, form, group, icon, line, rotate, tube, pearl, dot } from "./parts";
import type { Shape } from "./drawing";
import type { Inks, Paint } from "./ink";

/** The two halves of a brain. */
export const brain = (p: Inks): Shape[] => [
  group("translate(0)", form(p.rose, "M31 13Q30 6 23 7Q15.5 7.5 15 15Q7 17 8 25Q3 30 6.5 37Q5 45 13 47Q14 56 22.5 56Q29 57.5 31 51Z", "M12 24Q13 19.5 18 19"), line("M22 7.5Q20 14 25 17M15 28Q23 26 24 33M7 37Q14 41 18 37M22 56Q18 49 24 45", p.rose.shade, 2.8)),
  group("translate(0)", form(p.rose, "M33 13Q34 6 41 7Q48.5 7.5 49 15Q57 17 56 25Q61 30 57.5 37Q59 45 51 47Q50 56 41.5 56Q35 57.5 33 51Z"), line("M42 7.5Q44 14 39 17M49 28Q41 26 40 33M57 37Q50 41 46 37M42 56Q46 49 40 45", p.rose.shade, 2.8)),
];

/** Things that think, and things that do it for you. */
export const clever = {
  magicwand: icon("Magic wand", "sway", (p) => [
    rotate(45, box(p.slate, 27, 19, 10, 43, 4), box(p.paper, 27, 19, 10, 12, 4)),
    burst(50, 13, 10, p.gold),
    burst(29, 12, 6, p.violet),
    burst(54, 37, 6, p.sky),
  ]),
  brain: icon("Brain", "nod", (p) => brain(p)),
  waveform: icon("Voice waveform", "shake", (p) => [[7, 5, p.sky], [15.5, 13, p.sky], [24, 23, p.blue], [32, 13, p.violet], [40, 20, p.blue], [48.5, 11, p.sky], [57, 5, p.sky]].map(([x, tall, colour]) => tube(colour as Paint, `M${x} ${32 - (tall as number)}V${32 + (tall as number)}`, 7.5))),
  scansearch: icon("Scan and search", "sway", (p) => [
    ...["M9 21V14Q9 9 14 9H21", "M43 9H50Q55 9 55 14V21", "M55 43V50Q55 55 50 55H43", "M21 55H14Q9 55 9 50V43"].map((d) => tube(p.blue, d, 7.5)),
    group("translate(0)", tube(p.gold, "M36 36L44 44", 8), pearl(29, 29, 11.5, p.violet), dot(29, 29, 7, p.sky.light)),
  ]),
  noresults: icon("No results", "shake", (p) => [
    tube(p.gold, "M43 43L55 55", 11),
    group("translate(0)", pearl(27, 27, 21, p.blue), dot(27, 27, 14.5, p.sky.light)),
    line("M21.5 21.5L32.5 32.5M32.5 21.5L21.5 32.5", p.red.shade, 5),
  ]),
  infinity: icon("Infinity", "spring", (p) => [tube(p.violet, "M32 32C38 23 42.5 19.5 48 19.5C54.8 19.5 59 25 59 32C59 39 54.8 44.5 48 44.5C42.5 44.5 38 41 32 32C26 23 21.5 19.5 16 19.5C9.2 19.5 5 25 5 32C5 39 9.2 44.5 16 44.5C21.5 44.5 26 41 32 32", 9.5)]),
  searchcode: icon("Search code", "sway", (p) => [
    tube(p.blue, "M18 14L6 27L18 40", 8.5),
    tube(p.blue, "M46 14L58 27L46 40", 8.5),
    group("translate(0)", tube(p.gold, "M39 41L50 53", 9), pearl(31, 32, 13, p.violet), dot(31, 32, 8.2, p.sky.light)),
  ]),
};
