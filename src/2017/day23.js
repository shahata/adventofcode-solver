import { parse, getter } from "./day18.js";

function parseDebug(input, debug) {
  return parse(
    input,
    {
      sub: (p1, p2) => state =>
        (state[p1] = getter(state, p1) - getter(state, p2)),
      jnz: (p1, p2) => state =>
        getter(state, p1) !== 0
          ? (state.instruction += getter(state, p2) - 1)
          : null,
    },
    debug,
  );
}

export function part1(input) {
  let debug = {};
  let commands = parseDebug(input, x => (debug[x] = (debug[x] || 0) + 1));
  let state = { instruction: 0 };
  while (state.instruction < commands.length) {
    commands[state.instruction](state);
    state.instruction++;
  }
  return debug.mul;
}

function isPrime(num) {
  let sqrt = Math.floor(Math.sqrt(num));
  for (let i = 2; i < sqrt + 1; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// running the program with a = 1 takes forever, so this relies on what the
// assembly does (only the number in its first line differs between inputs):
// it sets b = number * 100 + 100000 and then, for every b up to b + 17000 in
// steps of 17, checks very inefficiently whether b is a product of two
// numbers and increases h if it is - so h counts the non-primes
export function part2(input) {
  let num = +input.split("\n").shift().split(" ").pop() * 100 + 1e5;
  let count = 0;
  for (let i = 0; i <= 17000; i += 17) {
    if (!isPrime(num + i)) {
      count++;
    }
  }
  return count;
}
