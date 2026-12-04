// reads one node from the start of the list (header, child nodes, metadata
// entries) and returns its value, which in part 1 is the sum of the metadata
// entries of the node and of all the nodes it contains
function value(arr, part1 = false) {
  let [childCount, metaCount] = arr.splice(0, 2);
  let children = new Array(childCount).fill().map(() => value(arr, part1));
  let result = arr.splice(0, metaCount);
  if (part1) {
    result = result.concat(children);
  } else if (childCount > 0) {
    // metadata entries refer to children, 1 is the first child
    result = result.map(x => children[x - 1] || 0);
  }
  return result.reduce((sum, x) => sum + x, 0);
}

export function part1(input) {
  return value(input.split(" ").map(Number), true);
}

export function part2(input) {
  return value(input.split(" ").map(Number));
}
