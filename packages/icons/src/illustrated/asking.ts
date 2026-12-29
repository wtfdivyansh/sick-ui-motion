import { brain } from "./clever";
import { box, burst, form, group, icon, line, oval, pearl, rect, tube, gear } from "./parts";
import { cube } from "./models";

/** Something said in a muddle. */
export const scribble = "M7 25C6 8 20 7 18 22C16 34 8 30 14 20C20 8 32 9 30 23C28 34 20 30 26 20C32 9 44 11 43 24";

/** A question goes in, and what happens until the answer comes out. */
export const asking = {
  localmodel: icon("Local model", "nod", (p) => [
    group("translate(0)", box(p.slate, 9, 7, 46, 40, 6), rect(14, 12, 36, 30, 3, p.sky.base, p.slate.line, 1.8)),
    form(p.slate, "M4 47H60L58 53Q57 56.5 53 56.5H11Q7 56.5 6 53Z", "M12 50.5H26"),
    cube(p.violet, 32, 27, 11.5),
  ]),
  modelpicker: icon("Model picker", "nod", (p) => [
    cube(p.violet, 24, 32, 19),
    tube(p.blue, "M45.5 23L52 15.5L58.5 23", 7.5),
    tube(p.blue, "M45.5 41L52 48.5L58.5 41", 7.5),
  ]),
  aichat: icon("AI chat", "stamp", (p) => [form(p.blue, "M6 29C6 1 58 1 58 29Q58 50 30 50L13 57L16 45Q6 40 6 29Z", "M13 24Q17 15 28 14"), burst(32, 28.5, 13, p.gold)]),
  summarise: icon("Summarise", "nod", (p) => [
    box(p.paper, 10, 5, 44, 54, 7),
    tube(p.violet, "M20 19H44", 8),
    tube(p.violet, "M20 32H44", 8),
    tube(p.violet, "M20 45H35", 8),
  ]),
  contextlimit: icon("Context limit", "spring", (p) => [
    tube(p.paper, "M32 8.5C45 8.5 55.5 19 55.5 32C55.5 45 45 55.5 32 55.5C19 55.5 8.5 45 8.5 32C8.5 19 19 8.5 32 8.5", 9),
    tube(p.blue, "M32 8.5C45 8.5 55.5 19 55.5 32C55.5 45 45 55.5 32 55.5C25.5 55.5 19.6 52.8 15.4 48.6", 9),
    tube(p.red, "M15.4 48.6C11.1 44.4 8.5 38.5 8.5 32C8.5 27.2 10 22.6 12.5 18.8", 9),
    group("translate(0)", box(p.paper, 22, 19, 20, 26, 4), line("M27 27.5H37M27 35H33", p.slate.shade, 3)),
  ]),
  websearch: icon("Web search", "sway", (p) => [
    pearl(27, 27, 22.5, p.blue),
    group("translate(0)", form(p.green, "M14 15Q21 8 28 11Q33 13 29 18Q24 19 25 24Q21 29 15 27Q9 24 14 15Z"), form(p.green, "M33 23Q40 20 44 26Q45 34 39 40Q34 43 33 37Q28 34 29 29Q30 25 33 23Z")),
    group("translate(0)", tube(p.gold, "M49 49L57 57", 8.5), oval(40, 40, 12.5, 12.5, "none", p.violet.line, 6), oval(40, 40, 12.5, 12.5, "none", p.violet.base, 3)),
  ]),
  systemprompt: icon("System prompt", "nod", (p) => [
    group("translate(0)", box(p.paper, 7, 5, 44, 53, 7), tube(p.violet, "M17 12.5L25 20L17 27.5", 7.5), line("M31 26.5H42", p.slate.shade, 4.4)),
    gear(p.blue, 46, 46, 15.5, 8),
  ]),
  suggestedprompts: icon("Suggested prompts", "stamp", (p) => [
    group("translate(0)", box(p.paper, 5, 3, 42, 16, 7), line("M13 11H34", p.slate.shade, 4)),
    group("translate(0)", form(p.blue, "M17 23.5H53Q59 23.5 59 29.5V34.5Q59 40.5 53 40.5H17Q11 40.5 11 34.5V29.5Q11 23.5 17 23.5Z"), line("M20 32H46", p.paper.shine, 4)),
    group("translate(0)", box(p.paper, 5, 45, 36, 16, 7), line("M13 53H28", p.slate.shade, 4)),
  ]),
  promptlibrary: icon("Prompt library", "nod", (p) => [
    box(p.violet, 11, 8, 42, 40, 5),
    group("translate(0)", box(p.gold, 11, 15, 42, 36, 5), line("M18 21.5H36", p.gold.line, 3.6)),
    group("translate(0)", box(p.paper, 11, 27, 42, 26, 5), line("M18 33.5H40", p.slate.shade, 3.6)),
    group("translate(0)", form(p.blue, "M5 38H22L25 43H39L42 38H59L57 55Q56.6 59 52.6 59H11.4Q7.4 59 7 55Z", "M11 43V49")),
  ]),
  reasoningeffort: icon("Reasoning effort", "nod", (p) => [
    group("translate(8.2 -1.5) scale(0.745)", ...brain(p)),
    group("translate(0)", ...[10, 28, 46].map((x) => tube(p.paper, `M${x} 53H${x + 8}`, 10))),
    tube(p.blue, "M10 53H18", 10),
    tube(p.violet, "M28 53H36", 10),
    tube(p.gold, "M46 53H54", 10),
  ]),
  modelrouting: icon("Model routing", "nod", (p) => [
    line("M12 32C29 32 24 12 42 12", p.slate.shade, 4.4),
    line("M12 32H42", p.slate.shade, 4.4),
    line("M12 32C29 32 24 52 42 52", p.slate.shade, 4.4),
    cube(p.violet, 50, 12, 9.6),
    cube(p.blue, 50, 32, 9.6),
    cube(p.green, 50, 52, 9.6),
    pearl(9, 32, 6.6, p.gold),
  ]),
  improveprompt: icon("Improve prompt", "scribble", (p) => [tube(p.violet, scribble, 7.5), tube(p.green, "M8 50H56", 7.5), burst(54, 20, 8.6, p.gold)]),
};
