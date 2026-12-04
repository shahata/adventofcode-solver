function distance(a, b) {
  return a.reduce((sum, x, i) => sum + Math.abs(x - b[i]), 0);
}

export function part1(input) {
  let constellations = 0;
  let lines = input.split("\n");
  let points = lines.map(line => line.split(",").map(Number));
  // take a point and collect its whole constellation: all the remaining
  // points that are near it, then all those near them and so on
  while (points.length > 0) {
    let queue = [points.pop()];
    while (queue.length > 0) {
      let p = queue.pop();
      queue.push(...points.filter(q => distance(p, q) <= 3));
      points = points.filter(q => distance(p, q) > 3);
    }
    constellations++;
  }
  return constellations;
}

export function part2() {
  return undefined;
}
