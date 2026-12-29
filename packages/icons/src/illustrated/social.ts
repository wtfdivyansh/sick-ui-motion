import { badge, letter, pencil, box, bust, clock, dot, form, group, heart, icon, line, move, oval, path, pearl, pop, rotate, slide, tick, tilt, tube } from "./parts";
import type { Inks, Paint } from "./ink";

function receiver(c: Paint) {
  return form(
    c,
    "M10 7Q15 4 20 7L26 20Q28 23 22 28Q25 38 37 42L43 36L56 42Q61 44 55 54Q51 60 39 55Q15 47 7 23Q3 12 10 7Z",
    "M11 13Q8 18 15 29"
  );
}
function call(p: Inks, incoming: boolean) {
  return [
    tilt(29, 34, 7, [receiver(incoming ? p.green : p.blue)]),
    group(
      incoming ? "rotate(180 46 18)" : "translate(0)",
      slide(4, -4, [tube(p.gold, "M36 28L52 12", 8), form(p.gold, "M39 8L56 8V25Z")])
    ),
  ];
}
function quiet(p: Inks) {
  return slide(3, 3, [tube(p.red, "M8 8L56 56", 8)]);
}
function chat(p: Paint) {
  return form(p, "M7 18Q7 8 18 8H44Q55 8 55 19V34Q55 44 44 44H30L16 55V44Q7 44 7 35Z", "M12 23V18Q12 13 19 13");
}

export const social = {
  repost: icon("Repost", "lift", (p) => [
    ...[p.green, p.blue].map((c, i) =>
      rotate(i * 180, tube(c, "M9 33V22Q9 13 18 13H50M43 5.5L50.5 13L43 20.5", 7))
    ),
    group("translate(0)", box(p.paper, 22.5, 25.5, 19, 13, 3.6), line("M27.5 32H36.5", p.paper.line, 2.8)),
  ]),
  unfollow: icon("Remove user", "shake", (p) => [bust(p.violet, 26, 32, 1), badge(p.red, 48, 43, "M-6 0H6")]),
  verified: icon("Verified", "stamp", (p) => [
    group(
      "translate(0)",
      path("M52.9 40.6A9.4 9.4 0 0 1 40.6 52.9A9.4 9.4 0 0 1 23.4 52.9A9.4 9.4 0 0 1 11.1 40.6A9.4 9.4 0 0 1 11.1 23.4A9.4 9.4 0 0 1 23.4 11.1A9.4 9.4 0 0 1 40.6 11.1A9.4 9.4 0 0 1 52.9 23.4A9.4 9.4 0 0 1 52.9 40.6Z", p.blue.base, p.blue.line)
    ),
    pop(32, 32, [line("M20 32L29 41L45 23", p.paper.shine, 6)], 180),
  ]),
  unread: icon("Unread", "spring", (p) => [...letter(p, p.blue), pop(49, 16, [pearl(49, 16, 11, p.red)])]),
  read: icon("Mark read", "stamp", (p) => [...letter(p, p.green), badge(p.green, 48, 45, tick)]),
  sendlater: icon("Send later", "lift", (p) => [...letter(p, p.gold), clock(p.violet, 45, 43, 15)]),
  drafts: icon("Drafts", "scribble", (p) => [
    ...letter(p, p.sky, p.paper, false),
    line("M12 40H25", p.sky.line, 3),
    line("M12 46.5H29", p.sky.line, 3),
    group("translate(29 46.5) scale(.86) translate(-31 -46)", pencil(p)),
  ]),
  spam: icon("Spam", "shake", (p) => [
    form(p.red, "M20 6H44L58 20V44L44 58H20L6 44V20Z", "M12 28V22L22 12H38"),
    line("M32 18V35M32 45.4V45.6", p.paper.shine, 7),
  ]),
  belloff: icon("Quiet mode", "sway", (p) => [
    pearl(32, 51, 7, p.gold),
    form(p.gold, "M10 46L16 38V24C16 2 48 2 48 24V38L54 46Z", "M22 24Q22 17 28 15"),
    quiet(p),
  ]),
  micoff: icon("Mic off", "shake", (p) => [
    tube(p.slate, "M13 28C13 53 51 53 51 28M32 48V56M22 56H42", 7),
    box(p.blue, 21, 6, 22, 33, 11),
    quiet(p),
  ]),
  videocall: icon("Video call", "spring", (p) => [
    move(41, 32, ["scaleX(.1)", "scaleX(1.1)"], [form(p.violet, "M39 26L55 16Q58 14 58 19V45Q58 50 55 48L39 38Z")]),
    box(p.blue, 5, 14, 37, 36, 9),
    line("M12 23Q12 20 16 20H24", p.blue.light, 2.5),
    dot(33, 23, 3, p.red.base),
  ]),
  hangup: icon("End call", "stamp", (p) => [
    move(
      32,
      39,
      ["translateY(-5px)", "translateY(6px) scale(1.05,.82)", "translateY(-2px)"],
      [
        form(
          p.red,
          "M5 36C5 12 59 12 59 36V42Q59 46 55 46H44Q40 46 40 39L39 35Q32 32 25 35L24 41Q24 46 20 46H8Q5 46 5 42Z",
          "M10 34Q12 25 29 24"
        ),
      ]
    ),
  ]),
  incoming: icon("Incoming call", "nod", (p) => call(p, true)),
  outgoing: icon("Outgoing call", "sway", (p) => call(p, false)),
  groupchat: icon("Group chat", "flutter", (p) => [
    group("translate(0)", form(p.sky, "M11 4H29Q36 4 36 11V19Q36 26 29 26H20L12.5 33V26Q4 26 4 18V11Q4 4 11 4Z", "M9 9H16"), ...[13, 20.5, 28].map((x) => dot(x, 15.5, 2.4, p.sky.line))),
    form(p.gold, "M46 11H54Q60 11 60 17V22Q60 28 54 28H52L50.5 34L45 28Q40 27.5 40 22V17Q40 11 46 11Z", "M44.5 15.5H50"),
    bust(p.blue, 13, 48.5, 0.5),
    bust(p.violet, 51, 48.5, 0.5),
    bust(p.green, 32, 47, 0.6),
  ]),
  contactcard: icon("Contact card", "nod", (p) => [
    box(p.paper, 6, 12, 52, 40),
    box(p.blue, 24, 7, 16, 10, 3),
    bust(p.sky, 21, 33, 0.56),
    ...[25, 33, 41].map((y, i) =>
      move(37, y, ["scaleX(.2)", "scaleX(1.05)"], [line(`M37 ${y}h${i === 2 ? 8 : 14}`, p.slate.shade, 3.2)], 440, 100 * i)
    ),
  ]),
  online: icon("Online", "lift", (p) => [
    bust(p.blue, 27, 31, 1),
    pop(48, 46, [pearl(48, 46, 11, p.green), dot(48, 46, 5, p.green.light)]),
  ]),
  offline: icon("Away", "sway", (p) => [
    bust(p.slate, 26, 31, 1),
    tilt(46, 46, 18, [form(p.gold, "M50 33C31 33 30 59 49 58Q57 57 59 48Q45 50 50 33Z")]),
  ]),
  reactions: icon("Reaction", "spring", (p) => [
    chat(p.blue),
    line("M18 21H43M18 30H33", p.blue.shine, 3.6),
    group("translate(47 45) scale(.56) translate(-32 -34)", heart(p.red)),
  ]),
  language: icon("Language", "flutter", (p) => [
    group("translate(0)", oval(26, 38, 21, 21, p.sky.base, p.sky.line), line("M6.5 32H45.5M6.5 45H45.5M26 17.5C14 28 14 48 26 58.5C38 48 38 28 26 17.5", p.sky.line, 2.6)),
    group("translate(0)", form(p.gold, "M37 5H54Q61 5 61 12V21Q61 28 54 28H46L37.5 35V28Q30 28 30 21V12Q30 5 37 5Z", "M35 10H43"), line("M37 13.5H54M37 20.5H48", p.gold.line, 3.4)),
  ]),
};
