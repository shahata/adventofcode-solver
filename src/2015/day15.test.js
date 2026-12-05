import { part1, part2 } from "./day15.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day15 2015", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          [
            "Butterscotch: capacity -1, durability -2, flavor 6, texture 3, calories 8",
            "Cinnamon: capacity 2, durability 3, flavor -2, texture -1, calories 3",
          ].join("\n"),
        ),
      ).toEqual(62842880);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(13882464);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          [
            "Butterscotch: capacity -1, durability -2, flavor 6, texture 3, calories 8",
            "Cinnamon: capacity 2, durability 3, flavor -2, texture -1, calories 3",
          ].join("\n"),
        ),
      ).toEqual(57600000);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(11171160);
    });
  });
});
