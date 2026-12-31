import { dot, group, line, oval, path, rect } from "../parts";
import { clamp, dent, eased, hop, jelly, knock, ramp, spring, type Score, type Track } from "../score";
import { type Spot } from "./media";
import { behind, drop } from "./props";
import { tiny, zest } from "./post";

const white = "#ffffff", mid: Spot = [32, 32], still = () => ({});
const ink = (colour: string) => ({ line: colour, shade: colour, base: colour, light: colour, shine: white });
/** On from one moment to another, with soft ends. */
export const during = (ms: number, from: number, to: number, soft = 60) => ramp(ms, from, from + soft) * (1 - ramp(ms, to, to + soft));
const about = ([cx, cy]: Spot, degrees: number, x: number, y: number): Spot => {
  const a = (degrees * Math.PI) / 180, X = x - cx, Y = y - cy;
  return [cx + X * Math.cos(a) - Y * Math.sin(a), cy + X * Math.sin(a) + Y * Math.cos(a)];
};
/** An eye shut in a smile. */
const smile = (x: number, y: number, half: number, colour: string, width: number) => group("translate(0)", line(`M${x - half} ${y + half * 0.5}Q${x} ${y - half} ${x + half} ${y + half * 0.5}`, colour, width));

/** Logos with a face. Each has one quick act, as playful as the GitHub cat, and is home again in under a second and a half. */
export const mascots: Record<string, Score> = {
  // Flicks the ball off its antenna, looks after it, catches it again and laughs
  redditlogo: {
    ms: 1400,
    cast: () => [smile(23.2, 34.8, 3.4, "#ff4500", 2.4), smile(40.8, 34.8, 3.4, "#ff4500", 2.4)],
    tracks: (how) => {
      const z = zest[how], go = 190, back = 610, base: Spot = [32.4, 22.6], ball: Spot = [42.24, 16.13];
      const away = (ms: number) => ms > go && ms < back, glad = (ms: number) => during(ms, back - 20, 1010, 50);
      const lean = (ms: number) => z * (30 * dent(ms, 10, go + 50) - 24 * dent(ms, go - 20, go + 190) + 20 * knock(ms, back, 4.2, 0.16));
      const body: Track = { pivot: [32, 50], at: (ms) => ({ y: z * (1.2 * dent(ms, 0, go) - 2 * dent(ms, go, back) - 1.6 * Math.abs(Math.sin((ms - back) / 62)) * during(ms, back + 90, 950)), turn: z * (-4 * dent(ms, 0, go + 30) + 4 * dent(ms, go, back)), ...jelly(z * (0.13 * dent(ms, 0, go + 20) - 0.07 * dent(ms, go, go + 200) + 0.15 * dent(ms, back - 15, back + 140))) }) };
      const seen = (ms: number) => ({ ...body.at(ms), seen: glad(ms) > 0.5 ? 1 : 0 });
      const eye = (x: number): Track => ({ pivot: [x, 34.8], at: (ms) => ({ y: -1.3 * during(ms, go, back - 40), wide: 1 + 0.14 * during(ms, go, back - 40), seen: glad(ms) > 0.5 ? 0 : 1 }) });
      const tip = (ms: number) => { const [x, y] = about(base, lean(ms), ...ball); return { x: x - ball[0], y: y - ball[1] }; };
      return {
        "0": { pivot: [32, 60], at: (ms) => jelly(z * (0.04 * dent(ms, 0, go) + 0.05 * dent(ms, back, back + 160))) },
        "1": { ...body, bend: (x, y, ms) => {
          if (y > 22.4 || x < 30.5) return [x, y];
          // the bare end of the antenna, while the ball is gone
          const round = Math.hypot(x - ball[0], y - ball[1]) < 4.85, bare = round && away(ms);
          return about(base, lean(ms) * (round ? 1 : clamp((22.8 - y) / 5)), bare ? 38 + (x - ball[0]) * 0.2 : x, bare ? 16.4 + (y - ball[1]) * 0.2 : y);
        } },
        "2": body, "2.0": eye(23.2), "2.1": eye(40.8),
        "3": { ...body, at: (ms) => ({ ...body.at(ms) }) },
        "4": { ...body, at: (ms) => { const { y = 0, turn } = body.at(ms), to = tip(ms), t = clamp((ms - go) / (back - go)); return { turn, x: away(ms) ? 1 - t : to.x, y: y + (away(ms) ? 0 : to.y) - 11 * z * 4 * t * (1 - t) }; } },
        a: { ...body, at: seen }, b: { ...body, at: seen },
      };
    },
  },
  // Pinged: the red badge pops up, it jumps, and is so glad that it can't keep still
  discordlogo: {
    ms: 1400,
    cast: () => [group("translate(0)", dot(52, 13, 8.6, "#f23f42"), line("M50.2 10.6L52.6 9V17", white, 2.6)), smile(22.9, 34, 4.4, white, 2.8), smile(41, 34, 4.4, white, 2.8)],
    tracks: (how) => {
      const z = zest[how], ping = 70, up = 130, land = 430, read = 1080;
      const glad = (ms: number) => during(ms, land - 10, 1020, 50);
      const dance = (ms: number) => Math.sin((ms - land) / 58) * during(ms, land + 40, 940, 80);
      const body: Track = { pivot: [32, 50], at: (ms) => ({ y: -11 * z * hop(ms, up, land) - 1.6 * z * Math.abs(dance(ms)), turn: 5.5 * z * dance(ms), ...jelly(z * (0.12 * dent(ms, 20, up + 40) - 0.12 * dent(ms, up, up + 210) + 0.2 * dent(ms, land - 15, land + 130))) }) };
      const seen = (ms: number) => ({ ...body.at(ms), seen: glad(ms) > 0.5 ? 1 : 0 });
      const eye = (x: number): Track => ({ pivot: [x, 34], at: (ms) => ({ wide: 1 + 0.22 * during(ms, up - 40, land - 60), tall: 1 + 0.3 * during(ms, up - 40, land - 60), seen: glad(ms) > 0.5 ? 0 : 1 }) });
      return {
        "0": body, "0.1": eye(22.9), "0.2": eye(41),
        a: { pivot: [52, 13], at: (ms) => ({ y: 0.4 * (body.at(ms).y ?? 0), turn: -1.6 * (body.at(ms).turn ?? 0), wide: tiny(ms < read - 60 ? spring(ms, ping, 4, 0.34) : 1 + 0.15 * dent(ms, read - 60, read + 40) - ramp(ms, read, read + 110, eased.in)), seen: ms > ping && ms < read + 110 ? 1 : 0 }) },
        b: { ...body, at: seen }, c: { ...body, at: seen },
      };
    },
  },
  // A pat on the head, and another one. It shuts its eyes and wriggles with joy
  androidlogo: {
    ms: 1400,
    cast: () => [smile(18.9, 38.6, 3.9, "#202124", 2.7), smile(45.1, 38.6, 3.9, "#202124", 2.7)],
    tracks: (how) => {
      const z = zest[how], pats = [60, 330], glad = (ms: number) => during(ms, 120, 1000, 50);
      const pat = (ms: number) => pats.reduce((n, at) => n + dent(ms, at, at + 210), 0), up = (ms: number) => pats.reduce((n, at) => n + dent(ms, at + 170, at + 330), 0);
      const wriggle = (ms: number) => Math.sin((ms - 580) / 48) * during(ms, 600, 940, 90);
      const body: Track = { pivot: [32, 48.75], at: (ms) => ({ turn: 5 * z * wriggle(ms), y: -1.2 * z * Math.abs(wriggle(ms)), ...jelly(z * (0.25 * pat(ms) - 0.07 * up(ms))) }) };
      const seen = (ms: number) => ({ ...body.at(ms), seen: glad(ms) > 0.5 ? 1 : 0 });
      const eye: Track = { pivot: [32, 38.3], at: (ms) => ({ seen: glad(ms) > 0.5 ? 0 : 1 }) };
      return {
        "0": { ...body, bend: (x, y, ms) => {
          const side = x < 21.5 ? -1 : x > 42.6 ? 1 : 0;
          return side && y < 25 ? about([32 + side * 12.8, 26], (side * (40 * pat(ms) - 12 * up(ms)) + 20 * wriggle(ms - 60)) * clamp((25 - y) / 4.4), x, y) : [x, y];
        } },
        "1": body, "1.0": eye, "1.1": eye, a: { ...body, at: seen }, b: { ...body, at: seen },
      };
    },
  },
  // Arms wide open, and then such a hug that a heart pops out
  huggingfacelogo: {
    ms: 1450,
    cast: () => [behind(0, group("translate(32 10)", path("M0 7.6C-11.5 .5 -9.8 -8.4 -4.6 -8.4C-2 -8.4 -.5 -6.6 0 -5.2C.5 -6.6 2 -8.4 4.6 -8.4C9.8 -8.4 11.5 .5 0 7.6Z", "#ff3b5c")))],
    tracks: (how) => {
      const z = zest[how], hug = 390, free = 800;
      const open = (ms: number) => ramp(ms, 30, 210) - ramp(ms, 250, hug, eased.in);
      const tight = (ms: number) => ramp(ms, hug - 60, hug + 20) - spring(ms, free, 2.6, 0.42);
      const body: Track = { pivot: [32, 57], at: (ms) => ({ y: -1.5 * open(ms), turn: 3.4 * z * Math.sin((ms - hug) / 62) * during(ms, hug + 20, free - 60), tall: 1 + z * (0.05 * open(ms) + 0.05 * tight(ms) - 0.12 * dent(ms, hug - 30, hug + 130)), wide: 1 + z * (0.03 * open(ms) - 0.07 * tight(ms)) }) };
      const arms = (x: number, y: number, ms: number): Spot => {
        const down = eased.soft(clamp((y - 32) / 9)), out = x - 32, side = eased.soft(clamp((Math.abs(out) - 2) / 9)), way = Math.sign(out) * down * side * z;
        return [x + way * (7 * open(ms) - 6.4 * tight(ms)), y - down * side * z * (8 * open(ms) + 3 * tight(ms))];
      };
      const eye = (x: number): Track => ({ pivot: [x, 23], at: (ms) => ({ tall: 1 + 0.2 * open(ms) - 0.62 * during(ms, hug - 30, free), wide: 1 + 0.18 * during(ms, hug - 30, free) }) });
      return {
        "0": { ...body, bend: arms }, "2": { ...body, bend: arms }, "3": { ...body, bend: arms }, "1": body, "5": body, "6": body, "7": body,
        "4": { ...body, bend: (x, y, ms) => [32 + (x - 32) * (1 + 0.14 * tight(ms)), y + clamp((y - 31) / 6) * (2.4 * open(ms))] },
        "7.0": eye(22.9), "7.1": eye(40.1),
        a: { pivot: [32, 10], at: (ms) => { const t = ramp(ms, hug, hug + 330, eased.out); return { y: 8 - 19 * z * t, turn: 11 * Math.sin((ms - hug) / 90) * t, wide: tiny(0.4 + 0.6 * t + 0.16 * dent(ms, hug + 200, hug + 420) - 0.9 * ramp(ms, 980, 1130, eased.in)), seen: ms > hug - 20 && ms < 1130 ? 1 : 0 }; } },
      };
    },
  },
  // The fast one: up on two little legs, sprints on the spot, and plops down again
  bunlogo: {
    ms: 1400,
    cast: () => [behind(0, line("M25 49V63H29", "#ccbea7", 4)), behind(0, line("M38 49V63H42", "#ccbea7", 4)), behind(0, group("translate(0)", line("M-1 25H-9M-4 34H-15M-1 43H-9", "#ccbea7", 2.4)))],
    tracks: (how) => {
      const z = zest[how], up = 110, run = 200, stop = 830, land = 940;
      const on = (ms: number) => ramp(ms, up, run, eased.out) - ramp(ms, stop, land, eased.in), step = (ms: number) => (ms - run) / 27;
      const high = (ms: number) => -11 * on(ms) - 1.5 * z * Math.abs(Math.sin(step(ms))) * during(ms, run, stop);
      const body: Track = { pivot: [32, 56.5], at: (ms) => ({ x: 2 * z * on(ms), y: high(ms), turn: 9 * z * on(ms), ...jelly(z * (0.17 * dent(ms, 0, up + 60) - 0.05 * on(ms) + 0.24 * dent(ms, land - 15, land + 140) - 0.08 * dent(ms, land + 110, land + 270))) }) };
      const leg = (x: number, late: number): Track => ({ pivot: [x, 49], at: (ms) => ({ x: 2 * z * on(ms) + 1, y: high(ms) + 3.5 - 3.4 * Math.max(0, Math.cos(step(ms) + late)), turn: 48 * Math.sin(step(ms) + late), seen: ms > up + 20 && ms < land - 25 ? 1 : 0 }) });
      const eye: Track = { pivot: [32, 32], at: (ms) => ({ x: 1.6 * on(ms), tall: 1 - 0.45 * on(ms) - 0.85 * dent(ms, land - 20, land + 180) }) };
      return {
        "0": body, "0.5": eye, "0.6": eye, "0.7": { pivot: [32, 40.4], at: (ms) => ({ x: 1.6 * on(ms), tall: 1 + 0.4 * on(ms) + 0.35 * dent(ms, land + 40, land + 300), wide: 1 + 0.2 * on(ms) }) },
        a: leg(25, 0), b: leg(38, Math.PI),
        c: { pivot: [0, 34], at: (ms) => ({ x: 3 - 5 * (((ms - run) / 140) % 1), seen: during(ms, run + 20, stop - 40, 70) * 0.9 }) },
      };
    },
  },
  // A wallet with a mouth: a coin flies in, and goes down in one gulp
  phantomlogo: {
    ms: 1400,
    cast: () => [oval(43, 34.4, 3.9, 4.6, "#4b3a8c"), group("translate(0)", dot(0, 0, 6.4, "#f5b52e"), dot(0, 0, 3.9, "#ffd76a")), smile(38.3, 26.8, 2.7, "#ab9ff2", 2.2), smile(44.9, 26.8, 2.7, "#ab9ff2", 2.2)],
    tracks: (how) => {
      const z = zest[how], shut = 390, down = 720;
      const wide = (ms: number) => ramp(ms, 60, 200, eased.out) - ramp(ms, shut - 30, shut + 40), glad = (ms: number) => during(ms, shut + 10, 1010, 50);
      const body: Track = { pivot: [30, 46], at: (ms) => ({ x: z * (1.8 * wide(ms) - 1.5 * dent(ms, shut, shut + 170)), y: -2.4 * z * hop(ms, down, down + 230), turn: z * (-6 * wide(ms) + 5 * dent(ms, shut, shut + 200) + 4 * Math.sin((ms - down) / 55) * during(ms, down + 20, 960, 60)), ...jelly(z * (-0.06 * wide(ms) + 0.13 * dent(ms, shut, shut + 150))) }) };
      // what it has swallowed is a lump that goes from its mouth down to its tail
      const gulp = (x: number, y: number, ms: number): Spot => {
        const t = ramp(ms, shut + 20, down, eased.even), cx = 42 - 21 * t, cy = 32 + 6 * t, X = x - cx, Y = y - cy, far = Math.hypot(X, Y);
        const more = 6.4 * z * Math.exp(-(((x - cx) / 7.5) ** 2)) * during(ms, shut, down - 40, 90);
        return far < 1 ? [x, y] : [x + (X / far) * more * 0.5, y + (Y / far) * more];
      };
      const seen = (ms: number) => ({ ...body.at(ms), seen: glad(ms) > 0.5 ? 1 : 0 });
      const eye = (x: number): Track => ({ pivot: [x, 26.6], at: (ms) => { const { x: dx = 0, y = 0 } = body.at(ms); return { x: dx, y: y - 1.5 * wide(ms), wide: 1 + 0.25 * wide(ms), seen: glad(ms) > 0.5 ? 0 : 1 }; } });
      return {
        "1": { ...body, bend: gulp }, "2": eye(38.3), "3": eye(44.9),
        a: { pivot: [43, 34.4], at: (ms) => ({ ...body.at(ms), wide: tiny(wide(ms)), tall: tiny(wide(ms)), seen: wide(ms) > 0.03 ? 1 : 0 }) },
        b: { pivot: [0, 0], at: (ms) => { const t = ramp(ms, 60, shut, eased.even); return { x: 66 - 22 * t, y: 16 + 18 * t - 11 * 4 * t * (1 - t), turn: 300 * t, wide: tiny(Math.min(1, t * 5) * (1 - 0.72 * ramp(ms, shut - 90, shut))), seen: t > 0 && t < 1 ? 1 : 0 }; } },
        c: { ...body, at: seen }, d: { ...body, at: seen },
      };
    },
  },
  // Goes deep. Only its tail stands out of the water, and waves, and then the whale is back
  deepseeklogo: {
    ms: 1450,
    cast: () => [behind(0, path("M-5 1C-4.6 -6 -3.6 -10 -2 -13.4C-9 -13 -15 -17 -16.6 -24.4C-10 -25.4 -3 -23.4 0 -18C3 -23.4 10 -25.4 16.6 -24.4C15 -17 9 -13 2 -13.4C3.6 -10 4.6 -6 5 1Z", "#4d6bfe")), line("M10 55.6H54", "#4d6bfe", 2.8), ...[0.6, 0.5].map((size) => drop(ink("#4d6bfe"), 0, 0, size))],
    tracks: (how) => {
      const z = zest[how], up = 740, sea = 54.4;
      const under = (ms: number) => ramp(ms, 60, 300, eased.in) - ramp(ms, up, up + 170, eased.out), tail = (ms: number) => spring(ms, 260, 3, 0.42) - ramp(ms, up - 100, up + 10, eased.in);
      const wet = (x: number, far: number, high: number): Track => ({ pivot: [0, 0], at: (ms) => { const t = ramp(ms, up + 30, up + 370, eased.even); return { x: x + far * t, y: 54 - high * 4 * t * (1 - t), turn: far * 3 * t, wide: tiny(1 - 0.35 * t), seen: t > 0 && t < 1 ? 1 : 0 }; } });
      return {
        "0": { pivot: [32, sea], at: (ms) => ({ y: -7 * z * hop(ms, up + 90, up + 330), ...jelly(z * (0.1 * dent(ms, 0, 160) - 0.07 * dent(ms, up + 60, up + 260) + 0.12 * dent(ms, up + 310, up + 450))) }), bend: (x, y, ms) => {
          const [c, d] = about([32, 34], -14 * under(ms), x, y);
          return [c, Math.min(sea, d + 50 * under(ms))];
        } },
        a: { pivot: [0, 0], at: (ms) => ({ x: 32, y: 55, turn: 20 * z * Math.sin((ms - 340) / 52) * during(ms, 340, up - 60, 70), tall: tiny(tail(ms)), wide: tiny(0.6 + 0.4 * tail(ms)), seen: ms > 260 && ms < up + 10 ? 1 : 0 }) },
        b: { pivot: [32, 55.6], at: (ms) => ({ wide: 0.7 + 0.3 * ramp(ms, 120, 320, eased.out) + 0.05 * Math.sin(ms / 60) + 0.25 * ramp(ms, up, up + 300, eased.out), seen: ramp(ms, 120, 210) * (1 - ramp(ms, up + 120, up + 300)) }) },
        c: wet(10, -9, 13), d: wet(54, 9, 15),
      };
    },
  },
  // The graph shoots up. It tilts its head at it, one way and the other, and wags its tail
  datadoglogo: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], spike = 90;
      const tilt = (ms: number) => z * (-15 * ramp(ms, 270, 370) + 29 * ramp(ms, 560, 680) - 14 * ramp(ms, 880, 1010));
      const wag = (ms: number) => 26 * z * Math.sin(ms / 38) * during(ms, 260, 1000, 90);
      // only the head turns: the farther from its middle, the less, and the edge of the picture stays put
      const head = (x: number, y: number, ms: number): Spot => {
        if (y > 55.4 && x > 17 && x < 31) return about([27, 54], wag(ms) * clamp((y - 55.4) / 2.5), x, y);
        const near = eased.soft(clamp(1.35 - Math.hypot((x - 31) / 20, (y - 22) / 16) * 1.0));
        return about([31, 31], tilt(ms) * near, x, y);
      };
      const eye = (x: number, y: number): Track => ({ pivot: [x, y], at: (ms) => ({ wide: 1 + 0.35 * during(ms, 230, 860), tall: 1 + 0.35 * during(ms, 230, 860) - 0.9 * dent(ms, 470, 590) }), bend: head });
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ y: -3 * z * hop(ms, 230, 400), ...jelly(z * (0.06 * dent(ms, 30, 250) + 0.07 * dent(ms, 385, 500))) }) },
        "0.1": { at: still, bend: head }, "0.4": eye(40.8, 20.6), "0.5": eye(29.6, 22.7), "0.6": { at: still, bend: head },
        "0.3": { pivot: [43.5, 53.5], at: (ms) => ({ tall: 1 - 0.75 * (ramp(ms, 0, spike) - spring(ms, spike + 60, 3, 0.36)) }) },
      };
    },
  },
  // A request goes out, and the answer is there at once: OK
  postmanlogo: {
    ms: 1400,
    cast: () => [group("translate(0)", rect(-8, -5.7, 16, 11.4, 2, white), line("M-5.8 -3.4L0 1.2L5.8 -3.4", "#ff6c37", 1.9)), group("translate(0)", dot(0, 0, 9.4, white), dot(0, 0, 7.6, "#0cbb52"), line("M-3.5 .2L-.9 2.8L3.7 -2.4", white, 2.5))],
    tracks: (how) => {
      const z = zest[how], send = 260, gone = 430, ok = 510, off = 1020;
      return {
        "0": { pivot: mid, at: (ms) => ({ x: z * (1.5 * dent(ms, send, gone) - 1.5 * dent(ms, ok - 20, ok + 140)), wide: 1 + 0.03 * z * dent(ms, ok, ok + 180) }) },
        "1": { pivot: [18, 46.5], at: (ms) => ({ turn: z * (-9 * (ramp(ms, 80, 230) - ramp(ms, 230, send + 40, eased.in)) + 9 * dent(ms, send, gone + 40) + 5 * Math.sin((ms - ok) / 45) * during(ms, ok + 60, 860, 70)), y: -4.4 * z * (hop(ms, ok + 40, ok + 210) + 0.7 * hop(ms, ok + 210, ok + 350)) }) },
        a: { pivot: [0, 0], at: (ms) => { const come = spring(ms, 40, 3.6, 0.45), go = ramp(ms, send, gone, eased.in); return { x: 43 - 3 * dent(ms, 130, send + 30) + 30 * go, y: 44.5 - 3 * go, turn: -8 * go, wide: tiny(come * (1 - 0.3 * ramp(ms, gone - 50, gone))), tall: tiny(come * (1 - 0.35 * go)), seen: ms > 40 ? 1 - ramp(ms, gone - 50, gone) : 0 }; } },
        b: { pivot: [0, 0], at: (ms) => ({ x: 48, y: 47.5, turn: -40 * (1 - spring(ms, ok, 3.4, 0.36)), wide: tiny(spring(ms, ok, 3.4, 0.32) - ramp(ms, off, off + 110, eased.in)), seen: ms > ok && ms < off + 110 ? 1 : 0 }) },
      };
    },
  },
  // Its eyes are a pause sign. Pressed, they turn into play, and it bobs along to the stream
  twitchlogo: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], play = 130, pause = 900;
      const on = (ms: number) => spring(ms, play, 3.4, 0.5) * (1 - ramp(ms, pause, pause + 110));
      const beat = (ms: number) => Math.abs(Math.sin(((ms - 260) / 200) * Math.PI)) * (ms > 260 && ms < 860 ? 1 : 0), way = (ms: number) => Math.sin(((ms - 260) / 200) * Math.PI) * (ms > 260 && ms < 860 ? 1 : 0);
      const body: Track = { pivot: [26, 58], at: (ms) => ({ y: -5 * z * beat(ms), turn: 6 * z * way(ms), ...jelly(z * (0.15 * dent(ms, 20, 210) - 0.03 * beat(ms) + [460, 660, 860].reduce((n, at) => n + 0.1 * dent(ms, at - 45, at + 65), 0) + 0.06 * dent(ms, pause, pause + 160))) }) };
      // a bar becomes one half of the triangle
      const half = (left: number, corners: [Spot, Spot, Spot, Spot]): Track => ({ at: still, bend: (x, y, ms) => {
        const u = (x - left) / 4, v = (y - 15) / 12, [a, b, c, d] = corners, t = on(ms);
        const to = [0, 1].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v);
        return [x + (to[0] - x) * t, y + (to[1] - y) * t];
      } });
      return {
        "0": body, "1": body, "2": body,
        "2.0": half(31, [[32, 13], [39.4, 17.2], [39.4, 25.6], [32, 29.8]]),
        "2.1": half(42, [[39, 17], [46.8, 21.4], [46.8, 21.4], [39, 25.8]]),
      };
    },
  },
};
