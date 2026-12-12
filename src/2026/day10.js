function findSymbol(region, symbol) {
  let robots = [];
  for (let y = 0; y < region.length; y++) {
    for (let x = 0; x < region[y].length; x++) {
      if (region[y][x] === symbol) {
        robots.push([x, y]);
      }
    }
  }
  return robots;
}

function shortestPath(robot, shelters, region) {
  let queue = [];
  let visited = new Set();
  queue.push([robot, 0]);
  visited.add(robot.toString());
  let directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  while (queue.length > 0) {
    let [[x, y], dist] = queue.shift();
    if (shelters.some(([sx, sy]) => sx === x && sy === y)) {
      return dist;
    }
    for (let [dx, dy] of directions) {
      let nx = x + dx;
      let ny = y + dy;
      if (
        ny >= 0 &&
        ny < region.length &&
        nx >= 0 &&
        nx < region[0].length &&
        region[ny][nx] !== "#" &&
        !visited.has([nx, ny].toString())
      ) {
        queue.push([[nx, ny], dist + 1]);
        visited.add([nx, ny].toString());
      }
    }
  }
}

// The number of steps from every cell to the shelter it can reach. (Every
// robot is walled off in its own part of the region, with a single shelter.)
function distances(shelters, region) {
  let result = region.map(row => row.map(() => Infinity));
  let queue = [...shelters];
  for (let [x, y] of shelters) result[y][x] = 0;
  let directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  for (let [x, y] of queue) {
    for (let [dx, dy] of directions) {
      let nx = x + dx;
      let ny = y + dy;
      if (region[ny]?.[nx] === "#" || result[ny][nx] !== Infinity) continue;
      result[ny][nx] = result[y][x] + 1;
      queue.push([nx, ny]);
    }
  }
  return result;
}

// There are far too many combinations of robot positions to try them all, so
// this is an A* search: it always continues from the positions where the
// instructions sent so far plus an estimate of the instructions still needed
// is the lowest. The estimate is the distance of the robot that is furthest
// from its shelter, which is never more than what is really needed, so the
// first time all robots are in a shelter is also the fastest way to do it.
function shortestPath2(robots, shelters, region) {
  let toShelter = distances(shelters, region);
  let estimate = positions =>
    Math.max(...positions.map(([x, y]) => toShelter[y][x]));

  // buckets[n] holds the positions for which dist + estimate is n
  let buckets = [];
  let add = (positions, dist) => {
    let total = dist + estimate(positions);
    buckets[total] = buckets[total] || [];
    buckets[total].push([positions, dist]);
  };
  let visited = new Set();
  add(robots, 0);
  let directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  for (let total = 0; total < buckets.length; total++) {
    let bucket = buckets[total] || [];
    while (bucket.length > 0) {
      let [positions, dist] = bucket.pop();
      if (dist === total) return dist; // estimate is 0, all are in a shelter
      let key = positions.map(r => r.toString()).join("|");
      if (visited.has(key)) continue;
      visited.add(key);
      for (let [dx, dy] of directions) {
        let newPositions = positions.map(([x, y]) => {
          let nx = x + dx;
          let ny = y + dy;
          return region[ny][nx] === "#" ? [x, y] : [nx, ny];
        });
        add(newPositions, dist + 1);
      }
    }
  }
}

function solve(region) {
  let robots = findSymbol(region, "@");
  let shelters = findSymbol(region, "S");
  return robots
    .map(robot => shortestPath(robot, shelters, region))
    .reduce((a, b) => a + b, 0);
}

function solve2(region) {
  let robots = findSymbol(region, "@");
  let shelters = findSymbol(region, "S");
  return shortestPath2(robots, shelters, region);
}

export function part1(input) {
  let regions = input
    .split("\n\n")
    .map(region => region.split("\n").map(line => line.split("")));
  return regions.map(solve).reduce((a, b) => a * b, 1);
}

export function part2(input) {
  let regions = input
    .split("\n\n")
    .map(region => region.split("\n").map(line => line.split("")));
  return regions.map(solve2).reduce((a, b) => a * b, 1);
}
