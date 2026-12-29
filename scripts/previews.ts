import { writeFileSync } from "node:fs";
import { icon } from "./artwork";
import { styleNames } from "../packages/icons/src/illustrated/styles";

const samples = ["camera", "mic", "heart", "pencil", "bike", "lamp", "bell", "clock", "mail", "star"];
for (const [i, style] of styleNames.entries()) {
  const svg = icon(samples[i], { style, format: "svg", size: 80 });
  writeFileSync("assets/" + style + ".svg", svg);
}
