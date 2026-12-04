import { md5Prefix } from "../utils/md5.js";

function solve(input, zeros) {
  let result = 1;
  // md5Prefix is the first 8 hex digits of the hash as a number, so the hash
  // starts with that many zeros when the number is below 16^(8 - zeros)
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
