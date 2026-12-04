import { combinations } from "combinatorial-generators";

// Finds the smallest group of the given weight, lowest quantum entanglement
// first, for which the rest of the boxes can be divided to the other groups.
function f(boxes, weight, groups) {
  // weights in the input are all different, so they tell the boxes apart
  let rest = (all, sub) => all.filter(x => sub.indexOf(x) === -1);
  let product = x => x.reduce((p, x) => p * x);

  for (let i = 1; i <= boxes.length; i++) {
    let options = [...combinations(boxes, i)].filter(
      a => a.reduce((s, x) => s + x) === weight,
    );
    if (options.length) {
      if (groups === 1) {
        return true;
      } else {
        let good = options
          .sort((a, b) => product(a) - product(b))
          .find(x => f(rest(boxes, x), weight, groups - 1));
        // if none of them works, a bigger group is needed
        if (good) return product(good);
      }
    }
  }
}

function solve(input, groups) {
  let boxes = input.split("\n").map(Number);
  let total = boxes.reduce((sum, x) => sum + x);
  return f(boxes, total / groups, groups);
}

export function part1(input) {
  return solve(input, 3);
}

export function part2(input) {
  return solve(input, 4);
}
