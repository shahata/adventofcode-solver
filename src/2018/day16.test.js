import { part1, part2 } from "./day16.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day16 2018", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          ["Before: [3, 2, 1, 1]", "9 2 1 2", "After:  [3, 2, 2, 1]"].join(
            "\n",
          ),
        ),
      ).toEqual(1);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(560);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(622);
    });
  });
});
