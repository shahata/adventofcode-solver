import { part1, part2 } from "./day02.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day02 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1("obbvb")).toEqual(16);
      expect(part1("roygbv")).toEqual(11);
      expect(part1("vbgyor")).toEqual(30);
      expect(part1("vvvvvv")).toEqual(35);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(3769);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(part2("rybryb")).toEqual(32);
      expect(part2("vrvbvg")).toEqual(33);
      expect(part2("groovyyoyo")).toEqual(55);
      expect(part2("roygbvroygbvroygbv")).toEqual(103);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(6175);
    });
  });
});
