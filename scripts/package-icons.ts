import { execFile } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { transformSync } from "esbuild";
import { galleryIcons } from "../packages/icons/src/gallery";
import { styleNames, type IconStyle } from "../packages/icons/src/illustrated/styles";
import { colourOf } from "../packages/icons/src/own";
import { exportIcon } from "../packages/icons/src/pixel/export";
import { iconName } from "./icon-names";

// Writes packages/icons/dist: a folder for each style, with one file for each icon and an index of them all.
const dist = "packages/icons/dist";
const slugs = Object.keys(galleryIcons).sort();
const lines = (rows: string[]) => rows.join("\n") + "\n";

function writeStyle(style: IconStyle) {
  mkdirSync(dist + "/" + style, { recursive: true });
  for (const slug of slugs) {
    const name = iconName(slug);
    const source = exportIcon({ name: slug, style, palette: colourOf(slug, "own", style), size: 32, format: "react", animated: true });
    const swap = (text: string, from: string | RegExp, to: string) => {
      if (text.split(from).length !== 2) throw new Error("Unexpected source for " + style + " " + slug);
      return text.replace(from, () => to);
    };
    let code = swap(source, /export function \w+\([^)]*\) \{/, `export const ${name} = forwardRef(function ${name}({ size = 32, ...props }, ref) {`);
    code = swap(code, "{...props}>", "ref={ref} {...props}>");
    code = swap(code, /\n\}\n$/, "\n});\n");
    code = swap(code, /import .* from "react";/, `import { forwardRef${code.includes("useId()") ? ", useId" : ""} } from "react";`);
    writeFileSync(`${dist}/${style}/${slug}.js`, transformSync(code, { loader: "jsx", jsx: "automatic", format: "esm", target: "es2022", minifyWhitespace: true }).code.replace(`${name}=forwardRef(`, `${name}=/* @__PURE__ */forwardRef(`));
  }
  writeFileSync(`${dist}/${style}/index.js`, lines(slugs.map((slug) => `export * from "./${slug}.js";`)));
  writeFileSync(`${dist}/${style}/index.d.ts`, 'export * from "../types/index.js";\n');
}

const style = process.argv[2] as IconStyle | undefined;
if (style) writeStyle(style);
else {
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist + "/types", { recursive: true });
  writeFileSync(dist + "/types/icon.d.ts", `import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";
export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  /** Width and height, in pixels or any CSS length. 32 unless you say otherwise. */
  size?: number | string;
};
export type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;
`);
  for (const slug of slugs)
    writeFileSync(`${dist}/types/${slug}.d.ts`, `import type { Icon } from "./icon.js";\n/** ${galleryIcons[slug].label.replaceAll("*/", "")} */\nexport declare const ${iconName(slug)}: Icon;\n`);
  writeFileSync(dist + "/types/index.d.ts", lines(['export type { Icon, IconProps } from "./icon.js";', ...slugs.map((slug) => `export * from "./${slug}.js";`)]));
  writeFileSync(dist + "/index.js", 'export * from "./glossy/index.js";\n');
  writeFileSync(dist + "/index.d.ts", 'export * from "./types/index.js";\n');

  const queue: string[] = [...styleNames];
  const run = promisify(execFile);
  await Promise.all(Array.from({ length: Math.max(1, Math.min(5, availableParallelism() >> 1)) }, async () => {
    for (let next = queue.pop(); next; next = queue.pop()) await run(process.execPath, ["--import", "tsx", fileURLToPath(import.meta.url), next]);
  }));
  console.log("Packaged", slugs.length, "icons in", styleNames.length, "styles");
}
