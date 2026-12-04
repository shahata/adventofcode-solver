// returns the highest point of the trajectory, or undefined if it misses
function shoot(xVelocity, yVelocity, xRange, yRange) {
  let x = 0;
  let y = 0;
  let maxY = 0;
  // the probe never goes back left or up once it is falling, so it missed as
  // soon as it is to the right of the target or below it
  while (x <= xRange[1] && y >= yRange[0]) {
    if (x >= xRange[0] && y <= yRange[1]) return maxY;
    x += xVelocity;
    y += yVelocity;
    maxY = Math.max(maxY, y);
    xVelocity = Math.max(0, xVelocity - 1);
    yVelocity--;
  }
}

// Assumes the target is to the right of the start and below it, which is the
// case for all puzzle inputs.
function calculate(input) {
  let [xRange, yRange] = input
    .split(", ")
    .map(x => x.split("=").pop().split("..").map(Number));
  let deepY = Math.min(...yRange);
  let farX = Math.max(...xRange);
  let results = [];
  // Any faster than this and the first step already overshoots the target:
  // to the right when xVelocity > farX, below when yVelocity < deepY. A probe
  // shot up at yVelocity comes back down through y=0 and its next step is
  // yVelocity + 1 down, so shooting up faster than -deepY overshoots as well.
  for (let xVelocity = 0; xVelocity <= farX; xVelocity++) {
    for (let yVelocity = deepY; yVelocity <= Math.abs(deepY); yVelocity++) {
      let maxY = shoot(xVelocity, yVelocity, xRange, yRange);
      if (maxY !== undefined) results.push(maxY);
    }
  }
  return results;
}

export function part1(input) {
  return Math.max(...calculate(input));
}

export function part2(input) {
  return calculate(input).length;
}
