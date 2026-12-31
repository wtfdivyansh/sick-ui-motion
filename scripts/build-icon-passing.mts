/**
 * Two tone has only two tints, and a part that comes in while an icon plays can land on one that has the same.
 * This plays every icon in Chrome, sees which parts really come to lie on each other and for how long, and gives
 * what is only there while it plays the tints that keep it apart. Run it after adding or changing a Two tone icon.
 *
 *   npx tsx scripts/build-icon-passing.mts            write packages/icons/src/illustrated/passing.ts
 *   npx tsx scripts/build-icon-passing.mts --check    only say if the file is out of date
 */
import fs from "node:fs";
import { galleryIcons } from "../packages/icons/src/gallery";
import { versions } from "../packages/icons/src/illustrated/index";
import { plays } from "../packages/icons/src/illustrated/plays";
import { tintsFor } from "../packages/icons/src/illustrated/render";
import { colourOf } from "../packages/icons/src/own";
import { exportIcon } from "../packages/icons/src/pixel/export";
import { chrome } from "./chrome.mjs";

const file = new URL("../packages/icons/src/illustrated/passing.ts", import.meta.url);
const FRAMES = 20;

/** For every two parts: how much of the edge of one is seen against the other, added up over the frames. */
const watch = `(async () => {
  const icons = ICONS, answer = {};
  for (const [name, source] of icons) {
    document.body.innerHTML = source;
    const svg = document.querySelector("svg"), all = svg.getAnimations({ subtree: true });
    if (!all.length) continue;
    const long = Math.max(...all.map((a) => { const t = a.effect.getComputedTiming(); return t.duration + t.delay; }));
    svg.pauseAnimations();
    all.forEach((a) => a.pause());
    const parts = [...svg.querySelectorAll("path,rect,ellipse")].filter((e) => !e.closest("defs,mask,clipPath")), met = {};
    for (let f = 0; f <= FRAMES; f++) {
      const at = (long * f / FRAMES) * 0.999, shown = [];
      all.forEach((a) => (a.currentTime = at));
      svg.setCurrentTime(at / 1000);
      parts.forEach((e, i) => {
        let seen = 1;
        for (let p = e; p !== svg; p = p.parentElement) seen *= +getComputedStyle(p).opacity;
        const look = getComputedStyle(e), m = svg.getScreenCTM().inverse().multiply(e.getScreenCTM()), size = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
        if (seen < 0.5 || size < 0.1) return;
        const fill = look.fill !== "none", stroke = look.stroke !== "none" && parseFloat(look.strokeWidth) > 0;
        if (fill || stroke) shown.push({ e, i, m, size, inv: m.inverse(), fill, stroke, box: e.getBBox(), half: stroke ? parseFloat(look.strokeWidth) / 2 : 0, dashed: !fill && look.strokeDasharray !== "none" });
      });
      const covers = ({ e, inv, box, half, fill, stroke }, point) => {
        const p = point.matrixTransform(inv);
        if (p.x < box.x - half || p.x > box.x + box.width + half || p.y < box.y - half || p.y > box.y + box.height + half) return false;
        return (fill && e.isPointInFill(p)) || (stroke && e.isPointInStroke(p));
      };
      shown.forEach((top, k) => {
        const length = top.dashed ? 0 : top.e.getTotalLength(), count = Math.min(60, Math.max(12, Math.round(length / 2)));
        for (let n = 0; length && n < count; n++) {
          const p = top.e.getPointAtLength((length * n) / count).matrixTransform(top.m);
          if (shown.some((over, j) => j > k && covers(over, p))) continue;
          const under = shown.slice(0, k).findLast((one) => covers(one, p));
          if (under) met[top.i + " " + under.i] = (met[top.i + " " + under.i] ?? 0) + (length * top.size) / count;
        }
      });
    }
    answer[name] = [parts.length, met];
  }
  return answer;
})()`;

type Part = ReturnType<typeof tintsFor>[number];
/** How alike two tints are: the same, a shade apart, or as far as they go. */
const alike = (a: number, b: number) => (a === b ? 1 : a % 2 === b % 2 ? 0.6 : a > 1 && b > 1 ? 0.45 : a > 1 || b > 1 ? 0.2 : 0);

function choose(parts: Part[], met: Record<string, number>) {
  const pairs = Object.entries(met).map(([key, long]) => [...key.split(" ").map(Number), long] as [number, number, number]).filter(([a, b]) => parts[a].extra || parts[b].extra);
  const cost = (tints: number[]) => pairs.reduce((sum, [a, b, long]) => sum + long * alike(tints[a], tints[b]), 0);
  const was = parts.map((part) => part.tint), before = cost(was);
  // a few frames of touching are how things move, and nobody sees them
  if (before < 90) return null;
  // parts that are drawn the same way next to each other are a set, and stay one
  const sets: number[][] = [];
  parts.forEach((part, i) => {
    if (!part.extra || part.held) return;
    const last = sets.at(-1), one = last && parts[last[0]];
    if (last && one && last.at(-1) === i - 1 && one.kind === part.kind && one.tint === part.tint) last.push(i);
    else sets.push([i]);
  });
  let best = was, least = before;
  for (let round = 0; round < 12; round++) {
    let next: number[] | null = null;
    const tries: number[][] = [...sets, ...sets.flatMap((a, i) => sets.slice(i + 1).map((b) => [...a, ...b])), sets.flat()];
    for (const turned of tries)
      for (const how of [(t: number) => t ^ 1, (t: number) => t ^ 2]) {
        const tints = best.map((t, i) => (turned.includes(i) ? how(t) : t));
        // each change has to be worth it, a shade more so than a whole tint
        const now = cost(tints) + tints.reduce((sum, t, i) => sum + (t > 1 ? 14 : 0) + (t !== was[i] ? 6 : 0), 0);
        if (now < least - 1) [next, least] = [tints, now];
      }
    if (!next) break;
    best = next;
  }
  return cost(best) < 0.7 * before ? best.filter((_, i) => parts[i].extra).join("") : null;
}

const names = Object.keys(galleryIcons).filter((name) => !name.endsWith("logo") && versions.twotone[name]);
const plain = (name: string) => exportIcon({ name, style: "twotone", palette: colourOf(name, "own", "twotone"), size: 64, format: "svg", animated: true }).replaceAll(plays, "").replaceAll('begin="animationstart"', 'begin="0s"');
const batches = [0, 1, 2].map((n) => names.filter((_, i) => i % 3 === n));
const watched = await Promise.all(batches.map((batch) =>
  chrome<Record<string, [number, Record<string, number>]>>("<!doctype html><body>", 200, 200, watch.replaceAll("FRAMES", String(FRAMES)).replace("ICONS", () => JSON.stringify(batch.map((name) => [name, plain(name)]))))));
const seen = Object.assign({}, ...watched) as Record<string, [number, Record<string, number>]>;
const lines: string[] = [];
for (const name of names) {
  if (!seen[name]) continue;
  const parts = tintsFor(versions.twotone[name]), [count, met] = seen[name];
  if (count !== parts.length) {
    console.log(`${name}: ${count} shapes for ${parts.length} parts, left as it is`);
    continue;
  }
  const tints = choose(parts, met);
  if (tints) lines.push(`  ${name}: "${tints}",`);
}
const old = fs.readFileSync(file, "utf8"), text = `${old.slice(0, old.indexOf("= {") + 3)}\n${lines.join("\n")}\n};\n`;
if (!process.argv.includes("--check")) fs.writeFileSync(file, text);
else if (text !== old) process.exitCode = 1;
console.log(`${lines.length} of ${names.length} icons need tints of their own.${process.argv.includes("--check") && text !== old ? " passing.ts is out of date." : ""}`);
