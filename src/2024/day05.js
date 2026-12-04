// finds two pages which are printed in the wrong order according to some rule
function findViolation(update, rules) {
  for (let i = 0; i < update.length; i++) {
    for (let j = 0; j < i; j++) {
      if (rules.has(`${update[i]}|${update[j]}`)) return [i, j];
    }
  }
}

function middlePage(update) {
  return update[(update.length - 1) / 2];
}

function parse(input) {
  let [rules, updates] = input.split("\n\n");
  rules = new Set(rules.split("\n"));
  updates = updates.split("\n").map(update => update.split(",").map(Number));
  return [rules, updates];
}

export function part1(input) {
  let sum = 0;
  let [rules, updates] = parse(input);
  for (let update of updates) {
    if (!findViolation(update, rules)) sum += middlePage(update);
  }
  return sum;
}

export function part2(input) {
  let sum = 0;
  let [rules, updates] = parse(input);
  for (let update of updates) {
    let violation = findViolation(update, rules);
    if (violation) {
      // keep swapping misplaced pairs until there are none left
      while (violation) {
        let [i, j] = violation;
        [update[i], update[j]] = [update[j], update[i]];
        violation = findViolation(update, rules);
      }
      sum += middlePage(update);
    }
  }
  return sum;
}
