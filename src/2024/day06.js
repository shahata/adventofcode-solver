const step = {
  up: { x: 0, y: -1, turn: "right" },
  down: { x: 0, y: 1, turn: "left" },
  left: { x: -1, y: 0, turn: "up" },
  right: { x: 1, y: 0, turn: "down" },
};

// Walks the guard until she leaves the map (returns true) or gets stuck in a
// loop (returns false). She is in a loop once she repeats a turn she already
// made, so only the turns are remembered. When `visited` is passed, it gets
// every position she walks through, with where she stood and which way she
// faced right before stepping there for the first time.
function patrol(map, start, visited = undefined) {
  let turns = new Set();
  let current = start;
  while (map[current.y]?.[current.x]) {
    let next = { ...current };
    let { x: dx, y: dy, turn: turnTo } = step[current.direction];
    while (map[next.y]?.[next.x] === ".") {
      let pos = `${next.x},${next.y}`;
      if (visited && !visited.has(pos)) {
        visited.set(pos, {
          x: next.x - dx,
          y: next.y - dy,
          direction: current.direction,
        });
      }
      next.x += dx;
      next.y += dy;
    }
    if (map[next.y]?.[next.x] === "#") {
      next.x -= dx;
      next.y -= dy;
      next.direction = turnTo;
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
  let visited = new Map();
  patrol(map, start, visited);
  return visited.size;
}

export function part2(input) {
  let count = 0;
  let { map, start } = parse(input);
  let visited = new Map();
  patrol(map, start, visited);
  // an obstruction changes nothing unless it is on the guard's original path,
  // and it is not allowed on her starting position. nothing changes before
  // she first gets to the obstruction, so the walk continues from there
  visited.delete(`${start.x},${start.y}`);
  for (let [pos, before] of visited) {
    let [x, y] = pos.split(",").map(Number);
    map[y][x] = "#";
    if (!patrol(map, before)) count++;
    map[y][x] = ".";
  }
  return count;
}
