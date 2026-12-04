// Every instruction is translated to a line of javascript: a `case` in a
// switch on the instruction pointer (see `run`), with the registers as local
// variables r0..r5. `l` is the line number of the instruction.
const ops = {
  addr: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} + r${i2}; break;`,
  addi: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} + ${i2}; break;`,
  mulr: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} * r${i2}; break;`,
  muli: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} * ${i2}; break;`,
  banr: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} & r${i2}; break;`,
  bani: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} & ${i2}; break;`,
  borr: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} | r${i2}; break;`,
  bori: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} | ${i2}; break;`,
  setr: (l, i1, i2, o) => `case ${l}: r${o} = r${i1}; break;`,
  seti: (l, i1, i2, o) => `case ${l}: r${o} = ${i1}; break;`,
  gtir: (l, i1, i2, o) => `case ${l}: r${o} = ${i1} > r${i2} ? 1 : 0; break;`,
  gtri: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} > ${i2} ? 1 : 0; break;`,
  gtrr: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} > r${i2} ? 1 : 0; break;`,
  eqir: (l, i1, i2, o) => `case ${l}: r${o} = ${i1} === r${i2} ? 1 : 0; break;`,
  eqri: (l, i1, i2, o) => `case ${l}: r${o} = r${i1} === ${i2} ? 1 : 0; break;`,
  // The program uses register 0 in one place only: an eqrr that compares it
  // to another register, and the program halts if they are equal. Instead of
  // register 0 we use there whatever the callback `cb` returns when it is
  // given the value of that other register.
  eqrr: (l, i1, i2, o) => {
    if (i1 === "0") {
      return `case ${l}: r${o} = cb(r${i2}) === r${i2} ? 1 : 0; break;`;
    } else if (i2 === "0") {
      return `case ${l}: r${o} = r${i1} === cb(r${i1}) ? 1 : 0; break;`;
    } else {
      return `case ${l}: r${o} = r${i1} === r${i2} ? 1 : 0; break;`;
    }
  },
};

function run(input, tap) {
  let lines = input.split("\n");
  let ip = +lines.shift().split(" ").pop();
  let commands = lines.map((x, i) => {
    let [op, ...params] = x.split(" ");
    return ops[op](i, ...params);
  });
  // Running the program as is takes a few seconds, almost all of them spent
  // in one loop that divides a register by 256 by counting up:
  //   seti 0 _ c       c = 0
  //   addi c 1 t       t = c + 1
  //   muli t 256 t     t = t * 256
  //   gtrr t n t       t > n ? we are done : try again with c + 1
  //   (5 more instructions that do the jumps and c = c + 1)
  // so we replace the first instruction of this loop with code that puts the
  // result in c and jumps straight to the instruction after the loop
  let mul = lines.findIndex(x => /^muli \d+ 256 /.test(x));
  let [, c] = lines[mul - 1].split(" ");
  let [, , n] = lines[mul + 1].split(" ");
  let [start, end] = [mul - 2, mul + 6];
  commands[start] =
    `case ${start}: r${c} = Math.floor(r${n} / 256); r${ip} = ${end}; break;`;
  let exec = new Function(
    "cb",
    `
    let r0 = 0, r1 = 0, r2 = 0, r3 = 0, r4 = 0, r5 = 0;
    while (true) {
      switch (r${ip}) {
        ${commands.join("\n")}
        default: return null;
      }
      r${ip}++;
    }`,
  );
  return exec(tap);
}

// the first value that register 0 is compared to halts the program soonest
export function part1(input) {
  let result;
  run(input, r => (result = r));
  return result;
}

// Each value register 0 is compared to is calculated from the previous one,
// so once a value repeats they all repeat (and we halt the program). The last
// new value before that is the one that halts after the most instructions.
export function part2(input) {
  let prev;
  let all = new Set();
  run(input, r => {
    if (all.has(r)) return r;
    all.add(r);
    prev = r;
  });
  return prev;
}
