function blink(stone) {
  if (stone === 0) return [1];
  let digits = `${stone}`;
  if (digits.length % 2 === 0) {
    let half = digits.length / 2;
    return [+digits.slice(0, half), +digits.slice(half)];
  }
  return [stone * 2024];
}

// Stones never affect each other, so each one can be counted separately, and
// the same (stone, blinks) pairs show up again and again, so they are cached.
// The cache does not depend on the input, so it is safe to keep between calls.
let memory = new Map();
function countStones(stone, blinks) {
  if (blinks === 0) return 1;
  let key = `${stone},${blinks}`;
  if (memory.has(key)) return memory.get(key);
  let sum = 0;
  blink(stone).forEach(next => (sum += countStones(next, blinks - 1)));
  memory.set(key, sum);
  return sum;
}

export function part1(input) {
  let stones = input.split(" ").map(Number);
  return stones.reduce((sum, stone) => sum + countStones(stone, 25), 0);
}

export function part2(input) {
  let stones = input.split(" ").map(Number);
  return stones.reduce((sum, stone) => sum + countStones(stone, 75), 0);
}
