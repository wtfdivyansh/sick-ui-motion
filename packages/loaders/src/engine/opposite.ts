import { go, min, mix, part } from "./maths";
import { strengthAt, strengthCurve } from "./strength";
import { timed, type Curve } from "./timing";

/** The two rows travel in opposite directions, with a dot at the top of each. */
export const oppositeDots = [[12, 0.84, 1], [7, 0.46, -1]].flatMap(([count, radius, direction]) =>
  Array.from({ length: count }, (_, i) => {
    const [x, y] = go(radius, i / count);
    return { cx: +x.toFixed(6), cy: +y.toFixed(6), offset: (direction * i) / count };
  }),
);
export const oppositeLight = (age: number) => min(1, 1.3 * mix(0.16, 1, (1 - age) ** 1.8));

export const oppositeCSS = `@keyframes sick-opposite { from { opacity: 0 } to { opacity: 1 } }
@keyframes sick-turn { to { rotate: 360deg } }
[data-opposite] { animation: sick-turn 0s linear infinite; }
[data-opposite] circle { animation-name: sick-opposite; animation-iteration-count: infinite; }
[data-opposite][data-paused], [data-opposite][data-offscreen], [data-opposite][data-paused] circle, [data-opposite][data-offscreen] circle { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { [data-opposite], [data-opposite] circle { animation: none !important; } }`;
/** How long a whole turn takes, for one that turns so many degrees in every round. */
export const turnTime = (duration: number, rotate: number) => (rotate ? (duration * 360) / rotate : 0) + "ms";

/** Compile the fade once. In the common linear case, every dot uses the same
 * fade with a different delay. A custom curve warps the entire lap together. */
export function oppositeDrawing(size: number, duration: number, strength = strengthAt(size), ease?: Curve) {
  const alpha = strengthCurve(strength);
  const fade = (age: number) => +alpha(oppositeLight(age)).toFixed(4);
  const linear = "linear(" + Array.from({ length: 33 }, (_, i) => fade(i / 32)).join(",") + ")";
  const times = ease && Array.from({ length: 121 }, (_, i) => timed(i / 120, ease));
  return oppositeDots.map(({ cx, cy, offset }) => {
    const animationDelay = -duration * part(0.2 - (ease ? 0 : offset)) + "ms";
    const animationTimingFunction = times ? "linear(" + times.map((k) => fade(part(k - offset))).join(",") + ")" : linear;
    return { cx, cy, r: 0.085, opacity: fade(part(0.2 - offset)), style: { animationDuration: duration + "ms", animationDelay, animationTimingFunction } };
  });
}

export function observeOpposite(svg: SVGSVGElement) {
  const observer = new IntersectionObserver((entries) => {
    svg.toggleAttribute("data-offscreen", !entries[entries.length - 1].isIntersecting);
  });
  observer.observe(svg);
  return () => observer.disconnect();
}
