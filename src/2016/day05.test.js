import { part1, part2 } from "./day05.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day05 2016", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1("abc")).toEqual("18f47a30");
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual("f97c354d");
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(part2("abc")).toEqual("05ace8e3");
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual("863dde27");
    });
  });
});
