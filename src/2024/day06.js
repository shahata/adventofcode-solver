const step = {
  up: { x: 0, y: -1, turn: "right" },
  down: { x: 0, y: 1, turn: "left" },
  left: { x: -1, y: 0, turn: "up" },
  right: { x: 1, y: 0, turn: "down" },
};

// Walks the guard until she leaves the map (returns true) or gets stuck in a
// loop (returns false). She is in a loop once she repeats a turn she already
// made, so only the turns are remembered. The positions she walks through are
// added to `visited` when it is passed (part 2 does not need them).
function patrol(map, start, visited = undefined) {
  let turns = new Set();
  let current = start;
  while (map[current.y]?.[current.x]) {
    let next = { ...current };
    while (map[next.y]?.[next.x] === ".") {
      if (visited) visited.add(`${next.x},${next.y}`);
      next.x += step[current.direction].x;
      next.y += step[current.direction].y;
    }
    if (map[next.y]?.[next.x] === "#") {
      next.x -= step[current.direction].x;
      next.y -= step[current.direction].y;
      next.direction = step[current.direction].turn;
      let turn = `${next.x},${next.y},${next.direction}`;
      if (turns.has(turn)) return false;
      turns.add(turn);
    }
    current = next;
  }
  return true;
}

function parse(input) {
  let map = input.split("\n").map(line => line.split(""));
  let y = map.findIndex(line => line.includes("^"));
  let x = map[y].indexOf("^");
  map[y][x] = ".";
  return { map, start: { x, y, direction: "up" } };
}

export function part1(input) {
  let { map, start } = parse(input);
  let visited = new Set();
  patrol(map, start, visited);
  return visited.size;
}

export function part2(input) {
  let count = 0;
  let { map, start } = parse(input);
  let visited = new Set();
  patrol(map, start, visited);
  // an obstruction changes nothing unless it is on the guard's original path,
  // and it is not allowed on her starting position
  visited.delete(`${start.x},${start.y}`);
  for (let pos of visited) {
    let [x, y] = pos.split(",").map(Number);
    let { map, start } = parse(input);
    map[y][x] = "#";
    if (!patrol(map, start)) count++;
  }
  return count;
}
