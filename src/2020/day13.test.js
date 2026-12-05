import { part1, part2 } from "./day13.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day13 2020", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1(["939", "7,13,x,x,59,x,31,19"].join("\n"))).toEqual(295);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(2545);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(part2(["939", "7,13,x,x,59,x,31,19"].join("\n"))).toEqual(1068781);
      expect(part2(["939", "17,x,13,19"].join("\n"))).toEqual(3417);
      expect(part2(["939", "67,7,59,61"].join("\n"))).toEqual(754018);
      expect(part2(["939", "67,x,7,59,61"].join("\n"))).toEqual(779210);
      expect(part2(["939", "67,7,x,59,61"].join("\n"))).toEqual(1261476);
      expect(part2(["939", "1789,37,47,1889"].join("\n"))).toEqual(1202161486);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(266204454441577);
    });
  });
});
