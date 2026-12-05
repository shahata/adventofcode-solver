import { part1, part2 } from "./day23.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);
let oldInput = readInput(import.meta.url.toString().replace(/23/g, "12"));

describe("day23 2016", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          ["cpy 41 a", "inc a", "inc a", "dec a", "jnz a 2", "dec a"].join(
            "\n",
          ),
        ),
      ).toEqual(42);
      expect(part1(oldInput, { a: 0, b: 0, c: 0, d: 0, index: 0 })).toEqual(
        317993,
      );
      expect(part1(oldInput, { a: 0, b: 0, c: 1, d: 0, index: 0 })).toEqual(
        9227647,
      );
      expect(
        part1(
          [
            "cpy 2 a",
            "tgl a",
            "tgl a",
            "tgl a",
            "cpy 1 a",
            "dec a",
            "dec a",
          ].join("\n"),
        ),
      ).toEqual(3);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(10880);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(479007440);
    });
  });
});
