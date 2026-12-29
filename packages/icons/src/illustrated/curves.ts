/** The speed of one stretch, as the four numbers of a cubic-bezier. */
export type Curve = [x1: number, y1: number, x2: number, y2: number];
export const STRAIGHT: Curve = [0, 0, 1, 1];

/** How far along a curve is at a share of its time, the way a browser works it out. */
export function along([x1, y1, x2, y2]: Curve, share: number) {
  if (share <= 0 || share >= 1) return share <= 0 ? 0 : 1;
  let low = 0, high = 1, t = share;
  for (let i = 0; i < 24; i++) {
    const u = 1 - t, off = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 - share;
    if (Math.abs(off) < 1e-5) break;
    if (off > 0) high = t;
    else low = t;
    const lean = 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2), next = t - off / lean;
    t = next > low && next < high ? next : (low + high) / 2;
  }
  const u = 1 - t;
  return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3;
}

const STEPS = 20;
/** The same for a row of moments in order. Close enough to look for a curve with, and many times quicker. */
function roughly([x1, y1, x2, y2]: Curve, times: number[]) {
  let step = 0, x = 0, y = 0, fromX = 0, fromY = 0;
  return times.map((time) => {
    while (x < time && step < STEPS) {
      const t = ++step / STEPS, u = 1 - t, a = 3 * u * u * t, b = 3 * u * t * t, c = t * t * t;
      [fromX, fromY] = [x, y];
      x = a * x1 + b * x2 + c;
      y = a * y1 + b * y2 + c;
    }
    return x > fromX ? fromY + ((y - fromY) * (time - fromX)) / (x - fromX) : y;
  });
}

const LOOKS = 14;
/** The curve that comes closest to a list of [time, way] pairs. `over` lets it swing past its end. */
function fitted(points: [time: number, way: number][], over: boolean): Curve {
  const step = Math.max(1, points.length / LOOKS), some = points.length <= LOOKS ? points : Array.from({ length: LOOKS }, (_, i) => points[Math.floor(i * step)]);
  const [low, high] = over ? [-2, 3] : [0, 1];
  const legal = (c: number[]) => c.map((n, i) => Math.min(i % 2 ? high : 1, Math.max(i % 2 ? low : 0, n))) as Curve;
  const times = some.map(([time]) => time), misses = (c: Curve) => roughly(c, times).map((far, i) => far - some[i][1]), sum = (all: number[]) => all.reduce((n, v) => n + v * v, 0);
  let best = legal([0.33, some[0][1] / some[0][0] / 3, 0.67, 1 - (1 - some.at(-1)![1]) / (1 - some.at(-1)![0]) / 3]), now = misses(best), damp = 0.01;
  for (let round = 0; round < 14 && sum(now) > 1e-6; round++) {
    const lean = best.map((n, i) => {
      const by = i % 2 === 0 && n > 0.5 ? -0.002 : 0.002, moved = [...best] as Curve;
      moved[i] += by;
      return misses(moved).map((v, j) => (v - now[j]) / by);
    });
    // four equations in four unknowns
    const rows = lean.map((a, i) => [...lean.map((b, j) => a.reduce((n, v, k) => n + v * b[k], 0) + (i === j ? damp : 0)), -a.reduce((n, v, k) => n + v * now[k], 0)]);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) { const by = rows[j][i] / rows[i][i]; for (let k = i; k < 5; k++) rows[j][k] -= by * rows[i][k]; }
    const next = legal(best.map((n, i) => n + rows[i][4] / rows[i][i])), then = misses(next);
    if (sum(then) < sum(now)) {
      const gain = sum(now) - sum(then);
      [best, now, damp] = [next, then, damp / 5];
      if (gain < 1e-6) break;
    } else damp *= 8;
    if (damp > 100) break;
  }
  return best.map((n) => +n.toFixed(2)) as Curve;
}

/** Cuts a move into as few stretches as it takes, each with its own curve. `frames` are evenly spaced in time, and no number
    ends up further than 1 from where it was, so they have to be divided by how much each may be off. `room` gives a moment more of that. */
export function stretches(frames: number[][], over = false, room?: number[]): { keep: number[]; curves: Curve[] } {
  const keep = [0], curves: Curve[] = [], last = frames.length - 1;
  const curveFor = (from: number, to: number): Curve | null => {
    if (to - from < 2) return STRAIGHT;
    const a = frames[from], way = frames[to].map((n, i) => n - a[i]), long = way.reduce((n, v) => n + v * v, 0);
    const fits = (curve: Curve) => {
      for (let i = from + 1; i < to; i++) {
        const far = along(curve, (i - from) / (to - from));
        for (let n = 0; n < a.length; n++) if (Math.abs(a[n] + way[n] * far - frames[i][n]) > (room?.[i] ?? 1)) return false;
      }
      return true;
    };
    if (fits(STRAIGHT)) return STRAIGHT;
    if (long < 1e-6) return null;
    const points: [number, number][] = [];
    for (let i = from + 1; i < to; i++) {
      const far = frames[i].reduce((n, v, k) => n + (v - a[k]) * way[k], 0) / long;
      // off to the side of the way there: no speed can put that right
      for (let n = 0; n < a.length; n++) if (Math.abs(a[n] + way[n] * far - frames[i][n]) > (room?.[i] ?? 1)) return null;
      points.push([(i - from) / (to - from), far]);
    }
    const curve = fitted(points, over);
    return fits(curve) ? curve : null;
  };
  while (keep.at(-1)! < last) {
    const from = keep.at(-1)!;
    let good = from + 1, curve = STRAIGHT, size = 2, bad = last + 1;
    for (; from + size <= last || good < last; size *= 2) {
      const to = Math.min(last, from + size), found = curveFor(from, to);
      if (!found) { bad = to; break; }
      [good, curve] = [to, found];
      if (to === last) break;
    }
    while (bad - good > 1) {
      const to = (good + bad) >> 1, found = curveFor(from, to);
      if (found) [good, curve] = [to, found];
      else bad = to;
    }
    keep.push(good);
    curves.push(curve);
  }
  return { keep, curves };
}
