// (base ** exponent) % modulo by repeated squaring. Intermediate values stay
// below modulo ** 2, which for this puzzle is small enough to stay exact.
function modPow(base, exponent, modulo) {
  let result = 1;
  while (exponent > 0) {
    if (exponent % 2 === 1) result = (result * base) % modulo;
    base = (base * base) % modulo;
    exponent = Math.floor(exponent / 2);
  }
  return result;
}

export function part1(input) {
  // codes are filled in diagonals, so first walk the first row up to the
  // column, then down the column up to the row
  function calcIndex(row, column) {
    let index = 0;
    for (let i = 1; i <= column; i++) {
      index += i;
    }
    for (let j = 1; j <= row - 1; j++) {
      index += j + column - 1;
    }
    return index;
  }

  // each code is the previous one times 252533 modulo 33554393, so instead of
  // walking through millions of codes the multiplier is raised to the power
  function calcPosition(n) {
    return (20151125 * modPow(252533, n - 1, 33554393)) % 33554393;
  }

  let [, row, col] = input.match(/row (\d+), column (\d+).$/).map(Number);
  return calcPosition(calcIndex(row, col));
}

export function part2() {
  return undefined;
}
