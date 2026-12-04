function parse(input) {
  return input
    .split("\n")
    .map(x => x.match(/(-?\d+),(-?\d+),(-?\d+)>, r=(-?\d+)/).map(Number))
    .map(([, x, y, z, r]) => ({ x, y, z, r }));
}

function distance(a, b = { x: 0, y: 0, z: 0 }) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z);
}

export function part1(input) {
  let bots = parse(input);
  let strong = bots.sort((a, b) => b.r - a.r)[0];
  let inRange = bots.filter(a => distance(a, strong) <= strong.r);
  return inRange.length;
}

// how far is a value from the range min..max (0 if it is inside)
function distanceToRange(value, min, max) {
  if (value < min) return min - value;
  if (value > max) return value - max;
  return 0;
}

// distance from a bot to the nearest point of a cube (0 if it is inside)
function distanceToCube(bot, min, size) {
  return (
    distanceToRange(bot.x, min.x, min.x + size - 1) +
    distanceToRange(bot.y, min.y, min.y + size - 1) +
    distanceToRange(bot.z, min.z, min.z + size - 1)
  );
}

// We start with a cube that contains all the bots, and keep splitting cubes
// into 8 smaller cubes. For each cube we count the bots that have some point
// of the cube in range, which is the most bots that might be in range of a
// single point inside it. We always split the cube with the highest count
// (larger cubes first, then closer to the origin), so the first time this is
// a cube with a single point, no other point can be in range of more bots.
export function part2(input) {
  let bots = parse(input);
  let coordinates = bots.flatMap(bot => [bot.x, bot.y, bot.z]);
  let maxCoordinate = Math.max(...coordinates.map(Math.abs));

  let searchDistance = 1;
  while (searchDistance <= maxCoordinate) {
    searchDistance *= 2;
  }

  let queue = [
    {
      numBots: bots.length,
      size: 2 * searchDistance,
      distance: 3 * searchDistance,
      min: { x: -searchDistance, y: -searchDistance, z: -searchDistance },
    },
  ];

  let deltas = [];
  for (let x of [0, 1]) {
    for (let y of [0, 1]) {
      for (let z of [0, 1]) {
        deltas.push({ x, y, z });
      }
    }
  }

  while (queue.length > 0) {
    let current = queue.shift();
    if (current.size === 1) return current.distance;
    let size = current.size / 2;
    for (let delta of deltas) {
      let min = {
        x: current.min.x + size * delta.x,
        y: current.min.y + size * delta.y,
        z: current.min.z + size * delta.z,
      };
      let inRange = bots.filter(bot => distanceToCube(bot, min, size) <= bot.r);
      queue.push({
        numBots: inRange.length,
        size,
        distance: distance(min),
        min,
      });
    }
    queue.sort(
      (a, b) =>
        b.numBots - a.numBots || b.size - a.size || a.distance - b.distance,
    );
  }
}
