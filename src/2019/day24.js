function countBugs(tiles) {
  return tiles.filter(c => c === "#").length;
}

function getBugs(grid, x, y) {
  return countBugs([
    grid[y - 1] && grid[y - 1][x],
    grid[y + 1] && grid[y + 1][x],
    grid[y][x - 1],
    grid[y][x + 1],
  ]);
}

// levels[z - 1] is the grid that contains this grid as its middle tile, and
// levels[z + 1] is the grid inside the middle tile of this grid
function getRecursiveBugs(levels, x, y, z) {
  let outer = levels[z - 1];
  let inner = levels[z + 1];
  let tiles = [];
  if (x === 2 && y === 2) return 0;
  if (outer) {
    // tiles on the edge are adjacent to a tile next to the middle of outer grid
    if (x === 0) tiles.push(outer[2][1]);
    if (y === 0) tiles.push(outer[1][2]);
    if (x === 4) tiles.push(outer[2][3]);
    if (y === 4) tiles.push(outer[3][2]);
  }
  if (inner) {
    // tiles next to the middle are adjacent to a whole edge of the inner grid
    if (x === 2 && y === 1) tiles.push(...inner[0]);
    if (x === 2 && y === 3) tiles.push(...inner[4]);
    if (y === 2 && x === 1) tiles.push(...inner.map(line => line[0]));
    if (y === 2 && x === 3) tiles.push(...inner.map(line => line[4]));
  }
  return countBugs(tiles) + getBugs(levels[z], x, y);
}

function calc(c, bugs) {
  if (c === "#") {
    if (bugs !== 1) return ".";
  } else {
    if (bugs === 1 || bugs === 2) return "#";
  }
  return c;
}

export function part1(input) {
  let grid = input.split("\n").map(line => line.split(""));
  let seen = new Set();
  let layout = input;

  while (!seen.has(layout)) {
    seen.add(layout);
    grid = grid.map((line, y) =>
      line.map((c, x) => calc(c, getBugs(grid, x, y))),
    );
    layout = grid.map(line => line.join("")).join("\n");
  }

  let ratings = grid.flat().map((c, i) => (c === "#" ? 2 ** i : 0));
  return ratings.reduce((a, b) => a + b);
}

export function part2(input, minutes = 200) {
  // bugs need two minutes to cross a grid from its edge to its middle (or the
  // other way), so they spread at most one level in each direction per two
  // minutes and this is the deepest level they can get to
  let depth = Math.ceil(minutes / 2);
  let levels = new Array(depth * 2 + 1).fill().map(() => {
    return new Array(5).fill().map(() => new Array(5).fill("."));
  });
  levels[depth] = input.split("\n").map(line => line.split(""));

  for (let i = 0; i < minutes; i++) {
    levels = levels.map((grid, z) =>
      grid.map((line, y) =>
        line.map((c, x) => calc(c, getRecursiveBugs(levels, x, y, z))),
      ),
    );
  }

  return countBugs(levels.flat(2));
}
