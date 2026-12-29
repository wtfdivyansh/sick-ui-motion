import assert from "node:assert/strict";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { galleryIcons } from "../packages/icons/src/gallery";
import { styleNames } from "../packages/icons/src/illustrated/styles";
import { loaders } from "../packages/loaders/src/gallery";
import { icon, loader } from "./artwork";
import { SaveButton } from "../examples/save-button";

for (const kind of ["icons", "loaders"]) {
  const mod = await import("@sickui/" + kind);
  const rows: { slug: string; component: string }[] = JSON.parse(readFileSync("registry/" + kind + ".json", "utf8"));
  const keys = Object.keys(kind === "icons" ? galleryIcons : loaders);
  assert.deepEqual(rows.map(row => row.slug), keys.sort());
  assert.equal(new Set(rows.map(row => row.component)).size, rows.length);
  for (const { slug, component } of rows) {
    const item = await import("@sickui/" + kind + "/" + slug);
    assert.equal(typeof item[component], "function", slug);
    assert.equal(item[component], mod[component]);
    const html = renderToStaticMarkup(createElement(item[component] as ComponentType<{ size: number }>, { size: 40 }));
    assert.match(html, kind === "icons" ? /<svg / : /<canvas /, slug);
    assert.match(html, /role="img"/, slug);
    assert.doesNotMatch(html.replace(/aria-label="[^"]*"/g, ""), /\b(NaN|Infinity)\b/, slug);
  }
  console.log("Rendered", rows.length, kind, "in React");
}
assert.throws(() => icon("../bad"));
assert.throws(() => loader("constructor"));
for (const saving of [true, false]) {
  const html = renderToStaticMarkup(createElement(SaveButton, { saving, onSave: () => {} }));
  assert.match(html, saving ? /<canvas / : /<svg /);
}
for (const style of styleNames) {
  for (const format of ["svg", "html", "react"] as const) {
    for (const animated of [false, true]) {
      const text = icon("heart", { style, format, animated, outlined: true });
      assert.match(text, /<svg /);
      assert.doesNotMatch(text, /\b(NaN|Infinity)\b/);
    }
  }
}
assert.match(loader("breathe", "html"), /<script type="module">/);
console.log("Styles, formats, animation options and example passed");
