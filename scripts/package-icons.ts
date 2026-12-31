import { execFile } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { transformSync } from "esbuild";
import { galleryIcons, icons, logos } from "../packages/icons/src/gallery";
import { styleNames, type IconStyle } from "../packages/icons/src/illustrated/styles";
import { colourOf } from "../packages/icons/src/own";
import { exportIcon } from "../packages/icons/src/pixel/export";
import { iconName } from "./icon-names";
import { logoName, logoSlug } from "./logo-names";

// Writes the dist of packages/icons and packages/logos: a folder for each style, with one file for each icon and an index of them all.
const kinds = {
  icons: { ids: Object.keys(icons).sort(), slugOf: (id: string) => id, nameOf: iconName },
  logos: { ids: Object.keys(logos).sort(), slugOf: logoSlug, nameOf: logoName },
};
type Kind = keyof typeof kinds;
const lines = (rows: string[]) => rows.join("\n") + "\n";

function writeStyle(kind: Kind, style: IconStyle) {
  const { ids, slugOf, nameOf } = kinds[kind];
  const dist = `packages/${kind}/dist`;
  mkdirSync(dist + "/" + style, { recursive: true });
  for (const id of ids) {
    const name = nameOf(id);
    const source = exportIcon({ name: id, style, palette: colourOf(id, "own", style), size: 32, format: "react", animated: true });
    const swap = (text: string, from: string | RegExp, to: string) => {
      if (text.split(from).length !== 2) throw new Error("Unexpected source for " + style + " " + id);
      return text.replace(from, () => to);
    };
    let code = swap(source, /export function \w+\([^)]*\) \{/, `export const ${name} = forwardRef(function ${name}({ size = 32, ...props }, ref) {`);
    code = swap(code, "{...props}>", "ref={ref} {...props}>");
    code = swap(code, /\n\}\n$/, "\n});\n");
    code = swap(code, /import .* from "react";/, `import { forwardRef${code.includes("useId()") ? ", useId" : ""} } from "react";`);
    writeFileSync(`${dist}/${style}/${slugOf(id)}.js`, transformSync(code, { loader: "jsx", jsx: "automatic", format: "esm", target: "es2022", minifyWhitespace: true }).code.replace(`${name}=forwardRef(`, `${name}=/* @__PURE__ */forwardRef(`));
  }
  writeFileSync(`${dist}/${style}/index.js`, lines(ids.map((id) => `export * from "./${slugOf(id)}.js";`)));
  writeFileSync(`${dist}/${style}/index.d.ts`, 'export * from "../types/index.js";\n');
}

function writeTypes(kind: Kind) {
  const { ids, slugOf, nameOf } = kinds[kind];
  const dist = `packages/${kind}/dist`;
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist + "/types", { recursive: true });
  writeFileSync(dist + "/types/icon.d.ts", `import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";
export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  /** Width and height, in pixels or any CSS length. 32 unless you say otherwise. */
  size?: number | string;
};
export type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;
`);
  for (const id of ids)
    writeFileSync(`${dist}/types/${slugOf(id)}.d.ts`, `import type { Icon } from "./icon.js";\n/** ${galleryIcons[id].label.replaceAll("*/", "")} */\nexport declare const ${nameOf(id)}: Icon;\n`);
  writeFileSync(dist + "/types/index.d.ts", lines(['export type { Icon, IconProps } from "./icon.js";', ...ids.map((id) => `export * from "./${slugOf(id)}.js";`)]));
  writeFileSync(dist + "/index.js", 'export * from "./glossy/index.js";\n');
  writeFileSync(dist + "/index.d.ts", 'export * from "./types/index.js";\n');
}

const [kind, style] = process.argv.slice(2) as [Kind | undefined, IconStyle | undefined];
if (kind && style) writeStyle(kind, style);
else {
  const all = Object.keys(kinds) as Kind[];
  all.forEach(writeTypes);
  const queue = all.flatMap((kind) => styleNames.map((style) => [kind, style]));
  const run = promisify(execFile);
  await Promise.all(Array.from({ length: Math.max(1, Math.min(5, availableParallelism() >> 1)) }, async () => {
    for (let next = queue.pop(); next; next = queue.pop()) await run(process.execPath, ["--import", "tsx", fileURLToPath(import.meta.url), ...next]);
  }));
  for (const kind of all) console.log("Packaged", kinds[kind].ids.length, kind, "in", styleNames.length, "styles");
}
