// each run of the same digit becomes its length followed by the digit
function lookAndSay(digits) {
  let result = [];
  for (let i = 0; i < digits.length;) {
    let j = i;
    while (digits[j] === digits[i]) j++;
    result.push(j - i, digits[i]);
    i = j;
  }
  return result;
}

function solve(input, times) {
  let sequence = input.split("").map(Number);
  for (let i = 0; i < times; i++) sequence = lookAndSay(sequence);
  return sequence.length;
}

export function part1(input, times = 40) {
  return solve(input, times);
}

export function part2(input, times = 50) {
  return solve(input, times);
}
