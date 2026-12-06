import { part1, part2 } from "./day06.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day06 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          ["7-8", "6-9,8", "1-4,6", "5-7,6,2", "9-2,4", "3-1", "8-3"].join(
            "\n",
          ),
        ),
      ).toEqual("6");
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual("1024");
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          ["7-8", "6-9,8", "1-4,6", "5-7,6,2", "9-2,4", "3-1", "8-3"].join(
            "\n",
          ),
          ["11,20", "10,22", "12,20"],
          "7",
        ),
      ).toEqual("12,22");
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual("34,52");
    });
  });
});
