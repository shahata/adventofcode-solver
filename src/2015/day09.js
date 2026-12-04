// length of the best route that starts at curr and visits all unvisited nodes,
// where best is either Math.min or Math.max
function bestRoute(graph, curr, visited, best) {
  let routes = Object.keys(graph[curr])
    .filter(node => !visited.includes(node))
    .map(node => {
      let rest = bestRoute(graph, node, visited.concat(curr), best);
      return graph[curr][node] + rest;
    });
  return routes.length ? best(...routes) : 0;
}

function parse(input) {
  let graph = {};
  input
    .split("\n")
    .map(x => x.match(/^(.*) to (.*) = (\d+)$/))
    .forEach(([, p1, p2, d]) => {
      graph[p1] = { ...graph[p1], [p2]: +d };
      graph[p2] = { ...graph[p2], [p1]: +d };
    });
  // the route may start anywhere, so add a virtual starting point
  // which is at distance 0 from all locations
  graph.$$start = Object.fromEntries(Object.keys(graph).map(key => [key, 0]));
  return graph;
}

export function part1(input) {
  return bestRoute(parse(input), "$$start", [], Math.min);
}

export function part2(input) {
  return bestRoute(parse(input), "$$start", [], Math.max);
}
