function solve(offsets, mutate) {
  let current = 0;
  let steps = 0;
  while (current >= 0 && current < offsets.length) {
    let offset = offsets[current];
    offsets[current] = mutate(offset);
    current += offset;
    steps++;
  }
  return steps;
}

function parse(input) {
  return input.split("\n").map(Number);
}

export function part1(input) {
  return solve(parse(input), x => x + 1);
}

export function part2(input) {
  return solve(parse(input), x => (x >= 3 ? x - 1 : x + 1));
}
