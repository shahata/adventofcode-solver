// ties count as "1", as the oxygen generator rating requires
function findMostCommonBit(numbers, digit) {
  let ones = numbers.filter(number => number[digit] === "1").length;
  return ones >= numbers.length / 2 ? "1" : "0";
}

function findRating(numbers, keepMostCommon) {
  for (let digit = 0; numbers.length > 1; digit++) {
    let bit = findMostCommonBit(numbers, digit);
    numbers = numbers.filter(
      number => (number[digit] === bit) === keepMostCommon,
    );
  }
  return parseInt(numbers[0], 2);
}

export function part1(input) {
  let numbers = input.split("\n");
  let mostCommon = "";
  for (let digit = 0; digit < numbers[0].length; digit++) {
    mostCommon += findMostCommonBit(numbers, digit);
  }
  let gamma = parseInt(mostCommon, 2);
  // epsilon is made of the least common bits, so it is gamma with all bits flipped
  let mask = parseInt("1".repeat(numbers[0].length), 2);
  let epsilon = gamma ^ mask;
  return gamma * epsilon;
}

export function part2(input) {
  let numbers = input.split("\n");
  let oxygen = findRating(numbers, true);
  let co2 = findRating(numbers, false);
  return oxygen * co2;
}
