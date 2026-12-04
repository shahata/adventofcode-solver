function validTriangle([a, b, c]) {
  return a + b > c && a + c > b && b + c > a;
}

function parse(input) {
  return input.split("\n").map(x => x.trim().split(/\s+/).map(Number));
}

// in part 2 the triangle at index is read down a column: the column is its
// position in its group of three rows, which gives a different one for each row
function rotate(sides, index, lines) {
  let column = index % 3;
  let row = index - column;
  return [lines[row][column], lines[row + 1][column], lines[row + 2][column]];
}

export function part1(input) {
  return parse(input).filter(validTriangle).length;
}

export function part2(input) {
  return parse(input).map(rotate).filter(validTriangle).length;
}
