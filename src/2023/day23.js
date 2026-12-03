const slopes = { ">": [1, 0], "<": [-1, 0], "v": [0, 1], "^": [0, -1] };
const directions = Object.values(slopes);

function getNeighbors(map, x, y) {
  let moves = slopes[map[y][x]] ? [slopes[map[y][x]]] : directions;
  return moves
    .map(([dx, dy]) => [x + dx, y + dy])
    .filter(([x, y]) => map[y]?.[x] && map[y][x] !== "#");
}

// compress the map to a graph of junctions connected by corridors
function toGraph(map) {
  let ids = new Map();
  let nodes = [];
  let key = (x, y) => y * map[0].length + x;
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[0].length; x++) {
      if (map[y][x] === "#") continue;
      let edge = y === 0 || y === map.length - 1;
      let exits = directions.filter(
        ([dx, dy]) => map[y + dy]?.[x + dx] && map[y + dy][x + dx] !== "#",
      );
      if (edge || exits.length > 2) {
        ids.set(key(x, y), nodes.length);
        nodes.push({ x, y, edges: [] });
      }
    }
  }
  for (let node of nodes) {
    for (let [x, y] of getNeighbors(map, node.x, node.y)) {
      let prev = [node.x, node.y];
      let steps = 1;
      while (x !== undefined && !ids.has(key(x, y))) {
        let next = getNeighbors(map, x, y).filter(
          ([nx, ny]) => nx !== prev[0] || ny !== prev[1],
        );
        prev = [x, y];
        [x, y] = next[0] ?? [];
        steps++;
      }
      if (x !== undefined) node.edges.push({ to: ids.get(key(x, y)), steps });
    }
  }
  return nodes;
}

export function part1(input) {
  let map = input.split("\n").map(line => line.split(""));
  let nodes = toGraph(map);
  let end = nodes.length - 1;
  // the only way to the end is through the junction leading to it
  let last = nodes.findIndex(node => node.edges.some(e => e.to === end));
  let visited = new Uint8Array(nodes.length);
  let best = 0;
  function walk(current, steps) {
    if (current === end) {
      best = Math.max(best, steps);
      return;
    }
    visited[current] = 1;
    for (let edge of nodes[current].edges) {
      if (visited[edge.to]) continue;
      if (current === last && edge.to !== end) continue;
      walk(edge.to, steps + edge.steps);
    }
    visited[current] = 0;
  }
  walk(0, 0);
  return best;
}

export function part2(input) {
  return part1(input.replace(/[<>^v]/g, "."));
}
