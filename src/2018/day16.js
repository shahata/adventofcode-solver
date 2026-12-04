const ops = {
  addr: (r, i1, i2, o) => (r[o] = r[i1] + r[i2]),
  addi: (r, i1, i2, o) => (r[o] = r[i1] + i2),
  mulr: (r, i1, i2, o) => (r[o] = r[i1] * r[i2]),
  muli: (r, i1, i2, o) => (r[o] = r[i1] * i2),
  banr: (r, i1, i2, o) => (r[o] = r[i1] & r[i2]),
  bani: (r, i1, i2, o) => (r[o] = r[i1] & i2),
  borr: (r, i1, i2, o) => (r[o] = r[i1] | r[i2]),
  bori: (r, i1, i2, o) => (r[o] = r[i1] | i2),
  setr: (r, i1, i2, o) => (r[o] = r[i1]),
  seti: (r, i1, i2, o) => (r[o] = i1),
  gtir: (r, i1, i2, o) => (r[o] = i1 > r[i2] ? 1 : 0),
  gtri: (r, i1, i2, o) => (r[o] = r[i1] > i2 ? 1 : 0),
  gtrr: (r, i1, i2, o) => (r[o] = r[i1] > r[i2] ? 1 : 0),
  eqir: (r, i1, i2, o) => (r[o] = i1 === r[i2] ? 1 : 0),
  eqri: (r, i1, i2, o) => (r[o] = r[i1] === i2 ? 1 : 0),
  eqrr: (r, i1, i2, o) => (r[o] = r[i1] === r[i2] ? 1 : 0),
};
const numbers = arr => arr.map(Number);

// for every sample, the opcode number and the names of all the operations
// that turn its "before" registers into its "after" registers
function parseSamples(input) {
  let samples = input.split("\n\n\n\n")[0].split("\n\n");
  return samples.map(sample => {
    let [before, instruction, after] = sample.split("\n");
    let registers = line => numbers(line.match(/\d+/g));
    let [opcode, ...params] = numbers(instruction.split(" "));
    let options = Object.keys(ops).filter(name => {
      let r = registers(before);
      ops[name](r, ...params);
      return r.join(",") === registers(after).join(",");
    });
    return { opcode, options };
  });
}

export function part1(input) {
  return parseSamples(input).filter(s => s.options.length >= 3).length;
}

export function part2(input) {
  // names[opcode] holds the operations the opcode might be: start with all of
  // them and keep only those that are consistent with every sample
  let names = Object.keys(ops).map(() => Object.keys(ops));
  parseSamples(input).forEach(({ opcode, options }) => {
    names[opcode] = names[opcode].filter(x => options.includes(x));
  });
  // an opcode with a single option left is known, so no other opcode can be it
  while (names.some(x => x.length > 1)) {
    let known = names.filter(x => x.length === 1).map(x => x[0]);
    names = names.map(x =>
      x.length > 1 ? x.filter(n => !known.includes(n)) : x,
    );
  }

  let program = input.split("\n\n\n\n")[1];
  let commands = program.split("\n").map(x => numbers(x.split(" ")));
  let r = [0, 0, 0, 0];
  commands.forEach(([opcode, ...params]) =>
    ops[names[opcode][0]](r, ...params),
  );
  return r[0];
}
