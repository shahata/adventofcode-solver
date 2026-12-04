import { combinations, permutations } from "combinatorial-generators";

function parse(input) {
  let targets = [];
  let maze = input.split("\n").map((line, y) =>
    line.split("").map((c, x) => {
      if (c === "#") {
        return { x, y, wall: true };
      } else if (c === ".") {
        return { x, y, wall: false };
      } else {
        let point = { x, y, wall: false, target: +c };
        targets.push(point);
        return point;
      }
    }),
  );
  return { maze, targets };
}

function getNeighbors(maze, point, props) {
  let { x, y } = point;
  return [
    { ...props, point: maze[y][x - 1] },
    { ...props, point: maze[y][x + 1] },
    { ...props, point: maze[y - 1][x] },
    { ...props, point: maze[y + 1][x] },
  ].filter(x => !x.point.wall);
}

function path(maze, source, destination) {
  let visited = new Set().add(source);
  let queue = [{ distance: 0, point: source }];
  while (queue.length) {
    let { distance, point } = queue.shift();
    let neighbors = getNeighbors(maze, point, {
      distance: distance + 1,
    }).filter(({ point }) => !visited.has(point));
    neighbors.forEach(({ point }) => visited.add(point));
    if (visited.has(destination)) {
      return distance + 1;
    }
    queue = queue.concat(neighbors);
  }
}

// There are only a few targets, so once we know the distance between every
// two of them we can simply try visiting them in every possible order
function solve({ maze, targets }, andBack) {
  let distances = targets.map(() => []);
  for (let [source, destination] of combinations(targets, 2)) {
    let distance = path(maze, source, destination);
    distances[source.target][destination.target] = distance;
    distances[destination.target][source.target] = distance;
  }

  let others = targets.map(x => x.target).filter(x => x !== 0);
  let shortest = Infinity;
  for (let order of permutations(others)) {
    let route = andBack ? [0, ...order, 0] : [0, ...order];
    let length = 0;
    for (let i = 1; i < route.length; i++) {
      length += distances[route[i - 1]][route[i]];
    }
    shortest = Math.min(shortest, length);
  }
  return shortest;
}

export function part1(input) {
  return solve(parse(input), false);
}

export function part2(input) {
  return solve(parse(input), true);
}
