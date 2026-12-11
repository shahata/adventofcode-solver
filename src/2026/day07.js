import { gauss } from "../utils/gauss.js";

// Every line is a linear equation over the locations' coordinates, written as
// { terms: { name: coefficient }, value: [x, y] }, meaning that
// sum(coefficient * location) = value. (BigInt, as the gauss helper needs.)
function parseEquation(line) {
  let match = line.match(/^(\S+) is at (-?\d+),(-?\d+)$/);
  if (match) {
    let [, name, x, y] = match;
    return { terms: { [name]: 1n }, value: [BigInt(x), BigInt(y)] };
  }

  match = line.match(/^(\S+) is ([+-]\d+),([+-]\d+) from (\S+)$/);
  if (match) {
    let [, name, dx, dy, from] = match;
    return {
      terms: { [name]: 1n, [from]: -1n },
      value: [BigInt(dx), BigInt(dy)],
    };
  }

  // name = (first + second) / 2, so 2 * name - first - second = 0
  let [, name, first, second] = line.match(
    /^(\S+) is between (\S+) and (\S+)$/,
  );
  return {
    terms: { [name]: 2n, [first]: -1n, [second]: -1n },
    value: [0n, 0n],
  };
}

// Some locations are only determined by several equations together, never by
// one equation alone, so we need to solve all of them as one system. Many
// locations are not determined at all, but the target always is.
function solve(input, target) {
  let equations = input.split("\n").map(parseEquation);
  let names = [...new Set(equations.flatMap(e => Object.keys(e.terms)))];

  // The x and the y of a location are separate unknowns (all the x's first,
  // then all the y's), and every equation is really two: one over the x's
  // and one over the y's.
  let A = [];
  let B = [];
  for (let { terms, value } of equations) {
    let coefficients = names.map(name => terms[name] ?? 0n);
    let zeros = names.map(() => 0n);
    A.push([...coefficients, ...zeros], [...zeros, ...coefficients]);
    B.push(...value);
  }

  let solution = gauss(A, B);
  let index = names.indexOf(target);
  return `${solution[index]},${solution[index + names.length]}`;
}

export function part1(input) {
  return solve(input, "SHOVEL");
}

export function part2(input) {
  return solve(input, "X");
}
