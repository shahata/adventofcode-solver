const TRAP = 1;
const SAFE = 0;

// The four rules boil down to one: a tile is a trap only if exactly one of
// the tiles to its left and to its right in the previous row is a trap
// (the center tile does not matter, and tiles outside the row are safe).
// With trap = 1 and safe = 0 that is a xor, which is much faster here than
// comparing, and the same goes for counting safe tiles as 1 - tile
function calcRow(row) {
  let next = new Array(row.length);
  for (let i = 0; i < row.length; i++) {
    let left = i > 0 ? row[i - 1] : SAFE;
    let right = i < row.length - 1 ? row[i + 1] : SAFE;
    next[i] = left ^ right;
  }
  return next;
}

function solve(input, rows) {
  let row = Array.from(input, x => (x === "^" ? TRAP : SAFE));
  let count = 0;
  for (let i = 0; i < rows; i++) {
    if (i > 0) row = calcRow(row);
    for (let x = 0; x < row.length; x++) {
      count += 1 - row[x];
    }
  }
  return count;
}

export function part1(input, rows = 40) {
  return solve(input, rows);
}

export function part2(input, rows = 4e5) {
  return solve(input, rows);
}
