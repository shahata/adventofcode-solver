function sum(numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

export function part1(input, top = 1) {
  let elves = input
    .split("\n\n")
    .map(elf => sum(elf.split("\n").map(x => +x)))
    .sort((a, b) => b - a);
  return sum(elves.slice(0, top));
}

export function part2(input) {
  return part1(input, 3);
}
