function step(x, y) {
  return pos => ({ x: pos.x + x, y: pos.y + y });
}

const steps = {
  "<": step(-1, 0),
  ">": step(1, 0),
  "^": step(0, -1),
  "v": step(0, 1),
};

function parse(input) {
  return input.split("").map(x => steps[x]);
}

// the santas take turns following the moves, all starting from the same house
function countHouses(input, santas) {
  let visited = new Set().add("0-0");
  let pos = new Array(santas).fill({ x: 0, y: 0 });
  parse(input).forEach((next, index) => {
    let turn = index % santas;
    pos[turn] = next(pos[turn]);
    visited.add(`${pos[turn].x}-${pos[turn].y}`);
  });
  return visited.size;
}

export function part1(input) {
  return countHouses(input, 1);
}

export function part2(input) {
  return countHouses(input, 2);
}
