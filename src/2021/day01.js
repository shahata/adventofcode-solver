function parse(input) {
  return input.split("\n").map(Number);
}

export function part1(input) {
  let depths = parse(input);
  return depths.filter((x, i) => i > 0 && x > depths[i - 1]).length;
}

export function part2(input) {
  let depths = parse(input);
  // two consecutive windows of three share two measurements, so comparing
  // their sums is the same as comparing the measurements they don't share
  return depths.filter((x, i) => i > 2 && x > depths[i - 3]).length;
}
