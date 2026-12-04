export function part1(input) {
  let count = 0;
  let m = input.split("\n");
  for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
      // the four letters going down, right, down-right and up-right from here
      // (the other four directions are covered by matching the reversed word)
      let lookups = [
        [m[i][j], m[i + 1]?.[j], m[i + 2]?.[j], m[i + 3]?.[j]],
        [m[i][j], m[i]?.[j + 1], m[i]?.[j + 2], m[i]?.[j + 3]],
        [m[i][j], m[i + 1]?.[j + 1], m[i + 2]?.[j + 2], m[i + 3]?.[j + 3]],
        [m[i][j], m[i - 1]?.[j + 1], m[i - 2]?.[j + 2], m[i - 3]?.[j + 3]],
      ].map(lookup => lookup.join(""));
      count += lookups.filter(x => x === "XMAS" || x === "SAMX").length;
    }
  }
  return count;
}

export function part2(input) {
  let count = 0;
  let m = input.split("\n");
  for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
      // the two diagonals of the 3x3 square whose top left corner is here
      let lookups = [
        [m[i][j], m[i + 1]?.[j + 1], m[i + 2]?.[j + 2]],
        [m[i][j + 2], m[i + 1]?.[j + 1], m[i + 2]?.[j]],
      ].map(lookup => lookup.join(""));
      if (lookups.every(x => x === "MAS" || x === "SAM")) count++;
    }
  }
  return count;
}
