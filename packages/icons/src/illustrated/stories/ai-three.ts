import { cube } from "../models";
import { line } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, spring, type Score } from "../score";
import { type Spot } from "./media";
import { tiny, zest } from "./post";
import { behind } from "./props";

export const aiThree: Record<string, Score> = {
  // The voice comes out as a wave, and behind it the wave settles into writing
  speechtotext: {
    ms: 1650,
    tracks: (how) => {
      const z = zest[how], from = [170, 510, 800], long = [330, 280, 230], ends = [39, 30, 24];
      const talk = (ms: number) => from.reduce((n, at, i) => n + ramp(ms, at, at + 60) * (1 - ramp(ms, at + long[i] - 50, at + long[i] + 20)), 0);
      const row = (i: number) => {
        const edge = (ms: number) => (ms < from[0] - 30 ? 1 - ramp(ms, 0, 120) : ramp(ms, from[i], from[i] + long[i], eased.even));
        return {
          at: (ms: number) => ({ seen: edge(ms) > 0.02 ? 1 : 0 }),
          bend: (at: number, y: number, ms: number): Spot => {
            const x = Math.min(at, 12 + (ends[i] - 12) * edge(ms));
            const said = from[i] + (long[i] * (x - 12)) / (ends[i] - 12);
            const loud = ms < from[i] ? 0 : Math.exp(-Math.max(0, ms - said) / 85) * (1 - ramp(ms, from[i] + long[i] + 100, from[i] + long[i] + 260));
            return [x, y + 5.4 * loud * Math.sin(x * 0.72 - ms / 34)];
          },
        };
      };
      return {
        "1": row(0),
        "2": row(1),
        "3": row(2),
        "4": { pivot: [45, 60], at: (ms) => ({ turn: -5 * z * talk(ms) }) },
        "5": { pivot: [45, 60], at: (ms) => ({ turn: -5 * z * talk(ms), wide: 1 + 0.07 * z * talk(ms) * Math.sin(ms / 24), tall: 1 - 0.07 * z * talk(ms) * Math.sin(ms / 24) }) },
      };
    },
  },
  // The big one looks down, and out drops a small one that opens its eyes
  subagent: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], out = 230, land = 440, wake = 640;
      const down = (ms: number) => ramp(ms, 60, 200) - ramp(ms, 900, 1060);
      const y = (ms: number) => (ms < out ? -20 * ramp(ms, 0, 110) : -20 * (1 - ramp(ms, out, land, eased.in)) - 4.5 * z * hop(ms, land + 20, land + 190));
      const flat = (ms: number) => 0.3 * z * dent(ms, land - 20, land + 110);
      return {
        "0": { pivot: [32, 60], at: (ms) => ({ y: y(ms), ...jelly(flat(ms)) }) },
        "1": { pivot: [32, 52.4], at: (ms) => ({ y: y(ms) + 3 * flat(ms), wide: 1, tall: ms < 60 ? 1 : tiny(0.2 + 0.8 * spring(ms, wake, 3, 0.3)) }) },
        "2": { pivot: [32, 39], at: (ms) => jelly(z * (0.13 * dent(ms, 60, out + 40) - 0.08 * knock(ms, out + 40, 3, 0.3))) },
        "3": { pivot: [32, 25], at: (ms) => ({ y: 4 * down(ms) }) },
      };
    },
  },
  // Line after line is swallowed at the back, and comes out at the front as sound
  texttospeech: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], eat = [120, 290, 460], back = 860;
      const row = (i: number) => ({ at: (ms: number) => (ms < 700 ? { x: 19 * ramp(ms, eat[i], eat[i] + 170, eased.in), seen: ms < eat[i] + 168 ? 1 : 0 } : { x: -13 * (1 - ramp(ms, back + 60 * i, back + 220 + 60 * i, eased.out)), wide: tiny(ramp(ms, back + 60 * i, back + 180 + 60 * i)), tall: 1, seen: ms > back + 60 * i + 15 ? 1 : 0 }) });
      const gulp = (ms: number) => eat.reduce((n, at) => n + dent(ms, at + 90, at + 270), 0), say = (ms: number, late: number) => eat.reduce((n, at) => n + dent(ms, at + 170 + late, at + 340 + late), 0);
      return {
        "0": row(0),
        "1": row(1),
        "2": row(2),
        "3": { pivot: [24, 32], at: (ms) => ({ wide: 1 - 0.06 * z * gulp(ms) + 0.09 * z * say(ms, 0), tall: 1 + 0.15 * z * say(ms, 0) }) },
        "4": { pivot: [40, 32], at: (ms) => ({ wide: 1 + 0.16 * z * say(ms, 20), x: -7 * (dent(ms, 0, 330) - 0.4 * say(ms, 20)) }) },
        "5": { pivot: [40, 32], at: (ms) => ({ wide: 1 + 0.12 * z * say(ms, 70), x: -9 * (dent(ms, 0, 380) - 0.25 * say(ms, 70)) }) },
      };
    },
  },
  // Reads down the code, stops at the line that is wrong, puts it right, and signs it off
  aicodereview: {
    ms: 1700,
    cast: (p) => [behind(3, line("M13 28H33", p.red.base, 5))],
    tracks: (how) => {
      const z = zest[how], see = 560, home = 930;
      const away = (ms: number) => ramp(ms, 30, 260) - ramp(ms, home, home + 230), lower = (ms: number) => ramp(ms, 300, 520);
      return {
        "2": { at: (ms) => ({ x: ms < home ? 1.4 * z * knock(ms, see, 6, 0.12) : 0 }) },
        "4": { pivot: [42, 42], at: (ms) => ({ x: away(ms) * (-20 + 2 * lower(ms)), y: away(ms) * (-25 + 11 * lower(ms)), wide: 1 + 0.12 * z * dent(ms, see, home) + 0.12 * z * knock(ms, home + 260, 3, 0.3) }) },
        "4.0": { at: (ms) => ({ seen: 1 - ramp(ms, 0, 60) + ramp(ms, home + 60, home + 190) }) },
        "4.3": { at: (ms) => { const t = ms < 300 ? 1 - ramp(ms, 0, 90) : ramp(ms, home + 200, home + 380, eased.out); return { drawn: t, seen: t > 0.03 ? 1 : 0 }; } },
        a: { at: (ms) => ({ seen: ramp(ms, see - 20, see + 30) * (1 - ramp(ms, home - 60, home + 40)), x: 1.4 * z * knock(ms, see, 6, 0.12) }) },
      };
    },
  },
  // The gear winds the page down until it clicks in
  systemprompt: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], shut = 720;
      const up = (ms: number) => ramp(ms, 0, 190) - ramp(ms, 250, shut, eased.soft);
      return {
        "0": { pivot: [29, 57], at: (ms) => ({ y: -9 * up(ms) + 2.6 * z * knock(ms, shut, 3.4, 0.3) }) },
        "1": { pivot: [46, 46], at: (ms) => ({ turn: 90 * ramp(ms, 0, 190) + 270 * ramp(ms, 250, shut, eased.soft) + 9 * z * knock(ms, shut, 3.4, 0.3), wide: 1 + 0.12 * z * knock(ms, shut, 2.8, 0.3) }) },
      };
    },
  },
  // Three kinds of thing, and the last one wedges in and makes them one
  multimodal: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how], a = 330, b = 440, c = 610;
      const inn = (ms: number, at: number) => ramp(ms, 0, 150) - ramp(ms, at - 170, at, eased.in);
      const wedge = (ms: number) => 2.6 * z * knock(ms, c - 10, 3, 0.32);
      return {
        "0": { pivot: [18, 18], at: (ms) => ({ x: -4.5 * inn(ms, a) - wedge(ms) - 1.6 * z * knock(ms, b, 3.4, 0.35), y: -4 * inn(ms, a), turn: -11 * inn(ms, a) - 3 * z * knock(ms, c, 3, 0.32) }) },
        "1": { pivot: [46, 18], at: (ms) => ({ x: 4.5 * inn(ms, b) + wedge(ms), y: -4 * inn(ms, b), turn: 11 * inn(ms, b) + 3 * z * knock(ms, c, 3, 0.32) }) },
        "2": { pivot: [32, 46], at: (ms) => ({ y: 6 * inn(ms, c) + 1.8 * z * knock(ms, c, 3, 0.32), turn: -8 * dent(ms, 0, c - 60) }) },
      };
    },
  },
  // Asleep until the hand comes round to the hour
  scheduledagent: {
    ms: 1600,
    tracks: (how) => {
      const z = zest[how], hour = 780;
      const nod = (ms: number) => ramp(ms, 0, 180) - spring(ms, hour, 2.7, 0.36);
      return {
        "0": { pivot: [27, 48], at: (ms) => ({ y: 2.6 * nod(ms), ...jelly(0.06 * nod(ms)) }) },
        "1": { pivot: [27, 29.8], at: (ms) => ({ y: 4 * nod(ms), wide: 1, tall: tiny(1 - 0.82 * nod(ms)) }) },
        "2": { pivot: [47, 47], at: (ms) => ({ turn: 13 * z * knock(ms, hour, 5, 0.16), wide: 1 + 0.16 * z * knock(ms, hour, 2.7, 0.3) }) },
        "2.3": { pivot: [47, 47], at: (ms) => ({ turn: 360 * ramp(ms, 130, hour, eased.soft) }) },
      };
    },
  },
  // Holds the key up, waits, and gets its yes
  permissionrequest: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how], yes = 760;
      const ask = (ms: number) => spring(ms, 190, 2.6, 0.45) - ramp(ms, yes + 60, yes + 250), press = (ms: number) => 0.1 * z * dent(ms, yes - 10, yes + 160);
      return {
        "0": { pivot: [51, 38], at: (ms) => ({ y: 15 * (ramp(ms, 0, 170) - spring(ms, 190, 2.6, 0.45)), turn: 11 * z * (dent(ms, 420, 590) - dent(ms, 560, 730)) }) },
        "1": { pivot: [23, 58], at: (ms) => jelly(press(ms)) },
        "2": { pivot: [23, 43], at: (ms) => ({ x: 2.6 * ask(ms), y: -2.6 * ask(ms) + 3 * press(ms) }) },
        "3": { pivot: [47, 49], at: (ms) => (ms < 400 ? { wide: tiny(1 - ramp(ms, 0, 130, eased.in)) } : { wide: 1 + 0.5 * (1 - ramp(ms, yes - 130, yes, eased.in)) + 0.16 * z * knock(ms, yes, 2.8, 0.3), seen: ramp(ms, yes - 130, yes - 60) }) },
      };
    },
  },
  // Nobody at the wheel: it takes the bend by itself and comes back straight
  automode: {
    ms: 1500,
    tracks: (how) => {
      const z = zest[how];
      const turn = (ms: number) => -115 * z * ramp(ms, 60, 420) + 115 * z * spring(ms, 560, 1.7, 0.5);
      return { "0": { pivot: [32, 32], at: (ms) => ({ turn: turn(ms) }) }, "1": { pivot: [32, 32], at: (ms) => ({ turn: turn(ms) }) }, "2": { pivot: [32, 32], at: (ms) => ({ turn: turn(ms), wide: 1 + 0.35 * z * dent(ms, 60, 520) + 0.25 * z * knock(ms, 560, 2.4, 0.3) }) } };
    },
  },
  // Every click of the dial, and the model is a little different
  finetuning: {
    ms: 1500,
    cast: (p) => [behind(1, cube(p.blue, 25, 25, 21)), behind(1, cube(p.green, 25, 25, 21))],
    tracks: (how) => {
      const z = zest[how], one = 170, two = 420, three = 720, four = 940;
      const clicks = (ms: number) => [one, two, three, four].reduce((n, at) => n + knock(ms, at + 60, 3.2, 0.34), 0);
      const body = { pivot: [25, 25] as Spot, at: (ms: number) => ({ wide: 1 + 0.075 * z * clicks(ms) }) };
      return {
        "0": body,
        "1": { pivot: [47, 47], at: (ms) => ({ turn: 65 * (ramp(ms, one - 80, one + 70, eased.over) + ramp(ms, two - 80, two + 70, eased.over) - ramp(ms, three - 80, three + 70, eased.over) - ramp(ms, four - 80, four + 70, eased.over)) }) },
        a: { ...body, at: (ms) => ({ ...body.at(ms), seen: ramp(ms, one, one + 80) * (1 - ramp(ms, four, four + 80)) }) },
        b: { ...body, at: (ms) => ({ ...body.at(ms), seen: ramp(ms, two, two + 80) * (1 - ramp(ms, three, three + 80)) }) },
      };
    },
  },
};
