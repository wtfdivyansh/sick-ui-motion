import { box, form, group, line, path, rect, dot, tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

const mid: Spot = [32, 32];

export const aiFour: Record<string, Score> = {
  // Runs off to one side, off to the other, and is put back on its way both times
  guardrails: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], top = 270, low = 590, home = 880;
      const straight = (t: number) => t;
      const x = (ms: number) => 15 * ramp(ms, 60, top, eased.in) - 30 * ramp(ms, top, low, straight) + 15 * ramp(ms, low, home, eased.out);
      const y = (ms: number) => -9.5 * ramp(ms, 60, top, eased.in) + 19 * ramp(ms, top, low, straight) - 9.5 * ramp(ms, low, home, eased.out);
      return {
        "0": { pivot: [32, 11], at: (ms) => ({ y: -3.4 * z * knock(ms, top, 3.6, 0.24), turn: 3 * z * knock(ms, top, 3.6, 0.24) }) },
        "1": { pivot: [32, 53], at: (ms) => ({ y: 3.4 * z * knock(ms, low, 3.6, 0.24), turn: 3 * z * knock(ms, low, 3.6, 0.24) }) },
        "3": { pivot: mid, at: (ms) => ({ x: x(ms), y: y(ms), ...jelly(0.26 * z * (dent(ms, top - 35, top + 75) + dent(ms, low - 35, low + 75))) }) },
      };
    },
  },
  // Pulled out to the size of the frame, and only then does it come sharp
  upscale: {
    ms: 1650,
    cast: (p) => [behind(3, group("translate(0)", rect(9.5, 9.5, 45, 45, 3, p.sky.base), dot(42, 21, 5.6, p.gold.base), path("M9.5 46L23 33Q26 30.4 29 33L38 42L43 37.4Q45.6 35.2 48 37.4L54.5 43.5V51.5Q54.5 54.5 51.5 54.5H12.5Q9.5 54.5 9.5 51.5Z", p.green.base)))],
    tracks: (how) => {
      const z = zest[how], big = 440, sharp = 520, back = 1080;
      const size = (ms: number) => ramp(ms, 60, big, eased.in) + 0.05 * z * knock(ms, big, 3, 0.3) * during(ms, big, back) - ramp(ms, back, back + 230, eased.soft);
      return {
        "0": { pivot: mid, at: (ms) => ({ wide: 1 + 0.07 * z * knock(ms, big, 3, 0.3) }) },
        "1": { at: (ms) => { const t = ms < 700 ? 1 - ramp(ms, 60, 240) : ramp(ms, back + 100, back + 280, eased.out); return { x: 7 * (1 - t), y: -7 * (1 - t), wide: tiny(t), seen: t > 0.03 ? 1 : 0 }; } },
        "2": { pivot: [9.5, 54.5], at: (ms) => ({ wide: 1 + 1.045 * size(ms) }) },
        a: { pivot: [9.5, 54.5], at: (ms) => ({ wide: (1 + 1.045 * size(ms)) / 2.045, seen: ramp(ms, sharp, sharp + 90) * (1 - ramp(ms, back + 20, back + 130)) }) },
      };
    },
  },
  // Three to choose from come up in turn, and the middle one is pressed
  suggestedprompts: {
    ms: 1500,
    cast: (p) => [behind(2, group("translate(0)", form(p.paper, "M17 23.5H53Q59 23.5 59 29.5V34.5Q59 40.5 53 40.5H17Q11 40.5 11 34.5V29.5Q11 23.5 17 23.5Z"), line("M20 32H46", p.slate.shade, 4)))],
    tracks: (how) => {
      const z = zest[how], pick = 800;
      const pop = (i: number, y: number) => ({ pivot: [i === 1 ? 35 : 26, y] as Spot, at: (ms: number) => { const t = ms < 130 ? 1 - ramp(ms, 0, 110, eased.in) : spring(ms, 140 + 120 * i, 2.9, 0.42); return { y: 15 * (1 - t), wide: tiny(0.3 + 0.7 * t), seen: t > 0.05 ? 1 : 0 }; } });
      const one = pop(1, 32), chosen = (ms: number) => { const at = one.at(ms); return { ...at, wide: at.wide * (1 - 0.13 * dent(ms, pick - 110, pick + 70) + 0.13 * z * knock(ms, pick + 10, 2.9, 0.28)) }; };
      return {
        "0": { ...pop(0, 11), at: (ms) => ({ ...pop(0, 11).at(ms), x: -2.5 * z * knock(ms, pick + 10, 2.8, 0.35) }) },
        "1": { pivot: [35, 32], at: chosen },
        "2": { ...pop(2, 53), at: (ms) => ({ ...pop(2, 53).at(ms), x: -2.5 * z * knock(ms, pick + 10, 2.8, 0.35) }) },
        a: { pivot: [35, 32], at: (ms) => ({ ...chosen(ms), seen: ms > 125 && one.at(ms).seen ? 1 - ramp(ms, pick - 20, pick + 30) : 0 }) },
      };
    },
  },
  // You speak, it goes quiet, and then it answers in a voice of its own
  voicemode: {
    ms: 1700,
    cast: (p) => [behind(1, group("translate(0)", dot(32, 32, 26.5, p.blue.line), dot(32, 32, 24.4, p.blue.base)))],
    tracks: (how) => {
      const z = zest[how], stop = 540, start = 740, end = 1290;
      const on = (ms: number, from: number, to: number) => ramp(ms, from, from + 90) * (1 - ramp(ms, to - 90, to));
      const mine = (ms: number) => on(ms, 40, stop), its = (ms: number) => on(ms, start, end);
      const swell = (ms: number) => ({ wide: 1 + 0.05 * z * (mine(ms) * Math.sin(ms / 48) + 1.3 * its(ms) * Math.sin(ms / 78)) - 0.07 * dent(ms, stop - 80, start + 60) });
      const loud = [0.55, 1, 0.75, 0.45], rest = [14, 28, 20, 10];
      const bar = (i: number) => ({ pivot: [17 + 10 * i, 32] as Spot, at: (ms: number) => {
        const voice = mine(ms) * (0.35 + 0.95 * Math.abs(Math.sin(ms / 58 + i * 1.9))) + its(ms) * (0.3 + 1.05 * Math.abs(Math.sin(ms / 104 - i * 0.8)));
        const still = 1 - ramp(ms, 0, 100) + ramp(ms, end - 40, end + 130), hush = Math.max(0, 1 - still - mine(ms) - its(ms)) * 0.16;
        return { wide: 1, tall: tiny(still + hush + (voice * loud[(i + (ms > start ? 1 : 0)) % 4] * 28) / rest[i]) };
      } });
      return { "0": { pivot: mid, at: swell }, "1": bar(0), "2": bar(1), "3": bar(2), "4": bar(3), a: { pivot: mid, at: (ms) => ({ ...swell(ms), seen: ramp(ms, start - 70, start + 40) * (1 - ramp(ms, end + 20, end + 170)) }) } };
    },
  },
  // It watches the pointer cross the page, press, and leave again
  browseragent: {
    ms: 1650,
    cast: (p) => [group("translate(0)", path("M0 0V15.5L4 12L7 18.5L10.4 17L7.5 10.8L12.6 10.4Z", p.gold.base, p.gold.line, 2.4))],
    tracks: (how) => {
      const z = zest[how], click = 640;
      const stops: [number, number, number][] = [[0, 2, 60], [120, 2, 58], [click - 160, 44, 42], [click + 170, 44, 42], [click + 520, 46, -12], [1650, 46, -12]];
      const pointer = (ms: number) => { let x = stops[0][1], y = stops[0][2]; for (let i = 1; i < stops.length; i++) { const t = ramp(ms, stops[i - 1][0], stops[i][0], eased.soft); x += (stops[i][1] - stops[i - 1][1]) * t; y += (stops[i][2] - stops[i - 1][2]) * t; } return [x, y]; };
      const look = (ms: number) => { const [x, y] = pointer(ms), on = ramp(ms, 90, 240) * (1 - ramp(ms, click + 420, click + 640)); return { x: on * Math.max(-6, Math.min(6, (x - 32) * 0.3)), y: on * Math.max(-3.4, Math.min(3.4, (y - 35) * 0.25)) }; };
      return {
        "0": { pivot: [32, 56], at: (ms) => jelly(0.05 * z * knock(ms, click, 3, 0.3)) },
        "2": { at: look },
        a: { pivot: [0, 0], at: (ms) => { const [x, y] = pointer(ms); return { x, y, wide: 1 - 0.2 * dent(ms, click - 90, click + 90), seen: ramp(ms, 130, 230) * (1 - ramp(ms, click + 300, click + 420)) }; } },
      };
    },
  },
  // One after another they come on, and then they turn to each other
  agentteam: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], on = [150, 280, 410];
      const lit = (i: number, x: number, y: number, look: (ms: number) => number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ x: look(ms), y: -4 * z * hop(ms, on[i], on[i] + 210), wide: 1, tall: ms < 130 ? tiny(1 - 0.9 * ramp(ms, 0, 90)) : tiny(0.1 + 0.9 * spring(ms, on[i], 3, 0.32)) }) });
      const jump = (i: number, y: number) => ({ pivot: [32, y] as Spot, at: (ms: number) => ({ y: -4 * z * hop(ms, on[i], on[i] + 210) }) });
      const turn = (ms: number) => ramp(ms, 620, 760) - ramp(ms, 1130, 1260);
      return {
        "0": jump(0, 30), "1": lit(0, 13, 22.4, (ms) => 2.6 * turn(ms)),
        "2": jump(2, 30), "3": lit(2, 51, 22.4, (ms) => -2.6 * turn(ms)),
        "4": jump(1, 56), "5": lit(1, 32, 42.6, (ms) => -3.6 * ramp(ms, 620, 740) + 7.2 * ramp(ms, 850, 990) - 3.6 * ramp(ms, 1130, 1260)),
      };
    },
  },
  // One card is pulled up out of the box, looked at, and slipped back
  promptlibrary: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how], back = 830;
      const up = (ms: number) => spring(ms, 130, 2.5, 0.5) - ramp(ms, back - 190, back, eased.in);
      const part = (ms: number) => ramp(ms, 0, 180) - ramp(ms, back - 60, back + 90);
      return {
        "0": { pivot: [32, 50], at: (ms) => ({ y: -1.6 * part(ms), turn: -3 * z * part(ms) }) },
        "1": { pivot: [32, 50], at: (ms) => ({ y: -11 * up(ms), turn: 5 * z * dent(ms, 180, back) }) },
        "2": { pivot: [32, 50], at: (ms) => ({ y: 2.4 * part(ms) }) },
        "3": { pivot: [32, 59], at: (ms) => jelly(z * (0.07 * dent(ms, 0, 190) + 0.13 * dent(ms, back - 10, back + 150))) },
      };
    },
  },
  // Asked for something, it pulls the ones that are alike together
  vectordatabase: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how], go = 200, off = 820;
      const spots: Spot[] = [[8, 9], [23, 6], [16, 21], [41, 8], [56, 6], [50, 21]], to: Spot[] = [[11.5, 10.5], [19.5, 10.5], [15.5, 17.4], [45, 10.5], [53, 10.5], [49, 17.4]];
      const near = (ms: number, i: number) => spring(ms, go + 35 * (i % 3), 2.7, 0.42) - spring(ms, off + 25 * (i % 3), 2.4, 0.5);
      return {
        "0": { pivot: [32, 59], at: (ms) => jelly(z * (0.13 * dent(ms, 0, go + 40) - 0.07 * knock(ms, go + 40, 3, 0.3))) },
        ...Object.fromEntries(spots.map(([x, y], i) => [String(i + 1), { pivot: [x, y] as Spot, at: (ms: number) => ({ x: (to[i][0] - x) * near(ms, i), y: (to[i][1] - y) * near(ms, i) + 2 * dent(ms, 0, go + 60), wide: 1 + 0.12 * z * near(ms, i) }) }])),
      };
    },
  },
  // The picture behind is rolled up and away, and only the person is left
  removebackground: {
    ms: 1450,
    cast: (p) => [
      behind(1, group("translate(0)", path("M11.4 6.4H52.6Q57.6 6.4 57.6 11.4V52.6Q57.6 57.6 52.6 57.6H11.4Q6.4 57.6 6.4 52.6V11.4Q6.4 6.4 11.4 6.4Z", p.sky.base), path("M11.6 18C11.6 10.8 22.4 10.8 22.4 18C22.4 25.2 11.6 25.2 11.6 18Z", p.gold.base), path("M6.4 42L20 31L30 40L44 26L57.6 39V52.6Q57.6 57.6 52.6 57.6H11.4Q6.4 57.6 6.4 52.6Z", p.green.base))),
      behind(1, tube(p.paper, "M57 7V57", 8)),
    ],
    tracks: (how) => {
      const z = zest[how], go = 330, gone = 820;
      const left = (ms: number) => ramp(ms, 0, 190) - ramp(ms, go, gone, eased.soft);
      return {
        "1": { pivot: [32, 58], at: (ms) => jelly(-0.11 * z * knock(ms, gone - 40, 2.8, 0.28)) },
        a: { at: (ms) => ({ seen: left(ms) > 0.02 ? 1 : 0 }), bend: (x, y, ms) => [Math.min(x, 6.4 + 51.2 * left(ms)), y] },
        b: { pivot: [57, 32], at: (ms) => ({ x: -50 * (1 - left(ms)), wide: 1 + 0.7 * (1 - left(ms)), tall: 1 - 0.8 * ramp(ms, gone - 90, gone), seen: during(ms, 40, gone - 10) }) },
      };
    },
  },
  // Nobody touches it, and still the pointer goes over there, clicks, and a window opens
  computeruse: {
    ms: 1650,
    cast: (p) => [behind(3, group("translate(0)", box(p.paper, 12, 12, 40, 26, 4), rect(13.3, 13.3, 37.4, 6, 2.6, p.violet.base), line("M19 26H37M19 32H30", p.slate.shade, 3.2)))],
    tracks: (how) => {
      const z = zest[how], click = 560, shut = 1060;
      const there = (ms: number) => ramp(ms, 90, click - 90, eased.soft) - ramp(ms, shut, shut + 260);
      const open = (ms: number) => (ms < shut - 130 ? spring(ms, click + 40, 2.8, 0.45) : 1 - ramp(ms, shut - 130, shut + 20, eased.in));
      return {
        "0": { pivot: [32, 57], at: (ms) => ({ y: 0.9 * z * knock(ms, click, 3.4, 0.3) }) },
        "2": { pivot: [19.5, 20], at: (ms) => ({ wide: 1 - 0.18 * dent(ms, click - 80, click + 80) }) },
        "3": { pivot: [35, 24], at: (ms) => ({ x: -14 * there(ms), y: -3 * there(ms) + 8 * z * dent(ms, 90, click - 90), wide: 1 - 0.18 * dent(ms, click - 80, click + 80) }) },
        a: { pivot: [19.5, 20], at: (ms) => ({ wide: tiny(open(ms)), seen: open(ms) > 0.03 ? 1 : 0 }) },
      };
    },
  },
};
