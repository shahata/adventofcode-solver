import { part1, part2 } from "./day01.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe.only("day01 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          [
            "57",
            "57",
            "55",
            "57",
            "76",
            "78",
            "57",
            "45",
            "43",
            "78",
            "43",
            "76",
            "43",
            "78",
            "57",
            "45",
            "57",
            "76",
            "43",
            "43",
            "76",
          ].join("\n"),
        ),
      ).toEqual(186276);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(165807936);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          [
            "57",
            "57",
            "55",
            "57",
            "76",
            "78",
            "57",
            "45",
            "43",
            "78",
            "43",
            "76",
            "43",
            "78",
            "57",
            "45",
            "57",
            "76",
            "43",
            "43",
            "76",
          ].join("\n"),
        ),
      ).toEqual(193050);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(302342992);
    });
  });
});
