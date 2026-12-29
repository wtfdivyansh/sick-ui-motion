import { group, line, oval, path, type Drawing } from "./drawing";
import type { Inks } from "./ink";
import { box, dot, form, heart, pearl, rect, tube } from "./parts";

/** A letter half out of its envelope, which is shut with a heart. */
function envelope({ rose, paper, sky, gold }: Inks) {
  return [
    group(
      "translate(0)",
      form(sky, "M6 28Q6 24 10 24H54Q58 24 58 28V50H6Z"),
      group(
        "translate(0)",
        box(paper, 12, 6, 40, 42, 5),
        line("M19 15H31M19 22H28", paper.line, 3.2),
        rect(37, 12, 9, 11, 1.6, gold.base, gold.line, 2)
      ),
      form(sky, "M6 28.6L29 44Q32 46 35 44L58 28.6V51Q58 58 51 58H13Q6 58 6 51Z", "M10.4 50V37"),
      group("translate(32 45) scale(.42) translate(-32 -34)", heart(rose))
    ),
  ];
}

function alerts({ gold, red }: Inks) {
  return [
    group(
      "translate(0)",
      pearl(32, 53, 6.8, red),
      group(
        "translate(0)",
        box(red, 26.6, 5, 10.8, 13, 5),
        form(gold, "M13.5 45Q18.5 39 18 28Q18 11.5 32 11.5Q46 11.5 46 28Q45.5 39 50.5 45Q52.4 51 47 51H17Q11.6 51 13.5 45Z", "M23.6 29Q23.4 19.4 29.4 17.4"),
        line("M17 44.4H47", gold.shade, 3.4)
      )
    ),
    tube(red, "M13 21L6.4 18M17 12L12 6.6", 6.4),
    tube(red, "M51 21L57.6 18M47 12L52 6.6", 6.4),
  ];
}

function folder({ blue, paper, gold }: Inks) {
  return [
    form(blue, "M7 18Q7 11 14 11H23Q26 11 28 13.5L30 16Q31.5 18 34.5 18H50Q57 18 57 25V46H7Z", "M12 17Q13 15.5 15 15.5H21"),
    group("translate(0)", box(gold, 17, 15, 34, 32, 4)),
    group("translate(0)", box(paper, 12, 20, 40, 28, 4), line("M19 26.5H36", blue.base, 2.8)),
    form(
      blue,
      "M4.5 36Q4 31 9 31H55Q60 31 59.5 36L58 49Q57.4 55 51.5 55H12.5Q6.6 55 6 49Z",
      "M10 35.6H30",
      "M6 47Q7 50.5 12.5 50.5H51.5Q57 50.5 58 47Q57.6 54 51.5 54H12.5Q6.6 54 6 47"
    ),
  ];
}

function magnifier({ rose, violet, gold, sky, paper }: Inks) {
  return [
    group(
      "translate(0)",
      tube(rose, "M38 38L54 54", 12.6),
      tube(gold, "M38.4 38.4L41.6 41.6", 12.6),
      oval(26, 26, 18.4, 18.4, sky.light, violet.line, 9.4),
      oval(26, 26, 18.4, 18.4, "none", violet.base, 4.6),
      line("M18.6 25Q19.4 19.4 25 18.6", paper.shine, 3)
    ),
    tube(gold, "M48.6 12.6L52.6 6.4M53 21L59.4 18.4", 7.4),
  ];
}

function photo({ sky, rose, gold, paper, slate, blue }: Inks) {
  return [
    group(
      "translate(0)",
      box(rose, 9, 14, 12, 12, 3.4),
      form(sky, "M22 22L25 14.6Q26.2 12 29 12H39Q41.8 12 43 14.6L46 22Z"),
      group("translate(0)", box(sky, 4, 19, 56, 38, 8)),
      path("M5.4 32H58.6V43H5.4Z", rose.base),
      dot(51, 26, 2.8, gold.light),
      group("translate(0)", pearl(32, 38, 15, paper), oval(32, 38, 9.4, 9.4, blue.base, slate.line, 3), dot(32, 38, 4.4, slate.line), dot(28.8, 34.4, 2.4, blue.shine))
    ),
    tube(gold, "M49 12.6L52 6.4M55 16L60 12.4", 7.2),
  ];
}

export const marker = {
  envelope: { label: "Envelope", draw: envelope },
  alerts: { label: "Alerts", draw: alerts },
  directory: { label: "Folder", draw: folder },
  magnify: { label: "Find", draw: magnifier },
  photo: { label: "Photo", draw: photo },
} satisfies Record<string, Drawing>;
