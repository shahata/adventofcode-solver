import { part1, part2 } from "./day07.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day07 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          [
            "A is at 10606,13707",
            "B is +17,-161 from A",
            "C is -91,+60 from D",
            "E is at 10379,13888",
            "G is +0,-0 from H",
            "SHOVEL is between F and C",
            "F is at 9960,13817",
            "D is between E and B",
          ].join("\n"),
        ),
      ).toEqual("10185,13797");
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual("10044,11358");
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      // expect(part2(paste)).toEqual(paste);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual("10292,14807");
    });
  });
});
