function countValid(input, normalize) {
  return input.split("\n").filter(line => {
    let words = line.split(/\s+/).map(normalize);
    return new Set(words).size === words.length;
  }).length;
}

export function part1(input) {
  return countValid(input, word => word);
}

export function part2(input) {
  // anagrams become the same word once their letters are sorted
  return countValid(input, word => word.split("").sort().join(""));
}
