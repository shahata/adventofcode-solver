import { combinations } from "combinatorial-generators";

function parse(input) {
  return input
    .split("\n")
    .slice(2)
    .map(x => {
      let fix = x => +x.replace(/.$/, "");
      let [name, size, used, avail, use] = x.split(/\s+/);
      return { name, size: fix(size), used: fix(used), avail: fix(avail), use };
    });
}

function solve1(nodes) {
  let pairs = [...combinations(nodes, 2)];
  return pairs.concat(pairs.map(x => [x[1], x[0]])).filter(x => {
    return x[0].used !== 0 && x[0].used <= x[1].avail;
  });
}

function cellId({ x, y }) {
  return `${x}-${y}`;
}

// `start` is the empty node, `data` is the node holding the goal data and
// walls are the nodes holding more data than the empty node can ever take
function build(nodes) {
  let empty = nodes.find(node => node.used === 0);
  let map = {};
  let start,
    data = { x: 0, y: 0 };
  nodes.forEach(node => {
    let [, x, y] = node.name.match(/x(\d+)-y(\d+)$/).map(Number);
    map[cellId({ x, y })] = { wall: node.used > empty.size };
    start = node === empty ? { x, y } : start;
    data = y === 0 && x > data.x ? { x, y } : data;
  });
  return { map, start, data };
}

function getNeighbors(map, point) {
  return [
    { x: point.x - 1, y: point.y, distance: point.distance + 1 },
    { x: point.x + 1, y: point.y, distance: point.distance + 1 },
    { x: point.x, y: point.y - 1, distance: point.distance + 1 },
    { x: point.x, y: point.y + 1, distance: point.distance + 1 },
  ].filter(p => map[cellId(p)]);
}

function shortest(map, source, destination) {
  let queue = [source];
  let visited = { [cellId(source)]: { distance: 0 } };
  while (queue.length) {
    let next = queue.shift();
    if (next.x === destination.x && next.y === destination.y) {
      return visited[cellId(next)].distance;
    } else {
      let neighbors = getNeighbors(map, next).filter(x => !visited[cellId(x)]);
      let distance = visited[cellId(next)].distance + 1;
      neighbors.forEach(x => (visited[cellId(x)] = { distance }));
      queue = queue.concat(neighbors.filter(x => !map[cellId(x)].wall));
    }
  }
  return 0;
}

export function part1(input) {
  let nodes = parse(input);
  return solve1(nodes).length;
}

// This relies on how the puzzle grids are built (as shown in the example):
// there is a single empty node, a few huge nodes which act as walls, and all
// other nodes are interchangeable. So the only possible moves are into the
// empty node, which makes this a sliding puzzle where we move the empty spot:
// 1. bring the empty spot to the left of the goal data
// 2. move the goal data into the empty spot, which takes it one step left
// 3. every additional step left takes 5 moves: 4 to bring the empty spot
//    around the goal data and back to its left, and 1 to move the goal data
export function part2(input) {
  let nodes = parse(input);
  let { map, start, data } = build(nodes);
  return shortest(map, start, { x: data.x - 1, y: 0 }) + 1 + 5 * (data.x - 1);
}
