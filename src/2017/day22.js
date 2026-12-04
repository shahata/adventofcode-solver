const turnLeft = {
  U: "L",
  D: "R",
  L: "D",
  R: "U",
};

const turnRight = {
  U: "R",
  D: "L",
  L: "U",
  R: "D",
};

const turnBackward = {
  U: "D",
  D: "U",
  L: "R",
  R: "L",
};

function turn(state) {
  let node = state.nodes.get(toKey(state.position));
  switch (node) {
    case "#":
      return turnRight[state.direction];
    case "W":
      return state.direction;
    case "F":
      return turnBackward[state.direction];
    default:
      return turnLeft[state.direction];
  }
}

function next(node, evolved) {
  switch (node) {
    case "#":
      return evolved ? "F" : ".";
    case "W":
      return "#";
    case "F":
      return ".";
    default:
      return evolved ? "W" : "#";
  }
}

function move({ x, y }, direction) {
  let directions = {
    U: { x, y: y - 1 },
    D: { x, y: y + 1 },
    L: { x: x - 1, y },
    R: { x: x + 1, y },
  };
  return directions[direction];
}

// the grid is infinite, so the nodes are kept in a map. its key packs x and y
// into one number, which is much faster than a string key when doing 10
// million bursts. the carrier moves one node per burst, so it stays well
// within 2^25 nodes of the start
const SIZE = 2 ** 26;

function toKey({ x, y }) {
  return (y + SIZE / 2) * SIZE + (x + SIZE / 2);
}

function burst(state, evolved) {
  state.direction = turn(state);
  let key = toKey(state.position);
  let node = next(state.nodes.get(key), evolved);
  state.nodes.set(key, node);
  state.infections += node === "#" ? 1 : 0;
  state.position = move(state.position, state.direction);
}

function parse(input) {
  let nodes = new Map();
  let lines = input.split("\n");
  let position = { x: (lines[0].length - 1) / 2, y: (lines.length - 1) / 2 };
  lines.forEach((line, y) =>
    line.split("").forEach((node, x) => nodes.set(toKey({ x, y }), node)),
  );
  return { nodes, position };
}

export function part1(input, bursts = 1e4, evolved = false) {
  let { nodes, position } = parse(input);
  let state = { nodes, position, direction: "U", infections: 0 };
  for (let i = 0; i < bursts; i++) {
    burst(state, evolved);
  }
  return state.infections;
}

export function part2(input, bursts = 1e7) {
  return part1(input, bursts, true);
}
