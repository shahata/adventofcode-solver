import { part1, part2 } from "./day05.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day05 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1(["[9] [*9] [/2] [1->9] [oct] [bksp]"].join("\n"))).toEqual(
        4268,
      );
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(24710);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(part2(["[9] [*9] [/2] [1->9] [oct] [bksp]"].join("\n"))).toEqual(
        35332647,
      );
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(41211994);
    });
  });
});
