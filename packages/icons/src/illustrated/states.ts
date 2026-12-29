import { inTone } from "./drawing";
import type { Paint } from "./ink";
import { dot, group, icon, line, oval, path, tube, box, pearl, form } from "./parts";

/** A round button face, all of it one part. */
export const face = (p: Paint) => group("translate(0)", oval(32, 32, 25, 25, p.shade, p.line), oval(32, 29.5, 23.4, 20.8, p.base), line("M13 26Q15 19 22 15", p.light, 2.7));

/** How things stand: done, wrong, busy. */
export const states = {
  checkcircle: icon("Check circle", "stamp", (p) => [face(p.green), line("M20 33L28.5 41.5L45 24", p.green.line, 6.4)]),
  alertcircle: icon("Alert circle", "shake", (p) => [face(p.gold), line("M32 18V34", p.gold.line, 6.6), dot(32, 45, 3.7, p.gold.line)]),
  errorcircle: icon("Error circle", "shake", (p) => [face(p.red), line("M23 23L41 41", p.red.line, 6.4), line("M41 23L23 41", p.red.line, 6.4)]),
  loading: icon("Loading", "shake", (p) => [tube(p.paper, "M32 11A21 21 0 1 1 31.9 11", 11), tube(p.violet, "M32 11C43.6 11 53 20.4 53 32C53 37.6 50.8 42.9 46.9 46.9", 11)]),
  circle: icon("Circle", "spring", (p) => [tube(p.blue, "M32 11C43.6 11 53 20.4 53 32C53 43.6 43.6 53 32 53C20.4 53 11 43.6 11 32C11 20.4 20.4 11 32 11", 11)]),
  square: icon("Square", "nod", (p) => [tube(p.violet, "M19 11.5H45Q52.5 11.5 52.5 19V45Q52.5 52.5 45 52.5H19Q11.5 52.5 11.5 45V19Q11.5 11.5 19 11.5Z", 11)]),
  addcircle: icon("Add circle", "stamp", (p) => [face(p.blue), line("M20.5 32H43.5", p.blue.line, 6.4), line("M32 20.5V43.5", p.blue.line, 6.4)]),
  pulseline: icon("Pulse line", "shake", (p) => [tube(p.red, "M7 34H17L25 13L38 52L46 34H57", 9.5)]),
  playcircle: icon("Play circle", "stamp", (p) => [face(p.green), path("M26 21.5Q26 17.5 29.5 19.5L45 29.4Q48 32 45 34.6L29.5 44.5Q26 46.5 26 42.5Z", p.green.line)]),
  removecircle: icon("Remove circle", "stamp", (p) => [face(p.red), line("M20.5 32H43.5", p.red.line, 6.4)]),
  checkbox: icon("Checkbox ticked", "stamp", (p) => [box(p.blue, 8, 8, 48, 48, 13), line("M19 32.5L28.5 42L45.5 22.5", p.blue.line, 6.6)]),
  pausecircle: icon("Pause circle", "stamp", (p) => [face(p.gold), line("M25 23V41", p.gold.line, 7), line("M39 23V41", p.gold.line, 7)]),
  radioselected: icon("Radio selected", "stamp", (p) => [tube(p.blue, "M32 10.5C43.9 10.5 53.5 20.1 53.5 32C53.5 43.9 43.9 53.5 32 53.5C20.1 53.5 10.5 43.9 10.5 32C10.5 20.1 20.1 10.5 32 10.5", 9), pearl(32, 32, 10, p.blue)]),
  arrowupcircle: icon("Arrow up circle", "lift", (p) => [face(p.blue), path("M29.5 17.5Q32 15 34.5 17.5L44.5 28Q47 32.5 42.5 32.5H36V45Q36 48.5 32.5 48.5H31.5Q28 48.5 28 45V32.5H21.5Q17 32.5 19.5 28Z", p.blue.line)]),
  doublecheck: icon("Double check", "stamp", (p) => [tube(p.blue, "M5 34L17 46L40 18", 9), tube(p.blue, "M25 39L32 46L58 18", 9)]),
  dashedcircle: icon("Dashed circle", "spring", (p) => Array.from({ length: 8 }, (_, i) => {
    const at = (deg: number) => { const a = (deg * Math.PI) / 180; return `${(32 + 22 * Math.sin(a)).toFixed(1)} ${(32 - 22 * Math.cos(a)).toFixed(1)}`; };
    const mid = ((45 * i) * Math.PI) / 180;
    return tube(p.blue, `M${at(45 * i - 9)}Q${(32 + 22.4 * Math.sin(mid)).toFixed(1)} ${(32 - 22.4 * Math.cos(mid)).toFixed(1)} ${at(45 * i + 9)}`, 8.5);
  })),
  stopsign: icon("Stop sign", "stamp", (p) => [
    form(p.red, "M22 6.5H42Q44 6.5 45.5 8L56 18.5Q57.5 20 57.5 22V42Q57.5 44 56 45.5L45.5 56Q44 57.5 42 57.5H22Q20 57.5 18.5 56L8 45.5Q6.5 44 6.5 42V22Q6.5 20 8 18.5L18.5 8Q20 6.5 22 6.5Z", "M12 22L21.5 12"),
    group("translate(0)", inTone({ join: true }, line("M25.5 33V22M31.5 31V17.5M37.5 32V20M43 36V25", p.red.line, 4.6)), path("M23.2 31H45.3V36Q45.3 49 34.5 49Q29.5 49 26.5 45L18 34.5Q16.5 31.5 19 30.3Q21 29.8 23.2 32.5Z", p.red.line)),
  ]),
  addsquare: icon("Add square", "stamp", (p) => [box(p.green, 8, 8, 48, 48, 13), group("translate(0)", line("M20.5 32H43.5M32 20.5V43.5", p.green.line, 6.4))]),
  switch: icon("Switch", "nod", (p) => [box(p.green, 4, 15, 56, 34, 17), pearl(43, 32, 12.5, p.paper)]),
  exclamation: icon("Exclamation mark", "stamp", (p) => [
    form(p.red, "M32 4.5Q41 4.5 40.2 13.5L38 35Q37.4 40.5 32 40.5Q26.6 40.5 26 35L23.8 13.5Q23 4.5 32 4.5Z", "M28.4 12L29.8 28"),
    pearl(32, 52, 7.2, p.red),
  ]),
  removesquare: icon("Remove square", "stamp", (p) => [box(p.red, 8, 8, 48, 48, 13), line("M20.5 32H43.5", p.red.line, 6.4)]),
  arrowleftcircle: icon("Arrow left circle", "nod", (p) => [face(p.blue), path("M17.5 34.5Q15 32 17.5 29.5L28 19.5Q32.5 17 32.5 21.5V28H45Q48.5 28 48.5 31.5V32.5Q48.5 36 45 36H32.5V42.5Q32.5 47 28 44.5Z", p.blue.line)]),
  arrowdowncircle: icon("Arrow down circle", "nod", (p) => [face(p.violet), path("M29.5 46.5Q32 49 34.5 46.5L44.5 36Q47 31.5 42.5 31.5H36V19Q36 15.5 32.5 15.5H31.5Q28 15.5 28 19V31.5H21.5Q17 31.5 19.5 36Z", p.violet.line)]),
  questionmark: icon("Question mark", "sway", (p) => [tube(p.blue, "M18.5 20.5C18.5 5 46 5 46 20.5C46 30 32 29 32 40.5", 12), pearl(32, 53.5, 6.8, p.blue)]),
};
