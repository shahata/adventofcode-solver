function parse(input) {
  return input.split("\n").map(line => {
    // capacity, durability, flavor, texture and finally calories
    let numbers = line.match(/-?\d+/g).map(Number);
    let calories = numbers.pop();
    return { properties: numbers, calories };
  });
}

// every way to divide `total` teaspoons between `count` ingredients
function* divide(total, count) {
  if (count === 1) {
    yield [total];
    return;
  }
  for (let first = 0; first <= total; first++) {
    for (let rest of divide(total - first, count - 1)) {
      yield [first, ...rest];
    }
  }
}

export function day(input) {
  let ingredients = parse(input);
  let part1 = 0;
  let part2 = 0;

  for (let spoons of divide(100, ingredients.length)) {
    let score = 1;
    for (let p = 0; p < ingredients[0].properties.length; p++) {
      let sum = 0;
      for (let i = 0; i < ingredients.length; i++) {
        sum += ingredients[i].properties[p] * spoons[i];
      }
      score *= Math.max(0, sum);
    }

    let calories = 0;
    for (let i = 0; i < ingredients.length; i++) {
      calories += ingredients[i].calories * spoons[i];
    }

    part1 = Math.max(part1, score);
    if (calories === 500) {
      part2 = Math.max(part2, score);
    }
  }

  return { part1, part2 };
}
