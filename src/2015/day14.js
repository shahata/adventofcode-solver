function parse(input) {
  return input
    .split("\n")
    .map(x => x.match(/fly (\d+) km\/s .* (\d+) sec.* rest .* (\d+) sec/))
    .map(([, speed, fly, rest]) => ({
      speed: +speed,
      fly: +fly,
      rest: +rest,
      distance: 0,
      points: 0,
    }));
}

function run(race, seconds) {
  for (let i = 0; i < seconds; i++) {
    race.forEach(x => {
      let flying = i % (x.fly + x.rest) < x.fly;
      if (flying) x.distance += x.speed;
    });

    // every reindeer tied for the lead gets a point
    let lead = Math.max(...race.map(x => x.distance));
    race.filter(x => x.distance === lead).forEach(x => x.points++);
  }
  return race;
}

export function part1(input, seconds = 2503) {
  let race = run(parse(input), seconds);
  return Math.max(...race.map(x => x.distance));
}

export function part2(input, seconds = 2503) {
  let race = run(parse(input), seconds);
  return Math.max(...race.map(x => x.points));
}
