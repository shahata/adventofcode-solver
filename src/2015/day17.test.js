import { part1, part2 } from "./day17.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day17 2015", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1(["20", "15", "10", "5", "5"].join("\n"), 25)).toEqual(4);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(654);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(part2(["20", "15", "10", "5", "5"].join("\n"), 25)).toEqual(3);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(57);
    });
  });
});
