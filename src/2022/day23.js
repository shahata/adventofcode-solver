// positions are kept as a single number (y * SIZE + x) so they can be looked
// up quickly in a set. elves start around the middle of a SIZE x SIZE area and
// move one step per round at most, so they never get anywhere near its edges.
const SIZE = 1 << 15;

// the three positions to check in each direction, the first one is the move
const offsets = {
  N: [-SIZE, -SIZE - 1, -SIZE + 1],
  S: [SIZE, SIZE - 1, SIZE + 1],
  W: [-1, -1 - SIZE, -1 + SIZE],
  E: [1, 1 - SIZE, 1 + SIZE],
};
const around = [-SIZE - 1, -SIZE, -SIZE + 1, -1, 1, SIZE - 1, SIZE, SIZE + 1];

function move(elves, proposals) {
  let count = 0;
  for (let [target, moving] of proposals) {
    if (moving.length === 1) {
      elves.delete(moving[0]);
      elves.add(target);
      count++;
    }
  }
  return count;
}

function round(elves, checks) {
  let proposals = new Map();
  for (let elf of elves) {
    if (around.every(offset => !elves.has(elf + offset))) continue;
    for (let check of checks) {
      if (offsets[check].every(offset => !elves.has(elf + offset))) {
        let decision = elf + offsets[check][0];
        if (proposals.has(decision)) proposals.get(decision).push(elf);
        else proposals.set(decision, [elf]);
        break;
      }
    }
  }
  checks.push(checks.shift());
  return move(elves, proposals);
}

function parse(input) {
  let elves = new Set();
  input.split("\n").forEach((line, y) =>
    line.split("").forEach((cell, x) => {
      if (cell === "#") elves.add((y + SIZE / 2) * SIZE + x + SIZE / 2);
    }),
  );
  return { elves, checks: ["N", "S", "W", "E"] };
}

export function part1(input) {
  let { elves, checks } = parse(input);
  for (let i = 0; i < 10; i++) round(elves, checks);
  let xs = [...elves].map(elf => elf % SIZE);
  let ys = [...elves].map(elf => Math.floor(elf / SIZE));
  let width = Math.max(...xs) - Math.min(...xs) + 1;
  let height = Math.max(...ys) - Math.min(...ys) + 1;
  return width * height - elves.size;
}

export function part2(input) {
  let { elves, checks } = parse(input);
  let result = 1;
  while (round(elves, checks) > 0) result++;
  return result;
}
