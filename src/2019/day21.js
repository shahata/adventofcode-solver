import { execute } from "./day09.js";

// runs the springscript and returns the amount of hull damage reported
function run(input, commands) {
  let chars = [...commands, ""]
    .join("\n")
    .split("")
    .map(x => x.charCodeAt(0));
  let output = [];

  let user = {
    input: () => chars.shift(),
    output: x => output.push(x),
    base: 0,
  };
  let memory = input.split(",").map(Number);
  let ip = 0;

  while (memory[ip] % 100 !== 99) {
    ip = execute(memory, ip, user);
  }

  return output.at(-1);
}

// jump when there is a hole in one of the next three tiles (A, B or C) and
// there is ground to land on (D)
const jumpOverHoles = [
  "NOT A J",
  "NOT B T",
  "OR J T",
  "NOT C J",
  "OR J T", // T = hole in A, B or C
  "NOT D J",
  "NOT J J", // J = ground in D
  "AND T J",
];

export function part1(input) {
  return run(input, [...jumpOverHoles, "WALK"]);
}

// same, but jump only if after landing on D it is possible to either take
// another step (E) or jump again right away (H)
export function part2(input) {
  return run(input, [
    ...jumpOverHoles,
    "AND E T",
    "OR H T", // T = ground in H, or ground in E and a hole in A, B or C
    "AND T J",
    "RUN",
  ]);
}
