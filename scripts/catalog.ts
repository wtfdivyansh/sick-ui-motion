import { readFileSync, writeFileSync } from "node:fs";
import { loaders, kinds } from "../packages/loaders/src/gallery";
import { iconName } from "./icon-names";

for (const kind of ["icons", "loaders"] as const) {
  const rows: { title: string; slug: string; component: string; file: string }[] =
    JSON.parse(readFileSync("registry/" + kind + ".json", "utf8"));
  const heading = kind === "icons" ? "Icons" : "Loaders";
  const lines = ["# " + heading, "", "Search this page by name. Each link opens the shadcn item for that component. [Installation instructions](../../README.md#install-one-component)", "",
    "| Name | Slug | React package export | " + (kind === "icons" ? " " : "Family |"),
    "| --- | --- | --- |" + (kind === "icons" ? "" : " --- |")];
  for (const { title, slug, component, file } of rows) {
    const group = kind === "loaders" ? " " + kinds[loaders[slug].kind].name + " |" : "";
    lines.push("| [" + title + "](../../registry/" + file + ") | `" + slug + "` | `" + (kind === "icons" ? iconName(slug) : component) + "` |" + group);
  }
  writeFileSync("packages/" + kind + "/CATALOG.md", lines.map(line => line.trimEnd()).join("\n") + "\n");
}
