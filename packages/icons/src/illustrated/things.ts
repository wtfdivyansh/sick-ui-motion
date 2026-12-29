import { inTone } from "./drawing";
import { dot, form, group, icon, line, oval, path, box, rect, tube, rotate, pearl } from "./parts";
import { disable } from "./utilities";

/** Everyday objects that stand for something on a website. */
export const things = {
  clock: icon("Clock", "nod", (p) => [
    group("translate(0)", oval(32, 32, 25, 25, p.blue.base, p.blue.line), oval(32, 32, 18.5, 18.5, p.paper.shine, p.blue.line, 2)),
    line("M32 17V17.6M47 32H46.4M32 47V46.4M17 32H17.6", p.slate.shade, 2.6),
    line("M32 32L41 37.2", p.slate.line, 4.6),
    line("M32 32V21", p.slate.line, 3.8),
    dot(32, 32, 3, p.red.base),
  ]),
  lightning: icon("Lightning", "shake", (p) => [
    form(p.gold, "M34.5 5L12 34Q9.5 38 14 38H28L23.5 56Q23.5 62 28.5 58.5L52 30Q54.5 26 50 26H37L41.5 8.5Q41 1.5 34.5 5Z", "M33 13L18 32.5"),
  ]),
  wrench: icon("Wrench", "sway", (p) => [
    group(
      "rotate(45 32 32)",
      form(p.slate, "M25 4Q16 8 16 17Q16 26 25.5 29.5V54Q25.5 60.5 32 60.5Q38.5 60.5 38.5 54V29.5Q48 26 48 17Q48 8 39 4V15Q39 18 36.5 19.5L32 22L27.5 19.5Q25 18 25 15Z", "M20 13Q18.5 20 24.5 24.5M29 33V47"),
      oval(32, 53.5, 2.3, 2.3, p.slate.line)
    ),
  ]),
  openbook: icon("Open book", "flutter", (p) => [
    form(p.blue, "M4 16Q4 12 8 12H56Q60 12 60 16V50Q60 54 56 54H37Q32 58 27 54H8Q4 54 4 50Z"),
    group("translate(0)", path("M32 16Q23 8.5 9 9V45.5Q23 45 32 51Z", p.paper.base, p.paper.line, 2.4), line("M14.5 19Q21 19 26.5 21.6M14.5 27Q21 27 26.5 29.6M14.5 35Q21 35 26.5 37.6", p.slate.shade, 2.6)),
    group("translate(0)", path("M32 16Q41 8.5 55 9V45.5Q41 45 32 51Z", p.paper.shine, p.paper.line, 2.4), line("M49.5 19Q43 19 37.5 21.6M49.5 27Q43 27 37.5 29.6M49.5 35Q43 35 37.5 37.6", p.slate.shade, 2.6)),
  ]),
  puzzle: icon("Puzzle", "nod", (p) => [
    form(p.violet, "M10 23Q10 20 13 20H20C23.5 20 24 17.5 22.8 15.5C18.5 8.5 23 5 27.5 5C32 5 36.5 8.5 32.2 15.5C31 17.5 31.5 20 35 20H43Q46 20 46 23V30C46 33.5 48.5 33 50.5 31.8C57.5 27.5 61 32 61 36.5C61 41 57.5 45.5 50.5 41.2C48.5 40 46 40 46 43.5V55Q46 58 43 58H13Q10 58 10 55V46C10 42.5 12.5 42.5 14.5 43.7C21 47.5 24.5 43 24.5 38.5C24.5 34 21 29.5 14.5 33.3C12.5 34.5 10 34.5 10 31Z", "M14.5 28V24H22"),
  ]),
  building: icon("Building", "stamp", (p) => [
    ...[5, 18, 31].map((y) => group("translate(0)", box(p.blue, 13, y, 38, 15, 3.5), ...[19, 28.5, 38].map((x) => rect(x, y + 4, 7, 6.5, 1.4, p.gold.light)))),
    group("translate(0)", box(p.blue, 13, 44, 38, 14, 3.5), rect(26, 47, 12, 11, 2, p.slate.base, p.slate.line, 2)),
    tube(p.slate, "M6 57.5H58", 6.6),
  ]),
  crosshair: icon("Crosshair", "shake", (p) => [
    tube(p.red, "M32 14C42 14 50 22 50 32C50 42 42 50 32 50C22 50 14 42 14 32C14 22 22 14 32 14", 8.5),
    ...["M32 4V20", "M60 32H44", "M32 60V44", "M4 32H20"].map((d) => tube(p.slate, d, 7)),
    dot(32, 32, 3.6, p.red.base),
  ]),
  enterkey: icon("Enter key", "stamp", (p) => [
    box(p.slate, 6, 15, 52, 43, 10),
    group("translate(0)", box(p.paper, 8, 8, 48, 41, 9), line("M44 18V29H22", p.blue.line, 5), line("M28.5 21.5L20.5 29L28.5 36.5", p.blue.line, 5)),
  ]),
  scroll: icon("Scroll", "lift", (p) => [
    rect(13, 11, 38, 42, 2, p.paper.base, p.paper.line, 2.6),
    line("M21 24H43M21 32H43M21 40H35", p.slate.shade, 3.4),
    box(p.gold, 7, 5, 50, 12, 6),
    box(p.gold, 7, 47, 50, 12, 6),
  ]),
  notebook: icon("Notebook", "flutter", (p) => [
    box(p.paper, 13, 7, 42, 50, 5),
    line("M22 20H46M22 29H46M22 38H38", p.slate.shade, 3.2),
    group("translate(0)", box(p.violet, 12, 6, 43, 52, 6), rect(23, 16, 23, 14, 3, p.paper.shine), line("M28 23H41", p.slate.shade, 3)),
    ...[15, 26, 37, 48].map((y) => tube(p.slate, `M7.5 ${y}H17`, 6)),
  ]),
  commandkey: icon("Command key", "stamp", (p) => [
    tube(p.violet, "M24 32V17C24 12.5 20.5 9.5 16.8 9.5C12.6 9.5 9.5 12.8 9.5 16.8C9.5 20.8 12.5 24 17 24H47C51.5 24 54.5 20.8 54.5 16.8C54.5 12.8 51.4 9.5 47.2 9.5C43.5 9.5 40 12.5 40 17V47C40 51.5 43.5 54.5 47.2 54.5C51.4 54.5 54.5 51.2 54.5 47.2C54.5 43.2 51.5 40 47 40H17C12.5 40 9.5 43.2 9.5 47.2C9.5 51.2 12.6 54.5 16.8 54.5C20.5 54.5 24 51.5 24 47V31.5", 9.5),
  ]),
  pinoff: icon("Pin off", "sway", (p) => [
    group(
      "translate(0)",
      path("M29.3 39L32 61.5L34.7 39Z", p.paper.base, p.slate.line, 2.2),
      form(p.blue, "M22 14H42V26.5Q50.5 30.5 50.5 37Q50.5 41 46 41H18Q13.5 41 13.5 37Q13.5 30.5 22 26.5Z"),
      box(p.blue, 16.5, 5, 31, 13, 6)
    ),
    disable(p),
  ]),
  lifebuoy: icon("Lifebuoy", "sway", (p) => [
    group(
      "translate(0)",
      tube(p.red, "M32 15C41.4 15 49 22.6 49 32C49 41.4 41.4 49 32 49C22.6 49 15 41.4 15 32C15 22.6 22.6 15 32 15", 15),
      ...[45, 135, 225, 315].map((turn) => rotate(turn, path("M25 8.6Q32 6.4 39 8.6L35.8 22.9Q32 21.8 28.2 22.9Z", p.paper.base, p.red.line, 2.4)))
    ),
  ]),
  hammer: icon("Hammer", "nod", (p) => [
    group(
      "translate(0)",
      tube(p.gold, "M36 20V56", 10.5),
      form(p.slate, "M25 7.5H44Q53 7.5 58 16.5Q59.5 20 56 19.6Q50 18.6 45 23.5H25Z", "M29 12.5H43"),
      box(p.slate, 11, 5.5, 15.5, 20, 4)
    ),
  ]),
  paintbucket: icon("Paint bucket", "sway", (p) => [
    line("M13 21C13 2 51 2 51 21", p.slate.shade, 4),
    group("translate(0)", form(p.blue, "M10 21H54L49.4 52Q48.6 58 42.6 58H21.4Q15.4 58 14.6 52Z", "M16.5 32L19 49"), oval(32, 21, 22, 7.5, p.violet.base, p.blue.line, 2.6)),
    form(p.violet, "M20 23H46V33Q46 37 42.5 37Q39 37 39 33V31Q39 28.5 36.5 28.5Q34 28.5 34 31V43Q34 47 30 47Q26 47 26 43V32Q26 29.5 23 29.5Q20 29.5 20 26Z"),
  ]),
  leaf: icon("Leaf", "sway", (p) => [
    group("translate(0)", tube(p.green, "M9 57Q14 47 23 41", 7), form(p.green, "M56 7C60 33 49 54 28 52C10 50 10 28 24 19C33 13 47 15 56 7Z", "M20 34Q22 25 30 22"), line("M19 45Q32 40 43 25", p.green.line, 3.2)),
  ]),
  stethoscope: icon("Stethoscope", "sway", (p) => [
    tube(p.slate, "M23 37V43C23 61 48 61 48 45V38", 7),
    group("translate(0)", tube(p.slate, "M15 8H11.5Q8 8 8 12V20C8 30 14 36 23 36C32 36 38 30 38 20V12Q38 8 34.5 8H31", 7), line("M16 8H15M30 8H31", p.red.base, 7)),
    group("translate(0)", pearl(48, 29, 10.5, p.blue), dot(48, 29, 4.6, p.blue.line)),
  ]),
  testtube: icon("Test tube", "sway", (p) => [
    form(p.sky, "M20 11H44V44Q44 57.5 32 57.5Q20 57.5 20 44Z"),
    path("M22 28Q27 25 32 28T42 28V44Q42 55.4 32 55.4Q22 55.4 22 44Z", p.violet.base),
    group("translate(0)", dot(28, 36, 2.3, p.violet.shine), dot(35.5, 43, 3, p.violet.shine), line("M38.5 16V23", p.sky.light, 2.6)),
    box(p.slate, 15, 5.5, 34, 9, 4.5),
  ]),
  magnet: icon("Magnet", "nod", (p) => [
    group("translate(0)", form(p.red, "M8 46V29C8 -2 56 -2 56 29V46H41V29C41 17 23 17 23 29V46Z", "M13.5 38V28Q14 16 23 11.5"), path("M8 46V36H23V46Q23 49 20 49H11Q8 49 8 46Z", p.paper.base, p.red.line, 2.4), path("M41 46V36H56V46Q56 49 53 49H44Q41 49 41 46Z", p.paper.base, p.red.line, 2.4)),
  ]),
  door: icon("Door", "sway", (p) => [
    group("translate(0)", box(p.slate, 11, 4, 42, 54, 5), rect(16, 9, 32, 48, 2, p.slate.line)),
    group("translate(0)", box(p.gold, 15, 8, 34, 49, 3.5), inTone({ tint: 0 }, rect(21, 14, 22, 13, 2.5, p.gold.shade)), inTone({ tint: 0 }, rect(21, 34, 22, 16, 2.5, p.gold.shade)), dot(43.6, 30.6, 2.8, p.slate.line)),
    tube(p.slate, "M7 58H57", 6.5),
  ]),
  restaurant: icon("Restaurant", "nod", (p) => [
    group("translate(0)", tube(p.slate, "M20 30V56", 8.5), form(p.slate, "M10 8Q10 5 12.6 5Q15 5 15 8V19H17.5V8Q17.5 5 20 5Q22.5 5 22.5 8V19H25V8Q25 5 27.4 5Q30 5 30 8V22Q30 33 20 33Q10 33 10 22Z")),
    group("translate(0)", tube(p.slate, "M44 34V56", 8.5), form(p.slate, "M39.6 38V12Q39.6 5 45 5Q53.5 8 53.5 24Q53.5 38 47 38Z", "M44 12V32")),
  ]),
  cleanup: icon("Clean up", "sway", (p) => [
    group("translate(0)", tube(p.gold, "M32 5V32", 8), form(p.sun, "M20 38H44L50 55Q51 59 47 59H17Q13 59 14 55Z"), line("M25.5 46L23.5 58M32 46V58M38.5 46L40.5 58", p.sun.line, 2.6), box(p.red, 18, 29, 28, 10.5, 4)),
  ]),
  cookie: icon("Cookie", "sway", (p) => [
    group("translate(0)", path("M34 6.4C33 11.5 36 16 41 16.4C40.4 22 44.6 26.4 50 25.6C51.4 29.6 54.4 31.4 57.6 31C58 46 46.6 57.6 32 57.6C17.8 57.6 6.4 46.2 6.4 32C6.4 17.4 18.6 5.6 34 6.4Z", p.gold.base, p.gold.line, 2.6), ...[[21, 21, 4], [32, 33, 4.4], [18, 38, 3.6], [33, 48, 3.8], [46, 40, 3.6]].map(([x, y, r]) => dot(x, y, r, p.slate.line))),
  ]),
  construction: icon("Construction", "sway", (p) => [
    group("translate(0)", tube(p.slate, "M16 14V56", 7), tube(p.slate, "M48 14V56", 7)),
    group("translate(0)", box(p.gold, 4, 21, 56, 19, 4), ...[12, 27, 42].map((x) => path(`M${x} 38.6L${x + 9} 22.4H${x + 16}L${x + 7} 38.6Z`, p.slate.line))),
    pearl(16, 11.5, 6, p.red),
    pearl(48, 11.5, 6, p.red),
  ]),
  feather: icon("Feather", "sway", (p) => [
    group("translate(0)", form(p.blue, "M57 6.5C41 5 26 13 20.5 25C17 32.5 17 40 17.5 46.5C24 47.5 32 47 38.5 43.5L35.5 39.5L45 37.5C48 34 50.5 30 52.5 25.5L46.5 24L55 18.5Q57.5 12.5 57 6.5Z", "M23 33Q27 20 38 14"), line("M48 15.5Q28 30 9 57.5", p.blue.line, 3.8)),
  ]),
  microscope: icon("Microscope", "nod", (p) => [
    tube(p.slate, "M37 16C52 18 55 40 41 50", 8),
    tube(p.slate, "M12 56H54", 8.5),
    box(p.blue, 12, 42, 26, 6.5, 3),
    group("translate(0)", box(p.violet, 17, 9, 16, 22, 4), box(p.slate, 20, 29, 10, 9, 2.5), box(p.slate, 18.5, 4, 13, 7.5, 2.5)),
    pearl(42, 26, 5.2, p.gold),
  ]),
  hexagon: icon("Hexagon", "spring", (p) => [form(p.violet, "M28.5 6.4Q32 4.4 35.5 6.4L53.5 16.8Q56.6 18.8 56.6 22.4V41.6Q56.6 45.2 53.5 47.2L35.5 57.6Q32 59.6 28.5 57.6L10.5 47.2Q7.4 45.2 7.4 41.6V22.4Q7.4 18.8 10.5 16.8Z", "M13 38V24Q13 21 15.4 19.6L24 14.6")]),
};
