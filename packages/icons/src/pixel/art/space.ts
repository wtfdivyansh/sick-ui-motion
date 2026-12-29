import { ball, none, turn } from "./cells";
import { detail, part, sequence, spark } from "./sprite";
import type { IconSet, Part } from "../types";

const orbit = detail("gold", 0, 4, "............554.", "..............54", ".............54.", "..........5544..", ".......5544.....", "....5554........", ".5554...........", "554.............", ".43.............");
const dish = part("steel", 2, 3, "6........", "65.......", "654......", "5544.....", "55443....", ".54443...", ".544433..", "..433333.", "....33222");
const probe = part("copper", 6, 6, ".554", "6544", "5443", "433.");
const solar = part("sapphire", 1, 6, "5544......5544", "4343......4343", "4343......4343", "3232......3232");
const radar = part("ruby", 8, 4, "54", "43");
const spiral = detail("amethyst", 1, 1,
  "......55544...", "....554...43..", "..554......43.", ".54...554...3.", ".4..554.44....", "54.54....4....", "4..4..55.4...3",
  "4...4.55..4..3", "....4....34..3", "....44.433..33", ".4...433...33.", ".44......333..", "..44...333....", "...44433......");

export const space: IconSet = {
  saturn: {
    label: "Saturn",
    parts: {
      back: detail("copper", 0, 4, "..........5433..", ".......544......", ".....44.........", "...44...........", "..4.............", ".4..............", "4..............."),
      planet: part("amethyst", 3, 3, ...ball(10)),
      bands: detail("pink", 3, 4, "..555444..", "", "5555544443", "", "", "", ".44443333."),
      orbit,
      moon: detail("gem", 0, 0),
    },
    play: sequence([1, 3, 5, 7, 9, 11, 13, 14, 12, 10, 8, 5, 3, 1], (x, i) => ({
      moon: i < 8 ? { x, y: 12 - Math.round(x / 2), g: ["65", "43"] } : i < 12 ? none : spark(x, 10 - Math.round(x / 2)),
      orbit: { shine: i + 2 },
    }), 75),
  },
  astronaut: {
    label: "Astronaut",
    parts: {
      suit: part("paper", 3, 10, "..554433..", ".55444433.", "5544444333", "5444444332"),
      badge: detail("ruby", 9, 12, "44", "33"),
      shell: part("steel", 3, 2, "..655554..", ".65555544.", "6555554443", "6555544443", "5555444433", "5544444333", "5444444333", ".44443332.", "..443332.."),
      ears: part("paper", 2, 6, "5..........4", "4..........3", "4..........3"),
      glass: part("coal", 4, 4, ".654444.", "65443333", "54433332", "43333322", ".332222."),
      light: detail("gem", 5, 5, "54....", "4....3"),
    },
    play: sequence([0, -1, -1, 0, 1, 1, 1, 0, 0, 0], (dx, i) => ({
      glass: { dx, shine: i }, light: { dx }, all: { dy: i > 1 && i < 7 ? -1 : 0 },
    }), 105),
  },
  comet: {
    label: "Comet",
    parts: {
      tail: part("ruby", 3, 2, "......4...4", ".....44..44", "....44..443", "...4444443.", "..4444443..", ".4444433.33", "4444433333.", "44444333..."),
      fire: detail("gold", 4, 3, "........5", ".......5.", ".....55..", "...555...", "..554..4.", ".554444..", "55443...."),
      rock: part("copper", 2, 8, ...ball(6)),
      pit: detail("clay", 4, 9, "..3", "3..", "..2", ".22"),
      spark: detail("gold", 0, 0),
    },
    play: sequence([2, 1, 0, -1, -2, -3, -2, -1, 0, 0], (d, i) => ({
      all: { dx: d, dy: -d }, tail: { shine: i + 3 }, fire: { dx: i % 2, dy: -(i % 2) },
      spark: spark(11 + i % 3, 11 - i % 4, i === 5),
    }), 70),
  },
  ufo: {
    label: "UFO",
    parts: {
      beam: detail("gold", 4, 10),
      dome: part("gem", 4, 3, "..5544..", ".655443.", "65544443", "55444433", "54444333"),
      pilot: detail("leaf", 6, 5, ".54.", "5443", "4332"),
      rim: part("steel", 2, 8, ".5555555444.", "655544444433", ".4433333332.", "...333332..."),
      lamps: detail("ruby", 3, 9, "54..54..54"),
    },
    play: sequence([0, -1, -2, -2, -2, -2, -2, -1, 0, 1], (dy, i) => ({
      all: { dy }, lamps: { m: i % 2 ? "ruby" : "gold" },
      beam: i < 2 || i > 7 ? none : { g: ["...44...", "..5444..", "..5444..", ".554443.", ".554443.", "55544433"].slice(0, Math.min(i, 10 - i) + 1) },
    }), 100),
  },
  satellite: {
    label: "Satellite",
    parts: {
      link: turnPart(detail("steel", 2, 7, "444444444444", "333333333333"), -35),
      panels: turnPart(solar, -35),
      body: turnPart(probe, -35),
      receiver: detail("steel", 4, 2, "4...4", "54.43", ".444.", "..3..", "..3.."),
      signal: detail("sapphire", 6, 1, "4"),
    },
    play: sequence([0, 1, 2, 3, 0, 1, 2, 3, 0], (n, i) => ({
      signal: n ? { x: 6 - n, y: 2 - n, g: ["4".repeat(2 * n + 1)] } : none,
      panels: { shine: 15 + i }, all: { dy: i % 4 < 2 ? 0 : 1 },
    }), 110),
  },
  antenna: {
    label: "Antenna",
    parts: {
      mount: part("steel", 5, 10, ".5443.", ".5433.", "554433", "544332"),
      dish, strut: detail("coal", 5, 5, "...3", "..3.", ".3..", "3..."), radar,
      waves: detail("sapphire", 10, 1, "444..", "...4.", "....4", "....4", "....4"),
    },
    play: sequence([0, 1, 2, 3, 4, 0, 1, 2, 3, 4], (d, i) => ({
      waves: d ? { x: 8 + d, y: 3 - d } : none, radar: { m: d === 1 ? "gold" : "ruby" }, dish: { shine: i },
    }), 95),
  },
  alien: {
    label: "Alien",
    parts: {
      face: part("leaf", 2, 2, "...555544...", ".5655554444.", "565555544443", "555555444443", "555554444433", "555544444433", ".5444444433.", ".4444444333.", "..44444333..", "...444333...", "....4333....", ".....32....."),
      eyes: detail("coal", 3, 6, "31......13", "161....161", ".11....11."),
      mouth: detail("land", 7, 10, "11"),
    },
    play: sequence([0, 0, 1, 0, 0, 0, 1, 0, 0, 0], (blink, i) => ({
      all: { dy: i > 3 && i < 8 ? -1 : 0 }, eyes: blink ? { g: ["", "111....111"] } : {},
      mouth: i > 3 ? { x: 6, g: ["1..1", ".11."] } : {},
    }), 110),
  },
  galaxy: {
    label: "Galaxy",
    parts: {
      spiral, core: part("gold", 7, 7, "65", "54"),
      stars: detail("sapphire", 1, 1, ".4.........4.", "444.......444", ".4.........4.", "", "", "", "", "", "", "", ".4.........4.", "444.......444", ".4.........4."),
    },
    play: sequence([15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180], (deg, i) => ({
      spiral: turn(spiral, deg, 7.5, 7.5), stars: { shine: i * 2 }, core: { m: i % 3 ? "gold" : "pink" },
    }), 80),
  },
  lander: {
    label: "Lander",
    parts: {
      feet: part("steel", 2, 9, "..4......4..", ".4........4.", ".3........3.", "543......543"),
      burn: detail("gold", 6, 12, "5443", ".43."),
      hull: part("gold", 4, 5, "..5554..", ".655544.", "55554443", "55444443", "44444333", ".433332."),
      window: part("sapphire", 6, 6, "5443", "4433"),
      mast: detail("coal", 7, 2, "3", "3", "3"),
      flag: part("ruby", 8, 2, "5544", "4433"),
    },
    play: sequence([-1, -2, -3, -3, -2, -1, 0, 1, 1, 0], (dy, i) => ({
      all: { dy }, burn: i < 7 ? { g: ["5443", "5433", ".43.", i % 2 ? ".3.." : ".43."] } : none,
      feet: { dy: i === 7 ? -1 : 0 },
    }), 95),
  },
  rover: {
    label: "Rover",
    parts: {
      neck: part("steel", 9, 4, "4", "4", "4", "3"),
      head: part("gold", 8, 2, "55544", "54433", "44333"),
      lens: detail("coal", 10, 3, "1.1"),
      payload: part("paper", 3, 6, "5544", "4443"),
      bed: part("copper", 2, 8, "655555544443", "554444443333", "443333333332"),
      wheels: part("coal", 2, 11, "54...54...54", "43...43...43", "32...32...32"),
      dust: detail("copper", 0, 11),
    },
    play: sequence([-1, -1, 0, 0, 1, 1, 2, 1, 0, 0], (dx, i) => ({
      all: { dx, dy: i % 2 ? -1 : 0 }, head: { dx: i < 3 ? -1 : 0 }, lens: { dx: i < 3 ? -2 : 0 },
      wheels: { shine: i % 3 }, dust: i > 2 && i < 7 ? { g: ["3", "..4", "4."] } : none,
    })),
  },
};

function turnPart(shape: Part, angle: number) {
  return { ...shape, ...turn(shape, angle, 7.5, 7.5) };
}
