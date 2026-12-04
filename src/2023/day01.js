export function part1(input) {
  let lines = input.split("\n");
  let numbers = lines.map(line => {
    let digits = line.match(/[0-9]/g);
    return +digits.at(0) * 10 + +digits.at(-1);
  });
  return numbers.reduce((a, b) => a + b, 0);
}

export function part2(input) {
  let words = [
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
  ];
  let toNumber = digit =>
    words.includes(digit) ? words.indexOf(digit) + 1 : +digit;
  // spelled digits may overlap ("oneight" is 1 and then 8), a lookahead
  // matches at every position without consuming the letters
  let regex = new RegExp(`(?=(?<digit>[0-9]|${words.join("|")}))`, "g");
  let lines = input.split("\n");
  let numbers = lines.map(line => {
    let digits = [...line.matchAll(regex)].map(match => match.groups.digit);
    return toNumber(digits.at(0)) * 10 + toNumber(digits.at(-1));
  });
  return numbers.reduce((a, b) => a + b, 0);
}
