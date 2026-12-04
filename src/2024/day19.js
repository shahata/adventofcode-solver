// Number of ways to build the design: try each towel that fits at its start
// and count the ways to build what is left. The same leftovers repeat again
// and again (also between designs), so the counts are memoized.
function countMatches(line, patterns, memo) {
  if (line.length === 0) return 1;
  if (memo.has(line)) return memo.get(line);
  let matches = 0;
  for (let pattern of patterns) {
    if (line.startsWith(pattern)) {
      matches += countMatches(line.slice(pattern.length), patterns, memo);
    }
  }
  memo.set(line, matches);
  return matches;
}

function solve(input) {
  let [patterns, lines] = input.split("\n\n");
  patterns = patterns.split(", ");
  lines = lines.split("\n");
  let memo = new Map();
  return lines.map(line => countMatches(line, patterns, memo));
}

export function part1(input) {
  return solve(input).filter(x => x > 0).length;
}

export function part2(input) {
  return solve(input).reduce((a, b) => a + b);
}
