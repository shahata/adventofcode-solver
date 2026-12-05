import { part1, part2 } from "./day06.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day06 2017", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1("0 2 7 0")).toEqual(5);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(12841);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(part2("0 2 7 0")).toEqual(4);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(8038);
    });
  });
});
