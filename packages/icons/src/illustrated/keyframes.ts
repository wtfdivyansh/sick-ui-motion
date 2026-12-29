import type { framesFor } from "./frames";

type Step = ReturnType<typeof framesFor>[number];
/** How finely a move is written down. On the 64 by 64 grid nothing is off by more than a sixtieth of a unit. */
const FINE: Record<string, number> = { translate: 2, rotate: 2, skewY: 2, scale: 3 };
const plain = (n: number, places: number) => String(+n.toFixed(places) || 0).replace(/^(-?)0\./, "$1.");

type Values = { shape: string; numbers: number[]; text: string };
function transformOf(text: string): Values {
  const parts = [...text.matchAll(/(\w+)\(([^)]*)\)/g)].map(([, kind, list]) => ({ kind, numbers: list.split(",").map(parseFloat) }));
  return {
    shape: parts.map(({ kind, numbers }) => kind + numbers.length).join(),
    numbers: parts.flatMap(({ kind, numbers }) => numbers.map((n) => +n.toFixed(FINE[kind] ?? 3))),
    text: parts
      .map(({ kind, numbers }) => {
        const unit = kind === "translate" ? "px" : kind === "scale" ? "" : "deg", all = numbers.map((n) => plain(n, FINE[kind] ?? 3)).map((n) => (n === "0" && kind === "translate" ? n : n + unit));
        return `${kind}(${kind === "scale" && all[0] === all[1] ? all[0] : all.join()})`;
      })
      .join(" "),
  };
}
const single = (n: number, places: number): Values => ({ shape: "", numbers: [+n.toFixed(places)], text: plain(n, places) });

/** The steps that say something new. One that lies on the straight way between its neighbours is left out, but never moves
    anything by more than `off`, the last digit that is written. */
function telling(at: number[], values: Values[], off: number) {
  const keep = [0];
  for (let i = 1; i < values.length - 1; i++) {
    const from = keep.at(-1)!, to = i + 1;
    const straight = values[from].shape === values[to].shape && Array.from({ length: to - from - 1 }, (_, j) => from + 1 + j).every((k) =>
      values[k].shape === values[from].shape && values[k].numbers.every((n, j) => Math.abs(n - values[from].numbers[j] - ((values[to].numbers[j] - values[from].numbers[j]) * (at[k] - at[from])) / (at[to] - at[from])) <= off)
    );
    if (!straight) keep.push(i);
  }
  return new Set([...keep, values.length - 1]);
}

const alike = (a?: Values, b?: Values) => !!a && !!b && a.text === b.text && a.shape === b.shape;

/** The steps of one part as CSS. A step only names what changes there, and steps that are the same are written once.
    `usual` is the speed that is written with the animation itself. */
export function keyframesOf(steps: Step[], usual: string) {
  const at = steps.map(({ offset }) => offset * 100), even = steps.every(({ easing }) => easing === "linear");
  const places = [2, 3, 4].find((n) => new Set(at.map((share) => share.toFixed(n))).size === at.length) ?? 5;
  const rules: string[][] = steps.map(({ easing }, i) => (easing === usual || i === steps.length - 1 ? [] : [`animation-timing-function:${easing.replace(/([(,]-?)0\./g, "$1.")}`]));
  const write = (property: string, of: (step: Step) => Values | undefined, off: number) => {
    const values = steps.map(of);
    if (!values.every((value) => value !== undefined)) return;
    const told = even ? telling(at, values, off) : null;
    // where the speed changes along the way, only what stands still can be left out
    values.forEach((value, i) => (told ? told.has(i) : !(alike(values[i - 1], value) && alike(value, values[i + 1]))) && rules[i].push(`${property}:${value.text}`));
  };
  write("transform", ({ transform }) => (transform ? transformOf(transform) : undefined), 0.0011);
  write("stroke-dashoffset", ({ strokeDashoffset }) => (strokeDashoffset == null ? undefined : single(strokeDashoffset, 3)), 0.0011);
  write("opacity", ({ opacity }) => (opacity == null ? undefined : single(opacity, 2)), 0.006);
  const same = new Map<string, string[]>();
  rules.forEach((rule, i) => {
    // a speed with nothing to move is no use
    if (!rule.some((part) => !part.startsWith("animation"))) return;
    const text = rule.join(";");
    same.set(text, [...(same.get(text) ?? []), `${plain(at[i], places)}%`]);
  });
  return [...same].map(([rule, shares]) => `${shares.join()}{${rule}}`).join("");
}
