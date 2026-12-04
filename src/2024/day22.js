// 16777216 is 2 ** 24, so multiplying / dividing by powers of two is just
// shifting bits and pruning is just keeping the lowest 24 bits. This lets us
// use regular numbers and bitwise operators (the bits that a shift pushes
// beyond 32 bits are pruned anyway).
function hash(n) {
  n = (n ^ (n << 6)) & 0xffffff;
  n = (n ^ (n >> 5)) & 0xffffff;
  n = (n ^ (n << 11)) & 0xffffff;
  return n;
}

export function part1(input) {
  let numbers = input.split("\n").map(Number);
  for (let i = 0; i < 2000; i++) numbers = numbers.map(hash);
  return BigInt(numbers.reduce((a, b) => a + b, 0));
}

export function part2(input) {
  let numbers = input.split("\n").map(Number);
  // Each change is between -9 and 9, so a sequence of four changes can be
  // encoded as a four digit number in base 19 and used as an array index
  let sequences = 19 ** 4;
  let bananas = new Uint32Array(sequences); // total bananas per sequence
  let lastBuyer = new Uint32Array(sequences); // last buyer that sold on it
  let max = 0;
  numbers.forEach((prev, index) => {
    let buyer = index + 1;
    let key = 0;
    for (let i = 0; i < 2000; i++) {
      let next = hash(prev);
      let diff = (next % 10) - (prev % 10);
      key = (key * 19 + diff + 9) % sequences; // drops the oldest change
      prev = next;
      if (i < 3) continue;

      // the monkey sells the first time it sees the sequence
      if (lastBuyer[key] === buyer) continue;
      lastBuyer[key] = buyer;

      bananas[key] += next % 10;
      max = Math.max(max, bananas[key]);
    }
  });
  return max;
}
