function run(program, noun, verb) {
  let memory = program.slice();
  let ip = 0;
  memory[1] = noun;
  memory[2] = verb;

  while (memory[ip] !== 99) {
    let a = memory[ip + 1];
    let b = memory[ip + 2];
    let target = memory[ip + 3];
    if (memory[ip] === 1) {
      memory[target] = memory[a] + memory[b];
    } else if (memory[ip] === 2) {
      memory[target] = memory[a] * memory[b];
    }
    ip += 4;
  }
  return memory[0];
}

export function part1(input, noun = 12, verb = 2) {
  return run(input.split(",").map(Number), noun, verb);
}

export function part2(input) {
  let program = input.split(",").map(Number);
  for (let noun = 0; noun <= 99; noun++) {
    for (let verb = 0; verb <= 99; verb++) {
      if (run(program, noun, verb) === 19690720) {
        return noun * 100 + verb;
      }
    }
  }
  return 0;
}
