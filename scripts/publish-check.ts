import { strict as assert } from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import { icons, logos } from "../packages/icons/src/gallery";
import { loaders } from "../packages/loaders/src/gallery";
import { brands } from "./brands";
import { license } from "./artwork";
import { logoSlug } from "./logo-names";

const requested = process.argv.slice(2);
const catalogs = { icons: Object.keys(icons), logos: Object.keys(logos).map(logoSlug), loaders: Object.keys(loaders) };
const prefixes = { icons: "icon-", logos: "logo-", loaders: "loader-" };
const found = new Set<string>();
if (!requested.length || requested.includes("--all") || requested.includes("brands")) {
  await brands();
  found.add("brands");
}
for (const kind of ["icons", "logos", "loaders"] as const) {
  const slugs = catalogs[kind].sort();
  assert.deepEqual(readdirSync("registry/" + kind).sort(), slugs.map(slug => slug + ".json").sort());
  let count = 0;
  for (const slug of slugs) {
    const prefix = prefixes[kind];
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
    // marks stay out of our own packages, and their files say whose they are
    assert.ok(!slug.endsWith("logo"));
    assert.equal(file.content.includes("trademarks of their owners"), kind === "logos");
    count++;
  }
  if (count) console.log("Verified", count, "self-contained", kind);
}
for (const name of requested) assert.ok(found.has(name), "Unknown item " + name);
