import { permutations } from "combinatorial-generators";
import { execute } from "./day05.js";

// runs an amplifier until it either halts or waits for more input,
// passing the returned state back in continues from where it stopped
function run(input, inputValues, state) {
  let user = { input: inputValues, output: undefined };
  let memory = state ? state.memory : input.split(",").map(Number);
  let ip = state ? state.ip : 0;

  while (memory[ip] % 100 !== 99) {
    try {
      ip = execute(memory, ip, user);
    } catch {
      //waiting for input
      return { user, memory, ip, done: false };
    }
  }
  return { user, memory, ip, done: true };
}

export function part1(input, phases = [0, 1, 2, 3, 4]) {
  let results = [...permutations(phases)].map(permutation => {
    let A, B, C, D, E;
    // an amplifier gets its phase setting only when it starts, after that it
    // just gets signals. without a feedback loop they all halt after one round
    do {
      A = run(input, A ? [E.user.output] : [permutation[0], 0], A);
      B = run(input, B ? [A.user.output] : [permutation[1], A.user.output], B);
      C = run(input, C ? [B.user.output] : [permutation[2], B.user.output], C);
      D = run(input, D ? [C.user.output] : [permutation[3], C.user.output], D);
      E = run(input, E ? [D.user.output] : [permutation[4], D.user.output], E);
    } while (!E.done);
    return E.user.output;
  });
  return Math.max(...results);
}

export function part2(input) {
  return part1(input, [5, 6, 7, 8, 9]);
}
