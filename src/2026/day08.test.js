import { part1, part2 } from "./day08.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day08 2026", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          ["Seed: abcde", "Password start: 60", "Password length: 8"].join(
            "\n",
          ),
        ),
      ).toEqual("dceacbed");
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual("dfkhtpfbdhtpvkpf");
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          ["Seed: abcde", "Password start: 60", "Password length: 8"].join(
            "\n",
          ),
        ),
      ).toEqual("edebcaac");
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual("kfpvdhtpvkbdhtfp");
    });
  });
});
