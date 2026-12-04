// the address of the parameter at the given offset from the instruction:
// in position mode (0) the parameter holds the address,
// in immediate mode (1) the parameter itself is the value,
// in relative mode (2) the parameter holds an offset from the relative base
function at(memory, ip, user, offset) {
  let mode = Math.floor(memory[ip] / 10 ** (offset + 1)) % 10;
  if (mode === 0) {
    return memory[ip + offset];
  } else if (mode === 1) {
    return ip + offset;
  } else if (mode === 2) {
    return user.base + memory[ip + offset];
  }
}

// memory beyond the end of the program is available and starts as 0
function get(memory, ip, user, offset) {
  return memory[at(memory, ip, user, offset)] || 0;
}

// executes the instruction at ip and returns the address of the next one,
// user.input() supplies input values, user.output(value) receives the
// output values and user.base holds the relative base (it should start at 0)
export function execute(memory, ip, user) {
  switch (memory[ip] % 100) {
    case 1:
      memory[at(memory, ip, user, 3)] =
        get(memory, ip, user, 1) + get(memory, ip, user, 2);
      return ip + 4;
    case 2:
      memory[at(memory, ip, user, 3)] =
        get(memory, ip, user, 1) * get(memory, ip, user, 2);
      return ip + 4;
    case 3:
      memory[at(memory, ip, user, 1)] = user.input();
      return ip + 2;
    case 4:
      user.output(get(memory, ip, user, 1));
      return ip + 2;
    case 5:
      return get(memory, ip, user, 1) !== 0 ? get(memory, ip, user, 2) : ip + 3;
    case 6:
      return get(memory, ip, user, 1) === 0 ? get(memory, ip, user, 2) : ip + 3;
    case 7:
      memory[at(memory, ip, user, 3)] =
        get(memory, ip, user, 1) < get(memory, ip, user, 2) ? 1 : 0;
      return ip + 4;
    case 8:
      memory[at(memory, ip, user, 3)] =
        get(memory, ip, user, 1) === get(memory, ip, user, 2) ? 1 : 0;
      return ip + 4;
    case 9:
      user.base += get(memory, ip, user, 1);
      return ip + 2;
  }
}

export function part1(input, inputValue = 1) {
  let output;
  let user = { input: () => inputValue, output: x => (output = x), base: 0 };
  let memory = input.split(",").map(Number);
  let ip = 0;

  while (memory[ip] % 100 !== 99) {
    ip = execute(memory, ip, user);
  }
  return output;
}

export function part2(input) {
  return part1(input, 2);
}
