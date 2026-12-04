// a parameter is either a number or the name of a register (which starts at 0)
export function getter(state, p) {
  if (typeof p === "string") {
    if (state[p] === undefined) {
      state[p] = 0;
    }
    return state[p];
  } else {
    return p;
  }
}

// every instruction becomes a function that updates the state, which holds the
// registers by name next to the `instruction` pointer. jumps subtract 1 since
// the pointer advances after every instruction. `ops2` adds or overrides
// instructions and `debug` is called with the name of every executed one
export function parse(input, ops2 = {}, debug = undefined) {
  const ops = {
    snd: p1 => state => (state.sound = getter(state, p1)),
    set: (p1, p2) => state => (state[p1] = getter(state, p2)),
    add: (p1, p2) => state =>
      (state[p1] = getter(state, p1) + getter(state, p2)),
    mul: (p1, p2) => state =>
      (state[p1] = getter(state, p1) * getter(state, p2)),
    mod: (p1, p2) => state =>
      (state[p1] = getter(state, p1) % getter(state, p2)),
    rcv: p1 => state =>
      getter(state, p1) !== 0 ? (state.recovered = state.sound) : null,
    jgz: (p1, p2) => state =>
      getter(state, p1) > 0
        ? (state.instruction += getter(state, p2) - 1)
        : null,
    ...ops2,
  };

  return input.split("\n").map(str => {
    let [cmd, p1Str, p2Str] = str.split(" ");
    let p1 = p1Str.match(/^-?\d+$/) ? +p1Str : p1Str;
    let p2 = p2Str && p2Str.match(/^-?\d+$/) ? +p2Str : p2Str;
    return state => (!debug || debug(cmd)) && ops[cmd](p1, p2)(state);
  });
}

function parse2(input) {
  return parse(input, {
    snd: p1 => state => {
      state.send.push(getter(state, p1));
      state.sent++;
    },
    rcv: p1 => state => {
      if (state.queue.length > 0) {
        state[p1] = state.queue.shift();
      } else {
        state.waiting = true;
      }
    },
  });
}

export function part1(input) {
  let commands = parse(input);
  let state = { instruction: 0 };
  while (state.instruction < commands.length && !state.recovered) {
    commands[state.instruction](state);
    state.instruction++;
  }
  return state.recovered;
}

// runs until the program terminates or has to wait for a value,
// returns the number of instructions that were executed
function execute(commands, state) {
  let run = 0;
  state.waiting = false;
  while (state.instruction < commands.length) {
    commands[state.instruction](state);
    if (state.waiting) break; // the same rcv is retried next time
    state.instruction++;
    run++;
  }
  return run;
}

export function part2(input) {
  let commands = parse2(input);
  let state0 = { instruction: 0, queue: [], sent: 0, p: 0 };
  let state1 = { instruction: 0, queue: [], sent: 0, p: 1 };
  state0.send = state1.queue;
  state1.send = state0.queue;

  // take turns until neither program can make progress (deadlock or done)
  let running = true;
  while (running) {
    running = execute(commands, state0) > 0 || execute(commands, state1) > 0;
  }
  return state1.sent;
}
