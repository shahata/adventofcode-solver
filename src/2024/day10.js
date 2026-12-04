// For the score every position is walked only once, so each reachable 9 is
// counted once. For the rating positions are walked again for every trail
// that reaches them, so each 9 is counted once per distinct trail.
export function part1(input, rating = false) {
  let sum = 0;
  let map = input.split("\n").map(line => line.split(""));
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] === "0") {
        let queue = [{ x, y }];
        let visited = new Set();
        while (queue.length > 0) {
          let { x, y } = queue.shift();
          if (map[y][x] === "9") {
            sum++;
            continue;
          }
          let neighbors = [
            { x: x - 1, y },
            { x: x + 1, y },
            { x, y: y - 1 },
            { x, y: y + 1 },
          ].filter(p => +map[p.y]?.[p.x] === +map[y][x] + 1);
          neighbors.forEach(p => {
            if (rating || !visited.has(`${p.x},${p.y}`)) {
              visited.add(`${p.x},${p.y}`);
              queue.push(p);
            }
          });
        }
      }
    }
  }
  return sum;
}

export function part2(input) {
  return part1(input, true);
}
