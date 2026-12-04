function countNeighbors(map, i, j) {
  return [
    map[i - 1]?.[j - 1],
    map[i - 1]?.[j],
    map[i - 1]?.[j + 1],
    map[i]?.[j - 1],
    map[i]?.[j + 1],
    map[i + 1]?.[j - 1],
    map[i + 1]?.[j],
    map[i + 1]?.[j + 1],
  ].filter(x => x === "@").length;
}

// Counts the rolls a forklift can access, optionally removing them on the go.
// Removing mid-scan may free rolls later in the same scan, which is fine for
// part 2: the final set of removed rolls does not depend on the order.
function countAccessible(map, remove = false) {
  let result = 0;
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[0].length; j++) {
      if (map[i][j] === "@" && countNeighbors(map, i, j) < 4) {
        if (remove) map[i][j] = ".";
        result++;
      }
    }
  }
  return result;
}

function parse(input) {
  return input.split("\n").map(line => line.split(""));
}

export function part1(input) {
  return countAccessible(parse(input));
}

export function part2(input) {
  let map = parse(input);
  let total = 0;
  let removed;
  do {
    removed = countAccessible(map, true);
    total += removed;
  } while (removed > 0);
  return total;
}
