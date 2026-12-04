let directions = [
  ({ x, y }) => ({ y: y - 1, x: x - 1 }),
  ({ x, y }) => ({ y: y - 1, x: x }),
  ({ x, y }) => ({ y: y - 1, x: x + 1 }),
  ({ x, y }) => ({ y: y, x: x - 1 }),
  ({ x, y }) => ({ y: y, x: x + 1 }),
  ({ x, y }) => ({ y: y + 1, x: x - 1 }),
  ({ x, y }) => ({ y: y + 1, x: x }),
  ({ x, y }) => ({ y: y + 1, x: x + 1 }),
];

// the adjacent seats (or the first seat seen in each direction if far)
function neighbors(seats, current, far) {
  return directions
    .map(direction => {
      let point = current;
      do {
        point = direction(point);
      } while (far && seats[point.y] && seats[point.y][point.x] === ".");
      return point;
    })
    .filter(point => seats[point.y] && seats[point.y][point.x]);
}

function life(input, count, far) {
  let seats = input.split("\n").map(x => x.split(""));
  // floor never changes, so the neighbors of each seat are always the same
  let neighborsOf = seats.map((line, y) =>
    line.map((seat, x) => neighbors(seats, { x, y }, far)),
  );
  let occupied = 0;
  let prev;
  do {
    seats = seats.map((line, y) =>
      line.map((seat, x) => {
        if (seat !== ".") {
          let n = neighborsOf[y][x].filter(p => seats[p.y][p.x] === "#").length;
          if (seat === "L" && n === 0) return "#";
          if (seat === "#" && n >= count) return "L";
        }
        return seat;
      }),
    );
    // same number of occupied seats as before means no seat has changed
    prev = occupied;
    occupied = seats
      .map(line => line.map(x => (x === "#" ? 1 : 0)).reduce((a, b) => a + b))
      .reduce((a, b) => a + b);
  } while (occupied !== prev);
  return occupied;
}

export function part1(input) {
  return life(input, 4, false);
}

export function part2(input) {
  return life(input, 5, true);
}
