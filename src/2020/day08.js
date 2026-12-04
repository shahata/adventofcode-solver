function parse(input) {
  return input.split("\n").map(x => {
    let [op, param] = x.split(" ");
    return { op, param: +param };
  });
}

// runs until an instruction is about to run twice (infinite loop)
// or until the program terminates (ip is right after the last instruction)
function run(ops) {
  let ip = 0;
  let acc = 0;
  let visited = new Set();

  while (!visited.has(ip) && ip < ops.length) {
    visited.add(ip);
    let { op, param } = ops[ip];
    if (op === "acc") acc += param;
    ip += op === "jmp" ? param : 1;
  }
  return { ip, acc };
}

export function part1(input) {
  let { acc } = run(parse(input));
  return acc;
}

export function part2(input) {
  let bad = parse(input);

  for (let toggle = 0; toggle < bad.length; toggle++) {
    if (bad[toggle].op === "acc") continue;
    let ops = bad.map(({ op, param }, index) => {
      if (index === toggle) {
        return { op: op === "jmp" ? "nop" : "jmp", param };
      } else {
        return { op, param };
      }
    });

    let { ip, acc } = run(ops);
    if (ip === ops.length) {
      return acc;
    }
  }
}
