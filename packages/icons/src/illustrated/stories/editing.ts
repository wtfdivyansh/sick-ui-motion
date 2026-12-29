import { group, line, oval, path, rect, tube } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const heavy = "M18 32H36C55 32 55 52 37 52H18V12H35C51 12 51 32 36 32";

/**
 * Leans a thing over sideways, which a turn and a stretch cannot do on their own but a
 * turn, a stretch and a turn back can: one for the outer group, one for the inner.
 */
const leaning = (k: number, ready: number) => {
  const s = (k + Math.sqrt(k * k + 4)) / 2, deg = 180 / Math.PI;
  return { outer: { turn: ready * Math.atan(1 / s) * deg, wide: s, tall: 1 / s }, inner: { turn: -ready * Math.atan(s) * deg } };
};

/** The mark in the lens, going past you or away from you, and the next one after it. */
const zoomed = (way: 1 | -1): Score => ({
  ms: 1500,
  cast: (p) => [
    group("translate(26 26) scale(1.5)", line(way > 0 ? "M-6 0H6M0 -6V6" : "M-6 0H6", p.blue.line, 3.6)),
    behind(2, { tag: "ellipse", attrs: { cx: 26, cy: 26, rx: 15, ry: 15, fill: "none", stroke: p.blue.base, strokeWidth: 3.4 } }),
  ],
  tracks: (how) => {
    const z = zest[how], lens: Spot = [26, 26], go = 240, end = 760;
    const near = (ms: number) => ({ wide: 1 + way * z * (0.14 * ramp(ms, 60, 420, eased.both) - 0.14 * spring(ms, 820, 2.5, 0.36)) });
    const t = (ms: number) => ramp(ms, go, end, eased.both);
    const passing = (ms: number) => (way > 0 ? { wide: 1 + 0.75 * t(ms), seen: 1 - ramp(t(ms), 0.35, 0.8, eased.even) } : { wide: tiny(1 - t(ms)), seen: 1 });
    const coming = (ms: number) => (way > 0 ? { wide: tiny(spring(ms, go + 200, 2.5, 0.36)) } : { wide: 1.75 - 0.75 * spring(ms, go + 160, 2.5, 0.42), seen: ramp(ms, go + 160, go + 300, eased.even) });
    return {
      "0": { pivot: lens, at: near },
      "1": { pivot: lens, at: near },
      "2": { pivot: lens, at: (ms) => (ms < go ? near(ms) : { ...coming(ms), seen: ms < go + 160 ? 0 : (coming(ms).seen ?? 1) }) },
      a: { pivot: lens, at: (ms) => ({ ...passing(ms), wide: passing(ms).wide * near(ms).wide, seen: during(ms, go, end) * passing(ms).seen }) },
      b: { pivot: lens, at: (ms) => { const u = ramp(ms, go, end, eased.even), r = way > 0 ? u : 1 - u; return { wide: tiny(1.12 * r), seen: during(ms, go, end) * 0.7 * Math.sin(Math.PI * u) }; } },
    };
  },
});

export const editing: Record<string, Score> = {
  // Closed up with everything stacked away in it, and opened out again
  braces: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], open = 720;
      const shut = (ms: number) => ramp(ms, 60, 330, eased.both) - spring(ms, open, 2.5, 0.34);
      const side = (way: number, x: number) => ({ pivot: [x, 32] as Spot, at: (ms: number) => ({ x: 9.5 * way * shut(ms), wide: 1 - 0.1 * z * dent(ms, 290, 460), tall: 1 + 0.06 * z * dent(ms, 290, 460) }) });
      const bead = (i: number) => ({ at: (ms: number) => ({ x: 9.5 * (1 - i) * shut(ms), y: 10.5 * (i - 1) * shut(ms), wide: 1 + 0.12 * z * dent(ms, open, open + 220) }) });
      return { "0": side(1, 12), "1": side(-1, 52), "2": bead(0), "3": bead(1), "4": bead(2) };
    },
  },
  // Set round the part worth keeping, and the rest drops off
  crop: {
    ms: 1600,
    cast: (p) => [behind(0, group("translate(0)", rect(4, 6, 56, 52, 3, p.sky.light), oval(37.5, 26.5, 3.6, 3.6, p.gold.base), path("M4 47L17 41L26 30L33 38L38 33L47 42L60 36V55Q60 58 57 58H7Q4 58 4 55Z", p.green.base)))],
    tracks: (how) => {
      const z = zest[how], cut = 760;
      const wide = (ms: number) => 9 * (ramp(ms, 40, 300, eased.both) - ramp(ms, 520, cut, eased.in)) + 1.4 * z * knock(ms, cut, 3, 0.3);
      return {
        "0": { pivot: [32, 32], at: (ms) => jelly(0.05 * z * knock(ms, cut, 3, 0.3)) },
        "1": { at: (ms) => ({ x: wide(ms), y: -wide(ms) }) },
        "2": { at: (ms) => ({ x: -wide(ms), y: wide(ms) }) },
        a: { pivot: [32, 32], at: (ms) => { const off = ramp(ms, cut, cut + 430, eased.in); return { wide: 0.55 + 0.45 * ramp(ms, 60, 300, eased.both), y: 34 * off, turn: 13 * z * off, seen: during(ms, 80, cut + 430) * (1 - ramp(off, 0.35, 1, eased.even)) }; } },
      };
    },
  },
  // Squeezed, let go, and the colour is up inside it
  dropper: {
    ms: 1750,
    tracks: (how) => {
      const z = zest[how], sip = 560, out = 1180;
      const press = (ms: number) => 0.34 * (ramp(ms, 120, 300, eased.both) - ramp(ms, sip, sip + 260, eased.both)) + 0.22 * dent(ms, out - 120, out + 160);
      return {
        "0": { pivot: [15, 51], at: (ms) => ({ x: -1.6 * (ramp(ms, 60, 240, eased.both) - ramp(ms, 900, 1080, eased.both)), y: 1.8 * (ramp(ms, 60, 240, eased.both) - ramp(ms, 900, 1080, eased.both)), turn: 3 * z * knock(ms, sip + 300, 2.4, 0.3) }) },
        "0.1": { pivot: [32, 50], at: (ms) => ({ tall: tiny(1 - 0.96 * ramp(ms, 120, 300, eased.both) + 1.3 * ramp(ms, sip, sip + 320, eased.out) - 0.34 * ramp(ms, out - 60, out + 160, eased.both)), wide: 1 }) },
        "0.2": { pivot: [32, 21], at: (ms) => ({ wide: 1 - press(ms), tall: 1 + 0.25 * press(ms) }) },
        "1": { pivot: [15, 51], at: (ms) => (ms < out - 20 ? { wide: tiny(1 - ramp(ms, sip, sip + 270, eased.in)), x: 1.5 * dent(ms, sip, sip + 270), seen: ms < sip + 270 ? 1 : 0 } : { wide: tiny(spring(ms, out, 2.6, 0.3)) }) },
      };
    },
  },
  // It comes at you, and there is more of it behind
  zoomin: zoomed(1),
  // It goes away from you, and there is more of it all round
  zoomout: zoomed(-1),
  // Tipped to the left, so that everything slides up against the side
  align: {
    ms: 1550,
    tracks: (how) => {
      const z = zest[how], tip = 460;
      const slope = (ms: number) => 9 * z * (ramp(ms, 0, 240, eased.both) - ramp(ms, tip - 100, tip + 160, eased.both)) - 11 * z * (ramp(ms, tip - 100, tip + 160, eased.both) - ramp(ms, 880, 1120, eased.both)) + 2 * z * knock(ms, 1100, 2.4, 0.3);
      const line = (i: number) => {
        const far = [8, 25, 12, 30][i], hit = tip + 40 + 190 + 3.6 * far;
        return { pivot: [8, 12.5 + 13 * i] as Spot, at: (ms: number) => ({ x: far * (ramp(ms, 60 + 20 * i, 330 + 20 * i, eased.in) - ramp(ms, tip + 20, hit, eased.in)) + 2.6 * z * Math.abs(knock(ms, hit, 2.4, 0.3)), wide: 1 - 0.14 * z * dent(ms, hit - 10, hit + 130) }) };
      };
      return { "0": { pivot: [32, 32], at: (ms) => ({ turn: slope(ms) }) }, "0.0": line(0), "0.1": line(1), "0.2": line(2), "0.3": line(3) };
    },
  },
  // Thin, thicker, bold
  bold: {
    ms: 1500,
    cast: (p) => [tube(p.blue, heavy, 6.4), tube(p.blue, heavy, 9.4)],
    tracks: (how) => {
      const z = zest[how], one = 480, two = 820;
      const pump = (ms: number, at: number, n: number) => ({ wide: 1 - 0.07 * z * dent(ms, at - 120, at + 10) + n * z * knock(ms, at, 2.8, 0.28), tall: 1 - 0.07 * z * dent(ms, at - 120, at + 10) + 0.6 * n * z * knock(ms, at, 2.8, 0.28) });
      return {
        "0": { pivot: [32, 32], at: (ms) => (ms < 170 ? { wide: 1 - 0.12 * ramp(ms, 0, 160, eased.in), seen: 1 } : ms < two ? { seen: 0, wide: 1 } : pump(ms, two, 0.24)) },
        a: { pivot: [32, 32], at: (ms) => ({ ...(ms < one - 130 ? { wide: 0.88 + 0.12 * spring(ms, 160, 3, 0.4) } : pump(ms, one, 0.1)), seen: during(ms, 160, one) }) },
        b: { pivot: [32, 32], at: (ms) => ({ ...(ms < two - 130 ? pump(ms, one, 0.17) : pump(ms, two, 0.1)), seen: during(ms, one, two) }) },
      };
    },
  },
  // Stands up straight, and then leans right into it
  italic: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], go = 560;
      const lean = (ms: number) => leaning(0.293 * (ramp(ms, 60, 300, eased.both) - spring(ms, go, 2.3, 0.5 - 0.24 * z)), ramp(ms, 0, 50, eased.even));
      return { "0": { pivot: [28, 57.5], at: (ms) => ({ ...lean(ms).outer, x: 0 }) }, "0.0": { pivot: [28, 57.5], at: (ms) => lean(ms).inner } };
    },
  },
  // Jumps, and the line shoots out from under its feet
  underline: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], up = 180, land = 540;
      return {
        "0": { pivot: [32, 46], at: (ms) => ({ y: -8 * z * hop(ms, up, land) + 4 * dent(ms, land - 20, land + 150), ...jelly(z * (0.13 * dent(ms, 20, up + 40) + 0.17 * dent(ms, land - 10, land + 170) - 0.05 * dent(ms, land + 150, land + 330))) }) },
        "1": { pivot: [32, 55], at: (ms) => (ms < land ? { wide: tiny(1 - ramp(ms, 20, 170, eased.in)), tall: 1, seen: ms < 170 ? 1 : 0 } : { wide: tiny(spring(ms, land, 2.7, 0.34)), tall: 1 - 0.25 * z * dent(ms, land, land + 180) }) },
      };
    },
  },
  // Up to the front of the line, and along it in one go
  highlight: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how], down = 480, end = 1040;
      const x = (ms: number) => -34 * ramp(ms, 60, 400, eased.both) + 34 * ramp(ms, down + 40, end, eased.both);
      const pen = { pivot: [46, 46] as Spot, at: (ms: number) => ({ x: x(ms), y: -6 * dent(ms, 40, down) + 1.6 * z * dent(ms, end + 20, end + 170), turn: 9 * z * (dent(ms, 60, 420) + dent(ms, down, end)) }) };
      return {
        "0": { pivot: [4, 52.5], at: (ms) => (ms < down ? { seen: 1 - ramp(ms, 60, 260, eased.even), wide: 1 } : { seen: 1, wide: tiny((46 + x(ms)) / 46), tall: 1 }) },
        "2": pen, "3": pen, "4": pen,
      };
    },
  },
  // The cursor blinks, and grows into a letter
  text: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how], grow = 860;
      const blink = (ms: number) => 1 - during(ms, 360, 480) - during(ms, 620, 740);
      return {
        "0": { pivot: [32, 12], at: (ms) => (ms < grow ? { wide: tiny(1 - ramp(ms, 0, 170, eased.in)), seen: ms < 170 ? 1 : 0 } : { wide: tiny(spring(ms, grow, 2.6, 0.32)), turn: 5 * z * knock(ms, grow + 60, 2.6, 0.3) }) },
        "1": { pivot: [32, 58], at: (ms) => ({ wide: 1 - 0.3 * ramp(ms, 40, 200, eased.both) + 0.3 * spring(ms, grow - 60, 2.6, 0.32), tall: 1 - 0.12 * z * dent(ms, grow - 170, grow) + 0.07 * z * knock(ms, grow, 2.7, 0.3), seen: blink(ms) }) },
      };
    },
  },
  // To and fro, and there is less of it every time
  eraser: {
    ms: 1900,
    tracks: (how) => {
      const z = zest[how], off = 1230;
      const rub = (ms: number) => 13 * ramp(ms, 100, 300, eased.both) - 7 * ramp(ms, 300, 420, eased.both) + 14 * ramp(ms, 420, 640, eased.both) - 8 * ramp(ms, 640, 760, eased.both) + 14 * ramp(ms, 760, 1000, eased.both);
      const left = (ms: number) => { let far = 0; for (let t = 100; t <= Math.min(ms, 1000); t += 10) far = Math.max(far, rub(t)); return 1 - far / 26; };
      return {
        "0": { at: (ms) => (ms < off ? { drawn: clamp(left(ms)), seen: left(ms) < 0.02 ? 0 : 1 } : { drawn: ramp(ms, off + 60, 1560, eased.both), seen: ms > off + 70 ? 1 : 0 }) },
        "1": { pivot: [17, 51], at: (ms) => ({ x: rub(ms) - 26 * ramp(ms, 1080, 1400, eased.both), y: -9 * hop(ms, 1080, 1400), turn: z * (9 * dent(ms, 100, 300) - 7 * dent(ms, 300, 420) + 9 * dent(ms, 420, 640) - 7 * dent(ms, 640, 760) + 9 * dent(ms, 760, 1000)), wide: 1 - 0.03 * z * dent(ms, 1380, 1540) }) },
      };
    },
  },
  // It loads, and then everything is there
  browser: {
    ms: 1650,
    cast: (p) => [line("M9 24.5H55", p.green.base, 4)],
    tracks: (how) => {
      const z = zest[how], there = 840;
      const blank = (i: number, pivot: Spot) => ({ pivot, at: (ms: number) => (ms < there ? { wide: tiny(1 - ramp(ms, 20 * i, 130 + 20 * i, eased.in)), seen: ms < 200 ? 1 : 0 } : { wide: tiny(spring(ms, there + 55 * i, 2.8, i ? 0.72 : 0.42)), tall: i ? 1 : undefined, seen: ms < there + 55 * i ? 0 : 1 }) });
      return {
        "0": { pivot: [32, 56], at: (ms) => jelly(0.045 * z * knock(ms, there, 3, 0.3)) },
        "5": blank(0, [20, 39]), "6": blank(1, [34, 32]), "7": blank(2, [34, 39.5]), "8": blank(3, [34, 47]),
        a: { at: (ms) => ({ drawn: 0.45 * ramp(ms, 170, 400, eased.out) + 0.2 * ramp(ms, 440, 620, eased.both) + 0.35 * ramp(ms, 660, there - 20, eased.in), seen: during(ms, 180, there + 180) * (1 - ramp(ms, there, there + 170, eased.even)) }) },
      };
    },
  },
  // Down to a little window, and out to every edge again
  fullscreen: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], big = 720;
      const small = (ms: number) => ramp(ms, 60, 340, eased.both) - spring(ms, big, 2.5, 0.4);
      return {
        "0": { pivot: [32, 32], at: (ms) => ({ wide: 1 + 0.05 * z * knock(ms, big + 90, 2.6, 0.3) }) },
        "1": { at: (ms) => ({ seen: during(ms, 40, 1300) }) },
        "2": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.54 * small(ms), x: 5 * small(ms), y: 3 * small(ms) }) },
        "2.2": { pivot: [32, 32], at: (ms) => ({ wide: 1 - 0.1 * z * dent(ms, big - 130, big + 30) + 0.12 * z * knock(ms, big + 60, 2.6, 0.3) }) },
      };
    },
  },
};
