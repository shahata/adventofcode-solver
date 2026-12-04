function parse(input) {
  let parseChemical = x => {
    let [amount, chemical] = x.split(" ");
    return { amount: +amount, chemical };
  };
  let reactions = {};
  input.split("\n").forEach(line => {
    let [inputs, output] = line.split(" => ");
    let { amount, chemical } = parseChemical(output);
    reactions[chemical] = {
      amount,
      inputs: inputs.split(", ").map(parseChemical),
    };
  });
  return reactions;
}

// returns the input chemicals needed to produce this amount of a chemical.
// a reaction can only run a whole number of times, so whatever it produces
// beyond the amount is kept as spare and used before running it again
function need(amount, chemical, reactions, spare) {
  if (spare[chemical]) {
    let take = Math.min(amount, spare[chemical]);
    amount -= take;
    spare[chemical] -= take;
  }
  let reaction = reactions[chemical];
  let multiply = Math.ceil(amount / reaction.amount);
  spare[chemical] =
    (spare[chemical] || 0) + (reaction.amount * multiply - amount);
  return reaction.inputs.map(x => ({ ...x, amount: x.amount * multiply }));
}

// work backwards from the fuel, replacing each required chemical with the
// inputs of the reaction that produces it, until only ore is required
export function part1(input, fuelAmount = 1) {
  let reactions = parse(input);
  let spare = {};
  let requirements = [{ amount: fuelAmount, chemical: "FUEL" }];
  while (requirements.length > 1 || requirements[0].chemical !== "ORE") {
    let next = requirements.shift();
    if (next.chemical === "ORE") {
      requirements.push(next);
      continue;
    }
    let inputs = need(next.amount, next.chemical, reactions, spare);
    inputs.forEach(({ amount, chemical }) => {
      let existing = requirements.find(x => x.chemical === chemical);
      if (existing) {
        existing.amount += amount;
      } else {
        requirements.push({ amount, chemical });
      }
    });
  }
  return requirements[0].amount;
}

// binary search for the largest amount of fuel that needs no more than a
// trillion ore. thanks to the spare chemicals, making a lot of fuel costs less
// ore per fuel than making a single one, so the search starts from the amount
// we would get at the price of a single fuel (and assumes that the spare
// chemicals do not get us more than twice as much)
export function part2(input) {
  let base = part1(input, 1);
  let value = 1000000000000;
  let start = Math.ceil(value / base);
  let end = Math.ceil((2 * value) / base);

  let mid = Math.floor((start + end) / 2);
  let result = part1(input, mid);
  while (result !== value && start < end) {
    if (value < result) {
      end = mid - 1;
    } else if (value > result) {
      start = mid + 1;
    }
    mid = Math.floor((start + end) / 2);
    result = part1(input, mid);
  }
  return mid - (result > value ? 1 : 0);
}
