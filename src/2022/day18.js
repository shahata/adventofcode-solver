function getNeighbors({ x, y, z }) {
  return [
    { x: x - 1, y, z },
    { x: x + 1, y, z },
    { x, y: y - 1, z },
    { x, y: y + 1, z },
    { x, y, z: z - 1 },
    { x, y, z: z + 1 },
  ];
}

function key(p) {
  return `${p.x},${p.y},${p.z}`;
}

// air is exterior if the steam can get to it, meaning there is a way from it
// to outside of the box that contains the droplet. all the air we pass through
// on the way is connected, so it gets the same answer, which we keep in cache.
function isExterior(point, checkExists, checkLimits, cache) {
  if (cache.has(key(point))) return cache.get(key(point));
  let visited = new Set([key(point)]);
  let queue = [point];

  while (queue.length > 0) {
    let next = queue.shift();
    if (cache.get(key(next)) || !checkLimits(next)) {
      visited.forEach(k => cache.set(k, true));
      return true;
    }
    let neighbors = getNeighbors(next).filter(point => {
      return !checkExists(point) && !visited.has(key(point));
    });
    neighbors.forEach(neighbor => {
      visited.add(key(neighbor));
      queue.push(neighbor);
    });
  }
  visited.forEach(k => cache.set(k, false));
  return false;
}

export function part1(input, checkExterior = false) {
  let cubes = input.split("\n").map(line => {
    let [x, y, z] = line.split(",").map(n => +n);
    return { x, y, z };
  });

  let set = new Set(cubes.map(key));
  let checkExists = point => set.has(key(point));

  let minX = Math.min(...cubes.map(p => p.x));
  let maxX = Math.max(...cubes.map(p => p.x));
  let minY = Math.min(...cubes.map(p => p.y));
  let maxY = Math.max(...cubes.map(p => p.y));
  let minZ = Math.min(...cubes.map(p => p.z));
  let maxZ = Math.max(...cubes.map(p => p.z));
  function checkLimits({ x, y, z }) {
    return (
      minX <= x && maxX >= x && minY <= y && maxY >= y && minZ <= z && maxZ >= z
    );
  }

  let count = 0;
  let cache = new Map();
  for (let cube of cubes) {
    let neighbors = getNeighbors(cube).filter(p => !checkExists(p));
    neighbors.forEach(neighbor => {
      if (!checkExterior) count++;
      else if (isExterior(neighbor, checkExists, checkLimits, cache)) count++;
    });
  }
  return count;
}

export function part2(input) {
  return part1(input, true);
}
