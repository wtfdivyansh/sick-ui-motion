import { AROUND, RING, arrow, whole } from "./loops";
import { box, form, icon, tube, group, pearl, line, rect, dot } from "./parts";

/** Playing, recording, listening. */
export const sounds = {
  volumeup: icon("Volume up", "shake", (p) => [
    box(p.slate, 3, 21, 19, 22, 5),
    form(p.blue, "M14 21L27 10Q32 6 32 12V52Q32 58 27 54L14 43Z", "M19 23L27 16V33"),
    tube(p.sky, "M41 23.5Q47 32 41 40.5", 7),
    tube(p.sky, "M50 14.5Q62 32 50 49.5", 7),
  ]),
  repeat: icon("Repeat", "shake", (p) => [
    arrow(p.blue, "M9 30V26Q9 17 18 17H54", 6.4),
    arrow(p.blue, "M45.5 8L54.5 17L45.5 26", 6.4),
    arrow(p.violet, "M55 34V38Q55 47 46 47H10", 6.4),
    arrow(p.violet, "M18.5 38L9.5 47L18.5 56", 6.4),
  ]),
  shuffle: icon("Shuffle", "shake", (p) => [
    group("translate(0)", tube(p.violet, "M6 46.5H13C27 46.5 31 17.5 45 17.5H48", 9), form(p.violet, "M47 9Q47 5 50.5 7L60 15Q63 17.5 60 20L50.5 28Q47 30 47 26Z")),
    group("translate(0)", tube(p.blue, "M6 17.5H13C27 17.5 31 46.5 45 46.5H48", 9), form(p.blue, "M47 38Q47 34 50.5 36L60 44Q63 46.5 60 49L50.5 57Q47 59 47 55Z")),
  ]),
  nextstep: icon("Next step", "nod", (p) => [
    box(p.violet, 7, 10, 11.5, 44, 5.5),
    form(p.blue, "M25 14Q25 8 30.5 11L55 27.5Q60 32 55 36.5L30.5 53Q25 56 25 50Z", "M29.5 17V34"),
  ]),
  skipahead: icon("Skip ahead", "spring", (p) => [
    group("translate(0)", whole(arrow(p.blue, AROUND, RING))),
    form(p.violet, "M27.2 27.1Q27.2 24.3 29.7 25.7L40 31.7Q42 33 40 34.3L29.7 40.3Q27.2 41.7 27.2 38.9Z"),
  ]),
  bellringing: icon("Bell ringing", "sway", (p) => [
    pearl(32, 51, 6.6, p.red),
    group("translate(0)", form(p.gold, "M14.5 46Q19.5 40 19 28Q19 16 28 13.5Q32 6 36 13.5Q45 16 45 28Q44.5 40 49.5 46Q50.5 49.5 47 49.5H17Q13.5 49.5 14.5 46Z", "M24 28Q24 20.5 29 18.5")),
    tube(p.blue, "M12.5 11.5Q6 18.5 6.5 28", 6.4),
    tube(p.blue, "M51.5 11.5Q58 18.5 57.5 28", 6.4),
  ]),
  playlist: icon("Playlist", "nod", (p) => [
    tube(p.blue, "M32 13H57", 7.6),
    tube(p.blue, "M32 32H57", 7.6),
    tube(p.blue, "M32 51H57", 7.6),
    form(p.violet, "M7 7.6Q7 4.8 9.4 6.2L18.6 11.6Q20.4 13 18.6 14.4L9.4 19.8Q7 21.2 7 18.4Z"),
  ]),
  record: icon("Record", "stamp", (p) => [tube(p.slate, "M32 9C44.7 9 55 19.3 55 32C55 44.7 44.7 55 32 55C19.3 55 9 44.7 9 32C9 19.3 19.3 9 32 9", 8.5), pearl(32, 32, 14.5, p.red)]),
  rewind: icon("Rewind", "nod", (p) => [
    form(p.blue, "M30 13Q30 8.5 26 11.6L6 28.6Q2.5 32 6 35.4L26 52.4Q30 55.5 30 51Z", "M25.5 17.5L11.5 29.4"),
    form(p.blue, "M58 13Q58 8.5 54 11.6L34 28.6Q30.5 32 34 35.4L54 52.4Q58 55.5 58 51Z", "M53.5 17.5L39.5 29.4"),
  ]),
  captions: icon("Captions", "nod", (p) => [
    box(p.slate, 4, 11, 56, 42, 8),
    group("translate(0)", line("M14 29H22", p.paper.base, 5), line("M31 29H50", p.paper.base, 5)),
    group("translate(0)", line("M14 41H33", p.gold.base, 5), line("M42 41H50", p.gold.base, 5)),
  ]),
  playonscreen: icon("Play on screen", "nod", (p) => [
    tube(p.slate, "M32 46V56M20 57H44", 7),
    group("translate(0)", box(p.slate, 4, 6, 56, 41, 7), rect(9, 11, 46, 31, 3.5, p.sky.base, p.slate.line, 1.8)),
    form(p.violet, "M25 18Q25 14.4 28.2 16.2L42.4 24.4Q45 26.5 42.4 28.6L28.2 36.8Q25 38.6 25 35Z"),
  ]),
  speakerlow: icon("Speaker low", "nod", (p) => [
    box(p.slate, 7, 22, 16, 20, 5),
    form(p.blue, "M18 22L31 10.5Q36 7 36 13V51Q36 57 31 53.5L18 42Z", "M23 25L31 17.5V34"),
    tube(p.violet, "M45.5 23.5Q51.5 32 45.5 40.5", 7.5),
  ]),
  voicemode: icon("Voice mode", "spring", (p) => [
    group("translate(0)", dot(32, 32, 26.5, p.violet.line), dot(32, 32, 24.4, p.violet.base)),
    ...[7, 14, 10, 5].map((h, i) => line(`M${17 + 10 * i} ${32 - h + 2.4}V${32 + h - 2.4}`, p.paper.shine, 4.8)),
  ]),
};
