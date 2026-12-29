import { ball, fill, none, plot, turn } from "./cells";
import { detail, glint, part, sequence, spark } from "./sprite";
import type { IconSet } from "../types";

const banknote = part("leaf", 2, 5, "655555554444", "554444444443", "544444444443", "544444444443", "444444444433", "444444443333", "433333333332");
const amount = detail("land", 3, 6, "2...22...2", "...2552...", ".2.2442.2.", "...2552...", "2...22...2");
const slip = ["6555555444", ...fill(1, 10, "5555555444"), "54.54.44.4"];
const lines = ["22222.22", "", "222...22", "", "2222..22", "", "11111111", "", ".....111"];
const chart = ["..........5", ".........55", "........54.", ".......54..", "..55..54...", ".545554....", "54..54.....", "4.........."];
const dial = detail("coal", 5, 5, "..11..", "..11..", "113311", "113311", "..11..", "..11..");
const slice = (deg: number) => plot(12, 12, (x, y) => {
  const dx = x - 5.5, dy = y - 5.5;
  return Math.hypot(dx, dy) < 6 && (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360 < deg ? dx + dy < 0 ? 5 : 4 : ".";
});
const arrow = ["....5...", "....55..", "5555555.", "44444443", "....443.", "....43..", "....3..."];

export const finance: IconSet = {
  bank: {
    label: "Bank",
    parts: {
      steps: part("steel", 2, 12, "555555444443", "444444333332"),
      posts: part("paper", 3, 7, ...fill(1, 5, "54..54..43")),
      roof: part("sapphire", 2, 2, ".....54.....", "...555444...", ".6555444443.", "555444444333", "444433333332"),
      seal: detail("gold", 7, 4, "55", "43"),
    },
    play: sequence([1, 3, 5, 5, 4, 3, 2, 1, 0, -1, 0], (dy, i) => ({
      posts: { y: 7 + dy, g: fill(1, 5 - dy, "54..54..43") }, roof: { dy, shine: i }, seal: { dy },
    }), 80),
  },
  card: {
    label: "Card",
    parts: {
      body: part("sapphire", 1, 4, ".655555554444.", ...fill(1, 6, "55544444433333"), ".444443333332."),
      chip: part("gold", 3, 6, "554", "443"),
      dots: detail("paper", 3, 10, "55.55.55.54"),
      disc: detail("ruby", 10, 6, ".5.", "543", ".3."),
      disc2: detail("trim", 12, 6, ".5", "54", ".3"),
      ping: detail("sapphire", 5, 0),
    },
    play: [...sequence([1, 2, 2, 2, 2, 1, 0], (dy, i) => ({
      all: { dy }, ping: i < 5 ? { g: ["..4..", ".4.4.", "4...4"].slice(0, 1 + i % 3) } : none,
    })), ...glint("body")],
  },
  cash: {
    label: "Cash",
    parts: {
      stack: part("land", 2, 7, "555555544444", ...fill(1, 5, "544444444443"), "444443333332"),
      note: banknote, amount,
    },
    play: sequence([0, -1, -2, -3, -3, -2, -1, 0, 1, 0], (dy, i) => ({
      note: { dy, skew: i % 3 - 1, shine: i }, amount: { dy, skew: i % 3 - 1 }, stack: { dy: i === 8 ? 1 : 0 },
    })),
  },
  receipt: {
    label: "Receipt",
    parts: {
      bill: part("paper", 3, 2, ...slip),
      lines: detail("steel", 4, 3, ...lines),
      total: detail("leaf", 4, 11, "33"),
    },
    play: sequence([2, 3, 4, 6, 8, 9, 11, 12, 12, 12], (n, i) => ({
      bill: { g: slip.slice(0, n) }, lines: { g: lines.slice(0, n - 2) },
      total: n < 12 ? none : { g: i === 8 ? ["4444"] : ["33"] },
    }), 95),
  },
  growth: {
    label: "Growth",
    parts: {
      bars: part("sapphire", 2, 7, ".........54", ".........54", "...54....54", "...54....54", "54.54.54.43", "54.43.43.43", "43.43.43.32"),
      trend: detail("leaf", 2, 2, ...chart),
      tip: detail("land", 10, 2, "3333", "...3", "...3", "...3"),
    },
    play: sequence([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 11], (n, i) => ({
      trend: { g: chart.map(row => row.slice(0, n)) }, tip: n < 11 ? none : { dy: i === 11 ? -1 : 0 }, bars: { shine: n },
    }), 75),
  },
  safe: {
    label: "Safe",
    parts: {
      case: part("steel", 2, 2, "655555554444", ...fill(1, 10, "544444444433"), "444443333332"),
      gold: part("gold", 4, 6, "..5544..", ".555443.", "54444443", "55445544", "44334433"),
      door: part("steel", 3, 3, "5555544444", ...fill(1, 8, "5444444333"), "4444333332"),
      dial,
      handle: detail("ruby", 11, 6, "3", "3", "3", "3"),
    },
    play: [
      ...sequence([30, 60, 90, 120, 150, 180], deg => ({ dial: turn(dial, deg, 7.5, 7.5) })),
      ...sequence([7, 4, 1, 1, 1, 4, 7], (w, i) => ({
        door: { g: fill(w, 10, 4) }, dial: none, handle: { x: 2 + w }, gold: { shine: 2 * i },
      }), 100),
    ],
  },
  calculator: {
    label: "Calculator",
    parts: {
      body: part("steel", 3, 2, "6555555444", ...fill(1, 10, "3222222223"), "4433333332"),
      lcd: part("leaf", 4, 3, "55554444", "55544443", "55444443"),
      digits: detail("coal", 8, 3, "1.11", "1..1", "1..1"),
      keys: detail("paper", 4, 7, "55.55.55", "44.44.44", "", "55.55...", "44.44...", "", "55.55..."),
      plus: detail("ruby", 10, 10, "54", "44", "43", "33"),
    },
    play: sequence([0, 1, 0, 2, 0, 3, 0, 4, 4, 0], (n, i) => ({
      plus: { m: n === 4 ? "gold" : "ruby" }, keys: { dy: n && n < 4 ? -1 : 0 },
      digits: { g: [["..11", "..11", "..11"], ["1..1", "1..1", "1..1"], ["1.11", "1..1", "1.11"], ["1.11", "1.1.", "1.11"], ["1.11", "1..1", "1..1"]][Math.floor(i / 2)] },
    }), 95),
  },
  budget: {
    label: "Budget",
    parts: {
      pie: part("sapphire", 2, 2, ...ball(12)),
      half: detail("pink", 2, 2, ...slice(200)),
      slice: part("gold", 3, 1, ...slice(90)),
    },
    play: sequence([65, 40, 15, 5, 35, 65, 90, 115, 100, 90], (deg, i) => ({
      slice: { g: slice(deg), dx: i === 6 ? 1 : 0 }, half: { g: slice(deg + 110) },
    }), 90),
  },
  exchange: {
    label: "Exchange",
    parts: {
      red: part("ruby", 2, 1, ...arrow),
      blue: part("sapphire", 6, 8, ...arrow.map(row => [...row].reverse().join(""))),
      gold: part("gold", 11, 2, ...ball(3)),
      silver: part("steel", 2, 11, ...ball(3)),
    },
    play: sequence([-1, -2, 0, 1, 2, 3, 2, 1, 0], (dx, i) => ({
      red: { dx }, blue: { dx: -dx }, gold: { dy: -Math.max(dx, 0), m: i > 4 ? "steel" : "gold" },
      silver: { dy: Math.max(dx, 0), m: i > 4 ? "gold" : "steel" },
    }), 95),
  },
  atm: {
    label: "ATM",
    parts: {
      box: part("steel", 2, 2, "655555554444", ...fill(1, 7, "544444444433"), "443333333332"),
      display: part("sapphire", 4, 3, "55554443", "55444433"),
      lights: detail("gem", 5, 4, "44.4"),
      slot: detail("coal", 3, 7, "1111111111", "1111111111"),
      bill: part("leaf", 4, 9, "44444443", "55544443", "55544443", "55444443", "44443333"),
      center: detail("land", 6, 10, ".33.", "3443", ".33."),
      spark: detail("gold", 0, 0),
    },
    play: sequence([3, 2, 1, 0, 0, 0, 1, 2, 3, 4, 5, 5], (n, i) => ({
      bill: { g: fill(8, n, 4) }, center: n < 4 ? none : {}, lights: { dx: i % 3 },
      spark: i >= 9 ? spark(12, 12, i === 10) : none,
    }), 95),
  },
};
