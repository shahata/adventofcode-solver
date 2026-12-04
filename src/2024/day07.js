// Works backwards from the test value: the last operator is applied to the
// last number, so it can only be an operator that can be undone - "*" only if
// the value is divisible by the last number, "||" only if the value ends with
// its digits. This rules out most of the combinations right away.
function isPossible(value, numbers, concat) {
  if (numbers.length === 1) return value === numbers[0];
  let last = numbers.at(-1);
  let rest = numbers.slice(0, -1);
  if (value % last === 0 && isPossible(value / last, rest, concat)) return true;
  if (value > last && isPossible(value - last, rest, concat)) return true;
  if (concat) {
    let shift = 10 ** `${last}`.length;
    if (value % shift === last) {
      return isPossible(Math.floor(value / shift), rest, concat);
    }
  }
  return false;
}

export function part1(input, concat = false) {
  let equations = input.split("\n").map(line => {
    let [value, numbers] = line.split(": ");
    return { value: +value, numbers: numbers.split(" ").map(Number) };
  });
  let possible = equations.filter(e => isPossible(e.value, e.numbers, concat));
  return possible.reduce((sum, e) => sum + e.value, 0);
}

export function part2(input) {
  return part1(input, true);
}
