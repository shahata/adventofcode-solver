// is there a mirror between row i and row i + 1, where exactly `smudges`
// cells are different from their reflection
function isMirror(rows, i, smudges) {
  if (i + 1 >= rows.length) return false;
  for (let j = 0; i - j >= 0 && i + j + 1 < rows.length; j++) {
    let above = rows[i - j];
    let below = rows[i + j + 1];
    let diff = above.split("").filter((x, k) => x !== below[k]);
    if (diff.length > smudges) return false;
    else smudges -= diff.length;
  }
  return smudges === 0;
}

// returns the number of rows above the mirror, 0 if there is no mirror
function getRowMirror(rows, smudges) {
  return rows.findIndex((row, i) => isMirror(rows, i, smudges)) + 1;
}

// turns columns into rows, so a vertical mirror becomes a horizontal one
function rotate(patch) {
  let result = new Array(patch[0].length).fill();
  return result.map((x, i) => patch.map(row => row[i]).join(""));
}

export function part1(input, smudges = 0) {
  let patches = input.split("\n\n").map(patch => patch.split("\n"));
  let result = 0;
  for (let patch of patches) {
    let row = getRowMirror(patch, smudges);
    if (row) result += row * 100;
    else result += getRowMirror(rotate(patch), smudges);
  }
  return result;
}

export function part2(input) {
  return part1(input, 1);
}
