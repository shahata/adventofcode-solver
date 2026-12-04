let operations = {
  "inc": (a, b) => a + b,
  "dec": (a, b) => a - b,
  ">": (a, b) => a > b,
  "<": (a, b) => a < b,
  ">=": (a, b) => a >= b,
  "<=": (a, b) => a <= b,
  "==": (a, b) => a === b,
  "!=": (a, b) => a !== b,
};

// each line looks like: b inc 5 if a > 1
function parse(input) {
  return input.split("\n").map(line => {
    let [register, operator, amount, , compRegister, compOperator, compValue] =
      line.split(/\s+/);
    return registers => {
      registers[register] = registers[register] || 0;
      registers[compRegister] = registers[compRegister] || 0;
      if (operations[compOperator](registers[compRegister], +compValue)) {
        registers[register] = operations[operator](
          registers[register],
          +amount,
        );
      }
      return registers;
    };
  });
}

function max(registers) {
  return Math.max(...Object.values(registers));
}

export function part1(input) {
  let registers = {};
  parse(input).forEach(instruction => instruction(registers));
  return max(registers);
}

export function part2(input) {
  let registers = {};
  let highest = parse(input).map(instruction => max(instruction(registers)));
  return Math.max(...highest);
}
