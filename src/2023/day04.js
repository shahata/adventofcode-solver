// returns the amount of matching numbers in each card
function parse(input) {
  return input.split("\n").map(line => {
    let [, numbers] = line.split(":");
    let [winning, mine] = numbers
      .split("|")
      .map(s => s.trim().split(/\s+/).map(Number));
    return mine.filter(n => winning.includes(n)).length;
  });
}

export function part1(input) {
  let cards = parse(input);
  return cards.map(x => (x > 0 ? 2 ** (x - 1) : 0)).reduce((a, b) => a + b, 0);
}

export function part2(input) {
  let cards = parse(input);
  let copies = cards.map(() => 1);
  for (let i = 0; i < cards.length; i++) {
    // every copy of this card wins one more copy of each of the next cards
    for (let j = 1; j <= cards[i]; j++) {
      copies[i + j] += copies[i];
    }
  }
  return copies.reduce((a, b) => a + b, 0);
}
