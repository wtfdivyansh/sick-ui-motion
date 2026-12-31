import { pearl, tube } from "../parts";
import { dent, eased, hop, jelly, knock, ramp, rider, spring, type Score } from "../score";
import { during, type Spot } from "./media";
import { tiny, zest } from "./post";

const mid: Spot = [32, 32];
const up = "M50 50V25Q50 14 39 14H36", down = "M14 14V39Q14 50 25 50H28";
const goesUp = rider(up), goesDown = rider(down);

export const webEleven: Record<string, Score> = {
  // The camera swings round to film the other way, and back again
  videofile: {
    ms: 1300,
    tracks: (how) => {
      const z = zest[how];
      return {
        "2": { pivot: [31.5, 39.5], at: (ms) => {
          const round = Math.cos(Math.PI * (ramp(ms, 60, 300) + ramp(ms, 560, 800)));
          return { wide: Math.sign(round || 1) * Math.max(0.1, Math.abs(round)), tall: 1 + 0.1 * z * (1 - Math.abs(round)), x: 2.6 * z * (knock(ms, 270, 3, 0.3) - knock(ms, 770, 3, 0.3)) };
        } },
      };
    },
  },
  // The halves are pushed together twice, will not hold, and slip apart
  brokenimage: {
    ms: 1400,
    tracks: (how) => {
      const z = zest[how];
      const shut = (ms: number) => dent(ms, 60, 330) + ramp(ms, 380, 520) * (1 - ramp(ms, 700, 860, eased.in));
      const shake = (ms: number) => 0.7 * Math.sin(ms / 13) * during(ms, 530, 720);
      const slip = (ms: number) => z * knock(ms, 800, 2.4, 0.26);
      return {
        "0": { pivot: [20, 53], at: (ms) => ({ x: 2.2 * shut(ms) + shake(ms) - 4 * slip(ms), y: 1.5 * shut(ms), turn: -7 * slip(ms) }) },
        "1": { pivot: [44, 56], at: (ms) => ({ x: -2.6 * shut(ms) + shake(ms) + 4 * slip(ms), y: -1.5 * shut(ms) + 2 * slip(ms), turn: 9 * slip(ms) }) },
      };
    },
  },
  // Wound back a little, once round, and it knocks the film on a step
  skipahead: {
    ms: 1200,
    tracks: (how) => {
      const z = zest[how], go = 190, hit = 560;
      const turn = (ms: number) => -38 * dent(ms, 0, 2 * go) * (ms < go ? 1 : 0) + (ms < go ? 0 : -38 + 398 * ramp(ms, go, hit, eased.soft)) + 20 * z * knock(ms, hit, 2.7, 0.3);
      const arrow = { pivot: [32, 33] as Spot, at: (ms: number) => ({ turn: turn(ms) }) };
      return { "0": arrow, "1": { pivot: [32, 33], at: (ms) => ({ x: -2.5 * dent(ms, 0, 380) + 7 * z * knock(ms, hit - 60, 2.7, 0.3), wide: 1 + 0.22 * z * knock(ms, hit - 60, 2.7, 0.3), tall: 1 }) } };
    },
  },
  // Turn it up a click, and another, then back until the person is just right
  usersettings: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const set = (ms: number) => spring(ms, 60, 4.4, 0.55) + spring(ms, 330, 4.4, 0.55) - 2 * spring(ms, 640, 2.8, 0.42);
      return {
        "0": { pivot: [25, 57], at: (ms) => ({ tall: 1 + 0.085 * z * set(ms - 40), wide: 1 - 0.035 * z * set(ms - 40) }) },
        "1": { pivot: [47.5, 45.5], at: (ms) => ({ turn: 45 * set(ms) }) },
      };
    },
  },
  // They come together, and shake on it
  handshake: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], meet = 330;
      const apart = (ms: number) => ramp(ms, 0, 190) - ramp(ms, 200, meet, eased.in);
      const shake = (ms: number) => 6.5 * z * Math.sin((ms - meet) / 62) * ramp(ms, meet, meet + 60) * (1 - ramp(ms, 780, 1020, eased.soft));
      const left = { pivot: [5, 34] as Spot, at: (ms: number) => ({ x: -7 * apart(ms) + 1.5 * z * dent(ms, meet - 20, meet + 100), y: 0.75 * shake(ms), turn: 0.9 * shake(ms) }) };
      const right = { pivot: [59, 34] as Spot, at: (ms: number) => ({ x: 7 * apart(ms) - 1.5 * z * dent(ms, meet - 20, meet + 100), y: 0.75 * shake(ms), turn: -0.9 * shake(ms) }) };
      return { "0": right, "1": left, "2": right, "3": left };
    },
  },
  // Tips its head to one side, then the other, wondering
  questionbubble: {
    ms: 1450,
    tracks: (how) => {
      const z = zest[how];
      const tip = (ms: number) => z * (-13 * spring(ms, 40, 3, 0.5) + 25 * spring(ms, 420, 2.8, 0.46) - 12 * spring(ms, 840, 2.8, 0.5));
      const head = (late: number) => ({ pivot: [20, 54] as Spot, at: (ms: number) => ({ turn: tip(ms - late) }) });
      return { "0": head(0), "1": head(45), "2": head(90) };
    },
  },
  // Thrown in the water: under it goes, up it comes, and it floats
  lifebuoy: {
    ms: 1700,
    cast: (p) => [tube(p.sky, "M5 50Q11 44 17 50T29 50T41 50T53 50L59 47", 6.6), tube(p.blue, "M9 58Q15 52 21 58T33 58T45 58L55 57", 6.6)],
    tracks: (how) => {
      const z = zest[how], hit = 380;
      const sea = (lag: number, dir: number) => ({ pivot: [32, 54] as Spot, at: (ms: number) => ({ wide: tiny(spring(ms, hit + lag, 2.8, 0.5) - ramp(ms, 1330 + lag, 1530, eased.in)), tall: 1, x: dir * 3 * Math.sin(ms / 130), y: 1.6 * Math.sin(ms / 110 + lag), seen: during(ms, hit + lag + 10, 1530) }) });
      return {
        "0": { at: (ms) => ({ y: -9 * z * hop(ms, 0, 330) + 10 * z * knock(ms, 310, 1.9, 0.17), turn: 13 * z * Math.sin((ms - 330) / 175) * ramp(ms, 330, 440) * (1 - ramp(ms, 1000, 1500)) }) },
        a: sea(0, 1),
        b: sea(70, -1),
      };
    },
  },
  // The two run round the bar and change places, and then change back
  percent: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how];
      const half = (ms: number) => Math.PI * (ramp(ms, 60, 380) + ramp(ms, 540, 860));
      const ball = (x: number, y: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => {
        const a = half(ms), dx = x - 32, dy = y - 32, far = 1 + 0.12 * z * Math.abs(Math.sin(a));
        return { x: far * (dx * Math.cos(a) - dy * Math.sin(a)) - dx, y: far * (dx * Math.sin(a) + dy * Math.cos(a)) - dy, wide: 1 + 0.16 * z * (knock(ms, 360, 3.3, 0.3) + knock(ms, 840, 3.3, 0.3)) };
      } });
      return { "0": { pivot: mid, at: (ms) => ({ turn: 11 * z * (knock(ms, 200, 2.9, 0.34) + knock(ms, 680, 2.9, 0.34)) }) }, "1": ball(17.5, 18), "2": ball(46.5, 46) };
    },
  },
  // The window is pulled in as narrow as the phone, and springs out wide again
  responsive: {
    ms: 1350,
    tracks: (how) => {
      const z = zest[how], go = 560;
      const slim = (ms: number) => ramp(ms, 40, 400) - spring(ms, go, 2.7, 0.36);
      return {
        "0": { pivot: [27, 53], at: (ms) => ({ x: -10 * slim(ms), wide: 1 - 0.3 * slim(ms), tall: 1 }) },
        "1": { pivot: [4, 43], at: (ms) => ({ wide: 1 - 0.5 * slim(ms), tall: 1 + 0.12 * slim(ms) }) },
        "2": { pivot: [49, 58], at: (ms) => ({ x: -15 * slim(ms - 15), turn: -9 * z * dent(ms, 60, 400) + 8 * z * knock(ms, go + 40, 2.6, 0.3) }) },
      };
    },
  },
  // Each side sends its work across for the other to look at
  comparebranches: {
    ms: 1350,
    cast: (p) => [pearl(36, 14, 5.6, p.violet), pearl(28, 50, 5.6, p.blue)],
    tracks: (how) => {
      const z = zest[how], go = 110, hit = 580;
      const trip = (ride: typeof goesUp) => (ms: number) => ({ ...ride(ramp(ms, go, hit - 20, eased.soft)), turn: 0, seen: during(ms, go, hit - 10), wide: tiny(spring(ms, go, 3, 0.5)) });
      const node = (x: number, y: number, way: number) => ({ pivot: [x, y] as Spot, at: (ms: number) => ({ ...jelly(0.24 * z * dent(ms, 0, go + 90)), x: way * 3.4 * z * knock(ms, hit + 60, 3, 0.28) }) });
      const head = (way: number) => ({ at: (ms: number) => ({ x: way * 7 * z * dent(ms, hit - 50, hit + 170) }) });
      return { "2": head(-1), "3": head(1), "4": node(14, 13.5, -1), "5": node(50, 50.5, 1), a: { pivot: [36, 14], at: trip(goesUp) }, b: { pivot: [28, 50], at: trip(goesDown) } };
    },
  },
};
