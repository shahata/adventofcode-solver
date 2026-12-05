import { part1, part2 } from "./day15.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

// the area as the droid would have explored it, from a drawing with D where
// the droid starts and O for the oxygen system
function readMap(rows) {
  let y0 = Math.max(
    0,
    rows.findIndex(row => row.includes("D")),
  );
  let x0 = Math.max(0, rows[y0].indexOf("D"));
  let map = new Map();
  let oxygen;
  rows.forEach((row, y) => {
    row.split("").forEach((c, x) => {
      let key = `${x - x0},${y - y0}`;
      if (c === "O") oxygen = key;
      map.set(key, c === "O" ? 2 : c === "." || c === "D" ? 1 : 0);
    });
  });
  return { map, oxygen };
}

describe("day15 2019", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      let area = readMap(["   ## ", "  #D.#", "  O.# ", "   #  "]);
      expect(part1("", area)).toEqual(2);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(228);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      let area = readMap([" ##   ", "#..## ", "#.#..#", "#.O.# ", " ###  "]);
      expect(part2("", area)).toEqual(4);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(348);
    });
  });
});
