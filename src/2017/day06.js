export function day(input) {
  let banks = input.split(/\s+/).map(Number);
  let memory = {};
  let rounds = 0;
  while (memory[banks.join("-")] === undefined) {
    memory[banks.join("-")] = rounds;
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

  return {
    part1: rounds,
    part2: rounds - memory[banks.join("-")],
  };
}
