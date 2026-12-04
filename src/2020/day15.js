export function part1(input, count = 2020) {
  let start = input.split(",").map(Number);
  // last[x] is the turn (1 based) in which x was last spoken, 0 if never
  let last = new Uint32Array(Math.max(count, ...start) + 1);
  start.forEach((x, i) => (last[x] = i + 1));

  let curr;
  // the starting numbers are all different, so the last of them is new
  // and the number spoken right after them is 0
  let next = 0;
  for (let i = start.length; i < count; i++) {
    curr = next;
    next = last[curr] ? i + 1 - last[curr] : 0;
    last[curr] = i + 1;
  }
  return curr;
}

export function part2(input) {
  return part1(input, 30000000);
}
