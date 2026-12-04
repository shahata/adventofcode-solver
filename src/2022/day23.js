// positions are kept as a single number (y * SIZE + x), and a SIZE x SIZE grid
// marks the occupied ones, which is much faster to check than a set. elves
// start around the middle of the grid and move one step per round at most, so
// in the thousand or so rounds it takes they never get anywhere near its edges.
const SIZE = 1 << 12;

// the three positions to check in each direction, the first one is the move
const offsets = {
  N: [-SIZE, -SIZE - 1, -SIZE + 1],
  S: [SIZE, SIZE - 1, SIZE + 1],
  W: [-1, -1 - SIZE, -1 + SIZE],
  E: [1, 1 - SIZE, 1 + SIZE],
};
const around = [-SIZE - 1, -SIZE, -SIZE + 1, -1, 1, SIZE - 1, SIZE, SIZE + 1];

function move({ elves, grid }, proposals) {
  let count = 0;
  for (let [target, moving] of proposals) {
    if (moving.length === 1) {
      elves.delete(moving[0]);
      elves.add(target);
      grid[moving[0]] = 0;
      grid[target] = 1;
      count++;
    }
  }
  return count;
}

function round(state, checks) {
  let { elves, grid } = state;
  let proposals = new Map();
  for (let elf of elves) {
    if (around.every(offset => !grid[elf + offset])) continue;
    for (let check of checks) {
      if (offsets[check].every(offset => !grid[elf + offset])) {
        let decision = elf + offsets[check][0];
        if (proposals.has(decision)) proposals.get(decision).push(elf);
        else proposals.set(decision, [elf]);
        break;
      }
    }
  }
  checks.push(checks.shift());
  return move(state, proposals);
}

function parse(input) {
  let elves = new Set();
  input.split("\n").forEach((line, y) =>
    line.split("").forEach((cell, x) => {
      if (cell === "#") elves.add((y + SIZE / 2) * SIZE + x + SIZE / 2);
    }),
  );
  let grid = new Uint8Array(SIZE * SIZE);
  for (let elf of elves) grid[elf] = 1;
  return { elves, grid, checks: ["N", "S", "W", "E"] };
}

export function part1(input) {
  let { elves, grid, checks } = parse(input);
  for (let i = 0; i < 10; i++) round({ elves, grid }, checks);
  let xs = [...elves].map(elf => elf % SIZE);
  let ys = [...elves].map(elf => Math.floor(elf / SIZE));
  let width = Math.max(...xs) - Math.min(...xs) + 1;
  let height = Math.max(...ys) - Math.min(...ys) + 1;
  return width * height - elves.size;
}

export function part2(input) {
  let { elves, grid, checks } = parse(input);
  let result = 1;
  while (round({ elves, grid }, checks) > 0) result++;
  return result;
}
