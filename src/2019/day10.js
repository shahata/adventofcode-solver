function parse(input) {
  let lines = input.split("\n").map(line => line.split(""));
  let asteroids = [];
  lines.forEach((line, y) => {
    line.forEach((point, x) => {
      if (point === "#") {
        asteroids.push({ x, y });
      }
    });
  });
  return asteroids;
}

// asteroids in the same direction hide each other, so the number of detected
// asteroids is the number of different angles in which there are asteroids.
// the chosen base is removed from the list of asteroids
function popBase(asteroids) {
  asteroids.forEach(base => {
    let angles = asteroids
      .filter(x => x !== base)
      .map(target => calcAngle(base, target));
    base.count = new Set(angles).size;
  });
  return asteroids.sort((a, b) => a.count - b.count).pop();
}

let calcAngle = (a, b) => (Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI;

export function part1(input) {
  return popBase(parse(input)).count;
}

export function part2(input) {
  let asteroids = parse(input);
  let base = popBase(asteroids);
  let angles = new Map();
  // the laser starts by pointing up (angle 0) and vaporizes one asteroid per
  // angle in each round, the closest one that is still there
  return asteroids
    .map(target => ({
      score: target.x * 100 + target.y,
      angle: (calcAngle(base, target) + 270) % 360,
      distance: Math.abs(base.y - target.y) + Math.abs(base.x - target.x),
    }))
    .sort((a, b) => a.distance - b.distance)
    .map(target => {
      angles.set(target.angle, (angles.get(target.angle) || 0) + 1);
      return { ...target, round: angles.get(target.angle) };
    })
    .sort((a, b) => a.round - b.round || a.angle - b.angle)[199].score;
}
