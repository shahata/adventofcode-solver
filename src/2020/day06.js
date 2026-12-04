export function part1(input) {
  return input
    .split("\n\n")
    .map(group => new Set(group.replace(/\n/g, "").split("")).size)
    .reduce((a, b) => a + b);
}

export function part2(input) {
  return input
    .split("\n\n")
    .map(group => {
      // sort all the answers of the group together, then a question to
      // which everyone answered "yes" is a letter repeated once per person
      let merged = group.replace(/\n/g, "").split("").sort().join("");
      let count = group.split("\n").length;
      return merged.match(new RegExp(`(.)\\1{${count - 1}}`, "g"))?.length || 0;
    })
    .reduce((a, b) => a + b);
}
