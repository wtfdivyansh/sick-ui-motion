import { inTone } from "./drawing";
import { box, form, group, icon, line, pearl, rect, dot, path, tube } from "./parts";
import type { Inks, Paint } from "./ink";

const fan = (p: Inks, x: number) =>
  group("translate(0)", dot(x, 30, 10.6, p.slate.line), group("translate(0)", ...[0, 72, 144, 216, 288].map((turn) => group(`translate(${x} 30) rotate(${turn})`, inTone({ tint: 0, gap: false }, path("M0 0C-4 -2 -4.6 -7 -1 -9.2C3.6 -8.4 4 -3.6 0 0Z", p.sky.base))))), inTone({ tint: 1, gap: false }, dot(x, 30, 2.6, p.paper.shine)));

/** A model: a cube seen from one corner, `r` from its middle to a corner. */
export const cube = (p: Paint, x: number, y: number, r: number) => {
  const a = (0.866 * r).toFixed(2), h = r / 2;
  return group(`translate(${x} ${y})`, path(`M0 ${-r}L${a} ${-h}L0 0L-${a} ${-h}Z`, p.light, p.line, 2.4), path(`M-${a} ${-h}L0 0V${r}L-${a} ${h}Z`, p.base, p.line, 2.4), path(`M${a} ${-h}L0 0V${r}L${a} ${h}Z`, p.shade, p.line, 2.4));
};

/** What models run on, learn from and are judged by. */
export const models = {
  gpu: icon("GPU", "spring", (p) => [
    group("translate(0)", ...[17, 24, 31, 38].map((x) => rect(x, 43, 4.6, 9, 1.4, p.gold.base, p.gold.line, 1.6)), box(p.violet, 5, 13, 55, 34, 6), line("M4.5 9V57", p.slate.shade, 4.4)),
    fan(p, 20.5),
    fan(p, 45.5),
  ]),
  evaluation: icon("Evaluation", "stamp", (p) => [
    group("translate(0)", box(p.paper, 9, 5, 46, 54, 7), line("M31 18H46M31 32H46M31 46H42", p.slate.shade, 3.8)),
    line("M16.5 18L20.5 22L26.5 13.5", p.green.shade, 4.6),
    line("M16.5 32L20.5 36L26.5 27.5", p.green.shade, 4.6),
    line("M17.5 41.5L25.5 49.5M25.5 41.5L17.5 49.5", p.red.shade, 4.6),
  ]),
  detection: icon("Object detection", "stamp", (p) => [
    group("translate(0)", box(p.sky, 4, 8, 56, 48, 7), inTone({ none: true }, form(p.green, "M5.4 46Q18 40 32 45Q46 50 58.6 44V49Q58.6 54.6 53 54.6H11Q5.4 54.6 5.4 49Z"))),
    inTone({ gap: false }, form(p.green, "M20 18.5Q21.5 16.4 23 18.5L32 36Q33 39 30 39H13Q10 39 11 36Z")),
    inTone({ tint: 1, gap: false }, pearl(45, 37, 7.5, p.red)),
    inTone({ tint: 1, gap: false }, group("translate(0)", rect(8.5, 14, 26, 28.5, 2, "none", p.gold.base, 3.2), rect(7, 11.4, 13, 6, 1.6, p.gold.base))),
    inTone({ tint: 1, gap: false }, group("translate(0)", rect(35.8, 27.4, 18.6, 18.6, 2, "none", p.violet.shade, 3.2), rect(34.2, 24.6, 10.6, 6, 1.6, p.violet.shade))),
  ]),
  readtext: icon("Read text", "scribble", (p) => [
    ...["M7 18V13Q7 7 13 7H18", "M46 7H51Q57 7 57 13V18", "M57 46V51Q57 57 51 57H46", "M18 57H13Q7 57 7 51V46"].map((d) => tube(p.violet, d, 7.5)),
    line("M17 21H47", p.blue.base, 5.4),
    line("M17 32H42", p.blue.base, 5.4),
    line("M17 43H33", p.blue.base, 5.4),
  ]),
  multimodal: icon("Multimodal", "spring", (p) => [
    group("translate(0)", box(p.blue, 5, 5, 27, 27, 5), line("M12 13.5H25M12 19.5H25M12 25.5H19", p.paper.shine, 3)),
    group("translate(0)", box(p.sky, 32, 5, 27, 27, 5), dot(40.5, 13.5, 3.4, p.gold.base), path("M33.4 27L43 18.5L49 23.5L52 21L57.6 25.5V27Q57.6 30.6 54 30.6H37Q33.4 30.6 33.4 27Z", p.green.base)),
    group("translate(0)", box(p.violet, 18.5, 32, 27, 27, 5), line("M25.5 43V48M32 39V52M38.5 43V48", p.paper.shine, 3.4)),
  ]),
  finetuning: icon("Fine-tuning", "spring", (p) => [
    cube(p.violet, 25, 25, 21),
    group("translate(0)", pearl(47, 47, 13.5, p.slate), line("M47 46V38.5", p.gold.base, 4.6)),
  ]),
};
