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

// Almost all the time is spent in loops like this one, which add `b` to `a`
// one `inc` at a time, so they are replaced with a single addition:
//   inc a
//   dec b
//   jnz b -2
function compile(input) {
  let lines = input.split("\n");
  let commands = lines.map(toReducer);
  lines.forEach((line, i) => {
    let loop = lines.slice(i, i + 3).join(" ");
    let match = loop.match(/^inc (\w) dec (\w) jnz \2 -2$/);
    if (match) {
      let [, target, counter] = match;
      commands[i] = state => {
        state[target] += state[counter];
        state[counter] = 0;
        state.index += 3;
      };
    }
  });
  return commands;
}

function run(commands, state) {
  while (commands.length > state.index) {
    commands[state.index](state);
  }
  return state;
}

export function part1(input) {
  let state = { a: 0, b: 0, c: 0, d: 0, index: 0 };
  return run(compile(input), state).a;
}

export function part2(input) {
  let state = { a: 0, b: 0, c: 1, d: 0, index: 0 };
  return run(compile(input), state).a;
}
