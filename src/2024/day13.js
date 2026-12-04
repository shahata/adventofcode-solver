// Given equations:
// px = a * ax + b * bx
// py = a * ay + b * by
//
// Solve for a and b:
// 1) Multiply first equation by by: px * by = a * ax * by + b * bx * by
// 2) Multiply second equation by bx: py * bx = a * ay * bx + b * by * bx
// 3) Subtract equations: px * by - py * bx = a * (ax * by - ay * bx)
// 4) Therefore: a = (px * by - py * bx) / (ax * by - ay * bx)
// 5) Substitute back to get b: b = (px - a * ax) / bx
//
// So there is exactly one solution, no need to look for the cheapest one, but
// the prize can be won only if both a and b are whole, non negative numbers.
// (This assumes the two buttons never move the claw in the exact same
// direction, which would make the divisor in step 4 zero.)

function solve({ ax, ay, bx, by, px, py }) {
  let a = (px * by - py * bx) / (ax * by - ay * bx);
  let b = (px - a * ax) / bx;
  if (!Number.isInteger(a) || !Number.isInteger(b)) return 0;
  if (a < 0 || b < 0) return 0;
  return a * 3 + b;
}

function parse(input) {
  return input.split("\n\n").map(group => {
    let [a, b, prize] = group.split("\n");
    let [, ax, ay] = a.match(/X\+(\d+), Y\+(\d+)/);
    let [, bx, by] = b.match(/X\+(\d+), Y\+(\d+)/);
    let [, px, py] = prize.match(/X=(\d+), Y=(\d+)/);
    return { ax: +ax, ay: +ay, bx: +bx, by: +by, px: +px, py: +py };
  });
}

export function part1(input) {
  let machines = parse(input);
  return machines.map(solve).reduce((a, b) => a + b, 0);
}

export function part2(input) {
  let far = 10000000000000;
  let machines = parse(input);
  machines = machines.map(m => ({ ...m, px: m.px + far, py: m.py + far }));
  return machines.map(solve).reduce((a, b) => a + b, 0);
}
