function parse(input) {
  return input.split("\n").map(x => {
    let matches = x.match(
      /^Disc #(\d+) has (\d+) positions; at time=0, it is at position (\d+)\./,
    );
    let [, index, positions, initial] = matches.map(Number);
    return { index, positions, initial };
  });
}

// The capsule reaches disc #n at time + n, and passes if the disc is then at
// position 0. We start with the first time that works for the first disc and
// then try only the times that work for it, until one works for all discs.
function solve(discs) {
  let first = discs[0];
  let time = first.positions - first.initial - first.index;
  let bounces = disc =>
    (time + disc.initial + disc.index) % disc.positions !== 0;
  while (discs.some(bounces)) {
    time += first.positions;
  }
  return time;
}

export function part1(input) {
  return solve(parse(input));
}

export function part2(input) {
  let discs = parse(input);
  return solve(
    discs.concat([{ index: discs.length + 1, positions: 11, initial: 0 }]),
  );
}
