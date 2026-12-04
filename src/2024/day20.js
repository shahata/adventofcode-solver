// The track is a single path with no branches, so walking it from the start
// lists its cells in order: path[i] is i picoseconds away from the start
function findPath(input) {
  let map = input.split("\n").map(line => line.split(""));
  let sy = map.findIndex(line => line.includes("S"));
  let sx = map[sy].indexOf("S");
  let ey = map.findIndex(line => line.includes("E"));
  let ex = map[ey].indexOf("E");
  let queue = [{ x: sx, y: sy }];
  let visited = new Set([`${sx},${sy}`]);
  let path = [];
  map[ey][ex] = ".";
  while (queue.length) {
    let { x, y } = queue.shift();
    path.push({ x, y });
    if (x === ex && y === ey) break;
    let neighbors = [
      { x: x + 1, y },
      { x: x - 1, y },
      { x, y: y + 1 },
      { x, y: y - 1 },
    ].filter(({ x, y }) => map[y]?.[x] === "." && !visited.has(`${x},${y}`));
    neighbors.forEach(({ x, y }) => {
      visited.add(`${x},${y}`);
      queue.push({ x, y });
    });
  }
  return path;
}

// A cheat is a shortcut between two cells of the track: walls are ignored,
// so it takes the manhattan distance between them (up to `cheat` picoseconds)
// instead of following the track, so we just check all pairs of cells
function countCheats(input, save, cheat) {
  let distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  let path = findPath(input);
  let count = 0;
  for (let i = 0; i < path.length - save; i++) {
    for (let j = i + save; j < path.length; j++) {
      let length = distance(path[i], path[j]);
      let saved = j - i - length;
      if (length <= cheat && saved >= save) count++;
    }
  }
  return count;
}

export function part1(input, save = 100) {
  return countCheats(input, save, 2);
}

export function part2(input, save = 100) {
  return countCheats(input, save, 20);
}
