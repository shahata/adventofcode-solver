function parse(input) {
  return input.split("\n").map(line => +line.split(": ")[1]);
}

// spaces are 1 to 10 and wrap around
function move(position, steps) {
  return ((position + steps - 1) % 10) + 1;
}

export function part1(input) {
  let positions = parse(input);
  let scores = [0, 0];
  let rolls = 0;
  let roll = () => (rolls++ % 100) + 1;
  let player = 0;
  while (scores[0] < 1000 && scores[1] < 1000) {
    positions[player] = move(positions[player], roll() + roll() + roll());
    scores[player] += positions[player];
    player = 1 - player;
  }
  return Math.min(...scores) * rolls;
}

// in how many universes do three rolls of the quantum die add up to each sum
const universes = { 3: 1, 4: 3, 5: 6, 6: 7, 7: 6, 8: 3, 9: 1 };

// Returns in how many universes each player wins: [the player whose turn it
// is, the other player]. There are not that many different states (positions
// and scores of both players) and many universes get to the same state, so we
// remember the result for each state.
function play(currPlayer, prevPlayer, memory = new Map()) {
  if (prevPlayer.score >= 21) return [0, 1];

  let key = JSON.stringify([currPlayer, prevPlayer]);
  let result = memory.get(key);
  if (result) return result;

  let wins = [0, 0];
  for (let sum in universes) {
    let position = move(currPlayer.position, +sum);
    let next = play(
      prevPlayer,
      { position, score: currPlayer.score + position },
      memory,
    );
    // the players switch roles for the next turn
    wins[0] += next[1] * universes[sum];
    wins[1] += next[0] * universes[sum];
  }

  memory.set(key, wins);
  return wins;
}

export function part2(input) {
  let wins = play(...parse(input).map(p => ({ position: p, score: 0 })));
  return Math.max(...wins);
}
