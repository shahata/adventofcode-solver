// sorted adapters, including the charging outlet (0)
function parse(input) {
  return input
    .split("\n")
    .map(Number)
    .concat(0)
    .sort((a, b) => a - b);
}

export function part1(input) {
  let numbers = parse(input);
  // the device is always 3 higher than the last adapter
  let map = new Map([
    [1, 0],
    [2, 0],
    [3, 1],
  ]);
  for (let i = 1; i < numbers.length; i++) {
    let diff = numbers[i] - numbers[i - 1];
    map.set(diff, map.get(diff) + 1);
  }
  return map.get(1) * map.get(3);
}

export function part2(input) {
  let numbers = parse(input);
  // number of ways to reach an adapter is the sum of the ways to reach
  // each of the adapters that can connect to it (1, 2 or 3 jolts lower)
  let map = new Map([[0, 1]]);
  for (let i = 1; i < numbers.length; i++) {
    let ways =
      (map.get(numbers[i] - 1) || 0) +
      (map.get(numbers[i] - 2) || 0) +
      (map.get(numbers[i] - 3) || 0);
    map.set(numbers[i], ways);
  }
  return map.get(numbers.at(-1));
}
