export function part1(input, add = 1) {
  let map = input.split("\n").map(line => line.split(""));
  let galaxies = map
    .flatMap((row, y) => row.map((cell, x) => ({ cell, x, y })))
    .filter(({ cell }) => cell === "#");
  // every empty row pushes the galaxies below it `add` rows down. ydiff is how
  // far the rows we get to were already pushed down by the empty rows above
  let ydiff = 0;
  for (let y = 0; y < map.length; y++) {
    if (map[y].every(c => c === ".")) {
      galaxies = galaxies.map(c => ({
        ...c,
        y: c.y > y + ydiff ? c.y + add : c.y,
      }));
      ydiff += add;
    }
  }
  // same for empty columns and the galaxies to their right
  let xdiff = 0;
  for (let x = 0; x < map[0].length; x++) {
    if (map.every(row => row[x] === ".")) {
      galaxies = galaxies.map(c => ({
        ...c,
        x: c.x > x + xdiff ? c.x + add : c.x,
      }));
      xdiff += add;
    }
  }
  let distances = galaxies.map((a, i) =>
    galaxies
      .slice(i + 1)
      .reduce((acc, b) => acc + Math.abs(a.x - b.x) + Math.abs(a.y - b.y), 0),
  );
  return distances.reduce((a, b) => a + b);
}

// an empty row/column becomes 1000000 of them, which is 999999 more
export function part2(input) {
  return part1(input, 999999);
}
