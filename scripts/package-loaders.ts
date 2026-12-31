import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { transformSync } from "esbuild";
import ts from "typescript";
import { loaderArt } from "../packages/loaders/src/export/bundle";
import { defaults, needsTrack } from "../packages/loaders/src/export/settings";
import { componentName, writeLoader } from "../packages/loaders/src/export/write";
import { loaders } from "../packages/loaders/src/gallery";

// Writes packages/loaders/dist: one file for each loader, and the drawing engine they share.
const dist = "packages/loaders/dist";
const engine = "packages/loaders/src/engine/";
const slugs = Object.keys(loaders).sort();

/** Marks what a file works out as it loads, so a bundler can leave out the parts nobody uses. */
function pure(code: string) {
  const file = ts.createSourceFile("file.tsx", code, ts.ScriptTarget.ESNext, true, ts.ScriptKind.TSX);
  const marks: number[] = [];
  const walk = (node: ts.Node) => {
    // What happens inside a function stays unmarked: a push into a list there is work that has to be done.
    if (ts.isFunctionLike(node)) return;
    if (ts.isCallExpression(node) || ts.isNewExpression(node)) marks.push(node.getStart());
    ts.forEachChild(node, walk);
  };
  for (const statement of file.statements) if (ts.isVariableStatement(statement)) walk(statement);
  return [...new Set(marks)].sort((a, b) => b - a).reduce((text, at) => text.slice(0, at) + "/* @__PURE__ */ " + text.slice(at), code);
}
const compile = (code: string) => transformSync(pure(code), { loader: "tsx", jsx: "automatic", format: "esm", target: "es2022" }).code;

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist + "/engine", { recursive: true });
for (const file of readdirSync(engine).filter((file) => file.endsWith(".ts")))
  writeFileSync(dist + "/engine/" + file.replace(".ts", ".js"), compile(readFileSync(engine + file, "utf8").replace(/(from "\.\/\w+)"/g, '$1.js"')));

for (const slug of slugs) {
  const entry = loaders[slug];
  const name = componentName(entry);
  // Every loader of the package is a canvas, so a ref is the same thing on all of them. A copied Opposite is an SVG.
  const source = entry.renderer
    ? writeLoader({ ...entry, renderer: undefined }, defaults, "react", { ts: `const COLORS: Look["colors"] = ${JSON.stringify(["currentColor"])};`, js: "" })
    : readFileSync(`packages/loaders/generated/${slug}.tsx`, "utf8");
  const props = source.match(new RegExp(`export type ${name}Props = [^]*?\\n};`))?.[0];
  const body = source.match(new RegExp(`export function ${name}\\(([^]*)\\}: ${name}Props\\) \\{([^]*)\\n\\}\\n$`));
  const colours = source.match(/^const COLORS: Look\["colors"\] = (.*);$/m)?.[1];
  if (!props || !body || !colours || !body[2].includes("<canvas ref={canvas}")) throw new Error("Unexpected source for " + slug);
  const art = loaderArt(entry.id);
  (art.engine.get("play") ?? art.engine.set("play", new Set()).get("play")!).add("play");
  if (needsTrack(entry)) (art.engine.get("track") ?? art.engine.set("track", new Set()).get("track")!).add("showTrack");
  const code = `"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
${[...art.engine].map(([file, names]) => `import { ${[...names].sort().join(", ")} } from "./engine/${file}.js";`).join("\n")}
${art.code}
const COLORS = ${colours};
export const ${name} = forwardRef(function ${name}(${body[1]}}, ref) {${body[2].replace("const canvas = useRef<HTMLCanvasElement>(null);", "$&\n  useImperativeHandle(ref, () => canvas.current!, []);").replace("useRef<Look>", "useRef<any>")}
});
`;
  writeFileSync(`${dist}/${slug}.js`, compile(code));
  const typed = props.replace('ComponentPropsWithoutRef<"canvas"> & {', "LoaderCanvasProps & {").replaceAll('Look["colors"]', "readonly string[]").replaceAll('Look["ease"]', "readonly [x1: number, y1: number, x2: number, y2: number]");
  writeFileSync(`${dist}/${slug}.d.ts`, `import type { Loader, LoaderCanvasProps } from "./loader.js";\n${typed}\n/** ${entry.name}: ${entry.about} */\nexport declare const ${name}: Loader<${name}Props>;\n`);
}
writeFileSync(dist + "/loader.d.ts", `import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, RefAttributes } from "react";
export type LoaderCanvasProps = ComponentPropsWithoutRef<"canvas">;
/** What every loader takes. Some have more of their own, such as \`blur\` or \`grid\`. */
export type LoaderProps = LoaderCanvasProps & {
  size?: number;
  colors?: readonly string[];
  duration?: number;
  ease?: readonly [x1: number, y1: number, x2: number, y2: number];
  strength?: number;
};
export type Loader<Props = LoaderProps> = ForwardRefExoticComponent<Props & RefAttributes<HTMLCanvasElement>>;
`);
const index = slugs.map((slug) => `export * from "./${slug}.js";`).join("\n") + "\n";
writeFileSync(dist + "/index.js", index);
writeFileSync(dist + "/index.d.ts", 'export type { Loader, LoaderProps } from "./loader.js";\n' + index);
console.log("Packaged", slugs.length, "loaders");
