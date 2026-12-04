// The minimum cut of a graph: the smallest set of edges that, once removed,
// splits the graph in two. Gets the edges as pairs of nodes and returns the
// edges of the cut.
//
// One side of the cut has the first node and the other side has some other
// node, so we try all the other nodes and keep the smallest cut that
// separates one of them from the first node.
//
// When the size of the minimum cut is known in advance, pass it as `size` and
// we stop at the first cut of that size instead of trying all the nodes.
export function minCut(edges, size = 0) {
  // nodes are numbered 0, 1, 2... so that we can keep things in plain arrays
  let names = [...new Set(edges.flat())];
  let ids = new Map(names.map((name, id) => [name, id]));
  let graph = names.map(() => []);
  for (let [a, b] of edges) {
    graph[ids.get(a)].push(ids.get(b));
    graph[ids.get(b)].push(ids.get(a));
  }
  let best = edges; // removing all the edges is also a cut, just a big one
  for (let target = 1; target < names.length && best.length > size; target++) {
    let cut = cutBetween(graph, 0, target, best.length);
    if (cut) best = cut.map(([a, b]) => [names[a], names[b]]);
  }
  return best;
}

// The smallest set of edges that leaves no way to get from source to target.
// It has as many edges as there are paths from source to target which share
// no edge (the max-flow min-cut theorem), so we keep looking for such paths
// until there are no more. Gives up when it gets to `limit` paths, since
// this cut is not going to be smaller than that.
function cutBetween(graph, source, target, limit) {
  let edge = (from, to) => from * graph.length + to;
  let used = new Set(); // the edges of the paths found so far, with direction
  for (let paths = 0; paths < limit; paths++) {
    // breadth first search that does not walk an edge in the direction an
    // earlier path already walked it. prev remembers how we got to each node
    let prev = graph.map(() => -1);
    let queue = [source];
    prev[source] = source;
    for (let node of queue) {
      if (prev[target] !== -1) break;
      for (let next of graph[node]) {
        if (prev[next] !== -1 || used.has(edge(node, next))) continue;
        prev[next] = node;
        queue.push(next);
      }
    }
    if (prev[target] === -1) {
      // no more paths: the cut is every edge that leaves the nodes we reached
      return queue.flatMap(node =>
        graph[node].filter(next => prev[next] === -1).map(next => [node, next]),
      );
    }
    // mark the edges of the new path. walking an edge against the direction
    // of an earlier path cancels that edge out for both of them
    for (let node = target; node !== source; node = prev[node]) {
      if (!used.delete(edge(node, prev[node])))
        used.add(edge(prev[node], node));
    }
  }
}
