// next value that is a multiple of `multiple` (a power of 2, so a bit mask can check it)
function next(x, factor, multiple) {
  do {
    // x = (x * factor) % (2^31 - 1), without the slow floating point modulo:
    // since 2^31 % (2^31 - 1) = 1, high * 2^31 + low is congruent to high + low
    x *= factor;
    let high = Math.floor(x / 2147483648);
    x = x - high * 2147483648 + high;
    if (x >= 2147483647) x -= 2147483647;
  } while ((x & (multiple - 1)) !== 0);
  return x;
}

function judge(a, b, multiples, pairs) {
  let count = 0;
  for (let i = 0; i < pairs; i++) {
    a = next(a, 16807, multiples[0]);
    b = next(b, 48271, multiples[1]);
    // compare the lowest 16 bits
    if ((a & 65535) === (b & 65535)) {
      count++;
    }
  }
  return count;
}

function parse(input) {
  return input.split("\n").map(x => +x.match(/\d+$/).pop());
}

export function part1(input, pairs = 4e7) {
  return judge(...parse(input), [1, 1], pairs);
}

export function part2(input, pairs = 5e6) {
  return judge(...parse(input), [4, 8], pairs);
}
