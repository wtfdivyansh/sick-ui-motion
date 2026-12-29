import assert from "node:assert/strict";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const groups = { brands: "Companies and AI", apps: "Tools and applications", chains: "Web3", stack: "Development" };
type Base = { id: string; group: keyof typeof groups; label: string; source: string };
type Included = Base & {
  status: "included"; slug: string; author: string; credit: string; styles: string[];
  license: "MIT" | "CC-BY-3.0" | "CC-BY-4.0" | "CC0-1.0";
};
type Review = Included | (Base & { status: "restricted" | "unverified"; reason: string });
const read = (file: string) => readFileSync("brands/" + file, "utf8");
const entries: Review[] = JSON.parse(read("catalog.json"));
const included = entries.filter((row): row is Included => row.status === "included");
const slug = /^[a-z0-9]+$/;

export async function brands(write = false) {
  const expected = new Set(["catalog.json", "README.md"]);
  const emit = (path: string, text: string) => {
    expected.add(path);
    if (write) {
      mkdirSync(dirname("brands/" + path), { recursive: true });
      writeFileSync("brands/" + path, text);
    } else assert.ok(read(path) === text, path + " is stale. Run npm run generate:brands.");
  };
  assert.equal(entries.length, new Set(entries.map(row => row.id)).size);
  assert.equal(included.length, new Set(included.map(row => row.slug)).size);
  const table = ["# Available artwork", "", "Choose a name to see the React files. The SVGs and shadcn items are organised by style.", "",
    "| Mark | Original artist or project | Artwork terms | Files |", "| --- | --- | --- | --- |"];
  const review = ["# Brand review", "", "Each entry links to a reference for the review. An unverified entry means no clear grant was confirmed for both adaptation and redistribution. It does not imply a ban.", ""];
  for (const [key, title] of Object.entries(groups)) {
    review.push("## " + title, "", "| Mark | Status | Decision |", "| --- | --- | --- |");
    for (const row of entries.filter(item => item.group === key)) {
      const decision = row.status === "included" ? "[" + row.license + "](art/" + row.slug + ") · " + row.credit : row.reason;
      review.push("| [" + row.label + "](" + row.source + ") | " + row.status + " | " + decision + " |");
    }
    review.push("");
  }
  for (const row of entries) {
    assert.ok(Object.hasOwn(groups, row.group) && /^[a-z0-9]+logo$/.test(row.id));
    assert.equal(new URL(row.source).protocol, "https:");
    if (row.status !== "included") {
      assert.ok(["unverified", "restricted"].includes(row.status) && row.reason);
      assert.equal("slug" in row, false);
    }
  }
  const ids = new Set<string>();
  let total = 0;
  for (const row of included) {
    const { slug: name, label, source, author, credit, license, styles } = row;
    assert.ok(slug.test(name) && author && credit && styles.length && styles.length === new Set(styles).size);
    assert.ok(["MIT", "CC-BY-3.0", "CC-BY-4.0", "CC0-1.0"].includes(license));
    const notice = "licenses/" + name + ".txt";
    if (license === "MIT") expected.add(notice);
    const terms = license === "MIT" ? notice : license === "CC0-1.0"
      ? "https://creativecommons.org/publicdomain/zero/1.0/"
      : "https://creativecommons.org/licenses/by/" + license.slice(6) + "/";
    table.push("| [" + label + "](art/" + name + ") | [" + author + "](" + source + ") | [" + license + "](" + terms + ") | [SVG](svg/" + name + ") · [shadcn](registry/" + name + ") |");
    for (const style of styles) {
      assert.ok(slug.test(style));
      const key = name + "/" + style;
      const file = "art/" + key + ".tsx";
      expected.add(file);
      const content = read(file);
      const component = content.match(/export function (\w+)\(/)?.[1];
      assert.ok(component && content.startsWith('"use client";'), key);
      assert.doesNotMatch(content, /from ["'](?!react["'])|@\/|process\.env|\/Users\//);
      const mod = await import(pathToFileURL("brands/" + file).href);
      const item = "brand-" + name + "-" + style;
      const svg = renderToStaticMarkup(createElement(mod[component]), { identifierPrefix: item + "-" });
      for (const [, id] of svg.matchAll(/\bid="([^"]+)"/g)) {
        assert.ok(!ids.has(id), "Duplicate SVG id " + id);
        ids.add(id);
      }
      assert.match(svg, /^<svg [^>]*role="img"[^>]*aria-label=/);
      assert.match(svg, /prefers-reduced-motion/);
      assert.doesNotMatch(svg, /<script|<foreignObject|\bNaN\b|href="(?!#)/i);
      const metadata = svg.match(/<metadata>([\s\S]+?)<\/metadata>/)?.[1];
      const header = content.match(/\/\*!([\s\S]+?)\*\//)?.[1];
      assert.ok(metadata && header, "Missing notices for " + key);
      for (const text of [author, source, credit, license, license === "MIT" ? read(notice).trim() : terms, readFileSync("LICENSE", "utf8").trim()]) {
        assert.ok(header.includes(text) && metadata.includes(renderToStaticMarkup(createElement("span", null, text)).slice(6, -7)), key + " missing " + text.slice(0, 48));
      }
      emit("svg/" + key + ".svg", svg + "\n");
      const path = "brands/" + item + ".tsx";
      emit("registry/" + key + ".json", JSON.stringify({
        $schema: "https://ui.shadcn.com/schema/registry-item.json", name: item,
        title: label + " (" + style + ")", type: "registry:ui",
        files: [{ type: "registry:ui", path, target: "@ui/" + path, content }]
      }, null, 2) + "\n");
      total++;
    }
  }
  emit("AVAILABLE.md", table.join("\n") + "\n");
  emit("REVIEW.md", review.join("\n"));
  const files = readdirSync("brands", { recursive: true, withFileTypes: true })
    .filter(file => !file.isDirectory()).map(file => {
      assert.ok(file.isFile());
      return (file.parentPath + "/" + file.name).replaceAll("\\", "/").replace(/^brands\//, "");
    });
  assert.deepEqual(files.sort(), [...expected].sort(), "Remove unlisted files or restore missing assets");
  console.log("Verified", total, "variants of", included.length, "marks across", entries.length, "reviews");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await brands(process.argv.includes("--write"));
