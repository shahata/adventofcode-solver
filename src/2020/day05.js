// a boarding pass is just the seat id in binary: F/L are 0 and B/R are 1
// (row * 8 + column is the 7 row bits followed by the 3 column bits)
function parse(input) {
  return input
    .split("\n")
    .map(x => parseInt(x.replace(/[FL]/g, "0").replace(/[BR]/g, "1"), 2));
}

export function part1(input) {
  return Math.max(...parse(input));
}

export function part2(input) {
  // sorted ids are consecutive until the gap, the first id that is
  // not where it should be is the one right after my seat
  return (
    parse(input)
      .sort((a, b) => a - b)
      .find((n, i, a) => n - a[0] !== i) - 1
  );
}
