// sum of the digits that match the digit `offset` places ahead (circularly)
function captcha(input, offset) {
  return input
    .split("")
    .map(Number)
    .filter((x, i, arr) => x === arr[(i + offset) % arr.length])
    .reduce((sum, x) => sum + x, 0);
}

export function part1(input) {
  return captcha(input, 1);
}

export function part2(input) {
  return captcha(input, input.length / 2);
}
