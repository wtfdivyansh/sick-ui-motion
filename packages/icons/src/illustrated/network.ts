import { cloud, form, group, icon, line, box, pearl, tube, path, oval, dot, rect } from "./parts";
import { disable } from "./utilities";

/** What runs underneath: clouds, servers, containers. */
export const network = {
  cloudupload: icon("Cloud upload", "lift", (p) => [
    group("translate(0 -5)", cloud(p.sky)),
    form(p.violet, "M29.5 28Q32 25.5 34.5 28L46 40Q48.5 44.5 44 44.5H38.5V56Q38.5 60 34.5 60H29.5Q25.5 60 25.5 56V44.5H20Q15.5 44.5 18 40Z", "M23 39L31 31"),
  ]),
  clouddownload: icon("Cloud download", "lift", (p) => [
    group("translate(0 -5)", cloud(p.sky)),
    form(p.green, "M29.5 58.5Q32 61 34.5 58.5L46 46.5Q48.5 42 44 42H38.5V30.5Q38.5 26.5 34.5 26.5H29.5Q25.5 26.5 25.5 30.5V42H20Q15.5 42 18 46.5Z", "M29.5 31V43"),
  ]),
  treeview: icon("Tree view", "lift", (p) => [
    line("M14 20V33H32", p.slate.shade, 4),
    line("M14 33V52H32", p.slate.shade, 4),
    box(p.gold, 5, 5, 26, 17, 5),
    box(p.blue, 30, 25.5, 28, 15, 5),
    box(p.violet, 30, 44.5, 28, 15, 5),
  ]),
  containers: icon("Containers", "stamp", (p) => [
    group("translate(0)", box(p.blue, 3, 35, 28, 21, 4), line("M10 41V50M17 41V50M24 41V50", p.blue.line, 3)),
    group("translate(0)", box(p.green, 33, 35, 28, 21, 4), line("M40 41V50M47 41V50M54 41V50", p.green.line, 3)),
    group("translate(0)", box(p.red, 18, 12.5, 28, 21, 4), line("M25 18.5V27.5M32 18.5V27.5M39 18.5V27.5", p.red.line, 3)),
  ]),
  broadcast: icon("Broadcast", "spring", (p) => [
    pearl(32, 32, 7.5, p.red),
    tube(p.blue, "M20 21.5C16.2 27.5 16.2 36.5 20 42.5", 7.5),
    tube(p.blue, "M44 21.5C47.8 27.5 47.8 36.5 44 42.5", 7.5),
    tube(p.sky, "M9.5 13C2.8 24.5 2.8 39.5 9.5 51", 7.5),
    tube(p.sky, "M54.5 13C61.2 24.5 61.2 39.5 54.5 51", 7.5),
  ]),
  blocks: icon("Blocks", "stamp", (p) => [
    box(p.blue, 6, 13, 21, 21, 5),
    box(p.blue, 6, 36, 21, 21, 5),
    box(p.blue, 29, 36, 21, 21, 5),
    box(p.gold, 36, 6, 21, 21, 5),
  ]),
  unplug: icon("Unplug", "sway", (p) => [
    group("translate(0)", tube(p.slate, "M5 59L15 49", 7.5), tube(p.slate, "M27.5 28.5L33 23M35.5 36.5L41 31", 6.8), form(p.blue, "M22.5 28Q24.5 26 26.5 28L36 37.5Q38 39.5 36 41.5L30 47.5Q22 54 14.5 49.5Q10 42 16.5 34Z", "M17 38L23 32")),
    group("translate(0)", tube(p.slate, "M59 5L51 13", 7.5), form(p.violet, "M49.5 14.5Q42 10 34 16.5L30.5 20Q28.5 22 30.5 24L40 33.5Q42 35.5 44 33.5L47.5 30Q54 22 49.5 14.5Z", "M36 19Q39 16 43 16")),
  ]),
  fork: icon("Fork", "lift", (p) => [
    tube(p.slate, "M32 50V37", 7),
    tube(p.slate, "M15 15V23C15 33 32 28 32 38", 7),
    tube(p.slate, "M49 15V23C49 33 32 28 32 38", 7),
    pearl(15, 13, 8, p.blue),
    pearl(49, 13, 8, p.violet),
    pearl(32, 51, 8, p.gold),
  ]),
  cloudoff: icon("Cloud off", "sway", (p) => [group("translate(0 3)", cloud(p.sky)), disable(p)]),
  databasesync: icon("Database sync", "spring", (p) => [
    ...[0, 1, 2].map((i) => group(`translate(0 ${28 - 14 * i})`, path("M6 13V24C6 32 42 32 42 24V13Z", p.blue.base, p.blue.line, 2.6), oval(24, 13, 18, 6.4, i === 2 ? p.blue.light : p.blue.shade, p.blue.line, 2.4))),
    group("translate(0)", dot(46.5, 45, 14.6, p.green.line), dot(46.5, 45, 12.4, p.green.base), group("translate(0)", line("M39.8 44.5Q40.6 38 46.8 37.8Q50 37.8 52 40.4M53.2 45.5Q52.4 52 46.2 52.2Q43 52.2 41 49.6", p.green.line, 3), line("M52.6 36.4V41H48M40.4 53.6V49H45", p.green.line, 3))),
  ]),
  radar: icon("Radar", "spring", (p) => [
    group("translate(0)", oval(32, 32, 26, 26, p.green.shade, p.green.line, 2.6), oval(32, 32, 16.5, 16.5, p.green.shade, p.green.light, 1.8), oval(32, 32, 7, 7, p.green.shade, p.green.light, 1.8)),
    path("M32 32V8.6A23.4 23.4 0 0 0 11.7 20.3Z", p.green.light),
    group("translate(0)", line("M32 32V9", p.paper.shine, 3), dot(32, 32, 3.6, p.paper.shine)),
    pearl(46, 41, 4.4, p.red),
    pearl(19, 25, 3.6, p.gold),
  ]),
  cloudsync: icon("Cloud sync", "spring", (p) => [
    group("translate(0 1)", cloud(p.sky)),
    group("translate(0)", line("M23.6 33.4Q24.8 24.6 33 24.4Q37.6 24.4 40.4 28M42.4 35.6Q41.2 44.4 33 44.6Q28.4 44.6 25.6 41", p.sky.line, 4), line("M41.4 22.4V29H34.8M24.6 46.6V40H31.2", p.sky.line, 4)),
  ]),
  serverstack: icon("Server stack", "nod", (p) => [2, 1, 0].map((i) => group("translate(0)", box([p.blue, p.sky, p.violet][i], 6, 6 + 18 * i, 52, 15.5, 5), dot(15, 13.8 + 18 * i, 2.7, p.green.light), dot(23.5, 13.8 + 18 * i, 2.7, p.gold.light), line(`M35 ${13.8 + 18 * i}H49`, [p.blue, p.sky, p.violet][i].line, 3.4)))),
  cloudserver: icon("Cloud server", "lift", (p) => [
    tube(p.slate, "M32 34V48", 6.5),
    group("translate(8.6 -1) scale(.73)", cloud(p.sky)),
    group("translate(0)", box(p.blue, 7, 43, 50, 15, 5), dot(16, 50.5, 2.6, p.green.light), dot(24, 50.5, 2.6, p.gold.light), line("M35 50.5H48", p.blue.line, 3.4)),
  ]),
  ram: icon("RAM", "stamp", (p) => [
    group(
      "translate(0)",
      ...[13, 20.5, 28, 41, 48.5].map((x) => rect(x - 2.2, 42, 5, 12, 1.4, p.gold.base, p.gold.line, 1.8)),
      box(p.green, 4, 16, 56, 30, 5),
      ...[11, 26, 41].map((x) => rect(x, 23, 11.5, 14, 2.2, p.slate.line))
    ),
  ]),
  serverdown: icon("Server down", "shake", (p) => [
    group("translate(0)", box(p.slate, 5, 32, 48, 20, 5.5), dot(15, 42, 3, p.red.base), dot(24, 42, 3, p.red.base), line("M34 42H44", p.slate.light, 3.4)),
    group("translate(0)", box(p.slate, 5, 9, 48, 20, 5.5), dot(15, 19, 3, p.red.base), dot(24, 19, 3, p.red.base), line("M34 19H44", p.slate.light, 3.4)),
    group("translate(0)", dot(49, 47, 13, p.red.line), dot(49, 47, 10.8, p.red.base), line("M49 40.4V53", p.red.line, 4.2), line("M43.4 47.6L49 53.2L54.6 47.6", p.red.line, 4.2)),
  ]),
};
