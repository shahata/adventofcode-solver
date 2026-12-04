function solve(input, steps, infinite) {
  let map = input.split("\n").map(line => line.split(""));
  let start;
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[0].length; x++) {
      if (map[y][x] === "S") start = { x, y };
    }
  }
  let height = map.length;
  let width = map[0].length;
  // too many steps to simulate, see below how the first few are extrapolated
  let max = steps > 5000 ? height * 2 + (steps % height) : steps;
  let isOpen = (x, y) => {
    if (infinite) {
      x = ((x % width) + width) % width;
      y = ((y % height) + height) % height;
    }
    return map[y]?.[x] !== undefined && map[y][x] !== "#";
  };

  // a plot reached after d steps can be reached again every 2 steps after
  // that, so it is enough to count how many plots are first reached per step
  let size = 2 * max + 1;
  let seen = new Uint8Array(size * size);
  let index = (x, y) => (y - start.y + max) * size + (x - start.x + max);
  seen[index(start.x, start.y)] = 1;
  let reachable = [1, 0]; // by parity of the step
  let t = [];
  let frontier = [[start.x, start.y]];
  for (let i = 1; i <= max; i++) {
    let next = [];
    for (let [x, y] of frontier) {
      for (let [nx, ny] of [
        [x - 1, y],
        [x + 1, y],
        [x, y - 1],
        [x, y + 1],
      ]) {
        if (seen[index(nx, ny)] || !isOpen(nx, ny)) continue;
        seen[index(nx, ny)] = 1;
        next.push([nx, ny]);
      }
    }
    frontier = next;
    reachable[i % 2] += frontier.length;
    if (i === steps) return reachable[i % 2];
    if (i % height === steps % height) t.push(reachable[i % 2]);
  }

  // the real input is a square with the start in its middle, and the row and
  // column of the start have no rocks, so every `height` steps the reachable
  // area grows by exactly one more ring of map copies. this means that the
  // result for steps = n * height + steps % height is quadratic in n, and
  // the first three values (t[0], t[1], t[2]) are enough to find it:
  //
  // 1. 0^2*a + 0*b + c = t[0]
  // 2. 1^2*a + 1*b + c = t[1]
  // 3. 2^2*a + 2*b + c = t[2]
  //
  // 1. 0 + 0 + c = t[0]
  // 2. a + b + c = t[1]
  // 3. 4a + 2b + c = t[2]
  //
  // 1. c = t[0]
  // 2. b = t[1] - c - a
  // 3. 4a + 2b = t[2] - c
  // 3. 2a + 2(t[1] - c) = t[2] - c
  // 3. 2a = t[2] - 2t[1] + c
  // 3. a = (t[2] + c)/2 - t[1]
  //
  // 3. a = (t[2] + t[0])/2 - t[1]
  // 2. b = t[1] - t[0] - a
  // 1. c = t[0]

  let a = (t[2] + t[0]) / 2 - t[1];
  let b = t[1] - t[0] - a;
  let c = t[0];
  let n = Math.floor(steps / height);
  return a * n * n + b * n + c;
}

export function part1(input, steps = 64) {
  return solve(input, steps, false);
}

export function part2(input, steps = 26501365) {
  return solve(input, steps, true);
}
