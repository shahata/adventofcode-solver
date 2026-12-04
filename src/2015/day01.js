function parse(input) {
  return input.split("").map(x => (x === "(" ? 1 : -1));
}

export function part1(input) {
  return parse(input).reduce((sum, x) => sum + x);
}

export function part2(input) {
  let steps = parse(input);
  let floor = 0;
  for (let i = 0; i < steps.length; i++) {
    floor += steps[i];
    if (floor === -1) return i + 1;
  }
}
