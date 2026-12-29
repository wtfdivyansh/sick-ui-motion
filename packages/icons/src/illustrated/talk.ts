import { form, icon, line, pearl, tube, dot, group, box } from "./parts";

/** Messages, calls and feeds. */
export const talk = {
  newmessage: icon("New message", "spring", (p) => [
    form(p.blue, "M14 9H50Q58 9 58 17V38Q58 46 50 46H30L17.5 57Q14 59.5 14 55V46Q6 46 6 38V17Q6 9 14 9Z", "M12 23V18Q12 14.5 16 14.5H30"),
    line("M21 27.5H43M32 16.5V38.5", p.blue.line, 6),
  ]),
  rss: icon("RSS", "spring", (p) => [
    pearl(15, 49, 7.5, p.gold),
    tube(p.gold, "M11 29.5C24 29.5 34.5 40 34.5 53", 9.5),
    tube(p.gold, "M11 11C34.2 11 53 29.8 53 53", 9.5),
  ]),
  questionbubble: icon("Question bubble", "sway", (p) => [
    form(p.violet, "M6 29C6 1 58 1 58 29Q58 50 30 50L13 57L16 45Q6 40 6 29Z", "M13 24Q17 15 28 14"),
    line("M24.5 23.5Q24.5 16 32 16Q39.7 16 39.7 22.6Q39.7 26.4 35.4 28.6Q32 30.4 32 33.4", p.violet.line, 4.8),
    dot(32, 41.4, 3, p.violet.line),
  ]),
  openmail: icon("Open mail", "lift", (p) => [
    form(p.blue, "M6 28L28.6 8.6Q32 6 35.4 8.6L58 28V50Q58 57 51 57H13Q6 57 6 50Z"),
    group("translate(0)", box(p.paper, 13, 13, 38, 38, 4.5), line("M21 22.5H43M21 30.5H35", p.blue.shade, 3.4)),
    form(p.blue, "M6 29.5L28 43.5Q32 46 36 43.5L58 29.5V50Q58 57 51 57H13Q6 57 6 50Z", "M12 51.5L24 43.5"),
  ]),
};
