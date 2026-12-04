const modulo = 20201227;

function transform(subject, loopSize) {
  let value = 1;
  for (let i = 0; i < loopSize; i++) {
    value = (value * subject) % modulo;
  }
  return value;
}

export function part1(input) {
  let [card, door] = input.split("\n").map(Number);
  // transform 7 one loop at a time until we hit one of the public keys, which
  // reveals the loop size of its device. transforming the other public key
  // with that loop size gives the encryption key
  let value = 1;
  for (let loopSize = 1; loopSize < Infinity; loopSize++) {
    value = (value * 7) % modulo;
    if (value === card) {
      return transform(door, loopSize);
    }
    if (value === door) {
      return transform(card, loopSize);
    }
  }
}

export function part2() {
  return undefined;
}
