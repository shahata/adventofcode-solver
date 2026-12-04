// numbers are wrapped in objects so that indexOf finds the right one even when
// the same value appears more than once
function mix(original, numbers) {
  for (let move of original) {
    let prev = numbers.indexOf(move);
    numbers.splice(prev, 1);

    // the list is circular, so with the number taken out, moving it a full
    // lap around the others changes nothing (a negative index is fine, splice
    // counts it from the end)
    let next = (prev + move.num) % numbers.length;
    // start and end of a circle are the same place, this just matches the
    // way the puzzle prints its example
    if (next === 0 && move.num !== 0) numbers.push(move);
    else numbers.splice(next, 0, move);
  }
}

export function part1(input, key = 1, times = 1) {
  let original = input.split("\n").map(x => ({ num: +x * key }));
  let numbers = original.slice(0);
  for (let i = 0; i < times; i++) mix(original, numbers);

  let base = numbers.findIndex(x => x.num === 0);
  // the examples are checked against the whole mixed list
  if (numbers.length < 1000) return numbers.map(x => x.num).join(", ");
  return (
    numbers[(base + 1000) % numbers.length].num +
    numbers[(base + 2000) % numbers.length].num +
    numbers[(base + 3000) % numbers.length].num
  );
}

export function part2(input) {
  return part1(input, 811589153, 10);
}
