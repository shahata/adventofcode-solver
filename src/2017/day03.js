function solve1(destination) {
  // ring number `radius` around square 1 has 8 * radius squares, so it ends
  // (at its bottom right corner) with square 8 * (1 + 2 + ... + radius) + 1
  let radius = 0;
  let multiplier = 0;
  while (8 * multiplier + 1 < destination) {
    radius++;
    multiplier += radius;
  }
  let bottomRight = 8 * multiplier + 1;
  let bottomLeft = bottomRight - radius * 2;
  let topLeft = bottomLeft - radius * 2;
  let topRight = topLeft - radius * 2;
  let fromCorner = Math.min(
    Math.abs(topRight - destination),
    Math.abs(bottomLeft - destination),
  );
  // a corner is radius * 2 steps away from square 1, and every step from the
  // nearest corner towards the middle of the side saves one step
  return radius * 2 - Math.min(fromCorner, radius * 2 - fromCorner);
}

function toKey({ x, y }) {
  return `${x}-${y}`;
}

function next({ position: { x, y }, direction }) {
  let directions = {
    R: { x: x + 1, y },
    L: { x: x - 1, y },
    U: { x, y: y - 1 },
    D: { x, y: y + 1 },
  };
  return directions[direction];
}

function calc({ position, map }) {
  let { x, y } = position;
  return [
    map[toKey({ x: x - 1, y: y - 1 })] || 0,
    map[toKey({ x: x + 0, y: y - 1 })] || 0,
    map[toKey({ x: x + 1, y: y - 1 })] || 0,
    map[toKey({ x: x - 1, y: y + 0 })] || 0,
    map[toKey({ x: x + 1, y: y + 0 })] || 0,
    map[toKey({ x: x - 1, y: y + 1 })] || 0,
    map[toKey({ x: x + 0, y: y + 1 })] || 0,
    map[toKey({ x: x + 1, y: y + 1 })] || 0,
  ].reduce((sum, x) => sum + x);
}

// spiral: turn left as soon as the square to our left is free
function direction({ position, direction, map }) {
  let turnLeft = { R: "U", U: "L", L: "D", D: "R" };
  let left = turnLeft[direction];
  return map[toKey(next({ position, direction: left }))] ? direction : left;
}

function solve2(destination) {
  let state = {
    position: { x: 0, y: 0 },
    direction: "R",
    map: { [toKey({ x: 0, y: 0 })]: 1 },
  };
  let current = 1;
  while (current <= destination) {
    state.position = next(state);
    current = state.map[toKey(state.position)] = calc(state);
    state.direction = direction(state);
  }
  return current;
}

export function part1(input) {
  return solve1(+input);
}

export function part2(input) {
  return solve2(+input);
}
