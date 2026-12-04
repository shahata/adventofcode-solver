// every line is a valid javascript string literal, so eval gives the string
// that it represents in memory
export function part1(input) {
  return input
    .split("\n")
    .map(x => x.length - eval(x).length)
    .reduce((sum, x) => sum + x);
}

export function part2(input) {
  // JSON encoding is exactly the encoding described in the puzzle:
  // it escapes quotes and backslashes and adds surrounding quotes
  return input
    .split("\n")
    .map(x => JSON.stringify(x).length - x.length)
    .reduce((sum, x) => sum + x);
}
