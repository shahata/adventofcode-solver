function parse(input) {
  return input.split("\n").map(line => {
    let [direction, value] = line.split(" ");
    return { direction, value: +value };
  });
}

export function part1(input) {
  let [x, depth] = [0, 0];
  for (let { direction, value } of parse(input)) {
    if (direction === "forward") x += value;
    if (direction === "down") depth += value;
    if (direction === "up") depth -= value;
  }
  return x * depth;
}

export function part2(input) {
  let [aim, x, depth] = [0, 0, 0];
  for (let { direction, value } of parse(input)) {
    if (direction === "forward") {
      x += value;
      depth += value * aim;
    }
    if (direction === "down") aim += value;
    if (direction === "up") aim -= value;
  }
  return x * depth;
}
