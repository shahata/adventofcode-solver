// hexes are placed on a regular grid using "doubled" coordinates: moving to
// the hex above/below changes y by 2, a diagonal move changes both x and y by 1
function step({ x, y }, direction) {
  let directions = {
    s: { x: x + 0, y: y - 2 },
    n: { x: x + 0, y: y + 2 },
    w: { x: x - 2, y: y + 0 },
    e: { x: x + 2, y: y + 0 },
    sw: { x: x - 1, y: y - 1 },
    se: { x: x + 1, y: y - 1 },
    nw: { x: x - 1, y: y + 1 },
    ne: { x: x + 1, y: y + 1 },
  };
  return directions[direction];
}

function parse(input) {
  return input.split(",").reduce(step, { x: 0, y: 0 });
}

function parse2(input) {
  return input.split(",").reduce(
    ({ furthest, point }, direction) => {
      return {
        furthest: Math.max(furthest, distance(step(point, direction))),
        point: step(point, direction),
      };
    },
    { furthest: 0, point: { x: 0, y: 0 } },
  );
}

// only diagonal steps change x, so we need |x| of them, and each one can also
// bring us 1 closer on the y axis. the rest of the y axis is covered by
// straight steps of 2 (if y is closer than x we just zigzag along the way)
function distance({ x, y }) {
  let diagonal = Math.abs(x);
  let straight = Math.max(0, Math.abs(y) - diagonal) / 2;
  return diagonal + straight;
}

export function part1(input) {
  return distance(parse(input));
}

export function part2(input) {
  return parse2(input).furthest;
}
