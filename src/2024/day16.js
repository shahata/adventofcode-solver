import { PriorityQueue } from "@datastructures-js/priority-queue";

function parse(input) {
  let map = input.split("\n").map(line => line.split(""));
  let y = map.findIndex(line => line.includes("S"));
  let x = map[y].indexOf("S");
  let ey = map.findIndex(line => line.includes("E"));
  let ex = map[ey].indexOf("E");
  return { map, start: { x, y, direction: "right" }, end: { x: ex, y: ey } };
}

// a step forward costs 1 and a step sideways costs 1001 (turn, then step).
// turning back is never part of a best path, the reindeer just came from there
// (and at the start tile there is a wall behind it)
function getNeighbors(map, current) {
  let opposite = { up: "down", down: "up", left: "right", right: "left" };
  let neighbors = [
    { x: current.x - 1, y: current.y, direction: "left" },
    { x: current.x + 1, y: current.y, direction: "right" },
    { x: current.x, y: current.y - 1, direction: "up" },
    { x: current.x, y: current.y + 1, direction: "down" },
  ]
    .filter(n => n.direction !== opposite[current.direction])
    .filter(n => map[n.y]?.[n.x] !== "#")
    .map(n => ({
      ...n,
      from: [current],
      score: current.score + (n.direction !== current.direction ? 1001 : 1),
    }));
  return neighbors;
}

// Dijkstra over (tile, direction) states. Each state remembers all the states
// it can be reached from with its lowest score, so once the end is reached we
// can walk back from it along every one of the best paths.
export function solve(input) {
  let key = p => `${p.x},${p.y},${p.direction}`;
  let { map, start, end } = parse(input);
  let curr = { ...start, score: 0, from: [] };
  let queue = new PriorityQueue((a, b) => a.score - b.score);
  let visited = new Map([[key(curr), curr]]);
  let score = Infinity;
  let trail = [];
  queue.enqueue(curr);
  while (queue.size() > 0) {
    curr = queue.dequeue();
    if (curr.score > score) break;
    if (visited.get(key(curr)) !== curr) continue; // found a better way since
    if (curr.x === end.x && curr.y === end.y) {
      score = curr.score;
      trail.push(curr);
      continue;
    }
    getNeighbors(map, curr).forEach(n => {
      let prev = visited.get(key(n));
      if (!prev || prev.score > n.score) {
        queue.enqueue(n);
        visited.set(key(n), n);
      } else if (prev.score === n.score) {
        prev.from.push(curr);
      }
    });
  }

  let tiles = new Set();
  let seen = new Set(trail);
  while (trail.length > 0) {
    curr = trail.pop();
    tiles.add(`${curr.x},${curr.y}`);
    for (let prev of curr.from) {
      if (seen.has(prev)) continue;
      seen.add(prev);
      trail.push(prev);
    }
  }
  return { score, tiles: tiles.size };
}

export function part1(input) {
  return solve(input).score;
}

export function part2(input) {
  return solve(input).tiles;
}
