export function part1(input) {
  let order = "roygbv";
  let pos = 0;
  let steps = 0;
  for (let char of input) {
    let idx = order.indexOf(char);
    if (idx > pos) steps += idx - pos;
    else steps += order.length - pos + idx;
    pos = idx;
  }
  return steps;
}

export function part2(input) {
  let order = "rvbgyo";
  let sorted = input
    .split("")
    .sort((a, b) => order.indexOf(a) - order.indexOf(b))
    .join("");
  return part1(sorted);
}
