import { gol } from "../utils/game-of-life.js";

const days = 100;

function parse(input) {
  let instructions = input
    .split("\n")
    .map(line => line.match(/(w|e|nw|ne|sw|se)/g));
  // a tile is stored as a single number, x + y * width, where a step east or
  // west changes x by 2 and a diagonal step changes both x and y by 1.
  // x stays within 2 * (longest path + one more tile per day) to each side,
  // so with this width two different tiles never get the same number
  let longest = Math.max(...instructions.map(x => x.length));
  let width = 4 * (longest + days + 1) + 1;
  let steps = {
    w: -2,
    e: 2,
    nw: -1 - width,
    ne: 1 - width,
    sw: -1 + width,
    se: 1 + width,
  };

  let map = new Map();
  instructions.forEach(directions => {
    let tile = 0;
    directions.forEach(direction => (tile += steps[direction]));
    map.set(tile, !map.get(tile));
  });
  return { map, steps: Object.values(steps) };
}

export function part1(input) {
  let { map } = parse(input);
  return [...map.values()].filter(black => black).length;
}

export function part2(input) {
  let { map, steps } = parse(input);
  return gol(
    map,
    tile => steps.map(step => tile + step),
    (black, neighbors) => (black && neighbors === 1) || neighbors === 2,
    days,
  ).count;
}
