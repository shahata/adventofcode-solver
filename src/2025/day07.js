function solve(input) {
  let rows = input.split("\n");
  let start = rows.findIndex(row => row.includes("S"));
  // column of each beam -> number of timelines in which a particle is there
  let beams = new Map([[rows[start].indexOf("S"), 1]]);
  let splits = 0;
  for (let row of rows.slice(start + 1)) {
    let next = new Map();
    let add = (x, count) => next.set(x, (next.get(x) || 0) + count);
    beams.forEach((count, x) => {
      if (row[x] === "^") {
        add(x - 1, count);
        add(x + 1, count);
        splits++;
      } else {
        add(x, count);
      }
    });
    beams = next;
  }
  let timelines = [...beams.values()].reduce((a, b) => a + b, 0);
  return { splits, timelines };
}

export function part1(input) {
  return solve(input).splits;
}

export function part2(input) {
  return solve(input).timelines;
}
