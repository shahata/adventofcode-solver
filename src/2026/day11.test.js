import { part1, part2 } from "./day11.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day11 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          [
            "acc = acc + 48 if acc < 460",
            "acc = 1538 - acc",
            "acc = 2109 - acc if acc > 1055",
            "acc = acc + 513",
            "acc = acc + -8 if acc > 1554",
            "acc = 3937 - acc",
            "acc = 4773 - acc if acc > 2385",
            "acc = acc + 1 if acc > 2380",
            "acc = 4765 - acc if acc < 2382",
            "acc = acc + -1 if acc < 2384",
            "acc = 4769 - acc if acc < 2385",
            "acc = acc + -359",
          ].join("\n"),
        ),
      ).toEqual(3545);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(22731085);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          [
            "acc = acc + 48 if acc < 460",
            "acc = 1538 - acc",
            "acc = 2109 - acc if acc > 1055",
            "acc = acc + 513",
            "acc = acc + -8 if acc > 1554",
            "acc = 3937 - acc",
            "acc = 4773 - acc if acc > 2385",
            "acc = acc + 1 if acc > 2380",
            "acc = 4765 - acc if acc < 2382",
            "acc = acc + -1 if acc < 2384",
            "acc = 4769 - acc if acc < 2385",
            "acc = acc + -359",
          ].join("\n"),
        ),
      ).toEqual(40);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(143417555920076);
    });
  });
});
