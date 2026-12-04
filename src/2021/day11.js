function parse(input) {
  return input.split("\n").map(line => line.split("").map(Number));
}

// an octopus flashes only at the moment it reaches 10, so even though its
// energy may keep growing during the step it never flashes twice
function inc(octopai, i, j) {
  if (octopai[i] !== undefined && octopai[i][j] !== undefined) {
    octopai[i][j]++;
    if (octopai[i][j] === 10) {
      inc(octopai, i - 1, j - 1);
      inc(octopai, i - 1, j + 0);
      inc(octopai, i - 1, j + 1);
      inc(octopai, i + 0, j - 1);
      inc(octopai, i + 0, j + 1);
      inc(octopai, i + 1, j - 1);
      inc(octopai, i + 1, j + 0);
      inc(octopai, i + 1, j + 1);
    }
  }
}

// runs a single step and returns the number of octopai that flashed
function step(octopai) {
  let flashes = 0;
  octopai.forEach((line, i) => line.forEach((o, j) => inc(octopai, i, j)));
  octopai.forEach(line =>
    line.forEach((octopus, j) => {
      if (octopus > 9) {
        flashes++;
        line[j] = 0;
      }
    }),
  );
  return flashes;
}

export function part1(input) {
  let octopai = parse(input);
  let flashes = 0;
  for (let n = 0; n < 100; n++) flashes += step(octopai);
  return flashes;
}

export function part2(input) {
  let octopai = parse(input);
  let total = octopai.length * octopai[0].length;
  let steps = 1;
  while (step(octopai) !== total) steps++;
  return steps;
}
