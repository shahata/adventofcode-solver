function isOpen({ x, y }, favoriteNumber) {
  let num = x * x + 3 * x + 2 * x * y + y + y * y + favoriteNumber;
  let ones = num
    .toString(2)
    .split("")
    .filter(x => x === "1").length;
  return ones % 2 === 0;
}

function getNeighbors({ x, y }) {
  return [
    { x: x - 1, y },
    { x: x + 1, y },
    { x, y: y - 1 },
    { x, y: y + 1 },
  ].filter(p => p.x >= 0 && p.y >= 0);
}

function cellId({ x, y }) {
  return `${x}-${y}`;
}

// breadth first search, so cells are visited by the order of their distance
// from the source. the maze is infinite, so it stops at the destination.
function solveMaze(input, source, destination) {
  let favoriteNumber = +input;
  let queue = [source];
  let maze = { [cellId(source)]: { distance: 0, open: true } };
  while (queue.length) {
    let next = queue.shift();
    if (next.x === destination.x && next.y === destination.y) {
      return maze;
    } else {
      let neighbors = getNeighbors(next).filter(x => !maze[cellId(x)]);
      let distance = maze[cellId(next)].distance + 1;
      neighbors.forEach(
        x => (maze[cellId(x)] = { distance, open: isOpen(x, favoriteNumber) }),
      );
      queue = queue.concat(neighbors.filter(x => maze[cellId(x)].open));
    }
  }
}

export function part1(input, destination = { x: 31, y: 39 }) {
  let maze = solveMaze(input, { x: 1, y: 1 }, destination);
  return maze[cellId(destination)].distance;
}

// the destination is more than 50 steps away, so by the time the search gets
// there it has already been to every location within 50 steps
export function part2(input, destination = { x: 31, y: 39 }) {
  let maze = solveMaze(input, { x: 1, y: 1 }, destination);
  return Object.values(maze).filter(x => x.distance <= 50 && x.open).length;
}
