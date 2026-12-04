function parse(input) {
  let code = {};
  for (let line of input.split("\n")) {
    let [variable, job] = line.split(": ");
    let [param1, operator, param2] = job.split(" ");
    if (operator) code[variable] = { param1, operator, param2 };
    else code[variable] = { number: +job };
  }
  return code;
}

function calc(code, name) {
  let line = code[name];
  if (line.number !== undefined) return line.number;
  let val1 = calc(code, line.param1);
  let val2 = calc(code, line.param2);
  switch (line.operator) {
    case "+":
      return val1 + val2;
    case "-":
      return val1 - val2;
    case "/":
      return val1 / val2;
    case "*":
      return val1 * val2;
  }
}

// finds what humn should yell so that the given monkey yells the wanted result.
// humn yells NaN, which makes every monkey that depends on it yell NaN as well,
// that tells us which side of the operation to follow while undoing it.
function solve(code, name, result) {
  if (name === "humn") return result;
  let line = code[name];
  let val1 = calc(code, line.param1);
  let val2 = calc(code, line.param2);
  if (Number.isNaN(val1)) {
    if (name === "root") return solve(code, line.param1, val2);
    switch (line.operator) {
      case "+":
        return solve(code, line.param1, result - val2);
      case "-":
        return solve(code, line.param1, result + val2);
      case "*":
        return solve(code, line.param1, result / val2);
      case "/":
        return solve(code, line.param1, result * val2);
    }
  }
  if (Number.isNaN(val2)) {
    if (name === "root") return solve(code, line.param2, val1);
    switch (line.operator) {
      case "+":
        return solve(code, line.param2, result - val1);
      case "-":
        return solve(code, line.param2, val1 - result);
      case "*":
        return solve(code, line.param2, result / val1);
      case "/":
        return solve(code, line.param2, val1 / result);
    }
  }
}

export function part1(input) {
  let code = parse(input);
  return calc(code, "root");
}

export function part2(input) {
  let code = parse(input);
  code.humn.number = NaN;
  return solve(code, "root");
}
