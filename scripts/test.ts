import assert from "node:assert/strict";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { icons, logos } from "../packages/icons/src/gallery";
import { styleNames } from "../packages/icons/src/illustrated/styles";
import { loaders } from "../packages/loaders/src/gallery";
import { componentName } from "../packages/loaders/src/export/write";
import { icon, loader } from "./artwork";
import { iconName } from "./icon-names";
import { logoName, logoSlug } from "./logo-names";
import { SaveButton } from "../examples/save-button";

type Item = ComponentType<{ size?: number | string; ref?: unknown }>;
const names = (mod: object) => Object.keys(mod).sort();
function check(item: Item, tag: RegExp, name: string) {
  const html = renderToStaticMarkup(createElement(item, { size: 40 }));
  assert.ok(tag.test(html) && html.includes('role="img"'), "Wrong markup in " + name);
  assert.ok(!/\b(NaN|Infinity)\b/.test(html.replace(/aria-label="[^"]*"/g, "")), "Bad number in " + name);
}

// Every style has the same names, from its index and from a file for each icon.
const iconSlugs = Object.keys(icons).sort();
const iconNames = iconSlugs.map(iconName);
assert.equal(new Set(iconNames).size, iconSlugs.length);
const load = async (path: string): Promise<Record<string, Item>> => import(path);
const root = await load("sickui-icons");
for (const style of styleNames) {
  const mod = await load("sickui-icons/" + style);
  assert.deepEqual(names(mod), [...iconNames].sort());
  if (style === "glossy") for (const name of iconNames) assert.equal(root[name], mod[name]);
  for (const slug of iconSlugs) check(mod[iconName(slug)], new RegExp(style === "pixel" ? `<svg [^>]*data-pixel="${slug}"` : `<svg [^>]*data-drawing="${style}-${slug}"`), style + " " + slug);
  const one = await load("sickui-icons/" + style + "/arrowupright");
  assert.equal(one.ArrowUpRightIcon, mod.ArrowUpRightIcon);
}
assert.deepEqual(names(root), [...iconNames].sort());
assert.match(renderToStaticMarkup(createElement(root.HeartIcon, { size: "1em" })), /width="1em" height="1em"/);
console.log("Rendered", iconSlugs.length, "icons in", styleNames.length, "styles");

const logoIds = Object.keys(logos).sort();
const logoNames = logoIds.map(logoName).sort();
assert.equal(new Set(logoNames).size, logoIds.length);
assert.deepEqual(names(await load("sickui-logos")), logoNames);
for (const style of styleNames) {
  const mod = await load("sickui-logos/" + style);
  assert.deepEqual(names(mod), logoNames);
  for (const id of logoIds) check(mod[logoName(id)], new RegExp(style === "pixel" ? `<svg [^>]*data-pixel="${id}"` : `<svg [^>]*data-drawing="${style}-${id}"`), style + " " + id);
}
const github = await load("sickui-logos/sticker/" + logoSlug("githublogo"));
assert.ok(github.GitHubLogo);
console.log("Rendered", logoIds.length, "logos in", styleNames.length, "styles");

const loaderSlugs = Object.keys(loaders).sort();
const all = await load("sickui-loaders");
assert.deepEqual(names(all), loaderSlugs.map((slug) => componentName(loaders[slug])).sort());
for (const slug of loaderSlugs) {
  const name = componentName(loaders[slug]);
  const one = await load("sickui-loaders/" + slug);
  assert.equal(one[name], all[name]);
  check(all[name], /<canvas /, slug);
}
await assert.rejects(import("sickui-loaders/engine/play" as string));
console.log("Rendered", loaderSlugs.length, "loaders");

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
