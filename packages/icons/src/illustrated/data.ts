import { box, icon, line, form, tube, rect, group, oval, pearl } from "./parts";

/** Numbers made visible: charts, tables, reports. */
export const data = {
  barchart: icon("Bar chart", "lift", (p) => [
    box(p.sky, 8, 33, 13, 21, 4),
    box(p.blue, 25.5, 10, 13, 44, 4),
    box(p.violet, 43, 22, 13, 32, 4),
    line("M6 56.5H58", p.slate.line, 4),
  ]),
  spreadsheet: icon("Spreadsheet", "stamp", (p) => [
    box(p.paper, 6, 7, 52, 50, 7),
    form(p.green, "M6 21V14Q6 7 13 7H51Q58 7 58 14V21Z", "M12 12H34"),
    line("M23 22V56M40.5 22V56M7 33H57M7 45H57", p.paper.line, 2.4),
  ]),
  trendingdown: icon("Trending down", "nod", (p) => [
    tube(p.red, "M7 14L22 31L33 23L50 42.5", 9.5),
    form(p.red, "M56.5 31.5Q58.8 31 58.7 33.5L57.5 50Q57.2 52.5 54.7 52.3L38.5 50.5Q36 50 37.8 48.2Z"),
  ]),
  presentation: icon("Presentation", "stamp", (p) => [
    tube(p.slate, "M32 44L20 59", 6.5),
    tube(p.slate, "M32 44L44 59", 6.5),
    rect(9, 11, 46, 34, 3, p.paper.base, p.paper.line, 2.6),
    ...([[17, 11, p.sky], [28, 18, p.blue], [39, 24, p.violet]] as const).map(([x, tall, c]) => rect(x, 40 - tall, 8, tall, 2, c.base)),
    box(p.slate, 5, 5, 54, 9.5, 4.5),
  ]),
  areachart: icon("Area chart", "lift", (p) => [
    form(p.blue, "M8 54V30Q8 27 10.5 24.8L20 16.5Q23 14 26 16.6L33 23Q36 25.4 39 22.6L51.5 9.6Q56 5.5 56 11.5V54Z", "M13 30L22 21.5"),
    form(p.violet, "M8 54V44L19 34Q22 31.4 25.4 33.6L34 39.4Q37 41.2 40 38.6L50.5 29.6Q56 25.4 56 32V54Z"),
    tube(p.slate, "M7 55H57", 6.5),
  ]),
  gantt: icon("Gantt", "nod", (p) => [
    line("M20 8V56M36 8V56M52 8V56", p.slate.base, 2.4),
    box(p.blue, 5, 9, 25, 13, 5),
    box(p.violet, 18, 25.5, 25, 13, 5),
    box(p.green, 32, 42, 25, 13, 5),
  ]),
  vectordatabase: icon("Vector database", "nod", (p) => [
    group("translate(0)", form(p.sky, "M8 36V53C8 60.5 56 60.5 56 53V36Z", "M13 44V52"), line("M8 45C10 51.5 54 51.5 56 45", p.sky.line, 2.4), oval(32, 36, 24, 6, p.sky.light, p.sky.line, 2.6)),
    ...([[8, 9], [23, 6], [16, 21]] as const).map(([x, y]) => pearl(x, y, 4.4, p.violet)),
    ...([[41, 8], [56, 6], [50, 21]] as const).map(([x, y]) => pearl(x, y, 4.4, p.gold)),
  ]),
};
