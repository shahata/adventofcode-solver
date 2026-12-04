export function part1(input) {
  let sea = input.split("\n").map(line => line.split(""));
  let moved = true;
  let steps = 0;
  while (moved) {
    moved = false;
    steps++;
    // the east facing herd moves first, into places that are empty right now
    let next = sea.map(line => line.map(() => "."));
    sea.forEach((line, y) => {
      line.forEach((c, x) => {
        if (c === ">") {
          let n = (x + 1) % line.length;
          if (sea[y][n] === ".") {
            next[y][n] = c;
            moved = true;
          } else {
            next[y][x] = c;
          }
        }
      });
    });
    // then the south facing herd moves, into places that had no south facing
    // sea cucumber and that are empty after the east facing herd moved
    sea.forEach((line, y) => {
      line.forEach((c, x) => {
        if (c === "v") {
          let n = (y + 1) % sea.length;
          if (sea[n][x] !== c && next[n][x] === ".") {
            next[n][x] = c;
            moved = true;
          } else {
            next[y][x] = c;
          }
        }
      });
    });
    sea = next;
  }
  return steps;
}

export function part2() {
  return undefined;
}
