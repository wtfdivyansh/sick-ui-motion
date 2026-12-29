import { box, form, group, icon, pearl, tube, line } from "./parts";

/** The four-way signs: chevrons and arrows, all cut from the same two shapes. */
export const arrows = {
  chevronright: icon("Chevron right", "nod", (p) => [
    tube(p.blue, "M23 13L42 32L23 51", 9.8),
  ]),
  chevronleft: icon("Chevron left", "nod", (p) => [
    tube(p.blue, "M41 13L22 32L41 51", 9.8),
  ]),
  chevronup: icon("Chevron up", "lift", (p) => [
    tube(p.blue, "M13 41L32 22L51 41", 9.8),
  ]),
  arrowup: icon("Arrow up", "lift", (p) => [
    tube(p.blue, "M32 55V10M12 30L32 10L52 30", 9.8),
  ]),
  arrowdown: icon("Arrow down", "lift", (p) => [
    tube(p.blue, "M32 9V54M12 34L32 54L52 34", 9.8),
  ]),
  selectarrows: icon("Select arrows", "spring", (p) => [
    tube(p.blue, "M16 23L32 9L48 23", 9.8),
    tube(p.blue, "M16 41L32 55L48 41", 9.8),
  ]),
  morevertical: icon("More vertical", "nod", (p) => [pearl(32, 11.5, 7.6, p.blue), pearl(32, 32, 7.6, p.blue), pearl(32, 52.5, 7.6, p.blue)]),
  arrowupright: icon("Arrow up right", "lift", (p) => [
    tube(p.blue, "M14 50L50 14M22 14H50V42", 9.8),
  ]),
  lastpage: icon("Last page", "nod", (p) => [
    group("translate(-8 0)", tube(p.blue, "M23 13L42 32L23 51", 9.8)),
    box(p.violet, 48, 11, 5, 42, 2.5),
  ]),
  firstpage: icon("First page", "nod", (p) => [
    group("translate(8 0)", tube(p.blue, "M41 13L22 32L41 51", 9.8)),
    box(p.violet, 11, 11, 5, 42, 2.5),
  ]),
  sortdescending: icon("Sort descending", "nod", (p) => [
    form(p.blue, "M15 56.5Q17 58.5 19 56.5L29 45.5Q31.5 41 27 41H22V11Q22 6 17 6Q12 6 12 11V41H7Q2.5 41 5 45.5Z", "M16 12V38"),
    tube(p.violet, "M35 12H58", 8.5),
    tube(p.violet, "M35 25.5H52", 8.5),
    tube(p.violet, "M35 39H46", 8.5),
    tube(p.violet, "M35 52.5H40", 8.5),
  ]),
  filterlines: icon("Filter lines", "nod", (p) => [tube(p.blue, "M9 16H55", 9.5), tube(p.violet, "M18 32H46", 9.5), tube(p.rose, "M27 48H37", 9.5)]),
  sortascending: icon("Sort ascending", "nod", (p) => [
    form(p.blue, "M15 7.5Q17 5.5 19 7.5L29 18.5Q31.5 23 27 23H22V53Q22 58 17 58Q12 58 12 53V23H7Q2.5 23 5 18.5Z", "M9 17.5L15 11"),
    tube(p.violet, "M35 12H40", 8.5),
    tube(p.violet, "M35 25.5H46", 8.5),
    tube(p.violet, "M35 39H52", 8.5),
    tube(p.violet, "M35 52.5H58", 8.5),
  ]),
  arrowdownright: icon("Arrow down right", "lift", (p) => [
    tube(p.blue, "M14 14L50 50M22 50H50V22", 9.8),
  ]),
  doublechevrondown: icon("Double chevron down", "nod", (p) => [0, 23].map((y, i) => group(`translate(0 ${y})`, tube(i ? p.violet : p.blue, "M14 11.5L32 28L50 11.5", 9.8)))),
  dragsideways: icon("Drag sideways", "nod", (p) => [
    form(p.blue, "M17 20.5Q21 17 21 22V42Q21 47 17 43.5L5.5 34.6Q3 32 5.5 29.4Z"),
    form(p.blue, "M47 20.5Q43 17 43 22V42Q43 47 47 43.5L58.5 34.6Q61 32 58.5 29.4Z"),
    box(p.violet, 26, 7, 12, 50, 6),
  ]),
  scrolltotop: icon("Scroll to top", "lift", (p) => [
    tube(p.violet, "M12 9.5H52", 9),
    form(p.blue, "M29 21.5Q32 18.5 35 21.5L50.5 37Q54.5 41 50.5 44.8Q46.5 48.5 42.5 44.8L38.2 40.4V53Q38.2 59 32 59Q25.8 59 25.8 53V40.4L21.5 44.8Q17.5 48.5 13.5 44.8Q9.5 41 13.5 37Z", "M17 40.5L30.5 27"),
  ]),
  doublechevronup: icon("Double chevron up", "lift", (p) => [23, 0].map((y, i) => group(`translate(0 ${y})`, tube(i ? p.blue : p.violet, "M14 29.5L32 13L50 29.5", 9.8)))),
  removefilter: icon("Remove filter", "sway", (p) => [
    form(p.blue, "M9 8H49Q56 8 52 14L36.5 32.5V50Q36.5 53 34 54.5L27 58.5Q22.5 60.5 22.5 55.5V32.5L6 14Q2 8 9 8Z", "M12 13H36"),
    group("translate(0)", line("M43.5 41.5L56.5 54.5M56.5 41.5L43.5 54.5", p.red.line, 9), line("M43.5 41.5L56.5 54.5M56.5 41.5L43.5 54.5", p.red.base, 4.6)),
  ]),
  sortaz: icon("Sort A to Z", "nod", (p) => [
    tube(p.blue, "M8 27L17.5 6.5L27 27M12 20H23", 7.4),
    tube(p.violet, "M9 38H26L9 57.5H26", 7.4),
    form(p.slate, "M42 10Q42 5.5 46.5 5.5Q51 5.5 51 10V41H56Q61 41 57.8 45L49.4 56Q46.5 59 43.6 56L35.2 45Q32 41 37 41H42Z", "M46 11V38"),
  ]),
  arrowdownleft: icon("Arrow down left", "lift", (p) => [
    tube(p.blue, "M50 14L14 50M14 22V50H42", 9.8),
  ]),
};
