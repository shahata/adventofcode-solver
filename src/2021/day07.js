export function part1(input, cost = (a, b) => Math.abs(a - b)) {
  let positions = input.split(",").map(Number);
  let min = Math.min(...positions);
  let max = Math.max(...positions);
  let fuels = [];
  for (let target = min; target <= max; target++) {
    fuels.push(positions.reduce((fuel, x) => fuel + cost(x, target), 0));
  }
  return Math.min(...fuels);
}

export function part2(input) {
  // moving n steps costs 1 + 2 + ... + n = n * (n + 1) / 2
  return part1(input, (a, b) => (Math.abs(a - b) * (Math.abs(a - b) + 1)) / 2);
}
