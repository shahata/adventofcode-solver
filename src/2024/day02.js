function isSafe(levels) {
  let diffs = levels.slice(1).map((level, i) => level - levels[i]);
  return (
    diffs.every(diff => diff >= 1 && diff <= 3) ||
    diffs.every(diff => diff <= -1 && diff >= -3)
  );
}

function parse(input) {
  return input.split("\n").map(line => line.split(" ").map(Number));
}

export function part1(input) {
  let reports = parse(input);
  return reports.filter(isSafe).length;
}

export function part2(input) {
  let reports = parse(input);
  // a report that is already safe stays safe when its first level is removed
  return reports.filter(levels => {
    return levels.some((x, i) => isSafe(levels.toSpliced(i, 1)));
  }).length;
}
