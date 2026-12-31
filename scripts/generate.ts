import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { icons, logos } from "../packages/icons/src/gallery";
import { loaders } from "../packages/loaders/src/gallery";
import { icon, loader, logo } from "./artwork";
import { logoName, logoSlug, logoTitle } from "./logo-names";

const catalogs = {
  icons: { slugs: Object.keys(icons), title: (slug: string) => icons[slug].label, write: icon, prefix: "icon-" },
  logos: { slugs: Object.keys(logos).map(logoSlug), title: (slug: string) => logoTitle(slug + "logo"), write: (slug: string) => logo(slug + "logo", logoName(slug + "logo")), prefix: "logo-" },
  loaders: { slugs: Object.keys(loaders), title: (slug: string) => loaders[slug].name, write: loader, prefix: "loader-" },
};
const json = (file: string, data: unknown) => writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
for (const kind of ["icons", "logos", "loaders"] as const) {
  const { slugs, title: titleOf, write, prefix } = catalogs[kind];
  const base = "packages/" + kind;
  const dir = base + "/generated";
  const registry = "registry/" + kind;
  for (const path of [dir, registry]) rmSync(path, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  mkdirSync(registry, { recursive: true });
  // the logos have terms of their own
  if (kind !== "logos") copyFileSync("LICENSE", base + "/LICENSE");
  const index: string[] = [];
  const catalog = [];
  for (const slug of slugs.sort()) {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid slug " + slug);
    const title = titleOf(slug);
    const content = write(slug);
    const component = content.match(/export function (\w+)\(/)?.[1];
    if (!component) throw new Error("Missing export for " + slug);
    const name = prefix + slug;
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
