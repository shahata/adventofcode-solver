// A cuboid is { x: [from, to], y: [from, to], z: [from, to] } where "to" is
// exclusive, so the cuboids x=1..2 and x=3..4 touch but do not overlap.
function overlaps(a, b) {
  return (
    a.x[0] < b.x[1] &&
    a.x[1] > b.x[0] &&
    a.y[0] < b.y[1] &&
    a.y[1] > b.y[0] &&
    a.z[0] < b.z[1] &&
    a.z[1] > b.z[0]
  );
}

// Returns what is left of cuboid a after removing cuboid b, as a list of
// cuboids. We slice a along the faces of b that pass through it (up to 27
// pieces) and drop the piece that is inside b.
function subtract(a, b) {
  let points = (d1, d2) => {
    let p = d2.filter(x => x > d1[0] && x < d1[1]);
    return [d1[0], ...p, d1[1]];
  };
  let xPoints = points(a.x, b.x);
  let yPoints = points(a.y, b.y);
  let zPoints = points(a.z, b.z);

  let pieces = [];
  for (let i = 0; i < xPoints.length - 1; i++) {
    for (let j = 0; j < yPoints.length - 1; j++) {
      for (let k = 0; k < zPoints.length - 1; k++) {
        pieces.push({
          x: xPoints.slice(i, i + 2),
          y: yPoints.slice(j, j + 2),
          z: zPoints.slice(k, k + 2),
        });
      }
    }
  }
  return pieces.filter(piece => !overlaps(piece, b));
}

// Returns a list of cuboids that do not overlap each other and together
// cover exactly the cubes that are on after all the reboot steps.
function litCuboids(input) {
  let steps = input.split("\n").map(line => {
    let [operation, rest] = line.split(" ");
    let [x, y, z] = rest
      .split(",")
      .map(x => x.slice(2).split("..").map(Number));
    return {
      operation,
      x: [x[0], x[1] + 1],
      y: [y[0], y[1] + 1],
      z: [z[0], z[1] + 1],
    };
  });

  let cuboids = [];
  for (let step of steps) {
    // both on and off first clear the area of the step, so nothing overlaps
    cuboids = cuboids.flatMap(cuboid =>
      overlaps(cuboid, step) ? subtract(cuboid, step) : [cuboid],
    );
    if (step.operation === "on") cuboids.push(step);
  }
  return cuboids;
}

function volume(cuboids) {
  let total = 0;
  for (let { x, y, z } of cuboids) {
    total += (x[1] - x[0]) * (y[1] - y[0]) * (z[1] - z[0]);
  }
  return total;
}

export function part1(input) {
  // the cubes that are on inside the initialization area are the ones that
  // would turn off if we added a step that turns that whole area off
  let all = litCuboids(input);
  let outside = litCuboids(`${input}\noff x=-50..50,y=-50..50,z=-50..50`);
  return volume(all) - volume(outside);
}

export function part2(input) {
  return volume(litCuboids(input));
}
