import { part1, part2 } from "./day09.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day09 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          ["...#..", "......", "F...F.", "L..7..", "......", "...#.."].join(
            "\n",
          ),
        ),
      ).toEqual(290521);
      expect(part1(["F-7", "|#|", "L-J"].join("\n"))).toEqual(50104);
      expect(
        part1(
          [
            "..........",
            ".|.F..|...",
            "..|....-..",
            "...L.F-..J",
            "L...#...-.",
            ".....-...|",
            "..7#L..|..",
            "|.........",
            "..||..-.-.",
            "..........",
          ].join("\n"),
        ),
      ).toEqual(1853455);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(7975420938);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          ["...#..", "......", "F...F.", "L..7..", "......", "...#.."].join(
            "\n",
          ),
        ),
      ).toEqual(662985);
      expect(
        part2(
          [
            "..........",
            ".|.F..|...",
            "..|....-..",
            "...L.F-..J",
            "L...#...-.",
            ".....-...|",
            "..7#L..|..",
            "|.........",
            "..||..-.-.",
            "..........",
          ].join("\n"),
        ),
      ).toEqual(2663193);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(8776924393);
    });
  });
});
