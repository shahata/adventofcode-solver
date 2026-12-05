import { part1, part2 } from "./day12.js";
import { describe, test, expect } from "vitest";
import readInput from "../utils/read-input.js";

let input = readInput(import.meta.url);

describe("day12 2021", () => {
  describe("part1", () => {
    test("it should work for part 1 examples", () => {
      expect(
        part1(
          ["start-A", "start-b", "A-c", "A-b", "b-d", "A-end", "b-end"].join(
            "\n",
          ),
        ),
      ).toEqual(10);
      expect(
        part1(
          [
            "dc-end",
            "HN-start",
            "start-kj",
            "dc-start",
            "dc-HN",
            "LN-dc",
            "HN-end",
            "kj-sa",
            "kj-HN",
            "kj-dc",
          ].join("\n"),
        ),
      ).toEqual(19);
      expect(
        part1(
          [
            "fs-end",
            "he-DX",
            "fs-he",
            "start-DX",
            "pj-DX",
            "end-zg",
            "zg-sl",
            "zg-pj",
            "pj-he",
            "RW-he",
            "fs-DX",
            "pj-RW",
            "zg-RW",
            "start-pj",
            "he-WI",
            "zg-he",
            "pj-fs",
            "start-RW",
          ].join("\n"),
        ),
      ).toEqual(226);
    });

    test("it should work for part 1 input", () => {
      expect(part1(input)).toEqual(4378);
    });
  });

  describe("part2", () => {
    test("it should work for part 2 examples", () => {
      expect(
        part2(
          ["start-A", "start-b", "A-c", "A-b", "b-d", "A-end", "b-end"].join(
            "\n",
          ),
        ),
      ).toEqual(36);
      expect(
        part2(
          [
            "dc-end",
            "HN-start",
            "start-kj",
            "dc-start",
            "dc-HN",
            "LN-dc",
            "HN-end",
            "kj-sa",
            "kj-HN",
            "kj-dc",
          ].join("\n"),
        ),
      ).toEqual(103);
      expect(
        part2(
          [
            "fs-end",
            "he-DX",
            "fs-he",
            "start-DX",
            "pj-DX",
            "end-zg",
            "zg-sl",
            "zg-pj",
            "pj-he",
            "RW-he",
            "fs-DX",
            "pj-RW",
            "zg-RW",
            "start-pj",
            "he-WI",
            "zg-he",
            "pj-fs",
            "start-RW",
          ].join("\n"),
        ),
      ).toEqual(3509);
    });

    test("it should work for part 2 input", () => {
      expect(part2(input)).toEqual(133621);
    });
  });
});
