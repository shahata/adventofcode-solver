// Gauss-Jordan elimination over BigInt, so the result is exact no matter how
// big the numbers get. Solves A x = B and returns the whole part of every
// x[i] (BigInt division drops the fraction). There can be more unknowns than
// equations: x[i] is null for an unknown the equations do not determine.
//
// Rows are never divided (that would need fractions). Instead, to remove a
// column from a row, the row is multiplied by the pivot first:
// row = row * pivot - pivotRow * row[column]
export function gauss(A, B) {
  let rows = A.map((row, i) => [...row, B[i]]);
  let unknowns = A[0].length;
  let solved = {}; // unknown -> index of the row that defines it
  let used = 0;
  for (let column = 0; column < unknowns; column++) {
    let index = rows.findIndex((row, i) => i >= used && row[column] !== 0n);
    if (index === -1) continue;
    [rows[used], rows[index]] = [rows[index], rows[used]];

    let pivot = rows[used];
    for (let i = 0; i < rows.length; i++) {
      let factor = rows[i][column];
      if (i === used || factor === 0n) continue;
      rows[i] = rows[i].map((n, j) => n * pivot[column] - pivot[j] * factor);
    }
    solved[column] = used++;
  }

  // An unknown is determined once its row mentions no other unknown, which
  // leaves: row[column] * x[column] = row[unknowns]
  return Array.from({ length: unknowns }, (_, column) => {
    let row = rows[solved[column]];
    if (!row) return null;
    if (row.some((n, j) => j < unknowns && j !== column && n !== 0n)) {
      return null;
    }
    return row[unknowns] / row[column];
  });
}
