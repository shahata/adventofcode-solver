// modular exponentiation by squaring
function pow(base, power, mod) {
  let result = 1n;
  while (power > 0n) {
    if (power % 2n === 1n) {
      result = (result * base) % mod;
    }
    power = power / 2n;
    base = (base * base) % mod;
  }
  return result;
}

// the number that undoes a multiplication by a (mod m). m must be prime, which
// is true for both deck sizes in the puzzle (fermat's little theorem)
function modInverse(a, m) {
  return pow(a, m - 2n, m);
}

// instead of shuffling a whole deck, each technique only calculates where the
// card in a single position (offset) moves to. with undo it calculates the
// opposite: where the card that is now in that position came from
function reverse({ length, offset }) {
  return { length, offset: length - offset - 1 };
}

function cut({ length, offset }, count, undo) {
  if (undo) {
    return { length, offset: (offset + length + count) % length };
  } else {
    return { length, offset: (offset + length - count) % length };
  }
}

function increment({ length, offset }, count, undo) {
  if (undo) {
    let big = BigInt(offset) * modInverse(BigInt(count), BigInt(length));
    return { length, offset: Number(big % BigInt(length)) };
  } else {
    return { length, offset: (offset * count) % length };
  }
}

function parse(input) {
  return input.split("\n").map(line => {
    let match = line.match(/(increment|cut) (-?\d+)/);
    if (match) {
      return {
        method: match[1] === "increment" ? increment : cut,
        count: parseInt(match[2]),
      };
    } else {
      return { method: reverse };
    }
  });
}

export function part1(input, length = 10007, offset = 2019, undo = undefined) {
  let shuffles = parse(input);
  let cards = { length, offset };
  if (undo) shuffles.reverse();
  shuffles.forEach(({ method, count }) => {
    cards = method(cards, count, undo);
  });
  return cards.offset;
}

// we need the card that ends up in a position, so we un-shuffle that position
// n times. a single un-shuffle is a chain of additions and multiplications
// (mod m), so all together it is a linear function: a * x + b. we find a and b
// from two un-shuffles, and then calculate n applications of it directly
export function part2(input, length, times, offset = 2020) {
  let m = BigInt(length || 119315717514047);
  let n = BigInt(times || 101741582076661);

  //x = offset after all shuffles
  //y = offset after 1st un-shuffle
  //z = offset after 2nd un-shuffle
  let x = BigInt(offset);
  let y = BigInt(part1(input, Number(m), Number(x), true));
  let z = BigInt(part1(input, Number(m), Number(y), true));

  //y = a * x + b
  //z = a * y + b
  //y - z = a * x + b - a * y - b
  //y - z = a * x - a * y
  //y - z = a * (x - y)
  //a = (y - z) / (x - y)
  //a = (y - z) * modInverse(x - y)
  let a = (y - z) * modInverse(x - y, m);

  //y = a * x + b
  //b = y - a * x
  let b = y - a * x;

  //1st un-shuffle -> a * x + b
  //2nd un-shuffle -> a * (a * x + b) + b -> a^2 * x + (a + 1) * b
  //3rd un-shuffle -> a * (a * (a * x + b) + b) + b -> a^3 * x + (a^2 + a + 1) * b
  //nth un-shuffle -> a^n * x + (a^(n-1) + a^(n-2) + ... + 1) * b
  //-------------------------------------------------------------
  //a^n * x + ((a^n - 1) / (a - 1)) * b
  //a^n * x + ((a^n - 1) * modInverse(a - 1)) * b
  let an = pow(a, n, m);
  let result = an * x + (an - 1n) * modInverse(a - 1n, m) * b;
  return Number((m + (result % m)) % m);
}
