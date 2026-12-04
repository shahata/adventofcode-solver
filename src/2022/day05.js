function parse(input) {
  let crates = new Array(10).fill().map(() => []);
  let [drawing, instructions] = input.split("\n\n");
  // leave only the crate letters, the crate of stack i is at column i * 4 + 1
  let rows = drawing.split("\n").map(line => line.replace(/[[\]\d]/g, " "));
  // rows go from top to bottom, so each crate goes under the previous ones
  for (let row of rows) {
    for (let i = 0; i < row.length; i++) {
      if (row[i] !== " ") crates[(i - 1) / 4].unshift(row[i]);
    }
  }
  instructions = instructions.split("\n").map(line => {
    let [, count, from, to] = line.match(/^move (\d+) from (\d+) to (\d+)$/);
    return { count: +count, from: from - 1, to: to - 1 };
  });
  return { crates, instructions };
}

export function part1(input, singles = true) {
  let { crates, instructions } = parse(input);
  for (let { count, from, to } of instructions) {
    let removed = crates[from].splice(crates[from].length - count);
    // moving crates one at a time reverses their order
    if (singles) removed.reverse();
    crates[to].push(...removed);
  }
  return crates.map(stack => stack.at(-1)).join("");
}

export function part2(input) {
  return part1(input, false);
}
