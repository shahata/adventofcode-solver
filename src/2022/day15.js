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

export function part2(input, size = 4000000) {
  let sensors = parse(input);
  for (let y = 0; y <= size; y++) {
    let ranges = [];
    for (let { sx, sy, bx, by } of sensors) {
      let distance = Math.abs(sx - bx) + Math.abs(sy - by) - Math.abs(sy - y);
      if (distance >= 0) ranges.push([sx - distance, sx + distance]);
      if (by === y) ranges.push([bx, bx]);
    }
    ranges = ranges.sort((a, b) => a[0] - b[0]);

    let guess = 0;
    for (let range of ranges) {
      if (guess >= range[0] && guess <= range[1]) guess = range[1] + 1;
    }
    if (guess <= size) return guess * 4000000 + y;
  }
}
