// the value of the parameter at the given offset from the instruction:
// in position mode (0) the parameter is the address of the value,
// in immediate mode (1) the parameter is the value itself
function get(memory, ip, offset) {
  let mode = Math.floor(memory[ip] / 10 ** (offset + 1)) % 10;
  return mode === 0 ? memory[memory[ip + offset]] : memory[ip + offset];
}

// executes the instruction at ip and returns the address of the next one
export function execute(memory, ip, user) {
  switch (memory[ip] % 100) {
    case 1:
      memory[memory[ip + 3]] = get(memory, ip, 1) + get(memory, ip, 2);
      return ip + 4;
    case 2:
      memory[memory[ip + 3]] = get(memory, ip, 1) * get(memory, ip, 2);
      return ip + 4;
    case 3:
      if (user.input.length === 0) {
        throw new Error("waiting for input");
      }
      memory[memory[ip + 1]] = user.input.shift();
      return ip + 2;
    case 4:
      user.output = get(memory, ip, 1);
      return ip + 2;
    case 5:
      return get(memory, ip, 1) !== 0 ? get(memory, ip, 2) : ip + 3;
    case 6:
      return get(memory, ip, 1) === 0 ? get(memory, ip, 2) : ip + 3;
    case 7:
      memory[memory[ip + 3]] = get(memory, ip, 1) < get(memory, ip, 2) ? 1 : 0;
      return ip + 4;
    case 8:
      memory[memory[ip + 3]] =
        get(memory, ip, 1) === get(memory, ip, 2) ? 1 : 0;
      return ip + 4;
  }
}

export function part1(input, inputValue = 1) {
  let user = { input: [inputValue], output: undefined };
  let memory = input.split(",").map(Number);
  let ip = 0;

  while (memory[ip] % 100 !== 99) {
    ip = execute(memory, ip, user);
  }
  // the diagnostic code is the last value the program outputs
  return user.output;
}

export function part2(input, inputValue = 5) {
  return part1(input, inputValue);
}
