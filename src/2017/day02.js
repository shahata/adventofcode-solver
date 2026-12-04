function parse(input) {
  return input.split("\n").map(line =>
    line
      .split(/\s+/)
      .map(Number)
      .sort((a, b) => a - b),
  );
}

export function part1(input) {
  return parse(input)
    .map(numbers => numbers.at(-1) - numbers[0])
    .reduce((sum, x) => sum + x, 0);
}

export function part2(input) {
  return parse(input)
    .map(numbers => {
      // numbers are sorted, so only a smaller number can divide the largest
      let divisible = a => b => a % b === 0;
      let a, b;
      while (numbers.length > 0 && b === undefined) {
        a = numbers.pop();
        b = numbers.find(divisible(a));
      }
      return a / b;
    })
    .reduce((sum, x) => sum + x, 0);
}
