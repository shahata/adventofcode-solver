// x is either an integer or the name of a register
function value(state, x) {
  return x in state ? state[x] : +x;
}

const ops = {
  cpy: (src, register) => state => (state[register] = value(state, src)),
  inc: register => state => state[register]++,
  dec: register => state => state[register]--,
  jnz: (src, distance) => state =>
    (state.index += value(state, src) === 0 ? 0 : +distance - 1),
};

function toReducer(str) {
  let params = str.split(/\s+/);
  let cmd = ops[params.shift()](...params);
  return state => {
    cmd(state);
    state.index++;
  };
}

function run(commands, state) {
  while (commands.length > state.index) {
    commands[state.index](state);
  }
  return state;
}

export function part1(input) {
  let state = { a: 0, b: 0, c: 0, d: 0, index: 0 };
  return run(input.split("\n").map(toReducer), state).a;
}

export function part2(input) {
  let state = { a: 0, b: 0, c: 1, d: 0, index: 0 };
  return run(input.split("\n").map(toReducer), state).a;
}
