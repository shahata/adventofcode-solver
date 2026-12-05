import { part1, part2 } from "./day17.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day17 2019", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          [
            "..#..........",
            "..#..........",
            "#######...###",
            "#.#...#...#.#",
            "#############",
            "..#...#...#..",
            "..#####...^..",
          ].join("\n"),
        ),
      ).toEqual(76);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(3936);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(785733);
    });
  });
});
