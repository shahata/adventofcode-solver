const dialSize = 100;

function parse(input) {
  return input.split("\n").map(line => {
    let [, direction, distance] = line.match(/(L|R)(\d+)/);
    return { step: direction === "L" ? -1 : 1, distance: +distance };
  });
}

export function part1(input) {
  let password = 0;
  let dial = 50;
  for (let { step, distance } of parse(input)) {
    dial = (dial + step * distance) % dialSize;
    if (dial < 0) dial += dialSize;
    if (dial === 0) password++;
  }
  return password;
}

export function part2(input) {
  let password = 0;
  let dial = 50;
  for (let { step, distance } of parse(input)) {
    // turn the dial one click at a time, counting every stop on 0
    for (let click = 0; click < distance; click++) {
      dial = (dial + step + dialSize) % dialSize;
      if (dial === 0) password++;
    }
  }
  return password;
}
