function parse(input) {
  return input.split("\n").map(line => {
    let [depth, range] = line.split(": ").map(Number);
    return { depth, range };
  });
}

// we reach a layer `depth` picoseconds after leaving, and its scanner is back
// at the top every `2 * (range - 1)` picoseconds (going down and up again)
function caught({ depth, range }, delay) {
  return (delay + depth) % (2 * (range - 1)) === 0;
}

export function part1(input) {
  return parse(input)
    .filter(scanner => caught(scanner, 0))
    .reduce((total, { depth, range }) => total + depth * range, 0);
}

export function part2(input) {
  let scanners = parse(input);
  let delay = 0;
  while (scanners.some(scanner => caught(scanner, delay))) delay++;
  return delay;
}
