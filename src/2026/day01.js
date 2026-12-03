function sortedByCommonality(input) {
  let nums = input.split("\n").map(Number);
  let commonality = new Map();
  for (let num of nums) {
    commonality.set(num, (commonality.get(num) || 0) + 1);
  }
  return [...commonality.keys()].sort(
    (a, b) => commonality.get(b) - commonality.get(a),
  );
}

export function part1(input) {
  return sortedByCommonality(input)
    .slice(0, 3)
    .reduce((a, b) => a * b, 1);
}

export function part2(input) {
  return sortedByCommonality(input)
    .slice(-3)
    .reduce((a, b) => a * b, 1);
}
