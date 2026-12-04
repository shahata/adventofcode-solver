// blizzards just keep going in circles, so there is no need to simulate them:
// a position has a blizzard after a given number of steps if a blizzard started
// that number of steps back along the same row/column (wrapping around inside
// the walls), for example a ">" that started that many steps to the left
function isFree({ map, width, height }, { x, y, steps }) {
  if (map[y]?.[x] === undefined || map[y][x] === "#") return false;
  if (y === 0 || y === height - 1) return true; // no blizzard gets there
  let wrap = (n, size) => (((n - 1) % size) + size) % size;
  let left = wrap(x - steps, width - 2) + 1;
  let right = wrap(x + steps, width - 2) + 1;
  let up = wrap(y - steps, height - 2) + 1;
  let down = wrap(y + steps, height - 2) + 1;
  return (
    map[y][left] !== ">" &&
    map[y][right] !== "<" &&
    map[up][x] !== "v" &&
    map[down][x] !== "^"
  );
}

function getNeighbors(valley, { x, y, steps }) {
  return [
    { x: x - 1, y, steps: steps + 1 },
    { x: x + 1, y, steps: steps + 1 },
    { x, y: y - 1, steps: steps + 1 },
    { x, y: y + 1, steps: steps + 1 },
    { x, y, steps: steps + 1 },
  ].filter(pos => isFree(valley, pos));
}

function makeTrip(valley, start, end, steps = 0) {
  let queue = [{ ...start, steps }];
  let visited = new Set();
  while (queue.length > 0) {
    let next = queue.shift();
    if (next.x === end.x && next.y === end.y) return next.steps;
    for (let pos of getNeighbors(valley, next)) {
      let hash = `${pos.x},${pos.y},${pos.steps}`;
      if (!visited.has(hash)) {
        visited.add(hash);
        queue.push(pos);
      }
    }
  }
}

function parse(input) {
  let map = input.split("\n");
  let width = map[0].length;
  let height = map.length;
  let start = { x: 1, y: 0 };
  let end = { x: width - 2, y: height - 1 };
  return { valley: { map, width, height }, start, end };
}

export function part1(input) {
  let { valley, start, end } = parse(input);
  return makeTrip(valley, start, end);
}

export function part2(input) {
  let { valley, start, end } = parse(input);
  let steps = 0;
  steps = makeTrip(valley, start, end, steps);
  steps = makeTrip(valley, end, start, steps);
  steps = makeTrip(valley, start, end, steps);
  return steps;
}
