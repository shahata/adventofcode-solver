import { part1, part2 } from "./day03.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day03 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(["#...#", ".....", ".....", ".....", "#...#"].join("\n")),
      ).toEqual(1);
      expect(
        part1([".#..#", ".....", ".....", ".#..#", "....."].join("\n")),
      ).toEqual(1);
      expect(
        part1([".....", ".....", ".##..", ".##..", "....."].join("\n")),
      ).toEqual(1);
      expect(
        part1(["#.###", ".##.#", "##.##", ".#.#.", ".##.#"].join("\n")),
      ).toEqual(1);

      expect(part1(["#..#", ".##.", ".##.", "#..#"].join("\n"))).toEqual(2);
      expect(
        part1(["#...#", ".....", "..#.#", ".....", "#.#.#"].join("\n")),
      ).toEqual(2);
      expect(
        part1(
          [
            "#...#..",
            ".......",
            "..#...#",
            ".......",
            "#...#..",
            ".......",
            "..#...#",
          ].join("\n"),
        ),
      ).toEqual(2);
      expect(
        part1([".##..", ".##.#", ".....", "#.##.", "..##."].join("\n")),
      ).toEqual(2);

      expect(
        part1(["#.#.#", ".....", "#.#.#", ".....", "#.#.#"].join("\n")),
      ).toEqual(5);

      expect(
        part1(["#####", "#####", "#####", "#####", "#####"].join("\n")),
      ).toEqual(30);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(357);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(["#...#", ".....", ".....", ".....", "#...#"].join("\n")),
      ).toEqual(1);
      expect(
        part2([".#...", "....#", ".....", "#....", "...#."].join("\n")),
      ).toEqual(1);
      expect(
        part2(["..#..", ".....", "#...#", ".....", "..#.."].join("\n")),
      ).toEqual(1);
      expect(
        part2(
          [
            "....#..",
            ".......",
            "#......",
            ".......",
            "......#",
            ".......",
            "..#....",
          ].join("\n"),
        ),
      ).toEqual(1);

      expect(
        part2(
          [
            "#..#..#",
            ".......",
            ".......",
            "#..#..#",
            ".......",
            ".......",
            "#..#..#",
          ].join("\n"),
        ),
      ).toEqual(6);
      expect(
        part2(
          [
            "..#....",
            "....#..",
            ".#....#",
            "...#...",
            "#....#.",
            "..#....",
            "....#..",
          ].join("\n"),
        ),
      ).toEqual(6);

      expect(
        part2(["#.###", ".##.#", "##.##", ".#.#.", ".##.#"].join("\n")),
      ).toEqual(5);

      expect(
        part2(
          [
            "#######",
            "#######",
            "#######",
            "#######",
            "#######",
            "#######",
            "#######",
          ].join("\n"),
        ),
      ).toEqual(196);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(1588);
    });
  });
});
