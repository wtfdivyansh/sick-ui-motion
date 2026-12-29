import { strict as assert } from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import { galleryIcons } from "../packages/icons/src/gallery";
import { loaders } from "../packages/loaders/src/gallery";
import { brands } from "./brands";
import { license } from "./artwork";

const requested = process.argv.slice(2);
const catalogs = { icons: galleryIcons, loaders };
const found = new Set<string>();
if (!requested.length || requested.includes("--all") || requested.includes("brands")) {
  await brands();
  found.add("brands");
}
for (const kind of ["icons", "loaders"] as const) {
  const slugs = Object.keys(catalogs[kind]).sort();
  assert.deepEqual(readdirSync("registry/" + kind).sort(), slugs.map(slug => slug + ".json").sort());
  let count = 0;
  for (const slug of slugs) {
    const prefix = kind === "icons" ? "icon-" : "loader-";
    const name = prefix + slug;
    const matches = requested.filter(arg => [kind, name, slug, "--all"].includes(arg));
    if (requested.length && !matches.length) continue;
    for (const match of matches) found.add(match);
    const item = JSON.parse(readFileSync("registry/" + kind + "/" + slug + ".json", "utf8"));
    assert.equal(item.name, name);
    assert.equal(item.type, "registry:ui");
    assert.equal(item.files.length, 1);
    const [file] = item.files;
    assert.equal(file.target, "@ui/" + kind + "/" + name + ".tsx");
    assert.equal(file.content, readFileSync("packages/" + kind + "/generated/" + slug + ".tsx", "utf8"));
    assert.ok(file.content.includes(license));
    assert.match(file.content, /^"use client";/m);
    assert.doesNotMatch(file.content, /from ["'](?!react["'])|@\/|process\.env|\/Users\//);
    assert.ok(!slug.endsWith("logo"));
    count++;
  }
  if (count) console.log("Verified", count, "self-contained", kind);
}
for (const name of requested) assert.ok(found.has(name), "Unknown item " + name);
