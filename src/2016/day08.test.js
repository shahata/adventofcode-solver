import { part1, part2 } from "./day08.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day08 2016", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          [
            "rect 3x2",
            "rotate column x=1 by 1",
            "rotate row y=0 by 4",
            "rotate column x=1 by 1",
          ].join("\n"),
          7,
          3,
        ),
      ).toEqual(6);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(128);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          [
            "rect 3x2",
            "rotate column x=1 by 1",
            "rotate row y=0 by 4",
            "rotate column x=1 by 1",
          ].join("\n"),
          7,
          3,
        ),
      ).toEqual(["", ".#..#.#", "#.#....", ".#....."].join("\n"));
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual("EOARGPHYAO");
    });
  });
});
