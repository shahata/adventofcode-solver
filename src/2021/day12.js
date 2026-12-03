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
  let memo = new Map();
  // visited is a bitmask of the small caves on the current path
  function count(point, visited, twice) {
    if (point === end) return 1;
    let key = (visited * neighbors.length + point) * 2 + (twice ? 1 : 0);
    let paths = memo.get(key);
    if (paths !== undefined) return paths;
    paths = 0;
    for (let next of neighbors[point]) {
      if (next === start) continue;
      if (!small[next]) paths += count(next, visited, twice);
      else if (!(visited & (1 << next))) {
        paths += count(next, visited | (1 << next), twice);
      } else if (twice) paths += count(next, visited, false);
    }
    memo.set(key, paths);
    return paths;
  }
  return count(start, 1 << start, twice);
}

export function part2(input) {
  return part1(input, true);
}
