function parse(input) {
  let graph = {};
  for (let line of input.split("\n")) {
    let [key, neighbors] = line.split(" <-> ");
    graph[key] = neighbors.split(", ");
  }
  return graph;
}

// adds all programs that are reachable from `key` to the visited set
function visit(graph, key, visited = new Set()) {
  visited.add(key);
  graph[key]
    .filter(x => !visited.has(x))
    .forEach(x => visit(graph, x, visited));
  return visited;
}

function countGroups(graph) {
  let groups = 0;
  let visited = new Set();
  Object.keys(graph).forEach(x => {
    if (!visited.has(x)) {
      groups++;
      visit(graph, x, visited);
    }
  });
  return groups;
}

export function part1(input) {
  return visit(parse(input), "0").size;
}

export function part2(input) {
  return countGroups(parse(input));
}
