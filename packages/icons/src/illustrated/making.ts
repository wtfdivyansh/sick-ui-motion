import { box, group, icon, line, pearl, rect, tube, form, burst, dot, path, oval, pencil } from "./parts";

/** A line of writing with enough points in it to be shaken. */
const written = (from: number, to: number, y: number) => `M${from} ${y}${Array.from({ length: 6 }, (_, i) => `L${(from + ((to - from) * (i + 1)) / 6).toFixed(1)} ${y}`).join("")}`;

/** What is missing from the picture, from where the brush ends up to where it starts. */
export const gap = "M14 42C18 33 24 47 30 39C35 32 39 42 44 36";

/** What AI writes, draws and puts together. */
export const making = {
  artifact: icon("Artifact", "stamp", (p) => [
    form(p.blue, "M4 38C4 20 44 20 44 38Q44 52 24 52L11 58L13 49Q4 46 4 38Z", "M10 34Q13 29 19 28"),
    group("translate(0)", box(p.paper, 21, 6, 39, 33, 6), rect(22.3, 7.3, 36.4, 8, 3.5, p.violet.base), line("M29 23.5H50M29 31H42", p.slate.shade, 3.4)),
  ]),
  streaming: icon("Streaming reply", "scribble", (p) => [tube(p.blue, "M9 14H56", 8.5), tube(p.blue, "M9 31H50", 8.5), tube(p.sky, "M9 48H35", 8.5), pearl(39, 48, 7.8, p.violet)]),
  codegeneration: icon("Code generation", "spring", (p) => [tube(p.blue, "M17 15L6 32L17 49", 8.5), tube(p.blue, "M47 15L58 32L47 49", 8.5), burst(32, 32, 12, p.gold)]),
  imagegeneration: icon("Image generation", "stamp", (p) => [
    group("translate(0)", box(p.sky, 5, 11, 48, 46, 7), dot(19, 25, 5.4, p.gold.base), path("M6.4 49L20 36Q22.4 34 24.8 36L33 44.5L38 39.5Q40.4 37.4 42.8 39.5L51.6 48V50Q51.6 55.6 46 55.6H12Q6.4 55.6 6.4 50Z", p.green.base)),
    burst(51, 13, 11.5, p.gold),
  ]),
  speechtotext: icon("Speech to text", "scribble", (p) => [
    box(p.paper, 4, 4, 43, 53, 7),
    line(written(12, 39, 14), p.blue.base, 5),
    line(written(12, 30, 25), p.blue.base, 5),
    line(written(12, 24, 36), p.blue.base, 5),
    group("translate(0)", tube(p.slate, "M32 38Q32 52 45 52Q58 52 58 38", 6.5), tube(p.slate, "M45 52V58.5M37 59H53", 6.5)),
    box(p.red, 36, 19, 18, 28, 9),
  ]),
  texttospeech: icon("Text to speech", "nod", (p) => [
    tube(p.blue, "M5 21H16", 7),
    tube(p.blue, "M5 32H16", 7),
    tube(p.blue, "M5 43H16", 7),
    form(p.violet, "M25 23H31L41 13Q44 11 44 15V49Q44 53 41 51L31 41H25Q22 41 22 38V26Q22 23 25 23Z", "M26 28H31.5L36 23.5"),
    tube(p.gold, "M50 25Q53.6 32 50 39", 6.5),
    tube(p.gold, "M56 18Q63 32 56 46", 6.5),
  ]),
  aicodereview: icon("AI code review", "stamp", (p) => [
    box(p.slate, 5, 6, 50, 46, 7),
    line("M13 17H25M31 17H44", p.sky.base, 5),
    line("M13 28H33", p.gold.base, 5),
    line("M13 39H22", p.violet.light, 5),
    group("translate(0)", dot(42, 42, 13, p.paper.shine), tube(p.gold, "M51.5 51.5L58 58", 8.5), group("translate(0)", oval(42, 42, 13, 13, "none", p.blue.line, 6), oval(42, 42, 13, 13, "none", p.blue.base, 3)), line("M36.5 42.5L40.5 46.5L48 37.5", p.green.shade, 4.6)),
  ]),
  upscale: icon("Upscale", "spring", (p) => [
    group("translate(0)", rect(7, 7, 50, 50, 7, p.paper.shine, p.slate.line, 6), rect(7, 7, 50, 50, 7, "none", p.slate.base, 2.6)),
    tube(p.gold, "M36 28L48 16M38.5 16H48V25.5", 6.8),
    group("translate(0)", rect(9.5, 32.5, 22, 22, 0, p.sky.base), rect(20.5, 32.5, 5.5, 5.5, 0, p.gold.base), path("M9.5 54.5V49H15V43.5H20.5V49H26V46H31.5V54.5Z", p.green.base)),
  ]),
  removebackground: icon("Remove background", "stamp", (p) => [
    group("translate(0)", box(p.paper, 5, 5, 54, 54, 6), ...[0, 1, 2, 3, 4].flatMap((y) => [0, 1, 2, 3, 4].filter((x) => (x + y) % 2 === 0).map((x) => rect(7 + 10 * x, 7 + 10 * y, 10, 10, x + y === 0 || x + y === 8 || Math.abs(x - y) === 4 ? 3 : 0, p.paper.shade)))),
    group("translate(0)", form(p.violet, "M14 57.6Q14 38 32 38Q50 38 50 57.6Z"), pearl(32, 25, 11.5, p.violet)),
  ]),
  videogeneration: icon("Video generation", "stamp", (p) => [
    group("translate(0)", box(p.slate, 4, 12, 56, 43, 6), ...[17, 45.5].flatMap((y) => [10, 19.6, 29.2, 38.8, 48.4].map((x) => rect(x, y, 5.4, 4.4, 1.2, p.paper.shine)))),
    ...([[16, p.sky, 27.6], [32, p.violet, 39], [48, p.green, 27.6]] as const).map(([x, c, y]) => group("translate(0)", rect(x - 6.8, 25, 13.6, 17, 2, c.base), dot(x, y + 0.6, 3, p.paper.shine))),
    burst(53, 12, 10, p.gold),
  ]),
  editwithai: icon("Edit with AI", "scribble", (p) => [tube(p.blue, "M7 55H19", 7.5), tube(p.violet, "M31 55H55", 7.5), group("translate(4 0)", pencil(p)), burst(14, 20, 11, p.gold)]),
  inpaint: icon("Inpaint", "stamp", (p) => [
    group("translate(0)", box(p.sky, 4, 11, 50, 47, 7), dot(17, 23, 5, p.gold.base), path("M5.4 47L17 37Q19 35.4 21 37L30 45L37 38.6Q39 37 41 38.6L52.6 48V50Q52.6 56.6 46 56.6H12Q5.4 56.6 5.4 50Z", p.green.base)),
    group("translate(0)", line(gap, p.slate.line, 13), line(gap, p.paper.shine, 9.4)),
    group("translate(44 36) rotate(32)", form(p.slate, "M-2.6 -17L-2 -34Q0 -37 2 -34L2.6 -17Z"), box(p.paper, -4, -18, 8, 7, 1.5), form(p.violet, "M-4.4 -11H4.4Q5.4 -4 0 1.5Q-5.4 -4 -4.4 -11Z")),
  ]),
};
