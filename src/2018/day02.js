export function part1(input) {
  let ids = input.split("\n");
  let counts = { double: 0, triple: 0 };
  ids.forEach(id => {
    // after sorting, equal letters are next to each other. letters that
    // appear four times or more are dropped, then a letter that appears
    // three times is counted and dropped, which leaves the pairs
    let s = id.split("").sort().join("");
    if (s.match(/([a-z])\1\1\1+/)) {
      s = s.replace(/([a-z])\1\1\1+/g, "");
    }
    if (s.match(/([a-z])\1\1+/)) {
      counts.triple++;
      s = s.replace(/([a-z])\1\1+/g, "");
    }
    if (s.match(/([a-z])\1/)) {
      counts.double++;
    }
  });
  return counts.triple * counts.double;
}

export function part2(input) {
  let ids = input.split("\n");
  // two ids differ only at position i if they are equal once the letter at
  // position i is masked, so remember every masked id seen so far
  let memory = new Set();
  for (let id of ids) {
    for (let i = 0; i < id.length; i++) {
      let masked = `${id.slice(0, i)}*${id.slice(i + 1)}`;
      if (memory.has(masked)) {
        return masked.replace("*", "");
      }
      memory.add(masked);
    }
  }
}
