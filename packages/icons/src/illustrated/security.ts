import { icon, line, group, path, form, rect, dot, tube, pearl } from "./parts";
import { disable } from "./utilities";

/** Keeping things safe, and who is allowed in. */
export const security = {
  shield: icon("Shield", "stamp", (p) => [
    group("translate(0)", path("M32 5Q22 13 10.5 14Q8 14.5 8 17Q7 47 32 59.5Z", p.blue.base, p.blue.line), line("M14 32V20L25 16", p.blue.light, 2.5)),
    group("translate(0)", path("M32 5Q42 13 53.5 14Q56 14.5 56 17Q57 47 32 59.5Z", p.blue.shade, p.blue.line)),
  ]),
  shieldlock: icon("Shield lock", "stamp", (p) => [
    form(p.green, "M32 5Q42 13 53.5 14Q56 14.5 56 17Q57 47 32 59.5Q7 47 8 17Q8 14.5 10.5 14Q22 13 32 5Z", "M14 32V20L25 16"),
    line("M25 31V25.5C25 16.5 39 16.5 39 25.5V31", p.green.line, 4.6),
    rect(20.5, 29.5, 23, 17, 4.5, p.green.line),
  ]),
  shieldoff: icon("Shield off", "sway", (p) => [
    form(p.blue, "M32 5Q42 13 53.5 14Q56 14.5 56 17Q57 47 32 59.5Q7 47 8 17Q8 14.5 10.5 14Q22 13 32 5Z", "M14 32V20L25 16"),
    disable(p),
  ]),
  securityquestion: icon("Security question", "stamp", (p) => [
    form(p.blue, "M29 5.6Q32 4 35 5.6Q43 10.4 52 11Q56 11.4 56 15.5V31C56 46 45 54.5 34.4 58.6Q32 59.5 29.6 58.6C19 54.5 8 46 8 31V15.5Q8 11.4 12 11Q21 10.4 29 5.6Z", "M13.5 30V19Q13.5 16 17 15.6"),
    group("translate(0)", line("M24.5 25.5Q24.5 17.5 32 17.5Q40 17.5 40 24.4Q40 28.4 35.4 30.8Q32 32.8 32 36.4", p.blue.line, 5.2), dot(32, 45, 3.4, p.blue.line)),
  ]),
  guardrails: icon("Guardrails", "sway", (p) => [
    group("translate(0)", ...[13, 32, 51].map((x) => line(`M${x} 11V4.5`, p.slate.shade, 4.4)), tube(p.gold, "M6 12.5H58", 8.5)),
    group("translate(0)", ...[13, 32, 51].map((x) => line(`M${x} 53V59.5`, p.slate.shade, 4.4)), tube(p.gold, "M6 51.5H58", 8.5)),
    line("M6 32H14M24 32H40M50 32H58", p.slate.shade, 3.6),
    pearl(32, 32, 8.6, p.blue),
  ]),
  promptinjection: icon("Prompt injection", "sway", (p) => [
    form(p.blue, "M6 29C6 2 58 2 58 29Q58 50 31 50L13 58L16 45Q6 40 6 29Z", "M12 26Q14 19 21 15.5"),
    line("M40 1.5V16", p.slate.shade, 3.4),
    group("translate(0)", tube(p.red, "M40 17V31Q40 40.5 31.5 40.5Q23.5 40.5 23.5 31.5L29.5 34.5", 6.8), pearl(40, 15.5, 4.2, p.slate)),
  ]),
  hallucination: icon("Hallucination", "sway", (p) => [
    form(p.violet, "M6 27C6 2 58 2 58 27Q58 48 31 48L13 55L16 43Q6 38 6 27Z", "M12 22Q14 16 21 13"),
    line("M15 27Q19.25 37 23.5 27T32 27T40.5 27T49 27", p.paper.shine, 4.4),
    group("translate(0)", line("M46 36V60", p.slate.shade, 4.4), form(p.red, "M46 34.5H62L58 41L62 47.5H46Z")),
  ]),
};
