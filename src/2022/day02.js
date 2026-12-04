// rock = 1, paper = 2, scissors = 3, which is also the score of each shape,
// and every shape is defeated by the next one in that order (cyclically)
let value = { A: 1, B: 2, C: 3, X: 1, Y: 2, Z: 3 };

function winsAgainst(shape) {
  return shape === 3 ? 1 : shape + 1;
}

function losesTo(shape) {
  return shape === 1 ? 3 : shape - 1;
}

export function part1(input, getShape = (elf, me) => me) {
  let turns = input.split("\n").map(x => x.split(" "));
  let score = 0;
  for (let [a, b] of turns) {
    let elf = value[a];
    let me = getShape(elf, value[b]);
    if (me === winsAgainst(elf)) score += 6;
    else if (me === elf) score += 3;
    score += me;
  }
  return score;
}

export function part2(input) {
  // the second column is now the desired outcome: 1 = lose, 2 = draw, 3 = win
  return part1(input, (elf, outcome) => {
    if (outcome === 1) return losesTo(elf);
    if (outcome === 2) return elf;
    return winsAgainst(elf);
  });
}
