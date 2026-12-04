// the winner of a round is the player with the higher card
function check1(players, cards) {
  return cards.indexOf(Math.max(...cards));
}

// the winner of a round is the winner of a sub-game, when both players have
// enough cards to play one
function check2(players, cards) {
  if (players.every((x, i) => x.length >= cards[i])) {
    let copies = players.map((p, i) => p.slice(0, cards[i]));
    // shortcut that saves playing most of the sub-games: all cards are
    // different, so the highest card of a sub-game is at least the number
    // of cards in it. this means it never starts another sub-game and wins
    // every round it is played in, so if player 1 holds it they never run
    // out of cards and must win (at worst by the repeated round rule)
    let highest = copies.map(p => Math.max(...p));
    if (highest[0] > highest[1]) {
      return 0;
    }
    let results = subGame(copies, check2);
    return results.findIndex(x => x > 0);
  } else {
    return check1(players, cards);
  }
}

function score(p) {
  return p.map((x, i) => x * (p.length - i)).reduce((a, b) => a + b, 0);
}

// plays a game and returns the score of each player (0 for the one who lost)
function subGame(players, check) {
  let visited = new Set();
  while (players.filter(x => x.length > 0).length > 1) {
    let serialized = players.map(p => p.join(",")).join("#");
    if (visited.has(serialized)) {
      return players.map((p, i) => (i === 0 ? score(p) : 0));
    }
    visited.add(serialized);

    let cards = players.map(player => player.shift() || 0);
    let winner = check(players, cards);
    players[winner] = players[winner]
      .concat(cards.splice(winner, 1))
      .concat(cards);
  }
  return players.map(p => score(p));
}

function parse(input) {
  return input
    .split("\n\n")
    .map(player => player.split("\n").slice(1).map(Number));
}

export function part1(input) {
  let players = parse(input);
  let results = subGame(players, check1);
  return results.reduce((a, b) => a + b, 0);
}

export function part2(input) {
  let players = parse(input);
  let results = subGame(players, check2);
  return results.reduce((a, b) => a + b, 0);
}
