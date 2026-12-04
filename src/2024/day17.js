// operands 0-3 are literal values, 4-6 are the registers
function combo(n, r) {
  return [0n, 1n, 2n, 3n, r.A, r.B, r.C][n];
}

let opcodes = [
  (r, p) => (r.A = r.A / 2n ** combo(p, r)), // adv
  (r, p) => (r.B = r.B ^ p), // bxl
  (r, p) => (r.B = combo(p, r) % 8n), // bst
  (r, p) => r.A && (r.ip = Number(p) - 2), // jnz (run adds 2 to ip later)
  r => (r.B = r.B ^ r.C), // bxc
  (r, p) => r.out.push(combo(p, r) % 8n), // out
  (r, p) => (r.B = r.A / 2n ** combo(p, r)), // bdv
  (r, p) => (r.C = r.A / 2n ** combo(p, r)), // cdv
];

function run(program, registers) {
  registers = { ...registers, ip: 0, out: [] };
  while (registers.ip < program.length) {
    let op = program[registers.ip];
    let param = BigInt(program[registers.ip + 1]);
    opcodes[op](registers, param);
    registers.ip += 2;
  }
  return registers.out.join(",");
}

function parse(input) {
  let [registers, program] = input.split("\n\n");
  program = program.split(" ").map(r => r.split(",").map(n => +n))[1];
  registers = registers.split("\n").map(r => BigInt(r.split(" ")[2]));
  registers = { A: registers[0], B: registers[1], C: registers[2] };
  return { program, registers };
}

// This relies on the structure of the program, which the puzzle inputs seem
// to share. The program is a single loop that always:
// 1) does calculations on A, ignoring the previous values of B and C
// 2) A = A / 8
// 3) output the calculated value
// 4) if A is not 0, jump to step 1
//
// So each 3 bits of A produce one output, the highest bits produce the last
// one. This solver does the reverse process:
// 1) Find the smallest value to add to A that will output the end of the program
// 2) A = A * 8
// 3) Repeat until it outputs the whole program
// (more than one value might fit in step 1, so it backtracks on a dead end)
function solve2(program, r) {
  let expected = program.join(",");
  for (let i = 0n; i < 8n; i++) {
    let out = run(program, { ...r, A: r.A + i });
    if (expected === out) return r.A + i;
    if (expected.endsWith(out)) {
      let result = solve2(program, { ...r, A: (r.A + i) * 8n });
      if (result) return result;
    }
  }
}

export function part1(input) {
  let { program, registers } = parse(input);
  return run(program, registers);
}

export function part2(input) {
  let { program, registers } = parse(input);
  // starting from 1 since A = 0 would stay 0 after A * 8 and never advance
  return solve2(program, { ...registers, A: 1n });
}
