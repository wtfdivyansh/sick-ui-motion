import { inTone } from "./drawing";
import { dot, finger, icon, path, form, line, box, tube, bust, gear, group, pearl, oval, pencil } from "./parts";
import { face } from "./states";

/** People, on their own and together. */
export const people = {
  usercircle: icon("User circle", "nod", (p) => [face(p.blue), path("M16.5 47.5Q18.5 36.5 32 36.5Q45.5 36.5 47.5 47.5Q41 53.8 32 53.8Q23 53.8 16.5 47.5Z", p.blue.line), dot(32, 24.5, 8.2, p.blue.line)]),
  pointinghand: icon("Pointing hand", "nod", (p) => [
    form(p.gold, "M17 22H53Q59.5 22 59.5 27.7Q59.5 33.4 53 33.4H40Q44 34 44 38Q44 41 41.5 42Q43 43.5 42.3 46.5Q41 49.5 38 49.5Q38 54.5 33 54.5H24Q17 54.5 17 48Z", "M36 25.5H52"),
    line("M31 33.6H40M31 42H41M31 49.6H38", p.gold.line, 2.4),
    form(p.gold, "M19 25Q23 12 31 10.5Q37.5 10 36 16.5Q34 22 32 27Q28 34 21 34Z", "M24 20Q26.5 15 31 14"),
    box(p.blue, 4, 19, 16, 38, 5),
  ]),
  hand: icon("Hand", "sway", (p) => [
    finger(p.gold, "M20.5 36V16", 10),
    finger(p.gold, "M29.5 34V9.5", 10),
    finger(p.gold, "M38.5 34V11", 10),
    finger(p.gold, "M47.5 36V18", 10),
    form(p.gold, "M15.6 32H52.4V41Q52.4 60 35 60Q26.5 60 21.5 53L8.5 38.5Q5.5 34 9.5 31.6Q13 30 15.6 33Z"),
  ]),
  usercheck: icon("User check", "stamp", (p) => [bust(p.blue, 24, 34, 0.98), tube(p.green, "M40 28L47 35L59.5 19", 8.5)]),
  usersettings: icon("User settings", "nod", (p) => [bust(p.blue, 25, 34, 1), gear(p.violet, 47.5, 45.5, 14.5, 8)]),
  handshake: icon("Handshake", "nod", (p) => [
    group("translate(0)", inTone({ tint: 0 }, form(p.paper, "M51 22H37Q25 22 25 34Q25 46 37 46H51Z")), inTone({ tint: 1, gap: true }, box(p.violet, 48, 17, 13, 33, 4.5))),
    group("translate(0)", inTone({ tint: 0, gap: false }, form(p.gold, "M13 22H27Q39 22 39 34Q39 46 27 46H13Z", "M19 26H26")), inTone({ tint: 1, gap: true }, box(p.blue, 3, 17, 13, 33, 4.5))),
    group("translate(0)", ...[28, 34, 40, 46].map((y, i) => inTone({ tint: 1, gap: true }, tube(p.paper, `M${[25, 23, 24, 27][i]} ${y}H${[38, 39, 39, 38][i]}`, 7.4)))),
    inTone({ tint: 0, gap: true }, finger(p.gold, "M27 23Q34 14.5 42 20", 8.4)),
  ]),
  sadface: icon("Sad face", "sway", (p) => [
    pearl(32, 32, 25, p.gold),
    group("translate(0)", oval(23, 27, 3.1, 4.4, p.gold.line), oval(41, 27, 3.1, 4.4, p.gold.line)),
    line("M22 45Q32 34.5 42 45", p.gold.line, 4.4),
  ]),
  admin: icon("Admin", "stamp", (p) => [
    group("translate(32 38) scale(1)", form(p.blue, "M-22 14C-21 -2 21 -2 22 14Q22 21 14 21H-14Q-22 21 -22 14Z", "M-17 12Q-15 7 -10 6")),
    pearl(32, 27, 13, p.blue),
    form(p.gold, "M20 18.5L17.5 6.4Q17.2 4 19.4 5.2L25.6 9.4L30.4 3.4Q32 1.6 33.6 3.4L38.4 9.4L44.6 5.2Q46.8 4 46.5 6.4L44 18.5Q43.6 20.6 41.4 20.6H22.6Q20.4 20.6 20 18.5Z", "M23.5 16H36"),
  ]),
  editprofile: icon("Edit profile", "scribble", (p) => [
    form(p.blue, "M4 50C5 33 45 33 46 50Q46 57 38 57H12Q4 57 4 50Z", "M9 48Q11 43 16 42"),
    pearl(25, 22, 13, p.blue),
    group("translate(13.5 12.5) scale(.8)", pencil(p)),
  ]),
  addgroup: icon("Add group", "nod", (p) => [
    bust(p.sky, 15, 30, 0.66),
    bust(p.sky, 45, 30, 0.66),
    bust(p.blue, 30, 38, 0.8),
    group("translate(0)", dot(50, 48, 12.4, p.green.line), dot(50, 48, 10.2, p.green.base), line("M44.6 48H55.4M50 42.6V53.4", p.green.line, 3.8)),
  ]),
};
