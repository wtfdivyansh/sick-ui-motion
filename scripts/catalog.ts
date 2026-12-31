import { readFileSync, writeFileSync } from "node:fs";
import { loaders, kinds } from "../packages/loaders/src/gallery";
import { iconName } from "./icon-names";

for (const kind of ["icons", "logos", "loaders"] as const) {
  const rows: { title: string; slug: string; component: string; file: string }[] =
    JSON.parse(readFileSync("registry/" + kind + ".json", "utf8"));
  const heading = { icons: "Icons", logos: "Logos", loaders: "Loaders" }[kind];
  const lines = ["# " + heading, "", "Search this page by name. Each link opens the shadcn item for that component. [Installation instructions](../../README.md#install-one-component)" + (kind === "logos" ? " · The logos are trademarks of their owners. [Terms](LICENSE)" : ""), "",
    "| Name | Slug | React package export | " + (kind === "loaders" ? "Family |" : " "),
    "| --- | --- | --- |" + (kind === "loaders" ? " --- |" : "")];
  for (const { title, slug, component, file } of rows) {
    const group = kind === "loaders" ? " " + kinds[loaders[slug].kind].name + " |" : "";
    lines.push("| [" + title + "](../../registry/" + file + ") | `" + slug + "` | `" + (kind === "icons" ? iconName(slug) : component) + "` |" + group);
  }
  writeFileSync("packages/" + kind + "/CATALOG.md", lines.map(line => line.trimEnd()).join("\n") + "\n");
}
