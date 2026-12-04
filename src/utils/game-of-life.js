export function generation(map, neighbors, alive) {
  let next = new Map();
  let count = 0;

  // dead neighbors of live cells might come alive, so track them as well
  let missing = [];
  for (let key of map.keys()) {
    if (map.get(key)) {
      for (let neighbor of neighbors(key)) {
        if (!map.has(neighbor)) missing.push(neighbor);
      }
    }
  }
  missing.forEach(key => map.set(key, false));

  for (let key of map.keys()) {
    let active = neighbors(key).filter(key => map.get(key)).length;
    let current = map.get(key);
    next.set(key, alive(current, active));
    if (next.get(key)) {
      count++;
    }
  }
  return { next, count };
}

export function gol(map, neighbors, alive, iterations) {
  let result;
  for (let i = 0; i < iterations; i++) {
    result = generation(map, neighbors, alive);
    map = result.next;
  }
  return result;
}
