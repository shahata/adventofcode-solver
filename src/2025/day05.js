function parse(input) {
  let [ranges, ids] = input.split("\n\n");
  return {
    ranges: ranges.split("\n").map(line => {
      let [from, to] = line.split("-").map(Number);
      return { from, to };
    }),
    ids: ids.split("\n").map(Number),
  };
}

export function part1(input) {
  let { ranges, ids } = parse(input);
  let fresh = ids.filter(id => {
    return ranges.some(range => id >= range.from && id <= range.to);
  });
  return fresh.length;
}

export function part2(input) {
  let { ranges } = parse(input);
  ranges.sort((a, b) => a.from - b.from);
  let sum = 0;
  let range = ranges.shift();
  while (range) {
    // merge all the following ranges that start inside the current one
    let next = ranges.shift();
    while (next && next.from <= range.to) {
      range.to = Math.max(range.to, next.to);
      next = ranges.shift();
    }
    sum += range.to - range.from + 1;
    range = next;
  }
  return sum;
}
