function distance(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function totalDistance(cell, points) {
  return points.reduce((sum, p) => sum + distance(cell, p), 0);
}

// index of the point closest to the cell, or -1 when two points are tied
function blastSource(cell, points) {
  let closest = -1;
  let min = Infinity;
  points.forEach((p, i) => {
    let d = distance(cell, p);
    if (d < min) {
      min = d;
      closest = i;
    } else if (d === min) {
      closest = -1;
    }
  });
  return closest;
}

// an area that reaches the border around all the points keeps growing
// forever beyond it, so those areas are the infinite ones
function calcBlastSize(points, size) {
  let result = new Map([[-1, Infinity]]);
  for (let x = -1; x <= size.x; x++) {
    for (let y = -1; y <= size.y; y++) {
      let src = blastSource({ x, y }, points);
      if (x < 0 || y < 0 || x === size.x || y === size.y) {
        result.set(src, Infinity);
      } else {
        result.set(src, (result.get(src) || 0) + 1);
      }
    }
  }
  return Array.from(result.values()).filter(x => x < Infinity);
}

function parseInput(input) {
  let points = input
    .split("\n")
    .map(x => x.split(", ").map(Number))
    .map(([x, y]) => ({ x, y }));
  let size = points.reduce(
    (max, p) => ({ x: Math.max(max.x, p.x), y: Math.max(max.y, p.y) }),
    { x: 0, y: 0 },
  );
  return { points, size };
}

export function part1(input) {
  let { points, size } = parseInput(input);
  let result = calcBlastSize(points, size);
  return result.sort((a, b) => a - b).pop();
}

export function part2(input, limit = 10000) {
  let { points, size } = parseInput(input);
  let result = 0;
  // the region can spill out of the rectangle that holds all the points, but
  // every step out adds 1 to the distance from each point, so it can not get
  // further out than this
  let margin = Math.ceil(limit / points.length);
  for (let x = -margin; x <= size.x + margin; x++) {
    for (let y = -margin; y <= size.y + margin; y++) {
      if (totalDistance({ x, y }, points) < limit) {
        result++;
      }
    }
  }
  return result;
}
