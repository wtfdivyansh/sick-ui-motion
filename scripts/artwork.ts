import { readFileSync } from "node:fs";
import { galleryIcons } from "../packages/icons/src/gallery";
import { colourOf } from "../packages/icons/src/own";
import { exportIcon, type IconExport } from "../packages/icons/src/pixel/export";
import { loaders } from "../packages/loaders/src/gallery";
import { loaderSource } from "../packages/loaders/src/export/bundle";
import { defaults, type LoaderSettings } from "../packages/loaders/src/export/settings";
import { writeLoader, type Format } from "../packages/loaders/src/export/write";

export const license = readFileSync(new URL("../LICENSE", import.meta.url), "utf8").trim();

export function icon(name: string, options: Partial<Omit<IconExport, "name">> = {}) {
  if (!Object.hasOwn(galleryIcons, name)) throw new Error("Unknown icon " + name);
  const style = options.style ?? "glossy";
  const palette = options.palette ?? colourOf(name, "own", style);
  const config: IconExport = { size: 32, animated: true, format: "react", ...options, style, palette, name };
  return notice(exportIcon(config), config.format);
}

const logoTerms = readFileSync(new URL("../packages/logos/LICENSE", import.meta.url), "utf8").trim();

export const logo = (id: string, component: string) =>
  icon(id).replace(license, logoTerms).replace(/export function \w+/, "export function " + component);

export function loader(slug: string, format: Format = "react", settings: Partial<LoaderSettings> = {}) {
  if (!Object.hasOwn(loaders, slug)) throw new Error("Unknown loader " + slug);
  const entry = loaders[slug];
  return notice(writeLoader(entry, { ...defaults, ...settings }, format, loaderSource(entry.id)), format);
}

function notice(content: string, format: IconExport["format"]) {
  if (format !== "react") return "<!--\n" + license + "\n-->\n" + content;
  const source = content.startsWith('"use client"') ? content : '"use client";\n\n' + content;
  // shadcn rewrites directives and imports. Attach the notice to the exported function.
  return source.replace("export function ", "/*!\n" + license + "\n*/\nexport function ");
}
