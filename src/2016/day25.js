const CLOCK_SIGNAL = "01".repeat(50);

const ops = {
  cpy: (src, register) => state =>
    (state[register] = state[src] === undefined ? +src : state[src]),
  inc: register => state => state[register]++,
  dec: register => state => state[register]--,
  jnz: (register, distance) => state => {
    if (
      (state[register] !== undefined && state[register] !== 0) ||
      (state[register] === undefined && register !== "0")
    ) {
      distance = state[distance] === undefined ? +distance : state[distance];
      state.index += distance - 1;
    }
  },
  out: register => state => {
    state.out += state[register];
    state.valid = CLOCK_SIGNAL.startsWith(state.out);
  },
};

function toReducer(str) {
  let params = str.split(/\s+/);
  let cmd = ops[params.shift()](...params);
  return state => {
    cmd(state);
    state.index++;
  };
}

// We can't wait forever, so the signal is considered a clock signal once its
// first 100 values are right. We stop as soon as a wrong value is transmitted.
function run(commands, state) {
  while (
    commands.length > state.index &&
    state.out.length < CLOCK_SIGNAL.length &&
    state.valid
  ) {
    commands[state.index](state);
  }
  return state;
}

export function part1(input) {
  let commands = input.split("\n").map(toReducer);
  let a = 1;
  while (
    run(commands, { a, b: 0, c: 0, d: 0, index: 0, out: "", valid: true })
      .out !== CLOCK_SIGNAL
  ) {
    a++;
  }
  return a;
}

export function part2() {
  return undefined;
}
