function next(x, factor, validator) {
  do {
    // x * factor % (2^31 - 1), without the slow floating point modulo
    x *= factor;
    let high = Math.floor(x / 2147483648);
    x = x - high * 2147483648 + high;
    if (x >= 2147483647) x -= 2147483647;
  } while ((x & (validator - 1)) !== 0);
  return x;
}

function judge(a, b, validators, times) {
  let count = 0;
  for (let i = 0; i < times; i++) {
    a = next(a, 16807, validators[0]);
    b = next(b, 48271, validators[1]);
    if ((a & 65535) === (b & 65535)) {
      count++;
    }
  }
  return count;
}

function parse(input) {
  return input.split("\n").map(x => +x.match(/\d+$/).pop());
}

export function part1(input, times = 4e7) {
  return judge(...parse(input), [1, 1], times);
}

export function part2(input, times = 5e6) {
  return judge(...parse(input), [4, 8], times);
}
