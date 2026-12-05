// north, east, south, west: turning right moves to the next one
const directions = [
  { y: 1, x: 0 },
  { y: 0, x: 1 },
  { y: -1, x: 0 },
  { y: 0, x: -1 },
];

function parse(input) {
  return input.split(", ").map(x => {
    let [, turn, count] = x.match(/^(R|L)(\d+)$/);
    return { turn: turn === "R" ? 1 : -1, count: +count };
  });
}

function distance({ x, y }) {
  return Math.abs(x) + Math.abs(y);
}

// walks one block at a time, part 2 cares about every location on the way
function* walk(input) {
  let direction = 0;
  let x = 0;
  let y = 0;
  yield { x, y };
  for (let { turn, count } of parse(input)) {
    direction = (direction + turn + directions.length) % directions.length;
    for (let i = 0; i < count; i++) {
      x += directions[direction].x;
      y += directions[direction].y;
      yield { x, y };
    }
  }
}

export function part1(input) {
  return distance([...walk(input)].at(-1));
}

export function part2(input) {
  let history = new Set();
  for (let location of walk(input)) {
    let key = `${location.x},${location.y}`;
    if (history.has(key)) return distance(location);
    history.add(key);
  }
  return NaN;
}
