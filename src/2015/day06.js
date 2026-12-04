function parse(input) {
  return input
    .split("\n")
    .map(x => x.match(/^(.*) (\d+),(\d+) through (\d+),(\d+)$/))
    .map(x => ({
      action: x[1],
      start: { x: +x[2], y: +x[3] },
      end: { x: +x[4], y: +x[5] },
    }));
}

function countLights(input, operations) {
  let lights = new Array(1000).fill().map(() => new Array(1000).fill(0));
  for (let { action, start, end } of parse(input)) {
    let op = operations[action];
    for (let x = start.x; x <= end.x; x++) {
      for (let y = start.y; y <= end.y; y++) {
        lights[y][x] = op(lights[y][x]);
      }
    }
  }
  return lights.reduce((sum, row) => sum + row.reduce((sum, x) => sum + x), 0);
}

export function part1(input) {
  return countLights(input, {
    "turn on": () => 1,
    "turn off": () => 0,
    "toggle": val => (val === 0 ? 1 : 0),
  });
}

export function part2(input) {
  return countLights(input, {
    "turn on": val => val + 1,
    "turn off": val => Math.max(val - 1, 0),
    "toggle": val => val + 2,
  });
}
