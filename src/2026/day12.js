const sides = {
  top: { dy: -1, dx: 0, facing: "bottom" },
  bottom: { dy: 1, dx: 0, facing: "top" },
  left: { dy: 0, dx: -1, facing: "right" },
  right: { dy: 0, dx: 1, facing: "left" },
};

// steps from a door of a room to each of its other doors, where `below` holds
// the door distances of everything the room is made of.
// the only doors of a room are in the middle of each side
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
  // an empty space is like a room whose doors are zero steps apart
  let space = { top: 0, bottom: 0, left: 0, right: 0 };
  let cells = {
    ".": { top: space, bottom: space, left: space, right: space },
    "#": { top: {}, bottom: {}, left: {}, right: {} },
  };
  let build = (type, below) => {
    let next = {};
    for (let name in rooms) {
      next[name] = {};
      for (let side in sides) {
        next[name][side] = expand(rooms[name][type], below, side);
      }
    }
    return next;
  };
  let current = build("mundane", cells);
  for (let i = 0; i <= levels; i++) current = build("recursive", current);
  return current.T.left.right;
}

export function part2() {
  return undefined;
}
