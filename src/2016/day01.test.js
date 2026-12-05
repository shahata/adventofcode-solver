import { part1, part2 } from "./day01.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day01 2016", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1("R2, R2, R2")).toEqual(2);
      expect(part1("R2, L3")).toEqual(5);
      expect(part1("R5, L5, R5, R3")).toEqual(12);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(353);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(part2("R8, R4, R4, R8")).toEqual(4);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(152);
    });
  });
});
