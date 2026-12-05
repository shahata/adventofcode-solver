import { part1, part2 } from "./day04.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day04 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          ["rgbrgbrgbr", "?rv", "o??v???y", "??bg?v??", "??b?????", "???"].join(
            "\n",
          ),
        ),
      ).toEqual(16);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(7862);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          [
            "rro??",
            "?g",
            "?g???",
            "??r?????",
            "??g?",
            "??",
            "yy?v?o",
            "???v",
            "b?g??",
            "?y??v?or",
            "????r?o",
            "??",
            "?????",
            "?r??v?r",
          ].join("\n"),
        ),
      ).toEqual(16);
      expect(
        part2(
          "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r",
        ),
      ).toEqual(16);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(1749);
    });
  });
});
