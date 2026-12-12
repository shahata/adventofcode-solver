const sides = {
  top: { dy: -1, dx: 0, facing: "bottom" },
  bottom: { dy: 1, dx: 0, facing: "top" },
  left: { dy: 0, dx: -1, facing: "right" },
  right: { dy: 0, dx: 1, facing: "left" },
};

// steps from a door of a mundane room to each of its other doors
function distances(mundane, start) {
  let queue = [{ ...start, distance: 0 }];
  let visited = new Set([`${start.y},${start.x}`]);
  let result = {};
  while (queue.length > 0) {
    let { y, x, distance } = queue.shift();
    for (let { dy, dx } of Object.values(sides)) {
      let ny = y + dy;
      let nx = x + dx;
      if (mundane[ny]?.[nx] === ".") {
        let key = `${ny},${nx}`;
        if (visited.has(key)) continue;
        visited.add(key);
        if (nx === 0) {
          result.left = distance + 1;
          continue;
        } else if (nx === mundane[0].length - 1) {
          result.right = distance + 1;
          continue;
        } else if (ny === 0) {
          result.top = distance + 1;
          continue;
        } else if (ny === mundane.length - 1) {
          result.bottom = distance + 1;
          continue;
        }
        queue.push({ y: ny, x: nx, distance: distance + 1 });
      }
    }
  }
  return result;
}

function parseMundane(mundane) {
  let last = mundane.length - 1;
  return {
    top: distances(mundane, { y: 0, x: mundane[0].indexOf(".") }),
    bottom: distances(mundane, { y: last, x: mundane[last].indexOf(".") }),
    left: distances(mundane, {
      y: mundane.findIndex(row => row[0] === "."),
      x: 0,
    }),
    right: distances(mundane, {
      y: mundane.findIndex(row => row[last] === "."),
      x: last,
    }),
  };
}

// steps from a door of a recursive room to each of its other doors, where
// `below` holds the door distances of every room it is made of.
// the only doors of a recursive room are those of the middle room of each side
function expand(recursive, below, start) {
  let last = recursive.length - 1;
  let middle = last / 2;
  let doors = {
    top: `0,${middle},top`,
    bottom: `${last},${middle},bottom`,
    left: `${middle},0,left`,
    right: `${middle},${last},right`,
  };
  let [y, x] = doors[start].split(",").map(Number);
  let queue = [{ y, x, side: start, distance: 0 }];
  let visited = new Map();
  while (queue.length > 0) {
    queue.sort((a, b) => b.distance - a.distance);
    let { y, x, side, distance } = queue.pop();
    let key = `${y},${x},${side}`;
    if (visited.has(key)) continue;
    visited.set(key, distance);
    // walk through the room to one of its other doors
    let inner = below[recursive[y][x]][side];
    for (let other in inner) {
      queue.push({ y, x, side: other, distance: distance + inner[other] });
    }
    // step through the door to the next room
    let { dy, dx, facing } = sides[side];
    if (recursive[y + dy]?.[x + dx]) {
      queue.push({
        y: y + dy,
        x: x + dx,
        side: facing,
        distance: distance + 1,
      });
    }
  }
  let result = {};
  for (let side in doors) {
    if (side !== start && visited.has(doors[side])) {
      result[side] = visited.get(doors[side]);
    }
  }
  return result;
}

export function part1(input, levels = 8) {
  let rooms = {};
  input.split("\n\n\n").map(room => {
    const [header, recursive, mundane] = room.split("\n\n");
    const name = header.match(/Room "(.+)":/)[1];
    rooms[name] = {
      recursive: recursive.split("\n"),
      mundane: mundane.split("\n"),
    };
  });
  let current = {};
  for (let name in rooms) current[name] = parseMundane(rooms[name].mundane);
  for (let i = 0; i <= levels; i++) {
    let next = {};
    for (let name in rooms) {
      next[name] = {};
      for (let side in sides) {
        next[name][side] = expand(rooms[name].recursive, current, side);
      }
    }
    current = next;
  }
  return current.T.left.right;
}

export function part2() {
  return undefined;
}
