// for every column, its letters sorted from the most common to the least common
function solve(input) {
  return input
    .split("\n")
    .map(x => x.split(""))
    .reduce((commons, word) => {
      return word.map((c, i) => {
        commons[i] = commons[i] || {};
        commons[i] = { ...commons[i], [c]: (commons[i][c] || 0) + 1 };
        return commons[i];
      });
    }, [])
    .map(occurrences => {
      return Object.keys(occurrences).sort(
        (a, b) => occurrences[b] - occurrences[a],
      );
    });
}

export function part1(input) {
  return solve(input)
    .map(letters => letters.at(0))
    .join("");
}

export function part2(input) {
  return solve(input)
    .map(letters => letters.at(-1))
    .join("");
}
