// water can rest on clay and on water that has already settled
function isSupported(pit, x, y) {
  let below = pit[y + 1]?.[x];
  return below === "#" || below === "~";
}

// follows the water sideways from x until it hits clay (blocked)
// or reaches a square with nothing to hold it (where it falls down)
function spread(pit, x, y, direction) {
  while (pit[y][x + direction] !== "#" && isSupported(pit, x, y)) {
    x += direction;
  }
  return { x, blocked: isSupported(pit, x, y) };
}

// water enters the square at x,y from above
function flow(pit, x, y) {
  if (pit[y][x] !== ".") return; // water was already here
  while (pit[y + 1]?.[x] === ".") {
    pit[y][x] = "|";
    y++;
  }
  pit[y][x] = "|";
  // fell off the bottom or joined water that is already flowing
  if (!isSupported(pit, x, y)) return;

  // the water landed on something: it spreads to both sides. as long as it is
  // blocked by clay on both sides it settles and the level rises by one row
  // (up to the top of the pit, rows above it are not counted anyway)
  while (y >= 0) {
    let left = spread(pit, x, y, -1);
    let right = spread(pit, x, y, +1);
    let settles = left.blocked && right.blocked;
    for (let i = left.x; i <= right.x; i++) {
      pit[y][i] = settles ? "~" : "|";
    }
    if (!settles) {
      if (!left.blocked) flow(pit, left.x, y + 1);
      if (!right.blocked) flow(pit, right.x, y + 1);
      return;
    }
    y--;
  }
}

function count(pit, type) {
  return pit.reduce((sum, row) => sum + row.filter(x => x === type).length, 0);
}

// the pit after all the water has flowed, without the extra row on top
function fill(input) {
  let base = { x: Infinity, y: Infinity };
  let end = { x: -Infinity, y: -Infinity };
  let lines = input.split("\n").map(x => {
    let result = x.match(/^([xy])=(\d+), ([xy])=(\d+)\.\.(\d+)$/);
    let [, axis, num, rangeAxis, from, to] = result;
    return { axis, num: +num, rangeAxis, from: +from, to: +to };
  });
  lines.forEach(line => {
    base[line.axis] = Math.min(base[line.axis], line.num);
    base[line.rangeAxis] = Math.min(base[line.rangeAxis], line.from);
    end[line.axis] = Math.max(end[line.axis], line.num);
    end[line.rangeAxis] = Math.max(end[line.rangeAxis], line.to);
  });
  // leave room for water to flow down along the outermost veins of clay
  base.x--;
  end.x++;
  // one more row on top, for water that overflows clay that starts at the
  // smallest y (this row is not counted)
  base.y--;
  let pit = new Array(end.y - base.y + 1)
    .fill()
    .map(() => new Array(end.x - base.x + 1).fill("."));
  lines.forEach(line => {
    if (line.rangeAxis === "x") {
      for (let x = line.from; x <= line.to; x++) {
        pit[line.num - base.y][x - base.x] = "#";
      }
    } else {
      for (let y = line.from; y <= line.to; y++) {
        pit[y - base.y][line.num - base.x] = "#";
      }
    }
  });
  flow(pit, 500 - base.x, 0);
  return pit.slice(1);
}

export function part1(input) {
  let pit = fill(input);
  return count(pit, "|") + count(pit, "~");
}

export function part2(input) {
  return count(fill(input), "~");
}
