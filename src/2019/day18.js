const directions = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

// compress the map to a graph of entrances, keys and doors, where each edge
// is the shortest way between two of them without passing through a third
function toGraph(map) {
  let nodes = [];
  let ids = new Map();
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      let c = map[y][x];
      if (c === "#" || c === ".") continue;
      let bit = c === "@" ? 0 : 1 << (c.toLowerCase().charCodeAt(0) - 97);
      ids.set(y * map[0].length + x, nodes.length);
      let [key, door] = [/[a-z]/.test(c), /[A-Z]/.test(c)];
      nodes.push({ x, y, bit, key, door, edges: [] });
    }
  }
  for (let node of nodes) {
    let visited = new Set([node.y * map[0].length + node.x]);
    let queue = [[node.x, node.y, 0]];
    for (let [x, y, distance] of queue) {
      for (let [dx, dy] of directions) {
        let position = (y + dy) * map[0].length + x + dx;
        if (map[y + dy]?.[x + dx] === undefined) continue;
        if (map[y + dy][x + dx] === "#" || visited.has(position)) continue;
        visited.add(position);
        if (ids.has(position)) {
          node.edges.push({ to: ids.get(position), distance: distance + 1 });
        } else queue.push([x + dx, y + dy, distance + 1]);
      }
    }
  }
  return nodes;
}

// distance to each key that can be reached without picking up another key
// (dijkstra, the graph is small enough to find the closest node by scanning)
function findNextKeys(nodes, from, keys) {
  let distances = new Array(nodes.length).fill(Infinity);
  let done = new Array(nodes.length).fill(false);
  let nextKeys = [];
  distances[from] = 0;
  for (;;) {
    let current = -1;
    for (let i = 0; i < nodes.length; i++) {
      if (!done[i] && (current === -1 || distances[i] < distances[current])) {
        current = i;
      }
    }
    if (current === -1 || distances[current] === Infinity) return nextKeys;
    done[current] = true;
    let node = nodes[current];
    if (node.key && !(keys & node.bit)) {
      nextKeys.push({ to: current, distance: distances[current] });
    } else if (!node.door || keys & node.bit) {
      for (let { to, distance } of node.edges) {
        distances[to] = Math.min(distances[to], distances[current] + distance);
      }
    }
  }
}

// the next keys of a robot depend only on its position and the collected keys,
// so with four robots the same question repeats for many states
function findNextKeysMemo(nodes, from, keys, memo) {
  let memoKey = `${from},${keys}`;
  if (!memo.has(memoKey)) memo.set(memoKey, findNextKeys(nodes, from, keys));
  return memo.get(memoKey);
}

// fewest steps needed to collect the remaining keys, when the robots are at
// the given points and already hold the given keys
function minimumDistance(nodes, points, keys = 0, memo = undefined) {
  memo = memo || { distances: new Map(), nextKeys: new Map() };
  let memoKey = `${points},${keys}`;
  let result = memo.distances.get(memoKey);
  if (result === undefined) {
    result = Infinity;
    points.forEach((point, i) => {
      let next = findNextKeysMemo(nodes, point, keys, memo.nextKeys);
      for (let { to, distance } of next) {
        let nextPoints = points.with(i, to);
        let nextKeys = keys | nodes[to].bit;
        let rest = minimumDistance(nodes, nextPoints, nextKeys, memo);
        result = Math.min(result, distance + rest);
      }
    });
    // no key can be reached, which means all the keys were collected
    if (result === Infinity) result = 0;
    memo.distances.set(memoKey, result);
  }
  return result;
}

function solve(map) {
  let nodes = toGraph(map);
  let entrances = nodes.flatMap((node, i) => (node.bit === 0 ? [i] : []));
  return minimumDistance(nodes, entrances);
}

// replace the entrance and its surroundings with four entrances and walls
function mutate(map) {
  let y = map.findIndex(line => line.includes("@"));
  let x = map[y].indexOf("@");
  map[y - 1].splice(x - 1, 3, "@", "#", "@");
  map[y].splice(x - 1, 3, "#", "#", "#");
  map[y + 1].splice(x - 1, 3, "@", "#", "@");
}

export function part1(input) {
  return solve(input.split("\n").map(line => line.split("")));
}

export function part2(input) {
  let map = input.split("\n").map(line => line.split(""));
  mutate(map);
  return solve(map);
}
