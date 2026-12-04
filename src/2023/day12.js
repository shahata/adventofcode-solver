function solve(pattern, counts) {
  // can a group of damaged springs be exactly at pattern[i..i+length)?
  function fits(i, length) {
    if (i + length > pattern.length) return false;
    if (pattern.slice(i, i + length).includes(".")) return false;
    return pattern[i + length] !== "#";
  }

  // the number of ways to arrange the groups counts[group..] in pattern[i..]
  // the same question is asked over and over, so answers are kept in a memo
  let memo = new Map();
  function arrangements(i, group) {
    if (i >= pattern.length) return group === counts.length ? 1 : 0;
    let key = `${i},${group}`;
    if (memo.has(key)) return memo.get(key);

    let result = 0;
    // this spring is operational, move on to the next one
    if (pattern[i] !== "#") result += arrangements(i + 1, group);
    // this spring is damaged, so the next group starts here, skip the whole
    // group and the operational spring which must come right after it
    if (pattern[i] !== "." && group < counts.length && fits(i, counts[group])) {
      result += arrangements(i + counts[group] + 1, group + 1);
    }
    memo.set(key, result);
    return result;
  }

  return arrangements(0, 0);
}

export function part1(input) {
  return input
    .split("\n")
    .map(line => {
      let [pattern, counts] = line.split(" ");
      counts = counts.split(",").map(Number);
      return solve(pattern, counts);
    })
    .reduce((a, b) => a + b);
}

export function part2(input) {
  return input
    .split("\n")
    .map(line => {
      let [pattern, counts] = line.split(" ");
      pattern = new Array(5).fill(pattern).join("?");
      counts = new Array(5).fill(counts).join(",");
      counts = counts.split(",").map(Number);
      return solve(pattern, counts);
    })
    .reduce((a, b) => a + b);
}
