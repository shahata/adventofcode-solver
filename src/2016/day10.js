// runs the factory and returns the outputs. onPair (if given) is called
// whenever a bot holds two chips, with the bot and its low and high chips
function run(input, onPair = undefined) {
  function assign(state, dest, index, value) {
    state[dest] = {
      ...state[dest],
      [index]: (state[dest][index] || []).concat(value).sort((a, b) => a - b),
    };
    if (dest === "bots" && state[dest][index].length === 2) {
      onPair?.(index, state[dest][index][0], state[dest][index][1]);
    }
    return state;
  }

  // every instruction becomes a function which gives away the chips of its
  // bot once it holds two of them, and tells whether it did so
  function parse(line) {
    let match = line.match(
      /^bot (\d+) gives low to (bot|output) (\d+) and high to (bot|output) (\d+)$/,
    );
    let [, bot, lowDest, lowIndex, highDest, highIndex] = match;
    return state => {
      if (state.bots[bot] && state.bots[bot].length === 2) {
        state = assign(state, `${lowDest}s`, +lowIndex, state.bots[bot][0]);
        state = assign(state, `${highDest}s`, +highIndex, state.bots[bot][1]);
        delete state.bots[bot];
        return true;
      }
    };
  }

  function init(lines) {
    return lines.reduce(
      (state, line) => {
        let [, value, bot] = line.match(/^value (\d+) goes to bot (\d+)$/);
        return assign(state, "bots", +bot, +value);
      },
      { bots: {}, outputs: {} },
    );
  }

  let lines = input.split("\n");
  let state = init(lines.filter(x => x.startsWith("value")));
  let instructions = lines.filter(x => x.startsWith("bot")).map(parse);
  // keep going as long as some bot can proceed
  while (instructions.some(update => update(state))) {
    /**/
  }

  return state.outputs;
}

export function part1(input, low = 17, high = 61) {
  let found;
  run(input, (bot, a, b) => {
    if (a === low && b === high) found = bot;
  });
  return found;
}

export function part2(input) {
  let outputs = run(input);
  return outputs[0][0] * outputs[1][0] * outputs[2][0];
}
