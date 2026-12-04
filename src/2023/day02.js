function parse(input) {
  let lines = input.split("\n");
  return lines.map(line => {
    let [game, ...rounds] = line.split(/[:;] /);
    game = +game.split(" ")[1];
    rounds = rounds.map(round => {
      return round.split(", ").map(d => {
        let [count, color] = d.split(" ");
        return { count: +count, color };
      });
    });
    return { game, rounds };
  });
}

export function part1(input) {
  let games = parse(input);
  let limits = { red: 12, green: 13, blue: 14 };
  let good = games.filter(({ rounds }) =>
    rounds.flat().every(({ color, count }) => count <= limits[color]),
  );
  return good.reduce((acc, { game }) => acc + game, 0);
}

export function part2(input) {
  let games = parse(input);
  let powers = games.map(({ rounds }) => {
    // the fewest cubes needed of each color is the most that was ever shown
    let max = ["red", "green", "blue"].map(c => {
      let counts = rounds.flat().filter(({ color }) => color === c);
      return Math.max(...counts.map(({ count }) => count), 0);
    });
    return max[0] * max[1] * max[2];
  });
  return powers.reduce((acc, power) => acc + power, 0);
}
