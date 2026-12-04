import { gol } from "../utils/game-of-life.js";

const cycles = 6;

// all the combinations of -1/0/1 in the given number of dimensions
function offsets(dimensions) {
  if (dimensions === 0) {
    return [[]];
  }
  let rest = offsets(dimensions - 1);
  return rest.flatMap(x => [-1, 0, 1].map(n => [n, ...x]));
}

export function part1(input, dimensions = 3) {
  let lines = input.split("\n");
  // the active area can grow by one cube per cycle in every direction, so each
  // coordinate has a limited range (leaving room for the neighbors of the
  // outermost cubes) and a cube can be stored as a single number:
  // x + y * size + z * size^2 ...
  let size = Math.max(lines.length, lines[0].length) + 2 * (cycles + 1);
  let toKey = coordinates =>
    coordinates.reduce((key, c, i) => key + c * size ** i, 0);

  let map = new Map();
  lines.forEach((line, y) => {
    line.split("").forEach((char, x) => {
      let rest = new Array(dimensions - 2).fill(0);
      map.set(toKey([x, y, ...rest]), char === "#");
    });
  });

  // moving to a neighbor is just adding a constant to the cube's number
  let steps = offsets(dimensions)
    .map(x => toKey(x))
    .filter(step => step !== 0);

  return gol(
    map,
    key => steps.map(step => key + step),
    (current, active) => (current && active === 2) || active === 3,
    cycles,
  ).count;
}

export function part2(input) {
  return part1(input, 4);
}
