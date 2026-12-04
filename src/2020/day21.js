function parse(input) {
  let allIngredients = new Map();
  let allAllergens = new Set();
  let foods = input
    .split("\n")
    .map(line => line.replace(")", "").split(" (contains "))
    .map(([ingredients, allergens]) => ({
      ingredients: ingredients.split(" "),
      allergens: allergens.split(", "),
    }));
  foods.forEach(food => {
    food.ingredients.forEach(x => {
      let ingredient = allIngredients.get(x);
      if (ingredient) {
        ingredient.count++;
      } else {
        allIngredients.set(x, { count: 1, mightContain: new Set(), name: x });
      }
    });
    food.allergens.forEach(x => allAllergens.add(x));
  });
  let allIngredientsArr = [...allIngredients.values()];
  allIngredientsArr.forEach(
    ingredient => (ingredient.mightContain = new Set(allAllergens)),
  );
  // each allergen is in exactly one ingredient, so an ingredient that is
  // missing from a food that lists an allergen can't be the one containing it
  foods.forEach(food => {
    allIngredientsArr.forEach(ingredient => {
      if (!food.ingredients.includes(ingredient.name)) {
        food.allergens.forEach(x => ingredient.mightContain.delete(x));
      }
    });
  });
  return allIngredientsArr;
}

export function part1(input) {
  let safe = parse(input).filter(x => x.mightContain.size === 0);
  return safe.reduce((sum, { count }) => sum + count, 0);
}

export function part2(input) {
  let dangerous = parse(input).filter(x => x.mightContain.size !== 0);
  // an ingredient with a single option must contain that allergen, which
  // rules the allergen out for all others, leaving more with a single option
  let done;
  while (done !== dangerous.length) {
    done = 0;
    dangerous.forEach(ingredient => {
      if (ingredient.contains) {
        done++;
      } else if (ingredient.mightContain.size === 1) {
        ingredient.contains = [...ingredient.mightContain.values()].pop();
        dangerous.forEach(x => x.mightContain.delete(ingredient.contains));
      }
    });
  }
  return dangerous
    .sort((a, b) => a.contains.localeCompare(b.contains))
    .map(x => x.name)
    .join(",");
}
