import { galleryIcons } from "../gallery";
import { originals, versions } from "../illustrated";
import { isStyle, styles, type IconStyle } from "../illustrated/styles";
import { plays } from "../illustrated/plays";
import { vectorSvg } from "../illustrated/render";
import { EDGE } from "../illustrated/skin";
import { CELLS, type Layer } from "./draw";
import { isLoop, pixelLayers, pixelPoses, pixelRamps, pixelTiming } from "./frames";
import { isTone, palettes, presetFor, type PaletteChoice } from "./palettes";

export const formats = { svg: "SVG", react: "React", html: "HTML" };
export const MIN_SIZE = 8;
export const MAX_SIZE = 128;

export type IconExport = {
  name: string;
  style: IconStyle;
  palette: PaletteChoice;
  size: number;
  format: keyof typeof formats;
  animated: boolean;
  /** Lines only, with the fills taken out. */
  outlined?: boolean;
  /** How thick the lines are next to the usual 1. Pixel art has none. */
  stroke?: number;
  /** How wide the white edge of a sticker is. The other styles have none. */
  edge?: number;
};

export const MIN_STROKE = 0.6;
export const MAX_STROKE = 1.5;
export const MIN_EDGE = 0.5;
export const MAX_EDGE = 6;
export { EDGE };
const weight = (stroke = 1) => (stroke === 1 ? "" : `-w${Math.round(stroke * 100)}`);
const rim = (style: IconStyle, edge = EDGE) => (style !== "sticker" || edge === EDGE ? "" : `-e${String(Math.round(edge * 10)).padStart(2, "0")}`);

export function fileName({ style, name, format, outlined, stroke, edge }: IconExport) {
  return `${style}-${name}${outlined ? "-outline" : ""}${weight(stroke)}${rim(style, edge)}.${format === "react" ? "tsx" : format}`;
}

export function itemName({ style, name, palette, size, format, animated, outlined, stroke, edge }: IconExport) {
  return `${style}-${name}-${palette.replace("#", "tone")}-${size}-${format}-${animated ? "animated" : "still"}${outlined ? "-outline" : ""}${weight(stroke)}${rim(style, edge)}`;
}

export function parseItem(file: string): IconExport | null {
  const match = /^(pixel|sketch|glossy|extra|premium|sticker|twotone|jelly|toy|scribble|drawn)-([a-z0-9-]+)-([a-z0-9A-F]+)-(\d{1,3})-([a-z]+)-(animated|still)(-outline)?(?:-w(\d{2,3}))?(?:-e(\d{2}))?\.json$/.exec(file);
  if (!match) return null;
  const [, prefix, name, colour, pixels, format, motion, outline, percent, tenths] = match;
  const size = Number(pixels);
  const stroke = percent ? Number(percent) / 100 : 1;
  const edge = tenths ? Number(tenths) / 10 : EDGE;
  const palette = colour.replace(/^tone/, "#");
  // Older install commands used "drawn" for the original vector artwork.
  const style = prefix === "drawn" && Object.hasOwn(originals, name) ? (originals[name].paper ? "sketch" : "glossy") : prefix;
  if (
    !isStyle(style) ||
    !Object.hasOwn(galleryIcons, name) ||
    (!isTone(palette) && !Object.hasOwn(palettes, palette)) ||
    !Object.hasOwn(formats, format) ||
    size < MIN_SIZE ||
    size > MAX_SIZE ||
    stroke < MIN_STROKE ||
    stroke > MAX_STROKE ||
    (tenths && style !== "sticker") ||
    edge < MIN_EDGE ||
    edge > MAX_EDGE
  )
    return null;
  return {
    name,
    style,
    palette: palette as PaletteChoice,
    size,
    format: format as IconExport["format"],
    animated: motion === "animated",
    ...(outline && { outlined: true }),
    ...(stroke !== 1 && { stroke }),
    ...(edge !== EDGE && { edge }),
  };
}

// Discrete opacity steps keep the source timing. No IDs, scripts, or runtime dependency.
// In a standalone SVG the timeline plays on load. Inline icons replay when they, or the button they are in, are pointed at or focused.
function timeline(name: string, scope: string) {
  const steps = pixelTiming(name), all = steps.reduce((sum, ms) => sum + ms, 0), icon = `[data-pixel="${scope}"]`, few = (ms: number) => (ms ? ` ${ms}ms` : "");
  let at = 0;
  const poses = steps.map((ms, i) => {
    const from = at, step = `${icon} g:nth-of-type(${i + 2})`;
    at += ms;
    if (!isLoop(name)) return `${step}{--play:sick-pixel-show ${ms}ms step-end${few(from)}}`;
    // every step of a loader has its own share of one round, and the round never ends
    const id = `sick-pixel-${scope}-${i}`, share = (time: number) => +((100 * time) / all).toFixed(3);
    return `@keyframes ${id}{0%{opacity:${i ? 0 : 1}}${i ? `${share(from)}%{opacity:1}` : ""}${at < all ? `${share(at)}%{opacity:0}` : ""}100%{opacity:${at < all ? 0 : 1}}}\n${step}{--play:${id} ${all}ms step-end infinite}`;
  });
  return [
    "@media (prefers-reduced-motion:no-preference){",
    ...(isLoop(name)
      ? ["@keyframes sick-pixel-rest{from,to{opacity:0}}", `${icon} g{--play:sick-pixel-rest ${all}ms infinite}`]
      : ["@keyframes sick-pixel-show{from{opacity:1}to{opacity:0}}", "@keyframes sick-pixel-hide{from{opacity:0}to{opacity:1}}", `${icon} g{--play:sick-pixel-hide ${all}ms step-end}`]),
    ...poses,
    `svg${icon}${plays} g{animation:var(--play)}`,
    "}",
  ].join("\n");
}

function pixelSvg({ name, size, palette, format, animated, outlined }: IconExport) {
  const art = galleryIcons[name];
  const ramps = pixelRamps(name, palette);

  const react = format === "react";
  const scope = `${name}${outlined ? "-outline" : ""}`;
  const paths = (layers: Layer[]) => layers.map(({ fill, d }) => `<path fill="${fill}" d="${d}"/>`).join("\n");
  // what stays put is drawn once, under the steps that take turns
  const { still, each } = animated ? pixelPoses(name, ramps, outlined) : { still: pixelLayers(name, -1, ramps, outlined), each: [] };
  const body = animated
    ? [
        `<style>${react ? "{`" + timeline(name, scope) + "`}" : timeline(name, scope)}</style>`,
        paths(still),
        ...each.map((layers, i) => `<g${i ? ' opacity="0"' : ""}>${paths(layers)}</g>`),
      ].filter(Boolean).join("\n")
    : paths(still);
  const dimension = react ? "{size}" : `"${size}"`;
  const motion = animated ? ` data-pixel="${scope}" overflow="visible"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width=${dimension} height=${dimension} viewBox="0 0 ${CELLS} ${CELLS}" ${
    react ? "shapeRendering" : "shape-rendering"
  }="crispEdges" role="img" aria-label="${art.label}"${motion}${react ? " {...props}" : ""}>\n${body}\n</svg>`;
}

export function exportIcon(icon: IconExport) {
  const { name, style, size, palette, format, animated, outlined, stroke, edge } = icon;
  const react = format === "react";
  const art = style === "pixel" ? null : versions[style][name];
  const svg = art ? vectorSvg(art, name, size, palette, animated, react, { lines: outlined, stroke, ...(style === "sticker" && { edge }) }) : pixelSvg(icon);
  if (format === "html") return `<span style="display:inline-flex;vertical-align:middle">\n${svg}\n</span>`;
  if (!react) return svg;

  const component = `${styles[style]} ${name}${outlined ? " outline" : ""}`.replace(/(?:^|[ -]+)(\w)/g, (_, letter: string) => letter.toUpperCase());
  const ids = art && (art.paper || art.skin || outlined || presetFor(palette));
  return `import ${ids ? "{ useId, type SVGProps }" : "type { SVGProps }"} from "react";

export function ${component}({ size = ${size}, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {${
    ids ? "\n  const id = useId();" : ""
  }
  return (
    ${svg.replaceAll("\n", "\n    ")}
  );
}
`;
}
