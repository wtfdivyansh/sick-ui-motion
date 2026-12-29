import { coloursOf } from "../colours";
import type { LoaderEntry } from "../gallery";
import { canHide, durationsOf, hasRest, canBlur, type LoaderSettings } from "./settings";

/** The part of the engine one loader needs, typed and as plain JavaScript. */
export type LoaderSource = { ts: string; js: string };
export const formats = { react: "React", html: "HTML" };
export type Format = keyof typeof formats;

export const componentName = ({ id }: LoaderEntry) => `${id[0].toUpperCase()}${id.slice(1)}Loader`;
export const fileName = ({ slug }: LoaderEntry, format: Format) => `${slug}-loader.${format === "react" ? "tsx" : "html"}`;

function lookOf(entry: LoaderEntry, { size, colours, path, grid, rest, onlyLit, duration, ease, bounce, blur, round, finish, strength }: LoaderSettings) {
  const colors = `[${coloursOf(entry, colours).map((colour) => `"${colour}"`).join(", ")}]`;
  return { size, colors, path: !!entry.path && path, grid: !!entry.grid && grid, rest: hasRest(entry, { path, grid, onlyLit }) ? rest : undefined, onlyLit: canHide(entry) && onlyLit, duration: duration ?? durationsOf(entry).own, ease: ease && `[${ease.join(", ")}]`, bounce: entry.bounce ? bounce : 0, blur: canBlur(entry, finish) ? blur : 1, round: !!entry.round && round, finish: entry.finish && (finish ?? entry.finish), strength };
}

/** One file that works on its own, with nothing to install. */
export function writeLoader(entry: LoaderEntry, settings: LoaderSettings, format: Format, source: LoaderSource) {
  return format === "react" ? react(entry, settings, source.ts) : html(entry, settings, source.js);
}

function react(entry: LoaderEntry, settings: LoaderSettings, source: string) {
  const { size, colors, path, grid, rest, onlyLit, duration, ease, bounce, blur, round, finish, strength } = lookOf(entry, settings);
  const name = componentName(entry);
  const some = entry.colours === 1 ? "One CSS colour" : `Up to ${entry.colours} CSS colours`;
  const props: [name: string, about: string, type: string, value?: string][] = [
    ["size", "Width and height in pixels.", "number", String(size)],
    ["colors", `${some}. "currentColor" is the colour of the text around it.`, 'Look["colors"]', "COLORS"],
    ["duration", "How long one round takes, in milliseconds.", "number", String(duration)],
    ["ease", "How a round speeds up and slows down: the four numbers of a CSS cubic-bezier.", 'Look["ease"]', ease],
  ];
  if (entry.bounce) props.push(["bounce", "How far a round shoots past its end before it settles, 0 to 1.", "number", String(bounce)]);
  if (entry.path) props.push(["path", "Shows the way it goes, in the colour of `rest`.", "boolean", String(path)]);
  if (entry.grid) props.push(["grid", "Shows the empty board behind it, in the colour of `rest`.", "boolean", String(grid)]);
  if (canHide(entry)) props.push(["onlyLit", "Leaves out what isn't lit.", "boolean", String(onlyLit)]);
  if (entry.rest || entry.path || entry.grid) props.splice(2, 0, ["rest", "The colour of what isn't lit. Left out, it is a pale tone of the text around it.", "string", rest && `"${rest}"`]);
  if (entry.blur) props.push(["blur", "Motion blur. 0 turns it off.", "number", String(blur)]);
  if (entry.round) props.push(["round", "Round tiles in place of square ones.", "boolean", String(round)]);
  if (finish) props.push(["finish", "How the dots are printed.", '"lamps" | "dither" | "halftone"', `"${finish}"`]);
  props.push(["strength", "How solid its faint parts are, 0 to 1. At 0.5 it is as it was drawn. Left out, it goes by the size: the smaller, the stronger.", "number", strength === undefined ? undefined : String(strength)]);
  const own = props.map(([prop]) => prop);
  const look = [...own, ...(entry.blur ? [] : ["blur: 1"]), ...(entry.round ? [] : ["round: false"])].join(", ");
  return `"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

// ${entry.name}: ${entry.about[0].toLowerCase()}${entry.about.slice(1)}. Drawn on a plain 2D canvas, with no packages to install.

${source}

const COLORS: Look["colors"] = ${colors};

export type ${name}Props = ComponentPropsWithoutRef<"canvas"> & {
${props.map(([prop, about, type]) => `  /** ${about} */\n  ${prop}?: ${type};`).join("\n")}
};

export function ${name}({ ${props.map(([prop, , , value]) => (value === undefined ? prop : `${prop} = ${value}`)).join(", ")}, style, ...props }: ${name}Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const look = useRef<Look>(null!);
  useEffect(() => {
    look.current = { ${look} };
  });
  useEffect(() => play(canvas.current!, ${entry.id}, () => look.current), []);
  return <canvas ref={canvas} role="img" aria-label="Loading" {...props} style={{ width: size, height: size, ...style }} />;
}
`;
}

function html(entry: LoaderEntry, settings: LoaderSettings, source: string) {
  const { size, colors, path, grid, rest, onlyLit, duration, ease, bounce, blur, round, finish, strength } = lookOf(entry, settings);
  const id = `${entry.slug}-loader`;
  return `<!-- ${entry.name}. "currentColor" is the colour of the text around it. -->
<canvas id="${id}" role="img" aria-label="Loading" style="width: ${size}px; height: ${size}px"></canvas>

<script type="module">
  const look = { size: ${size}, colors: ${colors}, duration: ${duration}, ${rest ? `rest: "${rest}", ` : ""}${path ? "path: true, " : ""}${grid ? "grid: true, " : ""}${onlyLit ? "onlyLit: true, " : ""}${ease ? `ease: ${ease}, ` : ""}${bounce ? `bounce: ${bounce}, ` : ""}blur: ${blur}, round: ${round}${finish ? `, finish: "${finish}"` : ""}${strength === undefined ? "" : `, strength: ${strength}`} };

${source.replace(/^(?=.)/gm, "  ")}

  play(document.getElementById("${id}"), ${entry.id}, () => look);
</script>
`;
}
