import { part1, part2 } from "./day07.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day07 2015", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(["123 -> x", "456 -> y", "x AND y -> a"].join("\n")),
      ).toEqual(72);
      expect(part1(["123 -> x", "456 -> y", "x OR y -> a"].join("\n"))).toEqual(
        507,
      );
      expect(
        part1(["123 -> x", "456 -> y", "x LSHIFT 2 -> a"].join("\n")),
      ).toEqual(492);
      expect(
        part1(["123 -> x", "456 -> y", "y RSHIFT 2 -> a"].join("\n")),
      ).toEqual(114);
      expect(part1(["123 -> x", "456 -> y", "NOT x -> a"].join("\n"))).toEqual(
        65412,
      );
      expect(part1(["123 -> x", "456 -> y", "NOT y -> a"].join("\n"))).toEqual(
        65079,
      );
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(16076);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(2797);
    });
  });
});
