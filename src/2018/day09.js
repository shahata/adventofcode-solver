function parse(input) {
  let [, players, lastMarble] = input
    .match(/(\d+) players; last marble is worth (\d+)/)
    .map(Number);
  return { players, lastMarble };
}

// The circle is a doubly linked list, which makes inserting and removing a
// marble anywhere a constant time operation. Since every marble is a unique
// number, next[m] and prev[m] hold the marbles clockwise and counter-clockwise
// of marble m (much faster than millions of linked objects).
function play(players, lastMarble) {
  let next = new Uint32Array(lastMarble + 1);
  let prev = new Uint32Array(lastMarble + 1);
  let score = new Array(players).fill(0);
  let current = 0;

  for (let marble = 1; marble <= lastMarble; marble++) {
    if (marble % 23 === 0) {
      let removed = current;
      for (let i = 0; i < 7; i++) removed = prev[removed];
      next[prev[removed]] = next[removed];
      prev[next[removed]] = prev[removed];
      // players take turns, so marble m is always played by player m % players
      score[marble % players] += marble + removed;
      current = next[removed];
    } else {
      let before = next[current];
      let after = next[before];
      next[before] = marble;
      prev[marble] = before;
      next[marble] = after;
      prev[after] = marble;
      current = marble;
    }
  }
  return Math.max(...score);
}

export function part1(input) {
  let { players, lastMarble } = parse(input);
  return play(players, lastMarble);
}

export function part2(input) {
  let { players, lastMarble } = parse(input);
  return play(players, lastMarble * 100);
}
