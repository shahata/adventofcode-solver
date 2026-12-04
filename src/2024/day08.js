function parse(input) {
  let map = input.split("\n").map(line => line.split(""));
  let antennas = new Map();
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] !== ".") {
        let frequency = map[y][x];
        let points = antennas.get(frequency) || [];
        antennas.set(frequency, points.concat({ x, y }));
      }
    }
  }
  return { map, antennas };
}

// calls fn for every ordered pair of antennas with the same frequency, passing
// the first antenna and the step that leads from it to the second one
function forEachPair(antennas, fn) {
  for (let points of antennas.values()) {
    for (let point of points) {
      for (let other of points) {
        if (point !== other) {
          fn(point, other.x - point.x, other.y - point.y);
        }
      }
    }
  }
}

function countAntinodes(map) {
  return map.reduce((sum, line) => sum + line.filter(c => c === "#").length, 0);
}

export function part1(input) {
  let { map, antennas } = parse(input);
  forEachPair(antennas, ({ x, y }, dx, dy) => {
    // one step beyond the second antenna (each pair is visited in both orders)
    if (map[y + dy * 2]?.[x + dx * 2]) map[y + dy * 2][x + dx * 2] = "#";
  });
  return countAntinodes(map);
}

export function part2(input) {
  let { map, antennas } = parse(input);
  forEachPair(antennas, ({ x, y }, dx, dy) => {
    // every step from the second antenna onwards, until leaving the map
    // (assumes no grid position lies between two antennas of the same
    // frequency, so whole steps do not skip any antinode)
    while (map[y + dy]?.[x + dx]) map[(y += dy)][(x += dx)] = "#";
  });
  return countAntinodes(map);
}
