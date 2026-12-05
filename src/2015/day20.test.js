import { part1, part2 } from "./day20.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day20 2015", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1("10")).toEqual(1);
      expect(part1("30")).toEqual(2);
      expect(part1("40")).toEqual(3);
      expect(part1("70")).toEqual(4);
      expect(part1("120")).toEqual(6);
      expect(part1("150")).toEqual(8);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(776160);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(786240);
    });
  });
});
