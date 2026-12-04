function parse(input) {
  let pairs = input.split("\n").map(line => line.split(/\s+/).map(Number));
  let left = pairs.map(pair => pair[0]).sort((a, b) => a - b);
  let right = pairs.map(pair => pair[1]).sort((a, b) => a - b);
  return { left, right };
}

export function part1(input) {
  let { left, right } = parse(input);
  let distances = left.map((x, i) => Math.abs(x - right[i]));
  return distances.reduce((a, b) => a + b);
}

export function part2(input) {
  let { left, right } = parse(input);
  let scores = left.map(x => x * right.filter(y => y === x).length);
  return scores.reduce((a, b) => a + b);
}
