import { execute } from "./day09.js";

// the program checks a single point and halts, so every check runs a fresh
// copy of it
function isPulled(program, x, y) {
  let output;
  let coordinates = [x, y];
  let user = {
    input: () => coordinates.shift(),
    output: x => (output = x),
    base: 0,
  };
  let memory = program.slice();
  let ip = 0;

  while (memory[ip] % 100 !== 99) {
    ip = execute(memory, ip, user);
  }
  return output === 1;
}

export function part1(input) {
  let program = input.split(",").map(Number);
  let count = 0;
  for (let x = 0; x < 50; x++) {
    for (let y = 0; y < 50; y++) {
      if (isPulled(program, x, y)) {
        count++;
      }
    }
  }
  return count;
}

// follow the left edge of the beam down, row by row, treating each point on it
// as the bottom left corner of the square. the beam only gets wider, so the
// square fits as soon as its top right corner is inside the beam as well.
// the left edge only moves right when going down, so there is no need to
// search for it from the start of each row (this far from the emitter there
// are no more rows that the beam skips)
export function part2(input) {
  let program = input.split(",").map(Number);
  let size = 100;
  let x = 0;
  for (let y = size - 1; ; y++) {
    while (!isPulled(program, x, y)) {
      x++;
    }
    if (isPulled(program, x + size - 1, y - size + 1)) {
      return x * 10000 + (y - size + 1);
    }
  }
}
