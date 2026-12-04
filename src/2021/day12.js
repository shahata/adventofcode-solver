// caves are numbered so that the small caves visited on a path can be kept
// in a bitmask (inputs have far fewer than the 31 caves this supports)
function parse(input) {
  let ids = new Map();
  let id = name => {
    if (!ids.has(name)) ids.set(name, ids.size);
    return ids.get(name);
  };
  let neighbors = [];
  let small = [];
  input.split("\n").forEach(line => {
    let [a, b] = line.split("-").map(name => {
      let i = id(name);
      neighbors[i] ??= [];
      small[i] = name.toLowerCase() === name;
      return i;
    });
    neighbors[a].push(b);
    neighbors[b].push(a);
  });
  return { neighbors, small, start: id("start"), end: id("end") };
}

export function part1(input, twice = false) {
  let { neighbors, small, start, end } = parse(input);
  // the number of ways to reach the end depends only on the current cave,
  // the small caves visited so far and whether a second visit is still
  // allowed, so paths that reach the same state are counted only once
  let memo = new Map();
  function count(cave, visited, twice) {
    if (cave === end) return 1;
    let key = (visited * neighbors.length + cave) * 2 + (twice ? 1 : 0);
    let paths = memo.get(key);
    if (paths !== undefined) return paths;
    paths = 0;
    for (let next of neighbors[cave]) {
      let seen = (visited & (1 << next)) !== 0;
      if (next === start) continue;
      if (!small[next]) paths += count(next, visited, twice);
      else if (!seen) paths += count(next, visited | (1 << next), twice);
      else if (twice) paths += count(next, visited, false);
    }
    memo.set(key, paths);
    return paths;
  }
  return count(start, 1 << start, twice);
}

export function part2(input) {
  return part1(input, true);
}
