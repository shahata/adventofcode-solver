import { md5Prefix } from "../utils/md5.js";

function solve(input, zeros) {
  let result = 1;
  let max = 16 ** (8 - zeros);
  while (md5Prefix(input + result) >= max) {
    result++;
  }
  return result;
}

export function part1(input) {
  return solve(input, 5);
}

export function part2(input) {
  return solve(input, 6);
}
