import { part1, part2 } from "./day12.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day12 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          [
            'Room "T":',
            "",
            "92tt9",
            "2929t",
            "TTt2T",
            "ttt29",
            "99t9t",
            "",
            "##.##",
            "##..#",
            "..#..",
            "#...#",
            "##.##",
            "",
            "",
            'Room "t":',
            "",
            "t9tt9",
            "9t2tt",
            "t9t9t",
            "tt22t",
            "9tt29",
            "",
            "##.##",
            "##..#",
            "..#..",
            "#..##",
            "##.##",
            "",
            "",
            'Room "9":',
            "",
            "92229",
            "ttt9t",
            "t2ttt",
            "t9t29",
            "9tt9t",
            "",
            "##.##",
            "###.#",
            "..#..",
            "#.###",
            "##.##",
            "",
            "",
            'Room "2":',
            "",
            "92299",
            "222t2",
            "222t2",
            "9t222",
            "29229",
            "",
            "##.##",
            "#..##",
            "..#..",
            "##..#",
            "##.##",
          ].join("\n"),
        ),
      ).toEqual(19472200);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(969026638395306);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 input", () => {
      expect(part2()).toEqual(undefined);
    });
  });
});
