// the best total happiness when the unseated people are seated after curr,
// once everyone is seated the last person closes the circle next to the first
function longest(graph, curr, visited) {
  let paths = Object.keys(graph[curr])
    .filter(node => visited.indexOf(node) === -1)
    .map(
      node => graph[curr][node] + longest(graph, node, visited.concat(curr)),
    );
  return paths.length ? Math.max(...paths) : graph[curr][visited[0]] || 0;
}

// graph[p1][p2] is the total happiness change of seating p1 next to p2,
// which is the sum of the changes of both of them
function parse(input) {
  const signs = { gain: +1, lose: -1 };
  let graph = input
    .split("\n")
    .map(x =>
      x.match(/^(.*) would (gain|lose) (\d+) happiness .* next to (.*)\.$/),
    )
    .map(x => ({ p1: x[1], p2: x[4], d: signs[x[2]] * +x[3] }))
    .reduce((graph, edge) => {
      let prev = (graph[edge.p1] && graph[edge.p1][edge.p2]) || 0;
      graph[edge.p1] = { ...graph[edge.p1], [edge.p2]: edge.d + prev };
      graph[edge.p2] = { ...graph[edge.p2], [edge.p1]: edge.d + prev };
      return graph;
    }, {});
  // myself, for part 2: no one else has an edge to $$me, so part 1 (which
  // starts from someone else) never gets to it, and when part 2 starts from
  // $$me the edge that closes the circle is missing and counts as 0
  graph.$$me = Object.keys(graph).reduce(
    (obj, key) => ({ [key]: 0, ...obj }),
    {},
  );
  return graph;
}

export function part1(input) {
  let graph = parse(input);
  return longest(graph, Object.keys(graph).shift(), []);
}

export function part2(input) {
  let graph = parse(input);
  return longest(graph, "$$me", []);
}
