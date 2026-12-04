function lookAndSay(s) {
  return s
    .match(/(.)\1*/g) // runs of the same digit
    .map(run => `${run.length}${run[0]}`)
    .join("");
}

function solve(input, times) {
  let sequence = input;
  for (let i = 0; i < times; i++) sequence = lookAndSay(sequence);
  return sequence.length;
}

export function part1(input, times = 40) {
  return solve(input, times);
}

export function part2(input, times = 50) {
  return solve(input, times);
}
