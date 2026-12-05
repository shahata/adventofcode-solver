import { part1, part2 } from "./day02.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day02 2019", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(part1("1,9,10,3,2,3,11,0,99,30,40,50", 9, 10)).toEqual(3500);
      expect(part1("1,0,0,0,99", 0, 0)).toEqual(2);
      expect(part1("1,1,1,4,99,5,6,0,99", 1, 1)).toEqual(30);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(5098658);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(5064);
    });
  });
});
