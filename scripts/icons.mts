/* Look at the icons and measure them. See CONTRIBUTING.md.

   npx tsx scripts/icons.mts sheet out.png glossy,toy heart,mic,bike [--bg fff] [--size 72] [--outlined] [--palette own]
   npx tsx scripts/icons.mts film  out.png glossy,toy heart,mic      [--bg 171717] [--frames 14] [--outlined] [--safari]
   npx tsx scripts/icons.mts parts heart                              what each part number is
   npx tsx scripts/icons.mts check [glossy,toy,…]                     every icon, measured in Chrome

   Names can be "all" or a range such as 0-150. Needs Google Chrome (or CHROME=/path/to/chrome). */
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { galleryIcons } from "../packages/icons/src/gallery";
import { isTubeUnder } from "../packages/icons/src/illustrated/beds";
import type { Drawing, Shape } from "../packages/icons/src/illustrated/drawing";
import { boxOf, placed, scaleOf, still, within, type Matrix } from "../packages/icons/src/illustrated/geometry";
import { versions } from "../packages/icons/src/illustrated/index";
import { plays } from "../packages/icons/src/illustrated/plays";
import { read, tokens } from "../packages/icons/src/illustrated/skin";
import { styleNames, type IconStyle } from "../packages/icons/src/illustrated/styles";
import { colourOf, type IconColour } from "../packages/icons/src/own";
import { exportIcon } from "../packages/icons/src/pixel/export";

const [job, ...given] = process.argv.slice(2);
const flags: Record<string, string> = {}, words: string[] = [];
for (let i = 0; i < given.length; i++) {
  if (!given[i].startsWith("--")) words.push(given[i]);
  else flags[given[i].slice(2)] = given[i + 1] && !given[i + 1].startsWith("--") ? given[++i] : "yes";
}
const everyName = Object.keys(galleryIcons);

function namesOf(text = "all") {
  if (text === "all") return everyName;
  const range = /^(\d+)-(\d+)$/.exec(text);
  const names = range ? everyName.slice(+range[1], +range[2]) : text.split(",");
  const lost = names.filter((name) => !galleryIcons[name]);
  if (lost.length) throw new Error(`No icon called ${lost.join(", ")}`);
  return names;
}
function stylesOf(text?: string) {
  const styles = (text ? text.split(",") : styleNames) as IconStyle[];
  const lost = styles.filter((style) => !styleNames.includes(style));
  if (lost.length) throw new Error(`No style called ${lost.join(", ")}. There are ${styleNames.join(", ")}`);
  return styles;
}
const svg = (name: string, style: IconStyle, size: number, animated: boolean) =>
  exportIcon({ name, style, palette: colourOf(name, (flags.palette ?? "own") as IconColour, style), size, format: "svg", animated, ...(flags.outlined && { outlined: true }) });

type Answer = { result: { value: never }; exceptionDetails?: { exception?: { description?: string } }; data: string };
/** Opens a page in Chrome, runs a script in it, and takes a picture if asked for one. */
async function chrome<T>(html: string, width: number, height: number, script: string, picture?: string): Promise<T> {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "icons-")), page = path.join(folder, "page.html"), port = 20000 + Math.floor(Math.random() * 40000);
  fs.writeFileSync(page, html);
  const browser = spawn(process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${folder}/profile`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
  try {
    let target: { webSocketDebuggerUrl: string } | undefined;
    for (let i = 0; i < 60 && !target; i++) {
      await new Promise((done) => setTimeout(done, 250));
      target = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((all) => all.find((one: { type: string }) => one.type === "page")).catch(() => undefined);
    }
    if (!target) throw new Error("Chrome did not start");
    const socket = new WebSocket(target.webSocketDebuggerUrl), waiting = new Map<number, (value: Answer) => void>();
    let loaded = () => {}, last = 0;
    const ready = new Promise<void>((done) => (loaded = done));
    await new Promise((done) => (socket.onopen = done));
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.id) waiting.get(message.id)?.(message.result ?? message);
      else if (message.method === "Page.loadEventFired") loaded();
    };
    const call = (method: string, params = {}) => new Promise<Answer>((done) => (waiting.set(++last, done), socket.send(JSON.stringify({ id: last, method, params }))));
    await call("Page.enable");
    await call("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    await call("Page.navigate", { url: `file://${page}` });
    await ready;
    const { result, exceptionDetails } = await call("Runtime.evaluate", { expression: script, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? "The page failed");
    if (picture) fs.writeFileSync(picture, Buffer.from((await call("Page.captureScreenshot", { format: "png" })).data, "base64"));
    socket.close();
    return result.value;
  } finally {
    browser.kill();
  }
}

/** The same in WebKit, which is what Safari is. Mac only. */
function safari(html: string, width: number, height: number, script: string, picture: string) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "icons-"));
  fs.writeFileSync(path.join(folder, "page.html"), html);
  fs.writeFileSync(path.join(folder, "script.js"), `await ${script}`);
  const said = execFileSync("swift", [new URL("./icons-safari.swift", import.meta.url).pathname, `${folder}/page.html`, `${folder}/script.js`, path.resolve(picture), String(width), String(height)], { encoding: "utf8" });
  if (said.includes("Failed:")) throw new Error(said);
}

const page = (bg: string, body: string) => `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#${bg};color:#8a8a8a;font:9px system-ui}.row{display:flex;flex-wrap:wrap}.cell{display:grid;place-items:center;position:relative}.cell b{position:absolute;bottom:0;font-weight:400;white-space:nowrap}</style>${body}`;

async function sheet() {
  const [out, style, list] = words, styles = stylesOf(style), names = namesOf(list), size = Number(flags.size ?? 72), cell = size + 16;
  const across = Math.min(Number(flags.cols ?? 18), names.length);
  const rows = styles.map((s) => `<div class="row" style="width:${across * cell}px">${names.map((name) => `<div class="cell" style="width:${cell}px;height:${cell}px">${svg(name, s, size, false)}<b>${name}</b></div>`).join("")}</div>`);
  await chrome(page(flags.bg ?? "171717", rows.join("")), across * cell, styles.length * Math.ceil(names.length / across) * cell, "1", out);
  console.log(`${names.length} icons in ${styles.join(", ")}: ${out}`);
}

async function film() {
  const [out, style, list] = words, count = Number(flags.frames ?? 14), size = Number(flags.size ?? 56), cell = size + 28;
  const rows = stylesOf(style).flatMap((s) => namesOf(list).map((name, row) => {
    const source = svg(name, s, size, true), scope = /data-(?:drawing|pixel)="([^"]+)"/.exec(source)?.[1] ?? "";
    // plays without being pointed at, and every frame is an icon of its own
    const cells = Array.from({ length: count }, (_, i) => `<div class="cell" data-at="${i / (count - 1)}" style="width:${cell}px;height:${cell}px">${source.replaceAll(plays, "").replaceAll('begin="animationstart"', 'begin="0s"').replaceAll(scope, `${scope}-${row}-${i}`)}${i ? "" : `<b>${s} ${name}</b>`}</div>`);
    return `<div class="row" style="width:${count * cell}px">${cells.join("")}</div>`;
  }));
  const freeze = `(async()=>{for(const cell of document.querySelectorAll("[data-at]")){const all=cell.getAnimations({subtree:true}),long=Math.max(...all.map(a=>a.effect.getComputedTiming().duration));for(const a of all){a.pause();a.currentTime=long*cell.dataset.at*.999}const drawing=cell.querySelector("svg");drawing.pauseAnimations();drawing.setCurrentTime(long*cell.dataset.at*.999/1000)}await new Promise(done=>setTimeout(done,300))})()`;
  const width = count * cell, height = rows.length * cell, html = page(flags.bg ?? "171717", rows.join(""));
  if (flags.safari) safari(html, width, height, freeze, out);
  else
  await chrome(html, width, height, freeze, out);
  console.log(`${rows.length} rows of ${count} frames: ${out}`);
}

function parts() {
  const art = versions.extra[namesOf(words[0])[0]];
  const show = (shape: Shape, name: string) => {
    const { fill, stroke, strokeWidth, d, ...rest } = shape.attrs;
    console.log(name.padEnd(8), shape.role ?? "", shape.tag, fill ? `fill ${fill}` : "", stroke ? `line ${stroke} ${strokeWidth ?? ""}` : "", d ? String(d).slice(0, 90) : shape.children ? "" : JSON.stringify(rest));
    shape.children?.forEach((child, i) => show(child, `${name}.${i}`));
  };
  (art.rest ?? art.draw)(tokens).forEach((shape, i) => show(shape, String(i)));
}

/* Thick parts drawn as one line, so without an outline. These are lines on purpose: arrows, axes, wires, stems, legs of birds,
   rays. A new one is either a tube, or belongs in this list. */
const linesOnPurpose = new Set(
  fs.readFileSync(new URL("./icons-lines.txt", import.meta.url), "utf8").split(/\s+/).filter(Boolean)
);
function bareParts(art: Drawing) {
  const beds: number[][] = [], lines: { box: number[]; d: string }[] = [];
  let bodies = 0;
  const look = (list: Shape[], m: Matrix) =>
    list.forEach((shape, i) => {
      if (shape.role === "extra") return;
      if (shape.children) return look(shape.children, within(m, shape.attrs.transform));
      const box = placed(boxOf(shape, true), m), stroke = read(shape.attrs.stroke);
      if (!box) return;
      if (read(shape.attrs.fill)) {
        beds.push(box);
        if (stroke) bodies++;
      } else if (stroke?.[1] === "line" && isTubeUnder(shape, list[i + 1])) bodies++;
      else if (stroke?.[1] === "line" && Number(shape.attrs.strokeWidth) * scaleOf(m) >= 3.9) lines.push({ box, d: String(shape.attrs.d) });
    });
  look((art.rest ?? art.draw)(tokens), still);
  return bodies ? lines.filter(({ box: a }) => !beds.some((b) => a[0] >= b[0] - 1.5 && a[1] >= b[1] - 1.5 && a[2] <= b[2] + 1.5 && a[3] <= b[3] + 1.5)) : [];
}

/** Runs in the page. Sizes are in units of the 64 by 64 grid. */
const measure = `(async()=>{
  const N=128,k=N/64,canvas=new OffscreenCanvas(N,N),x=canvas.getContext("2d",{willReadFrequently:true}),out=[];
  const draw=async s=>{const im=new Image();im.src="data:image/svg+xml,"+encodeURIComponent(s);await im.decode();x.clearRect(0,0,N,N);x.drawImage(im,0,0,N,N);return x.getImageData(0,0,N,N).data};
  const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,lum=(r,g,b)=>.2126*lin(r)+.7152*lin(g)+.0722*lin(b);
  const part=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4){let d=0;for(let j=0;j<4;j++)d=Math.max(d,Math.abs(a[i+j]*(j<3?a[i+3]/255:1)-b[i+j]*(j<3?b[i+3]/255:1)));if(d>90)n++}return n/k/k};
  for(const [id,rest,first,last] of ICONS){
    const a=await draw(rest);let l=N,t=N,r=0,b=0,n=0,white=0,dark=0;
    for(let i=0;i<a.length;i+=4){if(a[i+3]<100)continue;const px=(i/4)%N,py=Math.floor(i/4/N),al=a[i+3]/255;l=Math.min(l,px);r=Math.max(r,px+1);t=Math.min(t,py);b=Math.max(b,py+1);n++;
      const on=bg=>{const c=lum(...[0,1,2].map(j=>a[i+j]*al+bg*(1-al))),p=lum(bg,bg,bg);return(Math.max(c,p)+.05)/(Math.min(c,p)+.05)};if(on(255)>=1.2)white++;if(on(23)>=1.7)dark++}
    out.push([id,[l,t,N-r,N-b].map(v=>+(v/k).toFixed(1)),+(white/n).toFixed(2),+(dark/n).toFixed(2),Math.round(part(a,await draw(first))),Math.round(part(a,await draw(last)))]);
  }
  return out})()`;

/** The heaviest a moving icon may be, in KB, zipped. Most are under 2. */
const HEAVY = 15;

async function check() {
  const styles = stylesOf(words[0]), wrong: string[] = [];
  let count = 0;
  if (styles.some((s) => s !== "pixel"))
    for (const name of everyName) {
      const found = name.endsWith("logo") || linesOnPurpose.has(name) ? [] : bareParts(versions.extra[name]);
      if (found.length) wrong.push(`${name}: a thick part with no outline, ${found.map(({ d }) => d.slice(0, 40)).join(" and ")}. Use tube(), or add it to scripts/icons-lines.txt`);
    }
  for (const style of styles)
    for (let from = 0; from < everyName.length; from += 150) {
      const icons = everyName.slice(from, from + 150).map((name) => {
        const moving = svg(name, style, 64, true), weight = gzipSync(moving).length / 1024;
        if (weight > HEAVY) wrong.push(`${style} ${name}: ${weight.toFixed(1)} KB zipped, should be under ${HEAVY}`);
        const held = (which: number) => moving.replace(/<animate [^>]*values="([^"]+)"[^>]*>/g, (_, values: string) => { const shape = values.split(";").at(which); return `<animate attributeName="d" values="${shape};${shape}" dur="99s"/>`; });
        const at = (state: string, which = 0) => held(which).replace("</style>", `*{animation-play-state:paused!important;${state}}</style>`);
        // a loop can stand still in any pose, so it has no end to compare
        const ms = [...moving.matchAll(/--play:\S+ (\d+)ms(?: [^;}]*? (\d+)ms)?/g)].map((m) => +m[1] + +(m[2] ?? 0));
        return [`${style} ${name}`, svg(name, style, 64, false), at(""), /infinite/.test(moving) ? at("") : at(`animation-delay:-${Math.max(1, Math.min(...ms) - 1)}ms!important`, -1)];
      });
      const found = await chrome<[string, number[], number, number, number, number][]>("<!doctype html>", 100, 100, measure.replace("ICONS", () => JSON.stringify(icons)));
      for (const [id, room, white, dark, first, last] of found) {
        count++;
        // Pixel has a grid of its own, and shadows of the lit styles reach further than the drawing
        if (style !== "pixel" && Math.min(...room) < 0.5) wrong.push(`${id}: ${Math.min(...room)} from the edge, should be 1`);
        // a logo keeps its owner's colours
        if (!id.endsWith("logo") && white < 0.12) wrong.push(`${id}: cannot be seen on a white page`);
        if (!id.endsWith("logo") && dark < 0.12) wrong.push(`${id}: cannot be seen on a dark page`);
        // Pixel goes from one picture to the next. The hand-drawn two have grain that shimmers while they play.
        if (first > 24 && style !== "pixel" && id !== `${style} block`) wrong.push(`${id}: jumps when it starts (${first} square units differ)`);
        if (last > 24 && !["pixel", "sketch", "scribble"].includes(style)) wrong.push(`${id}: jumps when it ends (${last} square units differ)`);
      }
    }
  console.log(wrong.join("\n"));
  console.log(`Measured ${count} icons. ${wrong.length ? `${wrong.length} to look at.` : "Nothing wrong."}`);
  if (wrong.length) process.exitCode = 1;
}

const jobs: Record<string, () => unknown> = { sheet, film, parts, check };
if (!jobs[job]) throw new Error(`Say what to do: ${Object.keys(jobs).join(", ")}`);
await jobs[job]();
