// The polymer doubles in length every step, so instead of building it we only
// count how many times each pair of adjacent elements appears in it. A pair AB
// with the rule AB -> C turns into the two pairs AC and CB.
export function part1(input, steps = 10) {
  let [polymer, rules] = input.split("\n\n");
  let insertions = {};
  rules.split("\n").forEach(line => {
    let [pair, element] = line.split(" -> ");
    insertions[pair] = element;
  });

  let pairs = {};
  let add = (counts, key, amount) => {
    counts[key] = (counts[key] || 0) + amount;
  };
  for (let i = 0; i < polymer.length - 1; i++) {
    add(pairs, polymer[i] + polymer[i + 1], 1);
  }

  for (let i = 0; i < steps; i++) {
    let next = {};
    for (let pair in pairs) {
      let element = insertions[pair];
      if (element) {
        add(next, pair[0] + element, pairs[pair]);
        add(next, element + pair[1], pairs[pair]);
      } else {
        add(next, pair, pairs[pair]);
      }
    }
    pairs = next;
  }

  // Every element is counted twice, once in the pair to its left and once in
  // the pair to its right, except for the two ends of the polymer (which never
  // change), so we count those one extra time and then halve everything.
  let elements = {};
  add(elements, polymer[0], 1);
  add(elements, polymer.at(-1), 1);
  for (let pair in pairs) {
    add(elements, pair[0], pairs[pair]);
    add(elements, pair[1], pairs[pair]);
  }
  let counts = Object.values(elements).map(count => count / 2);
  return Math.max(...counts) - Math.min(...counts);
}

export function part2(input) {
  return part1(input, 40);
}
