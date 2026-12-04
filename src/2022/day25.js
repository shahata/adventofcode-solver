export function part1(input) {
  let numbers = input.split("\n");
  let sum = 0;
  for (let num of numbers) {
    let result = 0;
    let fives = 1;
    for (let i = num.length - 1; i >= 0; i--) {
      result += fives * (num[i] === "=" ? -2 : num[i] === "-" ? -1 : +num[i]);
      fives *= 5;
    }
    sum += result;
  }

  // like converting to base 5, only that a digit of 3 or 4 is written as
  // -2 or -1 and makes up for it by adding one to the next digit
  let answer = [];
  while (sum > 0) {
    let digit = sum % 5;
    if (digit > 2) digit -= 5;
    answer.unshift(digit === -2 ? "=" : digit === -1 ? "-" : `${digit}`);
    sum = (sum - digit) / 5;
  }
  return answer.join("");
}

export function part2() {
  return undefined;
}
