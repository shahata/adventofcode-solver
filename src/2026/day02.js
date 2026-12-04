export function part1(input) {
  let order = "roygbv";
  let pos = 0;
  let steps = 0;
  for (let char of input) {
    let idx = order.indexOf(char);
    // the same color is a full lap away, not zero steps
    if (idx > pos) steps += idx - pos;
    else steps += order.length - pos + idx;
    pos = idx;
  }
  return steps;
}

export function part2(input) {
  // The furthest move is always to the color the robot is standing on, and
  // once that runs out, to the color just behind it. So starting on red the
  // best program uses all of each color in backwards order.
  let order = "rvbgyo";
  let sorted = input
    .split("")
    .sort((a, b) => order.indexOf(a) - order.indexOf(b))
    .join("");
  return part1(sorted);
}
