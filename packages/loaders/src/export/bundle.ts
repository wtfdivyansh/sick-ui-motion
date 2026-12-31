import { readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { loaders } from "../gallery";
import { needsTrack } from "./settings";
import type { LoaderSource } from "./write";

// Cuts out of the engine only what one loader needs. The compiler knows what every name refers to, so the pieces are followed from
// the loader down and written out in the order they came in, with their types and comments.

const ROOT = fileURLToPath(new URL("../", import.meta.url));
type Piece = { file: string; at: number; statement: ts.Statement };
type Book = { stamp: string; checker: ts.TypeChecker; order: string[]; starts: Map<string, Piece> };
let book: Book | undefined;

function open(): Book {
  const paths = ["engine", "art"].flatMap((folder) => readdirSync(join(ROOT, folder)).filter(file => file.endsWith(".ts")).sort().map((file) => join(ROOT, folder, file)));
  const stamp = paths.map((path) => statSync(path).mtimeMs).join();
  if (book?.stamp === stamp) return book;
  const program = ts.createProgram(paths, { noLib: true, noEmit: true, types: [], target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler });
  const files = paths.map((path) => program.getSourceFile(path)!);
  // A file comes after the ones it imports.
  const order: string[] = [];
  const visit = (file: ts.SourceFile) => {
    if (order.includes(file.fileName)) return;
    for (const line of file.statements)
      if (ts.isImportDeclaration(line) && ts.isStringLiteral(line.moduleSpecifier)) {
        const from = basename(line.moduleSpecifier.text);
        visit(files.find(({ fileName }) => basename(fileName, ".ts") === from)!);
      }
    order.push(file.fileName);
  };
  files.forEach(visit);
  const starts = new Map<string, Piece>();
  for (const file of files)
    file.statements.forEach((statement, at) => {
      if (ts.isFunctionDeclaration(statement) && statement.name) starts.set(statement.name.text, { file: file.fileName, at, statement });
      if (ts.isVariableStatement(statement))
        for (const { name } of statement.declarationList.declarations) if (ts.isIdentifier(name)) starts.set(name.text, { file: file.fileName, at, statement });
    });
  return (book = { stamp, checker: program.getTypeChecker(), order, starts });
}

const done = new Map<string, { stamp: string; source: LoaderSource }>();

/** The source of one loader, by its name in the code. */
export function loaderSource(id: string): LoaderSource {
  const { stamp, checker, order, starts } = open();
  const known = done.get(id);
  if (known?.stamp === stamp) return known.source;

  const pieces = new Map<ts.Statement, Piece>();
  /** Of `const { abs, sin, … } = Math`, only the ones in use. */
  const maths = new Set<string>();
  const owners = new Map<string, ts.Statement>();
  const follow = (piece: Piece) => {
    if (pieces.has(piece.statement)) return;
    pieces.set(piece.statement, piece);
    const walk = (node: ts.Node) => {
      if (ts.isIdentifier(node)) {
        let symbol = ts.isShorthandPropertyAssignment(node.parent) ? checker.getShorthandAssignmentValueSymbol(node.parent) : checker.getSymbolAtLocation(node);
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        for (const declaration of symbol?.declarations ?? []) {
          let top: ts.Node = declaration;
          while (top.parent && !ts.isSourceFile(top.parent)) top = top.parent;
          if (!top.parent || !ts.isStatement(top) || ts.isImportDeclaration(top)) continue;
          if (ts.isBindingElement(declaration) && ts.isVariableDeclaration(declaration.parent.parent) && declaration.parent.parent.parent.parent === top) {
            maths.add(declaration.name.getText());
            continue;
          }
          // Only what stands at the top of a file is a piece. Anything deeper comes along with it.
          const outer = ts.isVariableDeclaration(declaration) ? declaration.parent.parent : declaration;
          if (outer !== top) continue;
          const name = symbol!.name;
          if (owners.has(name) && owners.get(name) !== top) throw new Error(`Two things are called ${name}`);
          owners.set(name, top);
          const file = top.getSourceFile();
          follow({ file: file.fileName, at: file.statements.indexOf(top), statement: top });
        }
      }
      ts.forEachChild(node, walk);
    };
    walk(piece.statement);
  };
  const entry = Object.values(loaders).find((item) => item.id === id);
  if (!entry) throw new Error(`Unknown loader ${id}`);
  if (entry.renderer === "opposite") {
    follow(starts.get("oppositeDrawing")!);
    follow(starts.get("oppositeCSS")!);
    follow(starts.get("turnTime")!);
    follow(starts.get("observeOpposite")!);
  } else {
    follow(starts.get(id)!);
    if (needsTrack(entry)) follow(starts.get("showTrack")!);
    follow(starts.get("play")!);
  }

  const text = [...pieces.values()]
    .sort((a, b) => order.indexOf(a.file) - order.indexOf(b.file) || a.at - b.at)
    .map(({ statement }) => statement.getFullText().trim().replace(/^export /m, ""));
  const code = [`const { ${[...maths].sort().join(", ")} } = Math;`, ...text].join("\n");
  // SVG already has its artwork and CSS in the HTML, even before scripts run.
  const script = entry.renderer === "opposite" ? starts.get("observeOpposite")!.statement.getText().replace(/^export /, "") : code;
  const js = ts.transpileModule(script, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText.replace(/^export \{\};\n?/m, "");
  const source = { ts: code, js: js.trim().replace(/^( {4})+/gm, (space) => space.slice(space.length / 2)) };
  done.set(id, { stamp, source });
  return source;
}

/** The art of one loader on its own, with the names it takes from each file of the engine. The npm package shares the engine this way. */
export function loaderArt(id: string) {
  const { checker, order } = open();
  const engine = new Map<string, Set<string>>();
  const pieces = new Map<ts.Statement, Piece>();
  const follow = (statement: ts.Statement) => {
    if (pieces.has(statement)) return;
    const file = statement.getSourceFile();
    pieces.set(statement, { file: file.fileName, at: file.statements.indexOf(statement), statement });
    const walk = (node: ts.Node) => {
      if (ts.isIdentifier(node)) {
        let symbol = ts.isShorthandPropertyAssignment(node.parent) ? checker.getShorthandAssignmentValueSymbol(node.parent) : checker.getSymbolAtLocation(node);
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        for (const declaration of symbol?.declarations ?? []) {
          let top: ts.Node = declaration;
          while (top.parent && !ts.isSourceFile(top.parent)) top = top.parent;
          if (!top.parent || !ts.isStatement(top) || ts.isImportDeclaration(top)) continue;
          const from = top.getSourceFile().fileName;
          if (basename(join(from, "..")) === "engine") {
            const name = basename(from, ".ts");
            engine.set(name, (engine.get(name) ?? new Set()).add(symbol!.name));
          } else if (top !== statement && (ts.isVariableDeclaration(declaration) ? declaration.parent.parent : declaration) === top) follow(top);
        }
      }
      ts.forEachChild(node, walk);
    };
    walk(statement);
  };
  follow(open().starts.get(id)!.statement);
  const code = [...pieces.values()]
    .sort((a, b) => order.indexOf(a.file) - order.indexOf(b.file) || a.at - b.at)
    .map(({ statement }) => statement.getFullText().trim().replace(/^export /m, ""))
    .join("\n");
  return { code, engine };
}
