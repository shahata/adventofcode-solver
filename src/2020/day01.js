import { combinations } from "combinatorial-generators";

function parse(input) {
  return input.split("\n").map(Number);
}

export function part1(input) {
  for (let [a, b] of combinations(parse(input), 2)) {
    if (a + b === 2020) return a * b;
  }
}

export function part2(input) {
  for (let [a, b, c] of combinations(parse(input), 3)) {
    if (a + b + c === 2020) return a * b * c;
  }
}
