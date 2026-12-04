function parse(input) {
  return input.split("\n").map(x => x.split("").map(c => c === "#"));
}

function life(grid, stuck) {
  function calc(state, i, j) {
    let adjacent = [
      grid[i - 1] && grid[i - 1][j - 1],
      grid[i - 1] && grid[i - 1][j + 0],
      grid[i - 1] && grid[i - 1][j + 1],
      grid[i + 0] && grid[i + 0][j - 1],
      grid[i + 0] && grid[i + 0][j + 1],
      grid[i + 1] && grid[i + 1][j - 1],
      grid[i + 1] && grid[i + 1][j + 0],
      grid[i + 1] && grid[i + 1][j + 1],
    ].filter(x => x).length;
    if (adjacent === 3) {
      return true;
    } else if (adjacent === 2) {
      return state;
    } else {
      return false;
    }
  }
  return grid.map((row, i) =>
    row.map((cell, j) => (stuck && stuck(i, j)) || calc(cell, i, j)),
  );
}

function countLights(grid) {
  return grid.flat().filter(x => x).length;
}

export function part1(input, steps = 100) {
  let grid = parse(input);
  for (let i = 0; i < steps; i++) grid = life(grid);
  return countLights(grid);
}

export function part2(input, steps = 100) {
  let grid = parse(input);
  let corner = (i, j) =>
    (i === 0 || i === grid.length - 1) && (j === 0 || j === grid[i].length - 1);
  grid = grid.map((row, i) => row.map((cell, j) => cell || corner(i, j)));
  for (let i = 0; i < steps; i++) grid = life(grid, corner);
  return countLights(grid);
}
