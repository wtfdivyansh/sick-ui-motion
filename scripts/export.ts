import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { isStyle, styleNames } from "../packages/icons/src/illustrated/styles";
import { itemName, parseItem as parseIcon } from "../packages/icons/src/pixel/export";
import { isTone, paletteNames } from "../packages/icons/src/pixel/palettes";
import { isPalette } from "../packages/loaders/src/colours";
import { colourOf } from "../packages/icons/src/own";
import { parseItem as parseLoader } from "../packages/loaders/src/export/settings";
import { icon, loader } from "./artwork";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string" }, style: { type: "string" }, palette: { type: "string" },
    size: { type: "string" }, duration: { type: "string" }, outline: { type: "boolean" },
    still: { type: "boolean" }
  }
});
const [kind, slug] = positionals;
const output = values.out;
if (positionals.length !== 2 || !output || !/^[a-z0-9-]+$/.test(slug)) {
  throw new Error("Usage: npm run export -- icon heart --out heart.svg");
}
const ext = output.split(".").at(-1);
const format = ext === "tsx" ? "react" : ext;
let content: string;
if (kind === "icon") {
  if (format !== "react" && format !== "svg" && format !== "html") throw new Error("Choose .tsx, .svg or .html");
  if (values.duration) throw new Error("Duration applies to loaders only");
  const style = values.style ?? "glossy";
  if (!isStyle(style)) throw new Error("Choose " + styleNames.join(", "));
  const palette = !values.palette ? colourOf(slug, "own", style)
    : isTone(values.palette) ? values.palette : paletteNames.find(key => key === values.palette);
  if (!palette) throw new Error("Unknown palette, use a name or #rrggbb");
  const name = itemName({
    name: slug, style, format, size: Number(values.size ?? 32), animated: !values.still,
    outlined: values.outline, palette
  });
  const parsed = parseIcon(name + ".json");
  if (!parsed || parsed.name !== slug || parsed.style !== style || parsed.format !== format)
    throw new Error("Unknown icon, size or palette");
  content = icon(slug, parsed);
} else if (kind === "loader") {
  if (format !== "react" && format !== "html") throw new Error("Choose .tsx or .html");
  if (values.style || values.outline || values.still) throw new Error("Style, outline and still apply to icons only");
  if (values.palette && !isPalette(values.palette)) throw new Error("Unknown loader palette");
  const parts = [slug, "s" + (values.size ?? 64)];
  if (values.duration) parts.push("t" + values.duration);
  if (values.palette) parts.push(values.palette);
  const parsed = parseLoader(parts.join("_"));
  if (!parsed) throw new Error("Unknown loader or settings");
  content = loader(slug, format, parsed.settings);
} else throw new Error("Choose icon or loader");
writeFileSync(output, content, { flag: "wx" });
console.log("Wrote", output);
