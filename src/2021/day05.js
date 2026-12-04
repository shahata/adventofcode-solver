function parse(input) {
  return input.split("\n").map(line => {
    let [from, to] = line.split(" -> ").map(x => x.split(",").map(Number));
    return { from, to };
  });
}

function direction(a, b) {
  return a === b ? 0 : a < b ? 1 : -1;
}

export function part1(input, diagonal = false) {
  let lines = parse(input);
  let size = Math.max(...lines.flatMap(line => [...line.from, ...line.to])) + 1;
  // how many lines cover each point, as a flat grid indexed by y * size + x
  // (much faster than an object with a key for every point)
  let points = new Uint16Array(size * size);
  for (let line of lines) {
    let [x, y] = line.from;
    let xDirection = direction(x, line.to[0]);
    let yDirection = direction(y, line.to[1]);
    if (diagonal || xDirection === 0 || yDirection === 0) {
      while (x !== line.to[0] || y !== line.to[1]) {
        points[y * size + x]++;
        x += xDirection;
        y += yDirection;
      }
      points[y * size + x]++;
    }
  }
  return points.filter(count => count > 1).length;
}

export function part2(input) {
  return part1(input, true);
}
