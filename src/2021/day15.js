import { PriorityQueue } from "@datastructures-js/priority-queue";

// the positions next to this one, with the total risk of getting to them
function neighbors({ x, y, risk }, cave) {
  return [
    { x, y: y - 1, risk: cave[y - 1] && cave[y - 1][x + 0] },
    { x: x - 1, y, risk: cave[y + 0] && cave[y + 0][x - 1] },
    { x: x + 1, y, risk: cave[y + 0] && cave[y + 0][x + 1] },
    { x, y: y + 1, risk: cave[y + 1] && cave[y + 1][x + 0] },
  ]
    .filter(x => x.risk !== undefined)
    .map(p => ({ x: p.x, y: p.y, risk: risk + p.risk }));
}

// Dijkstra: always continue from the position with the lowest total risk so
// far, so the first time we take the bottom right out of the queue we know
// there is no cheaper way to get there.
function solve(cave) {
  let visited = new Map();
  let queue = new PriorityQueue(
    (a, b) => a.risk - b.risk,
    [{ x: 0, y: 0, risk: 0 }],
  );
  while (queue.size() > 0) {
    let n = queue.dequeue();
    if (n.x === cave[0].length - 1 && n.y === cave.length - 1) {
      return n.risk;
    }
    neighbors(n, cave).forEach(neighbor => {
      let v = visited.get(`${neighbor.x},${neighbor.y}`);
      if (!v || neighbor.risk < v.risk) {
        // a cheaper way to get there replaces the one waiting in the queue
        if (v) queue.remove(x => x === v);
        visited.set(`${neighbor.x},${neighbor.y}`, neighbor);
        queue.enqueue(neighbor);
      }
    });
  }
}

function parse(input) {
  return input.split("\n").map(line => line.split("").map(risk => +risk));
}

export function part1(input) {
  return solve(parse(input));
}

export function part2(input) {
  let cave = parse(input);
  // risk levels above 9 wrap back to 1
  let inc = (line, i) => line.map(n => (n + i > 9 ? n + i - 9 : n + i));
  let dup = (cave, i) => cave.map(line => inc(line, i));
  cave = cave.map(l => l.concat(inc(l, 1), inc(l, 2), inc(l, 3), inc(l, 4)));
  cave = cave.concat(dup(cave, 1), dup(cave, 2), dup(cave, 3), dup(cave, 4));
  return solve(cave);
}
