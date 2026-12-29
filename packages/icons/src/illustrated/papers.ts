import { icon, line, form, group, box, dot, path, badge, plus, tube, oval, gear, rect, pencil, pearl } from "./parts";
import { page } from "./utilities";

/** Files with something on them, and folders with something in them. */
export const papers = {
  codefile: icon("Code file", "stamp", (p) => [
    ...page(p),
    line("M25 31L17.5 39L25 47", p.violet.line, 4.4),
    line("M38.5 31L46 39L38.5 47", p.violet.line, 4.4),
    line("M34.5 29L29 49", p.blue.shade, 4.4),
  ]),
  downloadfile: icon("Download file", "lift", (p) => [
    ...page(p),
    form(p.green, "M29 52Q31.5 54.5 34 52L42 43.5Q44 39.5 40 39.5H36V29.5Q36 26 32.5 26H30.5Q27 26 27 29.5V39.5H23Q19 39.5 21 43.5Z"),
  ]),
  imagefile: icon("Image file", "stamp", (p) => [
    ...page(p),
    group("translate(0)", box(p.sky, 16.5, 26, 30, 25, 4), dot(39, 32.5, 3, p.gold.base), path("M18 47L25.5 37.5Q27 36 28.5 37.5L33 42.5L36 39.5Q37.5 38 39 39.5L45 46.5Q45 49 43 49H20Q18 49 18 47Z", p.green.base)),
  ]),
  addimage: icon("Add image", "stamp", (p) => [
    box(p.sky, 5, 9, 50, 42, 7),
    dot(39.5, 21, 5, p.gold.base),
    path("M8.5 45L20.5 28.5Q23 25.5 25.5 28.5L38 45.5Q38 47.8 35 47.8H11Q8 47.8 8.5 45Z", p.green.base),
    path("M27 46L36.5 35Q39 32.5 41.5 35L51 45.5Q51 47.8 48 47.8H29Q27 47.8 27 46Z", p.green.shade),
    badge(p.violet, 48.5, 47.5, plus),
  ]),
  findinfile: icon("Find in file", "sway", (p) => [
    ...page(p),
    line("M18.5 23H31M18.5 31.5H44M18.5 40H34", p.slate.shade, 3.2),
    group("translate(0)", tube(p.slate, "M47 50L56 59", 7.5), oval(39, 42, 11, 11, p.sky.light, p.blue.line, 4), line("M33 39Q34.5 35.5 38 35", p.sky.shine, 2.4)),
  ]),
  configfile: icon("Config file", "nod", (p) => [...page(p), line("M18.5 23H31", p.slate.shade, 3.2), gear(p.violet, 32, 40.5, 14)]),
  uploadfile: icon("Upload file", "lift", (p) => [
    ...page(p),
    form(p.blue, "M29 28Q31.5 25.5 34 28L42 36.5Q44 40.5 40 40.5H36V50.5Q36 54 32.5 54H30.5Q27 54 27 50.5V40.5H23Q19 40.5 21 36.5Z"),
  ]),
  clipboardcheck: icon("Clipboard check", "sway", (p) => [
    box(p.gold, 10, 9, 44, 50, 7),
    rect(15.5, 15, 33, 38.5, 3, p.paper.base, p.paper.line, 2),
    line("M22.5 35.5L29.5 42.5L42 27.5", p.green.shade, 6),
    box(p.slate, 21, 4, 22, 11, 4.5),
  ]),
  editfile: icon("Edit file", "sway", (p) => [
    ...page(p),
    line("M18.5 23H31", p.slate.shade, 3.2),
    line("M18.5 33H36", p.slate.shade, 3.2),
    line("M18.5 46H33", p.blue.shade, 3.6),
    group("translate(2.5 0.5) scale(.98)", pencil(p)),
  ]),
  movetofolder: icon("Move to folder", "nod", (p) => [
    form(p.gold, "M5 17Q5 11 11 11H22Q25 11 27 14L29.5 17.5H53Q59 17.5 59 23.5V46H5Z"),
    box(p.gold, 5, 24, 54, 32, 6.5),
    form(p.blue, "M20 36H32V31.5Q32 27.5 35.5 29.8L46 37.6Q48.5 40 46 42.4L35.5 50.2Q32 52.5 32 48.5V44H20Q16.5 44 16.5 40Q16.5 36 20 36Z"),
  ]),
  audiofile: icon("Audio file", "stamp", (p) => [
    ...page(p),
    group("translate(0)", line("M27 45.5V29.5L41.5 26.5V42", p.violet.line, 4), line("M27 33L41.5 30", p.violet.line, 4), pearl(23.8, 46, 5.2, p.violet), pearl(38.3, 42.6, 5.2, p.violet)),
  ]),
  videofile: icon("Video file", "stamp", (p) => [
    ...page(p),
    group("translate(0)", form(p.violet, "M35 37L43.5 31.6Q46 30.5 46 33V46Q46 48.5 43.5 47.4L35 42Z"), box(p.violet, 16.5, 29.5, 21, 20, 5), dot(23.5, 36, 2.3, p.violet.shine)),
  ]),
  brokenimage: icon("Broken image", "shake", (p) => [
    group("translate(0)", form(p.sky, "M12 8H31L25.5 20L35 31L26.5 42L32 53H12Q6 53 6 47V14Q6 8 12 8Z", "M10.5 20V16Q10.5 12.5 14 12.5"), path("M7.4 44L15 34.5Q17 32.5 19 34.5L26.5 42L31 51.6H12Q7.4 51.6 7.4 47Z", p.green.base)),
    group("translate(0)", form(p.sky, "M37.5 11H52Q58 11 58 17V50Q58 56 52 56H39L33.5 45L42 34L32.5 23Z"), path("M34.6 45L40.5 37.6L46 42.5L49.5 39.5Q51 38.4 52.6 39.8L56.6 43.5V50Q56.6 54.6 52 54.6H39.6Z", p.green.base), dot(47.5, 23.5, 4.6, p.gold.base)),
  ]),
  unarchive: icon("Unarchive", "lift", (p) => [
    group("translate(0)", box(p.gold, 9, 18, 46, 38, 6)),
    path("M29.8 28.4Q32 26.2 34.2 28.4L41.6 36Q43.6 39.4 40 39.4H35.4V46.4Q35.4 49.6 32 49.6Q28.6 49.6 28.6 46.4V39.4H24Q20.4 39.4 22.4 36Z", p.gold.line),
    box(p.red, 4.5, 9, 55, 14, 5),
  ]),
  bookmarkadd: icon("Bookmark add", "stamp", (p) => [
    form(p.red, "M20 5H44Q50 5 50 11V54Q50 60 45.4 56.6L34.4 48.4Q32 46.8 29.6 48.4L18.6 56.6Q14 60 14 54V11Q14 5 20 5Z", "M18.5 20V13Q18.5 9.5 22 9.5"),
    line("M23 26.5H41M32 17.5V35.5", p.red.line, 5.6),
  ]),
  duplicate: icon("Duplicate", "stamp", (p) => [
    box(p.sky, 6, 6, 38, 38, 8),
    group("translate(0)", box(p.blue, 19, 19, 39, 39, 8), line("M29.5 38.5H47.5M38.5 29.5V47.5", p.blue.line, 5.4)),
  ]),
  unknownfile: icon("Unknown file", "sway", (p) => [
    ...page(p),
    line("M24 29.5Q24 22 31.5 22Q39.5 22 39.5 28.6Q39.5 32.6 35 35Q31.5 37 31.5 40", p.violet.shade, 5),
    dot(31.5, 48.5, 3.3, p.violet.shade),
  ]),
  approvedfile: icon("Approved file", "stamp", (p) => [
    ...page(p),
    line("M19 26H37M19 35H29", p.slate.shade, 3.2),
    group("translate(44 45)", path(Array.from({ length: 10 }, (_, i) => { const at = (deg: number, r: number) => `${(r * Math.sin((deg * Math.PI) / 180)).toFixed(1)} ${(-r * Math.cos((deg * Math.PI) / 180)).toFixed(1)}`; return `${i ? "" : `M${at(-18, 13)}`}Q${at(36 * i, 18.4)} ${at(36 * i + 18, 13)}`; }).join("") + "Z", p.green.base, p.green.line, 2.4), line("M-5.6 0.4L-1.6 4.4L6 -4.2", p.green.line, 4)),
  ]),
  filewarning: icon("File warning", "shake", (p) => [
    ...page(p),
    line("M19 26H37M19 35H28", p.slate.shade, 3.2),
    group("translate(0)", form(p.gold, "M41.4 31.5Q44 27.4 46.6 31.5L59 52.5Q61 57.5 56 57.5H32Q27 57.5 29 52.5Z"), line("M44 38.5V46", p.gold.line, 4), dot(44, 51.6, 2.3, p.gold.line)),
  ]),
  worddocument: icon("Word document", "scribble", (p) => [
    ...page(p),
    line("M19.5 25L24.5 39L31.5 27.5L38.5 39L43.5 25", p.blue.shade, 4.8),
    line("M19.5 48.5H43.5", p.slate.shade, 3.4),
  ]),
  searchfolder: icon("Search folder", "sway", (p) => [
    form(p.gold, "M5 24Q5 18 11 18H22Q25 18 27 20.5L28.5 22.5H53Q59 22.5 59 28.5V46H5Z"),
    group("translate(0)", tube(p.slate, "M38 24L52 39", 8.5), pearl(29, 16, 13, p.blue), dot(29, 16, 8.2, p.sky.light)),
    form(p.gold, "M5 41Q5 35.5 10.5 35.5H53.5Q59 35.5 59 41V52Q59 57.5 53.5 57.5H10.5Q5 57.5 5 52Z", "M12 40.5H30"),
  ]),
  deletefolder: icon("Delete folder", "stamp", (p) => [
    group("translate(0)", form(p.gold, "M4 19Q4 13 10 13H20Q23 13 25 16L27.5 19.5H50Q56 19.5 56 25.5V44H4Z"), box(p.gold, 4, 25, 52, 31, 6.5)),
    group("translate(0)", dot(47, 46, 13.6, p.red.line), dot(47, 46, 11.4, p.red.base), line("M42.5 41.5L51.5 50.5M51.5 41.5L42.5 50.5", p.red.line, 4)),
  ]),
  deletefile: icon("Delete file", "stamp", (p) => [
    group("translate(0)", ...page(p), line("M19 26H37M19 35H31", p.slate.shade, 3.2)),
    group("translate(0)", dot(45, 46, 13.6, p.red.line), dot(45, 46, 11.4, p.red.base), line("M40.5 41.5L49.5 50.5M49.5 41.5L40.5 50.5", p.red.line, 4)),
  ]),
  folders: icon("Folders", "nod", (p) => [
    form(p.blue, "M14 12Q14 6 20 6H29Q32 6 34 9L36.5 12.5H54Q60 12.5 60 18.5V37Q60 43 54 43H20Q14 43 14 37Z", "M19.5 18V13.5Q19.5 11 22 11"),
    form(p.gold, "M4 27Q4 21 10 21H19Q22 21 24 24L26.5 27.5H44Q50 27.5 50 33.5V51Q50 57 44 57H10Q4 57 4 51Z", "M9.5 34V28.5Q9.5 26 12 26"),
  ]),
  slidesfile: icon("Slides file", "nod", (p) => [
    ...page(p),
    group("translate(0)", box(p.gold, 16, 27, 31, 22, 4), rect(21, 38, 4.6, 7, 1.2, p.gold.line), rect(28.6, 34.5, 4.6, 10.5, 1.2, p.gold.line), rect(36.2, 31.5, 4.6, 13.5, 1.2, p.gold.line)),
  ]),
  folderupload: icon("Folder upload", "lift", (p) => [
    group("translate(0)", form(p.gold, "M5 17Q5 11 11 11H22Q25 11 27 14L29.5 17.5H53Q59 17.5 59 23.5V46H5Z"), box(p.gold, 5, 24, 54, 32, 6.5)),
    path("M29.8 28.4Q32 26.2 34.2 28.4L42.4 36.8Q44.4 40.2 40.8 40.2H35.6V47.6Q35.6 51 32 51Q28.4 51 28.4 47.6V40.2H23.2Q19.6 40.2 21.6 36.8Z", p.gold.line),
  ]),
  removefromlist: icon("Remove from list", "nod", (p) => [
    tube(p.blue, "M9 14H55", 8.5),
    tube(p.blue, "M9 30H55", 8.5),
    tube(p.sky, "M9 46H28", 8.5),
    group("translate(0)", line("M39.5 39.5L55.5 55.5M55.5 39.5L39.5 55.5", p.red.line, 9), line("M39.5 39.5L55.5 55.5M55.5 39.5L39.5 55.5", p.red.base, 4.6)),
  ]),
  deepresearch: icon("Deep research", "sway", (p) => [
    box(p.violet, 17, 4, 38, 46, 5),
    box(p.sky, 11, 8, 38, 46, 5),
    group("translate(0)", box(p.paper, 5, 12, 38, 46, 5), line("M12 21H34M12 39H22", p.slate.shade, 3.4), line("M12 30H34", p.gold.base, 5)),
    group("translate(0)", tube(p.gold, "M51 51L58 58", 8.5), oval(43, 43, 11.5, 11.5, "none", p.blue.line, 6), oval(43, 43, 11.5, 11.5, "none", p.blue.base, 3)),
  ]),
};
