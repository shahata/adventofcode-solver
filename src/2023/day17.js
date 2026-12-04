import { PriorityQueue } from "@datastructures-js/priority-queue";

let directions = [
  { x: 1, y: 0, horizontal: true },
  { x: -1, y: 0, horizontal: true },
  { x: 0, y: 1, horizontal: false },
  { x: 0, y: -1, horizontal: false },
];

// dijkstra, where a state is a block and whether we got to it moving
// horizontally or vertically. a move is always a turn followed by up to
// maxSteps blocks in a straight line (and at least minSteps), which means
// there is no need to track how many steps were already taken in that line
export function part1(input, minSteps = 0, maxSteps = 3) {
  let map = input.split("\n").map(line => line.split("").map(Number));
  let width = map[0].length;
  let key = ({ x, y, horizontal }) =>
    (y * width + x) * 2 + (horizontal ? 1 : 0);
  let best = new Array(map.length * width * 2).fill(Infinity);
  let queue = new PriorityQueue((a, b) => a.total - b.total);
  for (let horizontal of [true, false]) {
    let start = { x: 0, y: 0, total: 0, horizontal };
    best[key(start)] = 0;
    queue.enqueue(start);
  }
  while (queue.size() > 0) {
    let current = queue.dequeue();
    if (current.x === width - 1 && current.y === map.length - 1) {
      return current.total;
    }
    if (current.total > best[key(current)]) continue; // found a better way
    let turns = directions.filter(d => d.horizontal !== current.horizontal);
    for (let { x: dx, y: dy, horizontal } of turns) {
      let { x, y, total } = current;
      for (let steps = 1; steps <= maxSteps; steps++) {
        x += dx;
        y += dy;
        if (map[y]?.[x] === undefined) break;
        total += map[y][x];
        let next = { x, y, total, horizontal };
        if (steps >= minSteps && total < best[key(next)]) {
          best[key(next)] = total;
          queue.enqueue(next);
        }
      }
    }
  }
}

export function part2(input) {
  return part1(input, 4, 10);
}
