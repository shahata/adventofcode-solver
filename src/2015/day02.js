function parse(input) {
  return input.split("\n").map(x => x.split("x").map(Number));
}

export function part1(input) {
  return parse(input)
    .map(([l, w, h]) => [l * w, w * h, h * l])
    .map(sides => 2 * (sides[0] + sides[1] + sides[2]) + Math.min(...sides))
    .reduce((sum, paper) => sum + paper);
}

export function part2(input) {
  return parse(input)
    .map(([l, w, h]) => {
      // the smallest perimeter goes around the two shortest dimensions
      let perimeter = 2 * (l + w + h - Math.max(l, w, h));
      let volume = l * w * h;
      return perimeter + volume;
    })
    .reduce((sum, ribbon) => sum + ribbon);
}
