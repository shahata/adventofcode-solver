// redistributes the blocks (in place) until we get to a state that we have
// already seen, and returns the number of rounds it took
function redistribute(banks) {
  let seen = new Set();
  let rounds = 0;
  while (!seen.has(banks.join("-"))) {
    seen.add(banks.join("-"));
    rounds++;

    // the first of the banks with the most blocks
    let iterator = banks.reduce(
      (biggest, x, i, arr) => (x > arr[biggest] ? i : biggest),
      0,
    );
    let blocks = banks.splice(iterator, 1, 0).pop();
    // handing out the blocks one by one gives every bank blocks / length of
    // them, and one more to the first blocks % length banks after the biggest
    for (let i = 0; i < banks.length; i++) {
      banks[i] += Math.floor(blocks / banks.length);
      if (
        (i - iterator + banks.length) % banks.length <= blocks % banks.length &&
        i !== iterator
      ) {
        banks[i]++;
      }
    }
  }

  return rounds;
}

export function part1(input) {
  return redistribute(input.split(/\s+/).map(Number));
}

export function part2(input) {
  let banks = input.split(/\s+/).map(Number);
  redistribute(banks);
  // starting from the repeated state, we see it again after one full loop
  return redistribute(banks);
}
