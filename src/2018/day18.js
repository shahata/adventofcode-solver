function transform(yard, x, y) {
  let current = yard[y][x];
  let neighbors = [
    yard[y - 1]?.[x - 1],
    yard[y - 1]?.[x + 0],
    yard[y - 1]?.[x + 1],
    yard[y + 0]?.[x - 1],
    yard[y + 0]?.[x + 1],
    yard[y + 1]?.[x - 1],
    yard[y + 1]?.[x + 0],
    yard[y + 1]?.[x + 1],
  ];
  let total = cell => neighbors.filter(x => x === cell).length;
  if (current === "." && total("|") >= 3) {
    return "|";
  } else if (current === "|" && total("#") >= 3) {
    return "#";
  } else if (current === "#" && (total("#") === 0 || total("|") === 0)) {
    return ".";
  } else {
    return current;
  }
}

let memo = {};
function next(yard, minute) {
  let hash = yard.map(x => x.join("")).join("\n");
  if (!memo[hash]) {
    let result = yard.map((line, y) =>
      line.map((cell, x) => transform(yard, x, y)),
    );
    memo[hash] = { result, minute };
  }
  return memo[hash];
}

export function part1(input, minutes = 10) {
  let yard = input.split("\n").map(x => x.split(""));
  for (let i = 0; i < minutes; i++) {
    let { result, minute } = next(yard, i);
    let diff = i - minute;
    yard = result;
    if (diff > 0) {
      // the yard looked exactly like this `diff` minutes ago, so from now on
      // it repeats in a cycle and we can skip all the whole cycles that are left
      i += diff * Math.floor((minutes - i - 1) / diff);
    }
  }
  let count = type =>
    yard.reduce((sum, line) => sum + line.filter(x => x === type).length, 0);
  return count("|") * count("#");
}

export function part2(input) {
  return part1(input, 1000000000);
}
