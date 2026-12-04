// This relies on the structure that all the puzzle inputs share: the program
// is 14 blocks of 18 instructions, one for each digit, which differ only in
// three numbers (counting the instructions of a block from 0):
// instruction 4 (div z 1 or div z 26), 5 (add x N) and 15 (add y N).
// The program uses z as a stack of numbers in base 26:
// - a "div z 1" block pushes its digit + the number in instruction 15
// - a "div z 26" block pops a number, and only if that number + the number in
//   instruction 5 is different from its digit, it pushes something back
// There are 7 blocks of each kind, so z ends up as 0 only if no popping block
// pushes anything back. This means every popping block ties its digit to the
// digit of the matching pushing block: popping digit = pushing digit + diff.
// We start with all digits set to the best one (9 or 1) and in every such
// pair of digits change the one that has to change.
function solve(input, digit) {
  let result = new Array(14).fill(digit);
  let stack = [];
  let push;
  input.split("\n").forEach((line, i) => {
    let value = +line.split(" ").pop();
    let curr = Math.floor(i / 18);
    if (i % 18 === 4) push = value === 1;
    if (push && i % 18 === 15) {
      stack.push({ index: curr, diff: value });
    }
    if (!push && i % 18 === 5) {
      let { index, diff } = stack.pop();
      diff += value;
      if (result[index] + diff > 0 && result[index] + diff < 10) {
        result[curr] = result[index] + diff;
      } else {
        result[index] = result[curr] - diff;
      }
    }
  });
  return +result.join("");
}

export function part1(input) {
  return solve(input, 9);
}

export function part2(input) {
  return solve(input, 1);
}
