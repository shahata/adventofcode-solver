// Every line is a linear equation over the locations' coordinates, written as
// { terms: { name: coefficient }, value: [x, y] }, meaning that
// sum(coefficient * location) = value.
function parseEquation(line) {
  let match = line.match(/^(\S+) is at (-?\d+),(-?\d+)$/);
  if (match) {
    let [, name, x, y] = match;
    return { terms: { [name]: 1 }, value: [+x, +y] };
  }

  match = line.match(/^(\S+) is ([+-]\d+),([+-]\d+) from (\S+)$/);
  if (match) {
    let [, name, dx, dy, from] = match;
    return { terms: { [name]: 1, [from]: -1 }, value: [+dx, +dy] };
  }

  // name = (first + second) / 2, so 2 * name - first - second = 0
  let [, name, first, second] = line.match(
    /^(\S+) is between (\S+) and (\S+)$/,
  );
  return { terms: { [name]: 2, [first]: -1, [second]: -1 }, value: [0, 0] };
}

const isZero = n => Math.abs(n) < 1e-9;

// equation /= divisor
function divide(equation, divisor) {
  for (let name in equation.terms) equation.terms[name] /= divisor;
  equation.value = equation.value.map(v => v / divisor);
}

// equation -= factor * other
function subtract(equation, other, factor) {
  for (let name in other.terms) {
    let coefficient = (equation.terms[name] || 0) - factor * other.terms[name];
    if (isZero(coefficient)) delete equation.terms[name];
    else equation.terms[name] = coefficient;
  }
  equation.value = equation.value.map((v, i) => v - factor * other.value[i]);
}

// Gauss-Jordan elimination. Some locations are only determined by several
// equations together, never by one equation alone, so we need all of them.
function solve(input, target) {
  let unused = input.split("\n").map(parseEquation);
  let solved = [];
  let names = new Set(unused.flatMap(equation => Object.keys(equation.terms)));

  for (let name of names) {
    let index = unused.findIndex(equation => name in equation.terms);
    if (index === -1) continue;

    // Use this equation to define `name`, and remove `name` from all others.
    let [pivot] = unused.splice(index, 1);
    divide(pivot, pivot.terms[name]);
    for (let equation of [...unused, ...solved]) {
      if (name in equation.terms) {
        subtract(equation, pivot, equation.terms[name]);
      }
    }
    solved.push(pivot);
  }

  // The target is determined once its equation mentions no other location.
  let equation = solved.find(e => Object.keys(e.terms).join() === target);
  return equation.value.map(Math.round).join(",");
}

export function part1(input) {
  return solve(input, "SHOVEL");
}

export function part2(input) {
  return solve(input, "X");
}
