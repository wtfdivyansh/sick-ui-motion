import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { galleryIcons } from "../packages/icons/src/gallery";
import { loaders } from "../packages/loaders/src/gallery";
import { icon, loader } from "./artwork";

const catalogs = { icons: galleryIcons, loaders };
const json = (file: string, data: unknown) => writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
for (const kind of ["icons", "loaders"] as const) {
  const base = "packages/" + kind;
  const dir = base + "/generated";
  const registry = "registry/" + kind;
  for (const path of [dir, base + "/dist", registry]) rmSync(path, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  mkdirSync(registry, { recursive: true });
  copyFileSync("LICENSE", base + "/LICENSE");
  const index: string[] = [];
  const catalog = [];
  for (const slug of Object.keys(catalogs[kind]).sort()) {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid slug " + slug);
    const isIcon = kind === "icons";
    const title = isIcon ? galleryIcons[slug].label : loaders[slug].name;
    const content = isIcon ? icon(slug) : loader(slug);
    const component = content.match(/export function (\w+)\(/)?.[1];
    if (!component) throw new Error("Missing export for " + slug);
    const name = (isIcon ? "icon-" : "loader-") + slug;
    const path = kind + "/" + name + ".tsx";
    writeFileSync(dir + "/" + slug + ".tsx", content);
    index.push('export * from "./' + slug + '.js";');
    catalog.push({ slug, title, component, file: kind + "/" + slug + ".json" });
    json(registry + "/" + slug + ".json", {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name, title, type: "registry:ui",
      files: [{ type: "registry:ui", path, target: "@ui/" + path, content }]
    });
  }
  writeFileSync(dir + "/index.ts", index.join("\n") + "\n");
  json("registry/" + kind + ".json", catalog);
  console.log("Generated", catalog.length, kind);
}
