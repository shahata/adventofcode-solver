function parse(input) {
  return input.split("\n").map(line => {
    let [, sx, sy, bx, by] = line
      .match(
        /^Sensor at x=(-?\d+), y=(-?\d+): closest beacon is at x=(-?\d+), y=(-?\d+)$/,
      )
      .map(n => +n);
    // no other beacon can be at this distance from the sensor or closer
    let radius = Math.abs(sx - bx) + Math.abs(sy - by);
    return { sx, sy, bx, by, radius };
  });
}

function inRange({ sx, sy, radius }, x, y) {
  return Math.abs(sx - x) + Math.abs(sy - y) <= radius;
}

export function part1(input, y = 2000000) {
  let sensors = parse(input);
  // the slice of each sensor's diamond on this row is a range of x values
  let ranges = [];
  for (let { sx, sy, radius } of sensors) {
    let reach = radius - Math.abs(sy - y);
    if (reach >= 0) ranges.push([sx - reach, sx + reach]);
  }
  ranges.sort((a, b) => a[0] - b[0]);

  let count = 0;
  let next = -Infinity; // first x not counted yet
  for (let [from, to] of ranges) {
    from = Math.max(from, next);
    if (from <= to) {
      count += to - from + 1;
      next = to + 1;
    }
  }
  // positions in this row that already have a beacon do not count
  let beacons = sensors.filter(({ by }) => by === y).map(({ bx }) => bx);
  return count - new Set(beacons).size;
}

// looks for a position that is not in range of any sensor: the range of a
// sensor is a diamond, so a rectangle whose four corners are in range of the
// same sensor is entirely in its range and can be skipped. any other rectangle
// is split to four smaller ones, until we are left with a single position.
function findUncovered(sensors, x1, y1, x2, y2) {
  if (x1 > x2 || y1 > y2) return undefined;
  let covered = sensors.some(sensor => {
    let top = inRange(sensor, x1, y1) && inRange(sensor, x2, y1);
    return top && inRange(sensor, x1, y2) && inRange(sensor, x2, y2);
  });
  if (covered) return undefined;
  if (x1 === x2 && y1 === y2) return { x: x1, y: y1 };
  let midX = Math.floor((x1 + x2) / 2);
  let midY = Math.floor((y1 + y2) / 2);
  return (
    findUncovered(sensors, x1, y1, midX, midY) ||
    findUncovered(sensors, midX + 1, y1, x2, midY) ||
    findUncovered(sensors, x1, midY + 1, midX, y2) ||
    findUncovered(sensors, midX + 1, midY + 1, x2, y2)
  );
}

export function part2(input, size = 4000000) {
  let sensors = parse(input);
  let { x, y } = findUncovered(sensors, 0, 0, size, size);
  return x * 4000000 + y;
}
