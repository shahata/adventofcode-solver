function parse(input) {
  return input.split("\n").map(line => {
    let [, first, second, character, password] = line.match(
      /^(\d+)-(\d+) (.): (.*)$/,
    );
    return { first: +first, second: +second, character, password };
  });
}

export function part1(input) {
  // the two numbers are the min and max times the character may appear
  return parse(input).filter(({ first, second, character, password }) => {
    let count = password.split("").filter(x => x === character).length;
    return count >= first && count <= second;
  }).length;
}

export function part2(input) {
  // the two numbers are (1-based) positions, exactly one should match
  return parse(input).filter(({ first, second, character, password }) => {
    let a = password[first - 1] === character;
    let b = password[second - 1] === character;
    return a !== b;
  }).length;
}
