// Greedy: the leftmost digit matters most, so each time pick the largest
// digit that still leaves enough batteries to its right for the rest
// (taking its first occurrence keeps the most options open).
function maxJoltage(bank, batteries) {
  let joltage = 0;
  let start = 0;
  for (let remaining = batteries - 1; remaining >= 0; remaining--) {
    let candidates = bank.slice(start, bank.length - remaining);
    let max = Math.max(...candidates);
    start += candidates.indexOf(max) + 1;
    joltage = joltage * 10 + max;
  }
  return joltage;
}

export function part1(input, batteries = 2) {
  let banks = input.split("\n").map(line => line.split("").map(Number));
  return banks.map(bank => maxJoltage(bank, batteries)).reduce((a, b) => a + b);
}

export function part2(input) {
  return part1(input, 12);
}
